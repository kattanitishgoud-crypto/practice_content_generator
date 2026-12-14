// Quiz Studio evals: every eval from the MCQ practice app, the classroom-quiz skill and the
// reference generator, plus the cases that grow from every review in this app.
//
//   node evals/run-eval.mjs                free: parity, rule coverage, lint on every case
//   node evals/run-eval.mjs --critic       + the Claude critic on the reviewer-flagged cases (uses your plan)
//   node evals/run-eval.mjs --golden 8     + the reference generator's corrupted-key test on 8 golden items
//   node evals/run-eval.mjs --critic --limit 20   cap the critic cases (cost control)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { lintMcqQuestion, lintCqItem, wordingIssues, staleExample } from '../shared/lint.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const args = process.argv.slice(2);
const useCritic = args.includes('--critic');
const goldenN = args.includes('--golden') ? Number(args[args.indexOf('--golden') + 1]) || 6 : 0;
const limit = args.includes('--limit') ? Number(args[args.indexOf('--limit') + 1]) : Infinity;
const jsonl = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []);
const summary = [];
const section = (t) => console.log(`\n━━ ${t} ━━`);

// 1. checker parity with cq.py, 2. no source rule lost
for (const [name, file] of [['Checker parity with cq.py', 'parity.mjs'], ['Rule coverage', 'rule-coverage.mjs'], ['Classroom quiz checks', 'cq-checks.mjs']]) {
  section(name);
  try { const out = execFileSync(process.execPath, [path.join(HERE, file)], { encoding: 'utf8' }).trim(); console.log(file === 'cq-checks.mjs' ? out.split('\n').filter((l) => !l.startsWith('✓')).join('\n') : out); summary.push(`${name}: OK`); }
  catch (e) { console.log(String(e.stdout || e.message)); summary.push(`${name}: FAILED`); }
}

// Case adapters
const toMcqFromTracker = (c) => {
  const stem = c.question.replace(/^\s*QUESTION_TEXT:\s*/i, '');
  const code = (stem.match(/```(?:python)?\n([\s\S]*?)```/) || [])[1] || '';
  const opts = c.options || [];
  const fmt = /statement i\b/i.test(stem) ? 'statement' : /_{3,}/.test(stem) ? 'fill' : code ? 'code' : opts.length === 2 ? 'truefalse' : 'mcq';
  return { id: c.id, format: fmt, stem: stem.replace(/```[\s\S]*?```/, '').trim(), code, options: opts, answer_index: Math.max(0, opts.findIndex((o) => c.answer && o.trim() === String(c.answer).trim())),
    outcome: 'Reviewer case from the tracker (outcome not recorded).', explanation: 'Not recorded in the tracker for this case; the eval only checks stem and option rules here.', source_quote: '', wrong_option_reasons: opts.map(() => '') };
};
const toCq = (r) => {
  const options = (r.options || []).map((o) => (Array.isArray(o) ? { text: o[0], correct: !!o[1] } : o));
  const variant = r.variant in { base: 1 } ? 'base' : r.variant;
  return { q: { avoid_terms: [], expand_terms: {} }, pack: { base_key: r.key.replace(new RegExp(`_${variant}$`), '') }, it: { key: r.key, variant, type: 'MULTIPLE_CHOICE', stem: r.stem, options, explanation: r.explanation || '' } };
};
const toMcqFromMem = (r) => ({ id: r.key, format: r.format || r.variant, stem: r.stem, code: r.code || '', options: r.options, answer_index: r.answer_index, outcome: r.outcome || 'Recorded outcome missing for this case, eval only.', explanation: r.explanation || '', source_quote: '', wrong_option_reasons: (r.options || []).map(() => '') });
const IGNORE_MCQ = new Set(['G1', 'G2', 'D1']); // explanation and outcome fields: tracker cases have none
const lintHits = (r) => {
  if (r.product === 'cq') { const { q, pack, it } = toCq(r); return lintCqItem(q, pack, 0, it).E.filter((e) => !/^\[key\]/.test(e)); }
  return lintMcqQuestion(toMcqFromMem(r), null).filter((x) => !IGNORE_MCQ.has(x.rule)).map((x) => `[${x.rule}] ${x.problem}`);
};

