import { mixTargets, NEW_FORMATS } from './formats.js';
// One checker for both products. Runs in the browser and in Node (evals).
//
//  - Classroom Quiz (cq): a faithful port of cq.py's check_item / check_all / check_plan
//    (parity is tested by evals: evals/cq/checker_parity_expected.json).
//  - MCQ practice (mcq): the MCQ app's lint, plus every wording check from the classroom quiz
//    (review inputs apply to both products).
//
// CQ messages are strings "[tag] text" (as in cq.py). MCQ issues are {rule, problem, fix}.

// ── shared vocabulary ────────────────────────────────────────────────────────────────
export const VARIANTS = {
  base: 'Default question', v2: 'Alternate MCQ', scenario: 'Scenario MCQ',
  tf_true: 'True/False (True)', tf_false: 'True/False (False)',
  sb_two: 'Statement-based (two)', sb_three: 'Statement-based (three)',
  fill: 'Fill in the blank', all: 'All of the given options',
  match: 'Match the following', order: 'Order the steps',
  code: 'Code: output/purpose', code_fix: 'Code: find the bug',
};
// "none" is no longer a variant: "None of the given options" is banned in both products
// (latest reviewer rule). Old runs that still hold one are flagged.
export const RETIRED_VARIANTS = { none: 'None of the given options (retired: never use)', multi: 'Multi-select (retired: never use)' };
export const BLOOMS = ['REMEMBER', 'UNDERSTAND', 'APPLY', 'ANALYZE', 'EVALUATE', 'CREATE'];
export const SB_TWO = ['Only Statement I', 'Only Statement II', 'Both Statement I and Statement II', 'Neither Statement I nor Statement II'];
export const SB_THREE = ['Only Statement I and Statement II', 'Only Statement II and Statement III', 'Only Statement I and Statement III', 'All three statements'];
export const SB_ASK = 'Which of the given statements is/are correct?';
export const BLANK = '\\_\\_\\_\\_\\_\\_\\_';
export const SPOT_OPTS = ['Line A', 'Line B', 'Line C', 'Line D'];
export const MCQ_STATEMENT_OPTS = ['Only Statement I is true', 'Only Statement II is true', 'Both statements are true', 'Both statements are false'];
const NO_LENGTH = new Set(['tf_true', 'tf_false', 'sb_two', 'sb_three', 'all', 'none', 'match', 'order']);
const POSITIONED = new Set(['base', 'v2', 'scenario', 'fill', 'code', 'code_fix', 'match', 'order']);

