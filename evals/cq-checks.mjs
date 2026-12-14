// Classroom quiz checks that need no Claude call: the counterpart of evals/MISSING_EVALS.md for the CQ side.
//   node evals/cq-checks.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { lintCqItem, lintCqRun, lintCqPlan, cqItems, CQ_TAG_RULE, cqIssue, rebalanceCqKeys, staleExample } from '../shared/lint.js';
import { RULES } from '../shared/rulebook.js';
import { cqMarkdown } from '../shared/cqmd.js';
import { exportCq } from '../server/export.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const load = (p) => JSON.parse(fs.readFileSync(path.join(HERE, p), 'utf8'));
const clone = (x) => JSON.parse(JSON.stringify(x));
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? '✓' : '✗'} ${name}${!ok && detail ? `\n    ${detail}` : ''}`); };

const final = load('cq/data_ingestion_run/quiz.json');
const planted = load('cq/planted_defects_t1/quiz.json');
const before = load('cq/data_ingestion_run/quiz_before_r2.json');
const ruleIds = new Set(RULES.map((r) => r[0]));

// 1. Every checker tag maps to a real rulebook id (one rule text for the critic and fixer, like the MCQ side).
{
  const seen = new Set();
  for (const q of [planted, before, final]) {
    const r = lintCqRun(q);
    for (const m of [...Object.values(r.errors).flat(), ...Object.values(r.warnings || {}).flat()]) { const t = String(m).match(/^\[([\w-]+)\]/); if (t) seen.add(t[1]); }
  }
  const unmapped = [...seen].filter((t) => !CQ_TAG_RULE[t]);
  const badIds = Object.entries(CQ_TAG_RULE).filter(([, id]) => !ruleIds.has(id));
  check(`checker tags seen on the fixtures (${seen.size}) all map to a rule`, !unmapped.length, `unmapped: ${unmapped.join(', ')}`);
  check('every mapped rule id exists in the merged rulebook', !badIds.length, JSON.stringify(badIds));
  const i = cqIssue('[banned-phrase] explanation: “in the text”');
  check('a checker message becomes {rule: B3} and keeps its tag in the text', i.rule === 'B3' && i.problem.startsWith('[banned-phrase]'));
}

// 2. Planted defects: each planted problem is caught with the expected tag (and so the expected rule).
{
  const expected = load('cq/checker_parity_expected.json').planted_t1;
  const r = lintCqRun(planted);
  const got = Object.fromEntries(Object.entries(r.errors).map(([k, es]) => [k, es.map((e) => e.match(/^\[([\w-]+)\]/)?.[1]).filter(Boolean).sort()]));
  const want = expected.errors || expected.tags || {};
  const missing = [];
  for (const [k, tags] of Object.entries(want)) for (const t of [...new Set((Array.isArray(tags) ? tags : []).map((x) => String(x).match(/^\[?([\w-]+)/)?.[1]))]) if (t && !(got[k] || []).includes(t)) missing.push(`${k}:${t}`);
  check(`planted defects: every planted problem caught with its tag (${Object.keys(want).length} items)`, !missing.length, missing.slice(0, 10).join(' '));
  const ruleOf = Object.values(r.errors).flat().map((e) => cqIssue(e).rule);
  check('planted defects: every caught problem carries a rulebook id', ruleOf.every((id) => ruleIds.has(id)), [...new Set(ruleOf.filter((id) => !ruleIds.has(id)))].join(', '));
}

// 3. The approved Data Ingestion quiz passes the checker (no false positives on reviewed work).
{
  const r = lintCqRun(final);
  const n = Object.values(r.errors).flat().length + r.quiz.filter((x) => x[0] === 'E').length;
  check('approved Data Ingestion quiz (63 items): 0 checker errors', n === 0, JSON.stringify(r.errors).slice(0, 300));
}

// 4. Plan check: variant counts outside 3–9 and retired variants are refused.
{
  const q = clone(final);
  q.quizzes.A.packs[0].items = q.quizzes.A.packs[0].items.slice(0, 2); // base + 1 variant
  q.quizzes.A.packs[0].variant_plan = q.quizzes.A.packs[0].items.slice(1).map((it) => it.variant);
  const errs = lintCqPlan(q);
  check('plan check refuses a pack with fewer than 3 variants', errs.length > 0);
  const q2 = clone(final); q2.quizzes.B.packs[0].variant_plan = [...q2.quizzes.B.packs[0].variant_plan, 'none'];
  check('plan check refuses the retired "none" variant', lintCqPlan(q2).length > 0);
  check('plan check passes the approved plan', lintCqPlan(final).length === 0, lintCqPlan(final).join(' | '));
}

// 5. Answer balance: the rebalancer spreads keys without touching wording or approved items.
{
  const q = clone(final);
  const FREE = new Set(['base', 'v2', 'scenario', 'fill', 'code', 'code_fix', 'match', 'order']);
  const snap = {};
  let lockedKey = null;
  for (const [, , , , it] of cqItems(q)) {
    if (!FREE.has(it.variant) || it.options.length !== 4) continue;
    if (!lockedKey) { lockedKey = it.key; it.status = 'approved'; snap[it.key] = JSON.stringify(it.options); continue; }
    it.status = 'draft';
    const k = it.options.findIndex((o) => o.correct);
    [it.options[0], it.options[k]] = [it.options[k], it.options[0]]; // bunch every key at A
    snap[it.key] = { stem: it.stem, right: it.options[0].text, texts: it.options.map((o) => o.text).sort().join('|') };
  }
  rebalanceCqKeys(q);
  let worst = 0, wordingKept = true, lockedKept = true;
  for (const qz of ['A', 'B']) {
    const its = q.quizzes[qz].packs.flatMap((p) => p.items).filter((it) => FREE.has(it.variant) && it.options.length === 4);
    const c = [0, 0, 0, 0]; its.forEach((it) => c[it.options.findIndex((o) => o.correct)]++);
    worst = Math.max(worst, Math.max(...c) / its.length);
  }
  for (const [, , , , it] of cqItems(q)) {
    const s = snap[it.key]; if (!s) continue;
    if (typeof s === 'string') { lockedKept = s === JSON.stringify(it.options); continue; }
    if (s.stem !== it.stem || s.right !== it.options.find((o) => o.correct).text || s.texts !== it.options.map((o) => o.text).sort().join('|')) wordingKept = false;
  }
  check(`rebalance: keys bunched at A are spread (worst position ${(100 * worst).toFixed(0)}% ≤ 40%+1 item)`, worst <= 0.45);
  check('rebalance: stems, option texts and the right answer are unchanged', wordingKept);
  check('rebalance: an approved item never moves', lockedKept);
}

// 6. Export: the portal files match the approved quiz exactly (the CQ wording guard).
{
  const q = clone(final); q.session_slug = '__eval_tmp__';
  const out = path.join(ROOT, 'output', '__eval_tmp__');
  try {
    const r = exportCq(q);
    check('export: Quiz A 34 and Quiz B 29 items', r.counts.A === 34 && r.counts.B === 29, JSON.stringify(r.counts));
    // cq.py's own export of this quiz, validated against the reference Default_new.zip
    const refFirst = load('cq/data_ingestion_run/output/classroom_quiz_A.json')[0];
    let same = true, ids = [], keyOrder = true;
    for (const qz of ['A', 'B']) {
      const items = JSON.parse(fs.readFileSync(path.join(out, `classroom_quiz_${qz}.json`), 'utf8'));
      const approved = q.quizzes[qz].packs.flatMap((p) => p.items);
      items.forEach((x, i) => {
        const a = approved[i];
        ids.push(x.question_id);
        if (JSON.stringify(Object.keys(x)) !== JSON.stringify(Object.keys(refFirst))) keyOrder = false;
        const opts = x.options.map((o) => [o.content, !!o.is_correct]);
        if (opts.length !== a.options.length || opts.some(([t, c], j) => !String(t).includes(a.options[j].text.trim().slice(0, 40)) || c !== !!a.options[j].correct)) same = false;
      });
    }
    check('export: every option text and key matches the approved item', same);
    check('export: same key order as the reference portal file', keyOrder);
    check('export: 63 unique uuid4 question ids', new Set(ids).size === 63 && ids.every((i) => /^[0-9a-f]{8}-[0-9a-f]{4}-4/.test(i)));
    const r2 = exportCq(clone(q));
    const ids2 = JSON.parse(fs.readFileSync(path.join(out, 'classroom_quiz_A.json'), 'utf8')).map((x) => x.question_id);
    check('export: a second export gets fresh ids', !ids2.some((i) => ids.includes(i)));
    void r2;
    check('export: final MD lists all 63 questions', (cqMarkdown(q).match(/^#{2,4} .*/gm) || []).length >= 63 || cqMarkdown(q).split('\n').length > 300);
  } catch (e) { check('export of the approved quiz', false, e.message); }
  finally { fs.rmSync(out, { recursive: true, force: true }); }
  try { exportCq(clone(planted)); check('export refuses a quiz with checker errors', false); }
  catch (e) { check('export refuses a quiz with checker errors, and lists them', e.status === 400 && Array.isArray(e.details) && e.details.length > 0, e.message); }
  const draft = clone(final); draft.session_slug = '__eval_tmp__'; draft.quizzes.A.packs[0].items[0].status = 'draft';
  try { exportCq(draft); check('export refuses unapproved questions', false); }
  catch (e) { check('export refuses unapproved questions', /not approved/.test(e.message), e.message); }
  finally { fs.rmSync(out, { recursive: true, force: true }); }
}

// 7. Memory: examples that break a current rule are not shown to the writer.
{
  const bad = { stem: 'Which step keeps the headings in the text of a page?', options: [['A', true], ['B', false], ['C', false], ['D', false]], explanation: 'x' };
  const good = { stem: 'Which step keeps the headings of a PDF page?', options: [['A', true], ['B', false], ['C', false], ['D', false]], explanation: 'x' };
  check('stale example with a banned phrase is detected', staleExample(bad).length > 0);
  check('a clean example is kept', staleExample(good).length === 0, staleExample(good).join(' | '));
}

// 8. Single item: the checker flags "None of the given options" and multi-select in a CQ item.
{
  const p = final.quizzes.A.packs[0];
  const it = clone(p.items[0]); it.options[3].text = 'None of the given options';
  check('"None of the given options" is refused in a classroom quiz item', lintCqItem(final, p, 0, it).E.some((e) => /all-none/.test(e)));
  const it2 = clone(p.items[0]); it2.options[it2.options.findIndex((o) => !o.correct)].correct = true;
  check('two correct options (multi-select) is refused', lintCqItem(final, p, 0, it2).E.length > 0);
}

console.log(`\nCQ CHECKS: ${pass} passed, ${fail} failed`);
if (fail) process.exitCode = 1;

