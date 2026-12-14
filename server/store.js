// Local storage. Runs, learned rules, memory and the eval cases that grow from every review.
//   data/runs/<id>.json          one run (MCQ practice, classroom quiz, or both)
//   data/rules.json              learned rules (both products)
//   data/memory/*.jsonl          approved-examples, rejected-log, fixes
//   evals/learned/cases.jsonl    every rejected question + remark (the critic must catch these)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { staleExample } from '../shared/lint.js';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(ROOT, 'data');
const RUNS = path.join(DATA, 'runs');
const MEM = path.join(DATA, 'memory');
const RULES = path.join(DATA, 'rules.json');
const CASES = path.join(ROOT, 'evals', 'learned', 'cases.jsonl');
for (const d of [RUNS, MEM, path.dirname(CASES)]) fs.mkdirSync(d, { recursive: true });

const safeId = (id) => (/^[\w-]{6,64}$/.test(id) ? id : null);
const atomic = (f, text) => { fs.writeFileSync(f + '.tmp', text, 'utf8'); fs.renameSync(f + '.tmp', f); };

// ── runs ────────────────────────────────────────────────────────────────────────────
export function listRuns() {
  return fs.readdirSync(RUNS).filter((f) => f.endsWith('.json')).map((f) => {
    try { const r = JSON.parse(fs.readFileSync(path.join(RUNS, f), 'utf8')); return { id: r.id, title: r.title, stage: r.stage, mode: r.state?.mode || 'mcq', updated_at: r.updated_at }; }
    catch { return null; }
  }).filter(Boolean).sort((a, b) => b.updated_at.localeCompare(a.updated_at)).slice(0, 100);
}
export function getRun(id) {
  const s = safeId(id); if (!s) return null;
  const f = path.join(RUNS, `${s}.json`);
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
}
export function saveRun({ id, title, stage, state }) {
  const rid = safeId(id || '') || crypto.randomUUID();
  const row = { id: rid, title: String(title || 'Untitled').slice(0, 200), stage, state: { ...state, runId: rid }, updated_at: new Date().toISOString() };
  atomic(path.join(RUNS, `${rid}.json`), JSON.stringify(row));
  return rid;
}

// ── learned rules ───────────────────────────────────────────────────────────────────
const readRules = () => (fs.existsSync(RULES) ? JSON.parse(fs.readFileSync(RULES, 'utf8')) : []);
const writeRules = (r) => atomic(RULES, JSON.stringify(r, null, 1));
export const allRules = () => readRules();
export function activeRules() {
  // Every active rule reaches every prompt (nothing is cut), most-confirmed first.
  return readRules().filter((r) => r.active).sort((a, b) => b.hits - a.hits || a.created_at.localeCompare(b.created_at));
}
export function addRules(rows) {
  const rules = readRules();
  const saved = [], confirmed = [];
  for (const r of rows) {
    const dup = r.duplicate_of && rules.find((x) => x.id === r.duplicate_of);
    if (dup) {
      dup.hits += 1;
      if (r.rule && r.rule.length > dup.rule.length) dup.rule = r.rule;
      dup.source_remark = `${dup.source_remark}\n+ ${r.source_remark}`.slice(0, 2000);
      confirmed.push(dup);
    } else {
      const { duplicate_of, ...rest } = r; void duplicate_of;
      const row = { id: crypto.randomUUID(), hits: 1, active: true, created_at: new Date().toISOString(), scope: 'both', note: '', ...rest };
      rules.push(row); saved.push(row);
    }
  }
  writeRules(rules);
  return { saved, confirmed };
}
export function setRuleActive(id, active) {
  const rules = readRules();
  const r = rules.find((x) => x.id === id); if (r) r.active = !!active;
  writeRules(rules);
}

// ── memory ──────────────────────────────────────────────────────────────────────────
const memFile = (name) => path.join(MEM, `${name}.jsonl`);
export function readMem(name) {
  const f = memFile(name);
  return fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : [];
}
export function appendMem(name, rows) {
  if (!rows.length) return;
  const date = new Date().toISOString().slice(0, 10);
  fs.appendFileSync(memFile(name), rows.map((r) => JSON.stringify({ date, ...r })).join('\n') + '\n', 'utf8');
}
export function appendCases(rows) {
  if (!rows.length) return;
  fs.appendFileSync(CASES, rows.map((r) => JSON.stringify(r)).join('\n') + '\n', 'utf8');
}
export function readCases() {
  return fs.existsSync(CASES) ? fs.readFileSync(CASES, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : [];
}

// What goes into a prompt: approved examples for the formats in play (latest per question),
// recent fixes, and past remarks (deduplicated), newest first.
export function memoryFor({ product, formats = [], nExamples = 2, nFixes = 10, nRemarks = 80 }) {
  const latest = new Map();
  for (const e of readMem('approved-examples')) latest.set(`${e.product}|${e.session}|${e.key}`, e);
  // Examples approved under older rules that now break a wording rule are not shown to the writer.
  const ex = [...latest.values()].reverse().filter((e) => !staleExample(e).length);
  const examples = [];
  for (const f of new Set(formats)) examples.push(...ex.filter((e) => e.product === product && (e.variant === f || e.format === f)).slice(0, nExamples));
  if (!examples.length) examples.push(...ex.filter((e) => e.product === product).slice(0, 3));
  const fixes = readMem('fixes').reverse().filter((f) => !staleExample(f.after || {}).length).slice(0, nFixes);
  const seen = new Set();
  const remarks = readMem('rejected-log').reverse().filter((r) => {
    const k = String(r.remark || '').trim().toLowerCase();
    if (!k || seen.has(k)) return false; seen.add(k); return true;
  }).slice(0, nRemarks).map((r) => ({ remark: r.remark, stem: r.stem || '' }));
  return { examples, fixes, remarks };
}

export function memoryStats() {
  return {
    approved: readMem('approved-examples').length, rejected: readMem('rejected-log').length, fixes: readMem('fixes').length,
    rules: readRules().length, cases: readCases().length,
  };
}