const BANNED = [
  /\bin this session\b/, /\bthis session\b/, /\bin the session\b/, /\bthe session(?:'s)?\b/,
  /\bslides?\b/, /\bppt\b/, /\breading material\b/, /\btranscript\b/, /\baccording to\b/,
  /\bas discussed\b/, /\bas mentioned\b/, /\b(?:in|from) the material\b/, /\bthe material\b/,
  /\bin the text\b/, /\bour paper\b/, /\bthe lesson\b/, /\bteam ?mates?\b/,
  /\bof the above\b/, /\bsub-?folders?\b/, /\bselect all that apply\b/, /^\s*true or false\b/m, /\bassertion\b/,
  // from the MCQ app's lint
  /\bas (?:we )?(?:saw|learned|seen)\b/, /\bcolab\b/, /\bn8n\b/, /\bnotebook cell\b/, /docuchat'?s pipeline/,
  /\bnone of the given options\b/,
];
const HYPE = /\b(seamless(?:ly)?|powerful|robust|cutting-edge|leverag(?:e|es|ing)|accomplish(?:es)?|intuitive|widespread|enormous|designated|orchestrat(?:e|es|ing)|bad data)\b/i;
const ANALOGY = /\b(?:acts|works) like\b|\bthink of (?:it|this|them) as\b|\bis like an?\b|\banalog(?:y|ies)\b/i;
const VAGUE = /\b(?:various|stuff|things|etc\.?|some kind of)\b/i;
const ABSOLUTE = /\b(?:only|always|never|exclusively|cannot|can't|impossible)\b|\bin all cases\b/i;
const HEDGE = /\b(?:may|might|could|possibly|perhaps)\b/i;
const YOU = /\byou(?:r|rs|rself|'re|'ll|'ve)?\b/i;
const SECRET = /\bsk-[A-Za-z0-9_-]{12,}|\bAIza[0-9A-Za-z_-]{20,}|\bhf_[A-Za-z0-9]{20,}/;
const GLYPH = /[\u2E80-\u9FFF\uF900-\uFAFF]/u;
const NONWORD = /[^\p{L}\p{N}_]+/gu;
const WORD = /[\p{L}\p{N}_]+/gu;

export function prose(text) {
  return String(text || '').replace(/```[\s\S]*?```/g, ' ').replace(/`[^`]*`/g, 'CODE');
}
const plainLen = (t) => [...String(t || '').replace(/[`*_\\]/g, '').trim()].length;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const normOpt = (t) => String(t).replace(NONWORD, ' ').trim().toLowerCase();

// Wording checks shared by both products → [{level:'E'|'W', tag, msg}]
export function wordingIssues(fields, { avoid = [], expand = {}, stem = '' } = {}) {
  const out = [];
  const E = (tag, msg) => out.push({ level: 'E', tag, msg });
  const W = (tag, msg) => out.push({ level: 'W', tag, msg });
  for (const [name, text] of fields) {
    const p = prose(text);
    for (const re of BANNED) {
      const m = p.match(new RegExp(re.source, re.flags.includes('m') ? 'im' : 'i'));
      if (m) { E('banned-phrase', `${name}: “${m[0]}”`); break; }
    }
    for (const term of avoid.filter((t) => t.trim())) {
      if (new RegExp(`\\b${esc(term)}\\b`, 'i').test(p)) E('avoid-term', `${name}: “${term}” (running-example name; use the generic term)`);
    }
    let m;
    if ((m = p.match(YOU))) E('you', `${name}: “${m[0]}” (use 'we' or a neutral form)`);
    if ((m = p.match(HYPE))) E('hype', `${name}: “${m[0]}”`);
    if ((m = p.match(ANALOGY))) W('analogy', `${name}: “${m[0]}” (no analogies in quizzes)`);
    if ((m = p.match(VAGUE))) W('vague', `${name}: “${m[0]}”`);
    m = p.match(/\b(\w{2,})\s+\1\b/i);
    if (m && !['that', 'had', 'code'].includes(m[1].toLowerCase())) E('grammar', `${name}: doubled word “${m[0]}”`);
    if (/\s[,.?!:]| {2,}\S/.test(p.trim()) && !String(text).includes('```')) W('grammar', `${name}: space before punctuation or double space`);
    if (/https?:\/\/|\]\(/.test(text)) E('link', `${name}: no links or URLs`);
    if (SECRET.test(text)) E('secret', `${name}: looks like an API key`);
  }
  const sp = prose(stem);
  for (const [abbr, full] of Object.entries(expand || {})) {
    if (new RegExp(`\\b${esc(abbr)}\\b`).test(sp) && !sp.toLowerCase().includes(full.toLowerCase())) E('expand', `stem uses ${abbr} without its full form “${abbr} (${full})”`);
  }
  for (const [name, text] of fields) {
    const g = prose(text).match(GLYPH);
    if (g) E('glyph', `${name}: unusual symbol “${g[0]}”; describe the case in words`);
  }
  const st = sp.match(/\bthe (?:\w+ ){1,2}step\b/i);
  if (st) W('step-name', `stem says “${st[0]}”; prefer the activity name (document parsing, document cleaning…)`);
  return out;
}

// ── Classroom Quiz: one item (port of cq.py check_item) ─────────────────────────────
export function lintCqItem(q, pack, idx, it, materialNorm = '') {
  const E = [], W = [];
  const v = it.variant || '';
  const stem = it.stem || '', expl = it.explanation || '';
  const opts = it.options || [];
  const texts = opts.map((o) => o.text || '');
  const correct = opts.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0);
  const sp = prose(stem);

  if (!(v in VARIANTS)) E.push(v in RETIRED_VARIANTS ? `[key] '${v}' is retired: ${RETIRED_VARIANTS[v]}` : `[key] unknown variant '${v}'`);
  const want = pack.base_key + (v === 'base' ? '' : `_${v}`);
  if (it.key !== want) E.push(`[key] key should be '${want}'`);
  if (idx === 0 && v !== 'base') E.push('[key] the first item of a pack must be the base question');
  if (!/^[a-z0-9_]+$/.test(it.key || '')) E.push('[key] keys are lowercase snake_case');

  const multi = v === 'multi';
  if (it.type !== 'MULTIPLE_CHOICE') E.push('[type] every question is single-answer MULTIPLE_CHOICE (no multi-select)');
  if (multi && !(correct.length >= 2 && correct.length <= 3)) E.push(`[multi] multi-select needs 2–3 correct options, has ${correct.length}`);
  if (!multi && correct.length !== 1) E.push(`[correct-count] needs exactly one correct option, has ${correct.length}`);

  const nExpected = v.startsWith('tf_') ? 2 : 4;
  if (opts.length !== nExpected) E.push(`[option-count] ${opts.length} options (needs ${nExpected})`);
  const norm = texts.map(normOpt);
  if (new Set(norm).size !== norm.length) E.push('[dup-option] two options are the same');
  for (const t of texts) {
    if (!t.trim()) E.push('[option-count] empty option');
    if (/[^.]\.\s*$/.test(t) && !t.includes('```')) E.push(`[option-period] option ends with a full stop: “${t.slice(-40)}”`);
    if (prose(t).includes(';')) W.push(`[semicolon] stray semicolon in option: “${t.slice(0, 50)}”`);
  }

  if (v.startsWith('tf_')) {
    if (JSON.stringify(texts) !== '["True","False"]') E.push('[tf] options must be exactly True, False (in that order)');
    else if (JSON.stringify(correct) !== JSON.stringify([v === 'tf_true' ? 0 : 1])) E.push(`[tf] the key must be ${v === 'tf_true' ? 'True' : 'False'} for ${v}`);
    if (sp.trimEnd().endsWith('?')) E.push('[tf] a True/False stem is a statement, not a question');
  }
  if (v === 'sb_two' || v === 'sb_three') {
    const wantOpts = v === 'sb_two' ? SB_TWO : SB_THREE;
    if (JSON.stringify(texts) !== JSON.stringify(wantOpts)) E.push(`[sb] options must be exactly: ${wantOpts.join(' | ')}`);
    const need = ['Statement I:', 'Statement II:', ...(v === 'sb_three' ? ['Statement III:'] : [])];
    for (const s of need) if (!stem.includes(s)) E.push(`[sb] stem is missing “${s}”`);
    if (v === 'sb_two' && stem.includes('Statement III:')) E.push('[sb] sb_two has a third statement');
    if (!stem.trimEnd().endsWith(SB_ASK)) E.push(`[sb] stem must end with “${SB_ASK}”`);
  }
  if (v === 'fill') {
    const n = stem.split(BLANK).length - 1;
    if (n !== 1) E.push(`[fill] needs exactly one blank ${BLANK} (found ${n})`);
    if (/(?<!\\)_{3,}/.test(stem.split(BLANK).join(''))) E.push('[fill] unescaped ___ blank; use \\_\\_\\_\\_\\_\\_\\_');
  } else if (stem.includes(BLANK)) E.push('[fill] only fill variants contain a blank');
  if (v === 'all' || v === 'none') {
    const last = v === 'all' ? 'All of the given options' : 'None of the given options';
    if (!texts.length || texts[texts.length - 1] !== last) E.push(`[all-none] the last option must be exactly “${last}”`);
    if (JSON.stringify(correct) !== JSON.stringify([opts.length - 1])) E.push(`[all-none] the key must be the last option (“${last}”)`);
    if (v === 'none' && /\b(?:not|except)\b/i.test(sp)) E.push("[all-none] a 'none' variant must not use a negative stem");
  } else if (texts.some((t) => t.includes('of the given options'))) E.push("[all-none] 'All/None of the given options' appears outside an all/none variant");
  if (v === 'match') {
    const nums = [...stem.matchAll(/^\s*(\d)\.\s+\S/gm)];
    const lets = [...stem.matchAll(/^\s*([A-E])\.\s+\S/gm)];
    if (!(nums.length >= 3 && nums.length <= 5 && nums.length === lets.length)) E.push(`[match] needs 3–5 numbered items and the same number of lettered items (found ${nums.length}/${lets.length})`);
    if (/\blist\s+i{1,2}\b|\bcolumn\s+(?:[ab12]|i{1,2})\b/i.test(stem)) E.push('[match] use descriptive headers, not List I / Column A');
    const k = nums.length;
    for (const t of texts) {
      const pairs = [...t.matchAll(/(\d)-([A-E])/g)].map((m) => [m[1], m[2]]);
      const okShape = /^\d-[A-E](?:, \d-[A-E])+$/.test(t.trim());
      const lefts = pairs.map((p) => p[0]).sort();
      const want1k = Array.from({ length: k }, (_, i) => String(i + 1));
      if (!okShape || pairs.length !== k || JSON.stringify(lefts) !== JSON.stringify(want1k) || new Set(pairs.map((p) => p[1])).size !== k) {
        E.push(`[match] option “${t}” is not a full mapping like 1-B, 2-A, 3-D, 4-C`);
        break;
      }
    }
  }
  if (v === 'order') {
    const lets = [...stem.matchAll(/^\s*([A-E])\.\s+\S/gm)].map((m) => m[1]);
    if (!(lets.length >= 4 && lets.length <= 5)) E.push(`[order] needs 4–5 lettered steps (found ${lets.length})`);
    for (const t of texts) {
      const seq = t.split('→').map((s) => s.trim());
      if (JSON.stringify([...seq].sort()) !== JSON.stringify([...lets].sort()) || seq.length !== lets.length) {
        E.push(`[order] option “${t}” is not a full sequence like B → A → D → C`);
        break;
      }
    }
  }
  if (v === 'code' || v === 'code_fix') {
    if (!/```[a-zA-Z]+\n/.test(stem)) E.push('[code-fence] code variants show the code in a fenced block with its language');
  }
  for (const block of (stem + '\n' + texts.join('\n')).match(/```[\s\S]*?```/g) || []) {
    if (/^\s*(?:#\s*)?(?:\.\.\.|…)\s*$/m.test(block)) E.push("[code-ellipsis] code has an elided '...' line; show the full code");
  }
  if (/\bgiven (?:code|snippet|program|function)\b|\bcode below\b|\bfollowing code\b/i.test(sp) && !stem.includes('```')) E.push('[given-missing] stem refers to code that is not shown');
  if (/\bgiven (?:table)\b/i.test(sp) && !stem.includes('|')) E.push('[given-missing] stem refers to a table that is not shown');
  if (/\b(?:given|following|below|above|shown)\s+(?:image|diagram|screenshot|picture|figure)\b|\b(?:image|diagram|screenshot|picture|figure)\s+(?:below|above|shown)\b/i.test(sp)) {
    E.push('[given-missing] no images in classroom quizzes; describe it in text instead');
  }

  if (!NO_LENGTH.has(v) && texts.length >= 3 && correct.length && Math.max(...texts.map(plainLen)) > 20) {
    const L = texts.map(plainLen);
    const mx = Math.max(...L), mn = Math.max(1, Math.min(...L));
    if (multi) {
      if (mx > 20 && mx / mn > 1.8) E.push(`[length] option lengths ${JSON.stringify(L)} are too uneven (max/min ${(mx / mn).toFixed(1)} > 1.8)`);
    } else {
      const c = L[correct[0]];
      const wrong = L.filter((_, i) => i !== correct[0]);
      const mw = Math.max(...wrong);
      if (c > 1.15 * mw && c - mw >= 5) E.push(`[length] the key (${c} chars) is clearly the longest (longest distractor ${mw})`);
      else if (c === mx && c > mw) W.push(`[length] the key (${c} chars) is the longest option; trim it or lengthen a distractor`);
      if (mx > 20 && mx / mn > 1.8) E.push(`[length] option lengths ${JSON.stringify(L)} are too uneven (max/min ${(mx / mn).toFixed(1)} > 1.8)`);
      else if (mx > 20 && mx / mn > 1.5) W.push(`[length] option lengths ${JSON.stringify(L)} are uneven (max/min ${(mx / mn).toFixed(1)})`);
    }
  }

  if (POSITIONED.has(v) && !multi && correct.length === 1 && texts.length === 4) {
    const right = texts[correct[0]];
    const wrong = texts.filter((_, i) => i !== correct[0]);
    if (!ABSOLUTE.test(prose(right)) && wrong.every((w) => ABSOLUTE.test(prose(w)))) E.push('[absolutes] every distractor has only/always/never and the key has none');
    if (HEDGE.test(prose(right))) W.push('[hedge] the key hedges (may/might/could); state it definitively');
  }

  const fields = [['stem', stem], ['explanation', expl], ...texts.map((t, i) => [`option ${String.fromCharCode(65 + i)}`, t])];
  for (const x of wordingIssues(fields, { avoid: q.avoid_terms || [], expand: q.expand_terms || {}, stem })) {
    (x.level === 'E' ? E : W).push(`[${x.tag}] ${x.msg}`);
  }

  const body = prose(stem).split('\n').filter((l) => !/^\s*(?:Statement [IV]+:|\d\.\s|[A-E]\.\s|\|)/.test(l)).join('\n');
  const words = (body.match(WORD) || []).length;
  const limit = ['scenario', 'code', 'code_fix'].includes(v) ? 60 : 35;
  if (words > limit) W.push(`[stem-long] stem prose is ${words} words (aim for ≤ ${limit})`);

  if (!expl.trim()) E.push('[explanation] missing');
  else if (expl.length < 60) W.push('[explanation] very short; say why the key is right and why the closest distractor is wrong');
  if (/\boption[_ ]?\d\b|\boption [a-d]\b|\bOPTION_/i.test(expl)) E.push("[expl-option-ref] quote the option's text instead of 'Option 2'");
  if (v.startsWith('tf_') && /^\s*(?:true|false)\b\.?\s*$/i.test(expl)) E.push('[explanation] explain why, not just True/False');

  // New in the combined app: the MCQ app's source trace, when the material is known.
  if (materialNorm && it.source_quote !== undefined) {
    const quote = normQuote(it.source_quote);
    if (quote.length < 12) E.push('[source] no source quote proving the answer');
    else if (!materialNorm.includes(quote.slice(0, Math.min(quote.length, 140)))) E.push('[source] the source quote is not found word for word in the material (the key may be unsupported)');
  }
  return { E, W };
}

// ── difflib.SequenceMatcher(None, a, b).ratio(), autojunk included ───────────────────
export function seqRatio(a, b) {
  const b2j = new Map();
  for (let i = 0; i < b.length; i++) { const c = b[i]; if (!b2j.has(c)) b2j.set(c, []); b2j.get(c).push(i); }
  if (b.length >= 200) {
    const ntest = Math.floor(b.length / 100) + 1;
    for (const [c, idx] of [...b2j]) if (idx.length > ntest) b2j.delete(c);
  }
  const longest = (alo, ahi, blo, bhi) => {
    let besti = alo, bestj = blo, bestsize = 0;
    let j2len = new Map();
    for (let i = alo; i < ahi; i++) {
      const newj2len = new Map();
      for (const j of b2j.get(a[i]) || []) {
        if (j < blo) continue;
        if (j >= bhi) break;
        const k = (j2len.get(j - 1) || 0) + 1;
        newj2len.set(j, k);
        if (k > bestsize) { besti = i - k + 1; bestj = j - k + 1; bestsize = k; }
      }
      j2len = newj2len;
    }
    while (besti > alo && bestj > blo && !isJunk(b[bestj - 1]) && a[besti - 1] === b[bestj - 1]) { besti--; bestj--; bestsize++; }
    while (besti + bestsize < ahi && bestj + bestsize < bhi && !isJunk(b[bestj + bestsize]) && a[besti + bestsize] === b[bestj + bestsize]) bestsize++;
    while (besti > alo && bestj > blo && isJunk(b[bestj - 1]) && a[besti - 1] === b[bestj - 1]) { besti--; bestj--; bestsize++; }
    while (besti + bestsize < ahi && bestj + bestsize < bhi && isJunk(b[bestj + bestsize]) && a[besti + bestsize] === b[bestj + bestsize]) bestsize++;
    return [besti, bestj, bestsize];
  };
  // difflib: autojunk only drops popular characters from b2j; with no isjunk, nothing is "junk"
  const isJunk = () => false;
  let matches = 0;
  const queue = [[0, a.length, 0, b.length]];
  while (queue.length) {
    const [alo, ahi, blo, bhi] = queue.pop();
    const [i, j, k] = longest(alo, ahi, blo, bhi);
    if (k) {
      matches += k;
      if (alo < i && blo < j) queue.push([alo, i, blo, j]);
      if (i + k < ahi && j + k < bhi) queue.push([i + k, ahi, j + k, bhi]);
    }
  }
  const t = a.length + b.length;
  return t ? (2 * matches) / t : 1;
}

export function* cqItems(q) {
  for (const qz of ['A', 'B']) {
    const packs = q.quizzes?.[qz]?.packs || [];
    for (let pi = 0; pi < packs.length; pi++) {
      const items = packs[pi].items || [];
      for (let ii = 0; ii < items.length; ii++) yield [qz, pi + 1, packs[pi], ii, items[ii]];
    }
  }
}

// ── Classroom Quiz: whole run (port of cq.py check_all) ─────────────────────────────
export function lintCqRun(q, materialNorm = '') {
  const errors = {}, warns = {}, seen = {};
  for (const [qz, pi, pack, ii, it] of cqItems(q)) {
    const { E, W } = lintCqItem(q, pack, ii, it, materialNorm);
    const k = it.key || `${qz}${pi}.${ii}`;
    if (k in seen) E.push(`[key] duplicate key (also in ${seen[k]})`);
    seen[k] = `${qz}${pi}`;
    errors[k] = E; warns[k] = W;
  }
  const stems = [...cqItems(q)].map(([, , , , it]) => [it.key, prose(it.stem || '').replace(NONWORD, ' ').toLowerCase().trim()]);
  for (let i = 0; i < stems.length; i++) for (let j = i + 1; j < stems.length; j++) {
    const a = stems[i][1], b = stems[j][1];
    if (!a || !b || Math.min(a.split(/\s+/).length, b.split(/\s+/).length) < 12) continue;
    const r = a === b ? 1 : seqRatio(a, b);
    if (r >= 0.97 && !/(tf_true|tf_false)$/.test(stems[j][0])) errors[stems[j][0]].push(`[duplicate] stem is the same as ${stems[i][0]}`);
    else if (r >= 0.88) warns[stems[j][0]].push(`[duplicate] stem is very close to ${stems[i][0]} (${Math.round(r * 100)}%)`);
  }
  const quiz = [];
  const outcomes = new Map();
  for (const qz of ['A', 'B']) {
    const packs = q.quizzes?.[qz]?.packs || [];
    const items = packs.flatMap((p) => (p.items || []).map((it) => [p, it]));
    for (const p of packs) {
      outcomes.set(p.outcome, (outcomes.get(p.outcome) || 0) + 1);
      const nv = (p.items || []).filter((it) => it.variant !== 'base').length;
      if ((p.items || []).length && !(nv >= 3 && nv <= 9)) quiz.push(['E', `Quiz ${qz} · ${p.base_key}: ${nv} variants (must be 3–9)`]);
      const planned = new Set(p.variant_plan || []);
      const have = new Set((p.items || []).map((it) => it.variant).filter((v) => v !== 'base'));
      const missing = [...planned].filter((x) => !have.has(x)).sort(), extra = [...have].filter((x) => !planned.has(x)).sort();
      if ((p.items || []).length && (missing.length || extra.length)) quiz.push(['W', `Quiz ${qz} · ${p.base_key}: variants differ from the plan (missing ${JSON.stringify(missing)}, extra ${JSON.stringify(extra)})`]);
    }
    const tf = { tf_true: 0, tf_false: 0 };
    items.forEach(([, it]) => { if (it.variant in tf) tf[it.variant]++; });
    if ((tf.tf_true || tf.tf_false) && !(tf.tf_true && tf.tf_false)) quiz.push(['E', `Quiz ${qz}: has True/False items but not both a True-keyed and a False-keyed one [tf-balance]`]);
    const an = items.filter(([, it]) => ['all', 'none'].includes(it.variant)).length;
    if (an > 2) quiz.push(['E', `Quiz ${qz}: ${an} all/none items (max 2) [all-none]`]);
    const pos = items.filter(([, it]) => POSITIONED.has(it.variant) && it.type === 'MULTIPLE_CHOICE' && (it.options || []).filter((o) => o.correct).length === 1)
      .map(([, it]) => it.options.findIndex((o) => o.correct));
    if (pos.length >= 5) {
      const c = [0, 0, 0, 0, 0]; pos.forEach((p) => c[p]++);
      const top = c.indexOf(Math.max(...c)), n = c[top];
      if (n / pos.length > 0.4) quiz.push(['E', `Quiz ${qz}: ${n} of ${pos.length} keys sit at option ${String.fromCharCode(65 + top)} (max 40%) [positions]`]);
    }
    const sb = items.filter(([, it]) => (it.variant || '').startsWith('sb_') && it.options.some((o) => o.correct)).map(([, it]) => it.options.findIndex((o) => o.correct));
    if (sb.length >= 3 && new Set(sb).size === 1) quiz.push(['W', `Quiz ${qz}: every statement-based item has the same key; vary it [positions]`]);
  }
  for (const [o, n] of outcomes) if (n > 1) quiz.push(['E', `Outcome '${o}' is used by ${n} packs (must be unique) [duplicate]`]);
  return { errors, warns, quiz };
}

// ── Classroom Quiz: plan (port of cq.py check_plan) ─────────────────────────────────
export function lintCqPlan(q) {
  const errs = [];
  const outcomes = new Map();
  const skip = sectionIds((q.skip_sections || []).join(', '));
  for (const qz of ['A', 'B']) {
    const quiz = q.quizzes?.[qz];
    if (!quiz || !(quiz.packs || []).length) { errs.push(`Quiz ${qz}: no packs planned`); continue; }
    const tf = { tf_true: 0, tf_false: 0 };
    let allnone = 0;
    quiz.packs.forEach((p, i) => {
      const tag = `${qz}${i + 1} ${p.base_key}`;
      const plan = p.variant_plan || [];
      if (!(plan.length >= 3 && plan.length <= 9)) errs.push(`${tag}: ${plan.length} variants planned (must be 3–9)`);
      const bad = plan.filter((v) => !(v in VARIANTS) || v === 'base');
      if (bad.length) errs.push(`${tag}: unknown or retired variant types ${JSON.stringify(bad)}`);
      if (new Set(plan).size !== plan.length) errs.push(`${tag}: a variant type is repeated`);
      for (const f of ['base_key', 'outcome', 'outcome_text', 'bloom', 'topic', 'source']) if (!p[f]) errs.push(`${tag}: missing ${f}`);
      if (p.bloom && !BLOOMS.includes(p.bloom)) errs.push(`${tag}: bloom '${p.bloom}' not one of ${BLOOMS.join(', ')}`);
      outcomes.set(p.outcome, (outcomes.get(p.outcome) || 0) + 1);
      const hit = [...sectionIds(p.source || '')].filter((x) => skip.has(x));
      if (hit.length) errs.push(`${tag}: source uses skipped (hook/recap/game) sections ${JSON.stringify(hit)}`);
      plan.forEach((v) => { if (v in tf) tf[v]++; });
      allnone += plan.filter((v) => v === 'all' || v === 'none').length;
    });
    if ((tf.tf_true || tf.tf_false) && !(tf.tf_true && tf.tf_false)) errs.push(`Quiz ${qz}: plan has True/False items but not both a True-keyed and a False-keyed one`);
    if (allnone > 2) errs.push(`Quiz ${qz}: ${allnone} all/none variants planned (max 2 per quiz)`);
  }
  for (const [o, n] of outcomes) if (n > 1) errs.push(`Outcome '${o}' is used by ${n} packs (outcomes must be unique)`);
  return errs;
}
// Section ids: "S05–S12, S15" or MCQ-app tags "§5–§12".
export function sectionIds(spec) {
  const out = new Set();
  for (const m of String(spec || '').matchAll(/[S§](\d+)\s*(?:[–\-—]\s*[S§]?(\d+))?/g)) {
    const lo = +m[1], hi = +(m[2] || m[1]);
    for (let i = lo; i <= hi; i++) out.add(i);
  }
  return out;
}

// ── MCQ practice: one question (MCQ app lint + shared wording checks) ───────────────
const normQ = (s) => String(s || '').toLowerCase().replace(/[`*_"'“”‘’]/g, '').replace(/\s+/g, ' ').trim();
const normQuote = (s) => normQ(s).replace(/^\[[^\]]*\]\s*/, '');

// Rule ids below are the MERGED rulebook's ids (shared/rulebook.js), so the critic and fixer see the right rule text.
export function lintMcqQuestion(q, materialNorm, ctx = {}) {
  const issues = [];
  const add = (rule, problem) => issues.push({ rule, problem, fix: '' });
  const opts = Array.isArray(q.options) ? q.options : [];
  if (/\[F\d+[^\]]*\]/.test([q.stem, ...opts].join(' '))) add('B3', 'A material tag like [F1 §3 ¶2] is in the stem or an option.');
  if (/^\s*true or false\s*[:?-]/i.test(q.stem)) add('F2', '"True or False:" prefix.');
  if (/\bassertion\b.*\breason\b|\breason \(r\)/i.test(q.stem)) add('F3', 'Assertion–Reason format (use Statement I / Statement II).');
  if (/\ball of the above\b/i.test([q.stem, ...opts].join('\n'))) add('E6', '"All of the above".');

  if (q.format === 'truefalse') {
    if (opts.length !== 2 || normQ(opts[0]) !== 'true' || normQ(opts[1]) !== 'false') add('F2', 'True/False options must be exactly "True", "False".');
    if (prose(q.stem).trimEnd().endsWith('?')) add('F2', 'A True/False stem is a statement, not a question.');
  } else if (opts.length !== 4) add('E5', `Has ${opts.length} options; needs exactly 4.`);
  if (!(Number.isInteger(q.answer_index) && q.answer_index >= 0 && q.answer_index < opts.length)) add('A3', 'answer_index is out of range.');
  if (new Set(opts.map(normQ)).size !== opts.length) add('E5', 'Two options are the same.');
  for (const o of opts) if (/[^.]\.\s*$/.test(o) && !o.includes('```')) add('E5', `Option ends with a full stop: “${o.slice(-40)}”`);
  if (opts.some((o) => /\ball of the given options\b/i.test(o)) && opts[opts.length - 1] !== 'All of the given options') add('E6', '"All of the given options" must be the last option, worded exactly.');

  if (!['truefalse', 'statement', 'match', 'order', 'spot_error', 'odd_one_out', 'code_fix', 'code_blank'].includes(q.format) && opts.length === 4 && !opts.includes('All of the given options')) {
    const L = opts.map(plainLen);
    const mx = Math.max(...L), mn = Math.max(1, Math.min(...L));
    const k = q.answer_index;
    if (mx > 20) {
      const wrong = L.filter((_, i) => i !== k), mw = Math.max(...wrong);
      if (Number.isInteger(k) && L[k] > 1.15 * mw && L[k] - mw >= 5) add('E2', `The right option (${L[k]} chars) is clearly the longest (longest wrong option ${mw}); this gives the answer away.`);
      if (mx / mn > 1.8) add('E2', `Option lengths ${JSON.stringify(L)} are too uneven (max/min ${(mx / mn).toFixed(1)}).`);
    }
    const right = opts[k] || '';
    const wrongT = opts.filter((_, i) => i !== k);
    if (right && !ABSOLUTE.test(prose(right)) && wrongT.every((w) => ABSOLUTE.test(prose(w)))) add('A7', 'Every wrong option has only/always/never and the right one has none.');
    if (right && HEDGE.test(prose(right))) add('A7', 'The right option hedges (may/might/could); state it definitively.');
  }

  if (q.format === 'fill') {
    const blanks = (q.stem.match(/_{3,}/g) || []).length;
    if (blanks !== 1) add('F4', `Fill-in-the-blank needs exactly one _____ (found ${blanks}).`);
  }
  if (q.format === 'statement') {
    if (!/Statement I:/.test(q.stem) || !/Statement II:/.test(q.stem)) add('F3', 'Statement question must show "Statement I:" and "Statement II:".');
    if (opts.length === 4 && opts.some((o, i) => normQ(o) !== normQ(MCQ_STATEMENT_OPTS[i]))) add('F3', 'Statement options must be the 4 standard options in the standard order.');
  }
  if (q.format === 'scenario') {
    const pre = prose(q.stem).split('?')[0];
    if (pre.split(/[.!]\s/).length < 2 && pre.split(/\s+/).length < 18) add('D6', 'A scenario question needs a real situation (1–3 sentences) before the question.');
    if (q.code) add('F7', 'A scenario question has no code; use code, code_fix or code_blank.');
  }
  if (q.format === 'code_fix') {
    if (!q.code || q.code.trim().split('\n').length < 2) add('F7', 'code_fix needs the complete code with the mistake.');
    if (!/which change fixes/i.test(q.stem)) add('F7', 'code_fix stem must ask "Which change fixes the code?".');
  }
  if (q.format === 'code_blank') {
    const n = ((q.code || '').match(/_{4,}/g) || []).length;
    if (n !== 1) add('F7', `code_blank needs exactly one ____ blank in the code (found ${n}).`);
    if (/_{4,}/.test(q.stem)) add('F7', 'code_blank: the blank goes in the code, not in the stem.');
  }
  if (q.format === 'spot_error') {
    const lets = [...q.stem.matchAll(/^\s*([A-D])[.)]\s+\S/gm)].map((m) => m[1]).join('');
    if (lets !== 'ABCD') add('F7', `spot_error needs exactly 4 lettered lines A–D on separate lines (found "${lets}").`);
    if (opts.length === 4 && opts.some((o, i) => normQ(o) !== normQ(SPOT_OPTS[i]))) add('F7', 'spot_error options must be exactly "Line A", "Line B", "Line C", "Line D".');
  }
  if (q.format === 'odd_one_out' && opts.some((o) => prose(o).split(/\s+/).length > 8)) add('F7', 'odd_one_out options are short items (a term, tool, step or file type), not sentences.');
  if (q.format === 'code') {
    if (!q.code || q.code.trim().split('\n').length < 2) add('F7', 'Code question has no complete code block.');
    if (/^\s*(?:#\s*)?(?:\.\.\.|…)\s*$/m.test(q.code || '')) add('F7', 'Code contains "..." (incomplete).');
    if (/print\(/.test(q.code || '') && /#.*(prints?|output|→|=>)/i.test(q.code || '')) add('F7', 'A code comment may reveal the output.');
  }
  if (q.stem.includes('```')) add('F7', 'Put code in the code field, not inside the stem.');
  if (/\bgiven (?:code|snippet|program|function)\b|\bcode below\b|\bfollowing code\b/i.test(prose(q.stem)) && !q.code) add('B2', 'The stem refers to code that is not shown.');
  if (/\b(?:given|following|below|above|shown)\s+(?:image|diagram|screenshot|picture|figure)\b/i.test(prose(q.stem))) add('F9', 'No images: describe it in text instead.');
  if (q.format === 'match') {
    const nums = [...q.stem.matchAll(/^\s*(\d)[.)]\s+\S/gm)].length, lets = [...q.stem.matchAll(/^\s*([A-E])[.)]\s+\S/gm)].length;
    if (!(nums >= 3 && nums <= 5 && nums === lets)) add('F5', `Match question needs 3–5 numbered items and the same number of lettered items (found ${nums}/${lets}).`);
    if (opts.some((t) => !/^\d-[A-E](?:, \d-[A-E])+$/.test(t.trim()))) add('F5', 'Match options must be full mappings like "1-B, 2-A, 3-C".');
  }
  if (q.format === 'order' && opts.some((t) => !t.includes('→'))) add('F6', 'Order options must be sequences like "B → A → D → C".');

  const fields = [['stem', q.stem], ['explanation', q.explanation], ...opts.map((t, i) => [`option ${String.fromCharCode(65 + i)}`, t])];
  for (const x of wordingIssues(fields, { avoid: ctx.avoid_terms || [], expand: ctx.expand_terms || {}, stem: q.stem })) {
    if (x.level === 'E' || ctx.strict) add(x.tag, x.msg);
  }
  if (/\boption[_ ]?\d\b|\boption [a-d]\b|\bOPTION_/i.test(q.explanation || '')) add('G2', "Quote the option's text instead of 'Option 2'.");
  if ((q.explanation || '').trim().length < 60) add('G1', 'Explanation is too short to say why each option is right or wrong.');
  if ((q.outcome || '').trim().length < 25) add('D1', 'Learning outcome is missing or vague.');
  if (materialNorm) {
    const quote = normQuote(q.source_quote);
    if (quote.length < 12) add('A2', 'No source quote proving the answer.');
    else if (!materialNorm.includes(quote.slice(0, Math.min(quote.length, 140)))) add('A2', 'The source quote is not found word for word in the material (the key may be unsupported).');
  }
  if (!Array.isArray(q.wrong_option_reasons) || q.wrong_option_reasons.length !== opts.length) add('G1', 'Missing a reason for each wrong option.');
  return issues;
}

// Warnings for MCQ (shown on the card, not blocking)
export function mcqWarnings(q, ctx = {}) {
  const opts = q.options || [];
  const fields = [['stem', q.stem], ['explanation', q.explanation], ...opts.map((t, i) => [`option ${String.fromCharCode(65 + i)}`, t])];
  return wordingIssues(fields, { avoid: ctx.avoid_terms || [], expand: ctx.expand_terms || {}, stem: q.stem }).filter((x) => x.level === 'W').map((x) => `[${x.tag}] ${x.msg}`);
}

export function mcqMixIssues(formats) {
  const n = formats.length, t = mixTargets(n), c = {};
  formats.forEach((f) => (c[f] = (c[f] || 0) + 1));
  const out = [];
  const sc = c.scenario || 0;
  if (sc < t.scenarioMin || sc > t.scenarioMax) out.push(`scenario questions: ${sc} of ${n}; needs ${t.scenarioMin === t.scenarioMax ? t.scenarioMin : `${t.scenarioMin}–${t.scenarioMax}`} (15–20%).`);
  for (const [f, k] of Object.entries(c)) if (k > t.maxPerFormat) out.push(`${f}: ${k} of ${n}; at most ${t.maxPerFormat} of any one format.`);
  const kinds = Object.keys(c).length;
  if (kinds < t.minFormats) out.push(`only ${kinds} different formats; needs at least ${t.minFormats}.`);
  const nw = NEW_FORMATS.filter((f) => c[f]).length;
  if (nw < t.minNew) out.push(`newer formats used: ${nw} (${NEW_FORMATS.join(', ')}); needs at least ${t.minNew} of them.`);
  return out;
}

export function lintMcqSet(questions) {
  const notes = [];
  const n = questions.length;
  if (n >= 8) for (const p of mcqMixIssues(questions.map((q) => q.format))) notes.push({ rule: 'F10', problem: `Format mix: ${p}` });
  if (n >= 8) {
    const four = questions.filter((q) => q.options?.length === 4 && !['statement'].includes(q.format));
    const counts = [0, 0, 0, 0];
    four.forEach((q) => counts[q.answer_index]++);
    if (four.length >= 6 && Math.max(...counts) / four.length > 0.4) notes.push({ rule: 'A8', problem: `Answer positions are bunched (${counts.join('/')} across positions 1–4).` });
    const tf = questions.filter((q) => q.format === 'truefalse');
    if (tf.length >= 2 && new Set(tf.map((q) => q.answer_index)).size === 1) notes.push({ rule: 'A8', problem: 'Every True/False question has the same answer; include both True-keyed and False-keyed ones.', ids: tf.map((q) => q.id) });
    const all = questions.filter((q) => (q.options || []).includes('All of the given options'));
    if (all.length > 1) notes.push({ rule: 'E6', problem: `"All of the given options" is used ${all.length} times (max once per set).`, ids: all.map((q) => q.id) });
  }
  const words = (s) => new Set(normQ(s).split(/\W+/).filter((w) => w.length > 3));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const text = (q) => [q.stem, q.code, ...(q.options || [])].join(' ');
    const a = words(text(questions[i])), b = words(text(questions[j]));
    const inter = [...a].filter((w) => b.has(w)).length;
    if (inter / (a.size + b.size - inter || 1) > 0.6) notes.push({ rule: 'D4', problem: `Questions ${questions[i].id} and ${questions[j].id} look like near-duplicates.`, ids: [questions[i].id, questions[j].id] });
  }
  return notes;
}

export function normalizeMaterial(text) {
  return normQ(String(text || '').replace(/\[F\d+ §\d+ ¶\d+\]\s*/g, ''));
}
// ── Classroom quiz: checker tags → merged rulebook ids ─────────────────────────────
// The CQ checker keeps cq.py's tags (parity), and the app reports them with the merged
// rulebook id, the same ids the MCQ checker uses, so the critic and fixer see one rule text.
export const CQ_TAG_RULE = {
  key: 'I1', type: 'E5', 'option-count': 'E5', 'dup-option': 'E5', 'option-period': 'E5', 'correct-count': 'A1',
  length: 'E2', 'all-none': 'E6', absolutes: 'A7', hedge: 'A7', sb: 'F3', tf: 'F2', 'tf-balance': 'A8', positions: 'A8',
  match: 'F5', order: 'F6', fill: 'F4', 'code-fence': 'F7', 'code-ellipsis': 'F7', 'given-missing': 'B2',
  explanation: 'G1', 'expl-option-ref': 'G2', link: 'G2', duplicate: 'D4', source: 'A2',
  'banned-phrase': 'B3', tag: 'B3', 'avoid-term': 'B4', you: 'B5', vague: 'B7', 'stem-long': 'B8',
  grammar: 'B9', semicolon: 'B9', glyph: 'B9', expand: 'B2', 'step-name': 'B2', hype: 'H1', analogy: 'D3', secret: 'C6',
};
// "[tag] text" → {rule, problem}; the tag stays in the text so the reviewer still sees which check fired.
export function cqIssue(msg) {
  const m = String(msg).match(/^\[([\w-]+)\]\s*(.*)$/);
  if (!m) return { rule: 'lint', problem: String(msg), fix: '' };
  return { rule: CQ_TAG_RULE[m[1]] || m[1], problem: `[${m[1]}] ${m[2]}`, fix: '' };
}

// Spread the keys over A–D without touching wording: in each quiz, move the key option of
// free-position draft items until no position holds more than 40%. Approved items never move.
const FREE_POSITION = new Set(['base', 'v2', 'scenario', 'fill', 'code', 'code_fix', 'match', 'order']);
export function rebalanceCqKeys(q) {
  const moved = [];
  for (const qz of Object.keys(q.quizzes || {})) {
    const all = q.quizzes[qz].packs.flatMap((k) => k.items).filter((it) => FREE_POSITION.has(it.variant) && it.options?.length === 4 && it.options.filter((o) => o.correct).length === 1);
    const cap = Math.max(1, Math.floor(0.4 * all.length));
    const used = [0, 0, 0, 0];
    all.filter((it) => it.status === 'approved').forEach((it) => used[it.options.findIndex((o) => o.correct)]++);
    for (const it of all.filter((x) => x.status !== 'approved')) {
      const k = it.options.findIndex((o) => o.correct);
      if (used[k] < cap) { used[k]++; continue; }
      const to = used.indexOf(Math.min(...used));
      [it.options[k], it.options[to]] = [it.options[to], it.options[k]];
      if (it.wrong_option_reasons?.length === it.options.length) [it.wrong_option_reasons[k], it.wrong_option_reasons[to]] = [it.wrong_option_reasons[to], it.wrong_option_reasons[k]];
      used[to]++; moved.push(it.key);
    }
  }
  return moved;
}

// A remembered example (approved question or the "after" of a fix) that breaks a CURRENT
// wording rule must not be shown to the writer as a good example any more.
export function staleExample(e) {
  const opts = (e.options || []).map((o) => (Array.isArray(o) ? o[0] : typeof o === 'string' ? o : o?.text || ''));
  const fields = [['stem', e.stem || ''], ['explanation', e.explanation || ''], ...opts.map((t, i) => [`option ${String.fromCharCode(65 + i)}`, t])];
  return wordingIssues(fields).filter((x) => x.level === 'E' && x.tag !== 'expand').map((x) => `[${x.tag}] ${x.msg}`);
}