// 3. reviewer-flagged cases: lint (and optionally the critic) should flag them
section('Reviewer-flagged cases (should be caught)');
const tracker = JSON.parse(fs.readFileSync(path.join(HERE, 'mcq', 'tracker_cases.json'), 'utf8'));
const memRejected = jsonl(path.join(ROOT, 'data', 'memory', 'rejected-log.jsonl'));
const learned = jsonl(path.join(HERE, 'learned', 'cases.jsonl'));
const flagged = [
  ...tracker.map((c) => ({ src: 'tracker', id: c.id, kind: 'mcq-tracker', c })),
  ...memRejected.map((r, i) => ({ src: `review:${r.product}`, id: `${r.product}-${r.key}-r${r.round ?? i}`, kind: 'mem', r })),
  ...learned.map((r, i) => ({ src: `learned:${r.product}`, id: `L${i + 1}`, kind: 'mem', r })),
];
let critic = null;
if (useCritic || goldenN) {
  const { callJSON, CRITIC_MODEL } = await import('../server/claude-cli.js');
  const { system, learnedRulesText, criticPrompt, CRITIC_SCHEMA } = await import('../shared/prompts.js');
  const store = await import('../server/store.js');
  critic = async (product, item, material) => (await callJSON({
    model: CRITIC_MODEL, system: system(learnedRulesText(store.activeRules())),
    material: material || '(The session material is not available for this eval case. Judge only rules that do not need the material; for scope and answer-validity rules flag only clear problems.)',
    user: criticPrompt({ product, questions: [item], setNotes: '' }), schema: CRITIC_SCHEMA, effort: 'high',
  })).data.verdicts[0];
}
const bySrc = {};
let criticRuns = 0;
for (const f of flagged) {
  let lint;
  if (f.kind === 'mcq-tracker') {
    const q = toMcqFromTracker(f.c);
    lint = lintMcqQuestion(q, null).filter((x) => !IGNORE_MCQ.has(x.rule) && !(['E5', 'A3'].includes(x.rule) && !q.options.length)).map((x) => x.rule);
  } else lint = lintHits(f.r);
  let crit = null;
  if (critic && criticRuns < limit) {
    criticRuns++;
    try {
      const item = f.kind === 'mcq-tracker' ? toMcqFromTracker(f.c) : f.r.product === 'cq' ? { id: f.r.key, variant: f.r.variant, ...toCq(f.r).it } : toMcqFromMem(f.r);
      crit = (await critic(f.kind === 'mcq-tracker' ? 'mcq' : f.r.product, item))?.issues || [];
    } catch (e) { console.error(f.id, e.message); crit = []; }
  }
  const b = (bySrc[f.src] ||= { n: 0, lint: 0, critic: 0, criticN: 0 });
  b.n++; if (lint.length) b.lint++;
  if (crit) { b.criticN++; if (lint.length || crit.length) b.critic++; }
}
for (const [src, b] of Object.entries(bySrc)) {
  const line = `${src.padEnd(16)} ${b.n} cases · lint catches ${b.lint}${b.criticN ? ` · lint+critic catch ${b.critic}/${b.criticN}` : ''}`;
  console.log(line); summary.push(`Flagged ${line.trim()}`);
}
console.log('(Lint alone catches only mechanical problems; most remarks need the critic: run with --critic.)');

// 4. reviewer-approved questions: the checker must not raise errors on them (false positives)
section('Reviewer-approved questions (should pass the checker)');
const approved = jsonl(path.join(ROOT, 'data', 'memory', 'approved-examples.jsonl'));
const latest = new Map(); approved.forEach((e) => latest.set(`${e.product}|${e.session}|${e.key}`, e));
let fp = 0; const fpList = []; const stale = [];
for (const e of latest.values()) {
  if (staleExample(e).length) { stale.push(`${e.product} ${e.key}: ${staleExample(e).join(' | ')}`); continue; } // approved under older rules
  const hits = lintHits(e).filter((h) => !/^\[(expand|source)\]/.test(h)); // expand needs the run's terms
  if (hits.length) { fp++; fpList.push(`${e.product} ${e.key}: ${hits.join(' | ')}`); }
}
const live = latest.size - stale.length;
console.log(`${live} approved questions · ${fp} raise a checker error`);
fpList.slice(0, 15).forEach((l) => console.log('  ' + l));
if (stale.length) { console.log(`${stale.length} approved under older rules now break a wording rule; they are kept on file but no longer shown to the writer:`); stale.forEach((l) => console.log('  ' + l)); }
summary.push(`Approved: ${live - fp}/${live} pass the checker (${stale.length} older examples retired from prompts)`);

// 5. the reference generator's critic eval: flip the key → the critic must notice
if (goldenN && critic) {
  section(`Corrupted-key test on ${goldenN} golden items (reference critic_eval)`);
  const dirs = [];
  const walk = (d) => { for (const n of fs.readdirSync(d)) { const p = path.join(d, n); if (fs.statSync(p).isDirectory()) walk(p); else if (n.endsWith('_classroom_quiz.json') && p.includes('Default_new')) dirs.push(p); } };
  walk(path.join(HERE, 'golden'));
  let caught = 0, clean = 0, n = 0;
  for (const file of dirs) {
    const setDir = path.dirname(path.dirname(file));
    const rm = path.join(setDir, 'reading_material.md');
    const material = fs.existsSync(rm) ? fs.readFileSync(rm, 'utf8') : '';
    for (const x of JSON.parse(fs.readFileSync(file, 'utf8'))) {
      if (n >= goldenN) break;
      const opts = x.options.map((o) => o.content), k = x.options.findIndex((o) => o.is_correct);
      if (k < 0 || x.options.filter((o) => o.is_correct).length !== 1 || opts.length !== 4) continue;
      n++;
      const item = { id: x.question_key, variant: 'base', stem: x.question.content, options: opts.map((t, i) => ({ text: t, correct: i === k })), explanation: x.explanation_for_answer.content };
      const wrong = (k + 1) % 4;
      const bad = { ...item, options: opts.map((t, i) => ({ text: t, correct: i === wrong })) };
      const vc = await critic('cq', item, material), vb = await critic('cq', bad, material);
      if (vc?.pass) clean++;
      if (!vb?.pass) caught++;
    }
    if (n >= goldenN) break;
  }
  console.log(`corrupted keys caught: ${caught}/${n} · clean items passed: ${clean}/${n}`);
  summary.push(`Golden corrupted-key: caught ${caught}/${n}, clean passed ${clean}/${n}`);
}

section('Summary');
summary.forEach((s) => console.log('• ' + s));
void wordingIssues;
