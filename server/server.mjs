// Quiz Studio: MCQ practice + Classroom Quiz A/B from the same session files.
// Every step runs through Claude Code on this computer (`claude -p`, no API key).
//   Start:  node server/server.mjs   → http://localhost:5180
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { callJSON, WRITER_MODEL, CRITIC_MODEL } from './claude-cli.js';
import * as store from './store.js';
import { exportCq } from './export.js';
import { RULES } from '../shared/rulebook.js';
import { mcqMixIssues } from '../shared/lint.js';
import {
  system, learnedRulesText, memoryText, planPrompt, generatePrompt, cqPlanPrompt, cqPackPrompt, criticPrompt, fixPrompt, distillPrompt, gamePrompt,
  PLAN_SCHEMA, QUESTIONS_SCHEMA, CQ_PLAN_SCHEMA, CQ_ITEMS_SCHEMA, CRITIC_SCHEMA, RULE_SCHEMA, GAME_SCHEMA,
} from '../shared/prompts.js';

const PORT = Number(process.env.PORT) || 5180;
const STATIC = { '/shared/': path.join(store.ROOT, 'shared'), '/': path.join(store.ROOT, 'public') };
const bad = (msg, status = 400) => Object.assign(new Error(msg), { status });
// System prompt = role + rulebook + every learned rule (stable across a run, so the prompt cache works).
const sys = () => system(learnedRulesText(store.activeRules()));
// The memory block goes after the material, per call (it depends on the formats being written).
const mem = (product, formats) => memoryText(store.memoryFor({ product, formats }));
const needMaterial = (m) => { if (!m || m.length < 200) throw bad('The material is empty or too short.'); };

const routes = {
  'GET ping': async () => ({ ok: true, local: true, writer: WRITER_MODEL, critic: CRITIC_MODEL, memory: store.memoryStats() }),

  // ── MCQ practice ──────────────────────────────────────────────────────────────────
  'POST plan': async ({ material, requested, fixedCount }) => {
    needMaterial(material);
    const ask = (mixFix = '') => callJSON({ model: WRITER_MODEL, system: sys(), material, schema: PLAN_SCHEMA,
      user: mem('mcq', []) + '\n\n' + planPrompt({ requested: Number(requested) || 20, fixedCount: Number(fixedCount) || 0, mixFix }) });
    let { data, usage } = await ask();
    // the format mix is checked in code; one automatic re-plan if the model missed it
    const issues = mcqMixIssues((data.outcomes || []).map((o) => o.format));
    if (issues.length) {
      const again = await ask(issues.join(' '));
      const left = mcqMixIssues((again.data.outcomes || []).map((o) => o.format));
      if (left.length <= issues.length) { data = again.data; }
      const sum = (k) => (usage?.[k] || 0) + (again.usage?.[k] || 0);
      usage = { ...again.usage, input: sum('input'), output: sum('output'), cache_read: sum('cache_read'), cache_write: sum('cache_write'), cost_usd: sum('cost_usd'), seconds: sum('seconds') };
    }
    return { plan: data, usage };
  },
  'POST generate': async ({ material, outcomes, existingStems = [], answerSlots = [] }) => {
    if (!Array.isArray(outcomes) || !outcomes.length) throw bad('No outcomes given.');
    const { data, usage } = await callJSON({ model: WRITER_MODEL, system: sys(), material, schema: QUESTIONS_SCHEMA,
      user: mem('mcq', outcomes.map((o) => o.format)) + '\n\n' + generatePrompt({ outcomes, existingStems, answerSlots }) });
    return { questions: data.questions, usage };
  },

  // ── Classroom Quiz ────────────────────────────────────────────────────────────────
  'POST cq/plan': async ({ material, perQuiz, fixed, sectionStats }) => {
    needMaterial(material);
    const { data, usage } = await callJSON({ model: WRITER_MODEL, system: sys(), material, schema: CQ_PLAN_SCHEMA,
      user: mem('cq', []) + '\n\n' + cqPlanPrompt({ perQuiz: Number(perQuiz) || 5, fixed: Number(fixed) || 0, sectionStats: sectionStats || '' }) });
    return { plan: data, usage };
  },
  'POST cq/pack': async ({ material, pack, quizLetter, siblings = [], existingStems = [], positions = [] }) => {
    if (!pack) throw bad('No pack given.');
    const { data, usage } = await callJSON({ model: WRITER_MODEL, system: sys(), material, schema: CQ_ITEMS_SCHEMA,
      user: mem('cq', ['base', ...pack.variant_plan]) + '\n\n' + cqPackPrompt({ pack, quizLetter, siblings, existingStems, positions }) });
    return { items: data.items, usage };
  },

  // ── both products ─────────────────────────────────────────────────────────────────
  'POST critic': async ({ product = 'mcq', material, questions, setNotes = '' }) => {
    const formats = questions.map((q) => q.variant || q.format);
    const { data, usage } = await callJSON({ model: CRITIC_MODEL, system: sys(), material, schema: CRITIC_SCHEMA,
      user: mem(product, formats) + '\n\n' + criticPrompt({ product, questions, setNotes }) });
    return { verdicts: data.verdicts, usage };
  },
  'POST fix': async ({ product = 'mcq', material, question, issues = [], remark = '', existingStems = [], context = '' }) => {
    if (!question) throw bad('No question given.');
    const { data, usage } = await callJSON({ model: WRITER_MODEL, system: sys(), material, schema: product === 'cq' ? CQ_ITEMS_SCHEMA : QUESTIONS_SCHEMA,
      user: mem(product, [question.variant || question.format]) + '\n\n' + fixPrompt({ product, question, issues, remark, existingStems, context }) });
    const q = product === 'cq' ? data.items[0] : data.questions[0];
    if (!q) throw bad('No question came back. Retry.', 502);
    if (product !== 'cq') q.id = question.id;
    return { question: q, usage };
  },

  // Learning from a review round: memory, eval cases, and learned rules (both products).
  'POST learn': async ({ approved = [], rejected = [], fixes = [], runId = null }) => {
    store.appendMem('approved-examples', approved);
    store.appendMem('rejected-log', rejected);
    store.appendMem('fixes', fixes);
    store.appendCases(rejected.map((r) => ({ ...r, run_id: runId, expect: 'flag', added: new Date().toISOString() })));
    const useful = rejected.filter((r) => r.remark && r.remark.trim().length > 3);
    let saved = [], confirmed = [], usage = null;
    if (useful.length) {
      const existing = store.allRules().filter((r) => r.active).map((r) => ({ id: r.id, rule: r.rule }));
      const res = await callJSON({ model: CRITIC_MODEL, system: 'You turn editorial remarks on quiz questions into short, general rules for writing future questions.',
        schema: RULE_SCHEMA, effort: 'medium', user: distillPrompt({ remarks: useful, existing }) });
      usage = res.usage;
      const rows = res.data.rules.map((r) => ({ r, src: useful[r.remark_number - 1] })).filter(({ r, src }) => r.general && src)
        .map(({ r, src }) => ({ rule: r.rule.trim(), source_remark: src.remark.trim(), run_id: runId, product: src.product, duplicate_of: r.duplicate_of || '' }));
      ({ saved, confirmed } = store.addRules(rows));
    }
    return { saved, confirmed, memory: store.memoryStats(), usage };
  },

  'GET rules': async () => ({ base: RULES.map(([id, text, from]) => ({ id, text, from })), learned: store.allRules() }),
  'POST rules': async ({ id, active }) => { store.setRuleActive(id, active); return { ok: true }; },
  'GET memory': async () => store.memoryStats(),

  'GET runs': async (q) => {
    if (q.get('id')) { const run = store.getRun(q.get('id')); if (!run) throw bad('Run not found.', 404); return { run }; }
    return { runs: store.listRuns() };
  },
  'POST runs': async (b) => ({ id: store.saveRun(b) }),

  'POST cq/export': async ({ quiz, force = false }) => exportCq(quiz, { force }),

  'POST game': async ({ questions, title = 'Session' }) => {
    if (!Array.isArray(questions) || !questions.length) throw bad('No locked questions.');
    const { data, usage } = await callJSON({ model: WRITER_MODEL, system: 'You design short, warm game stories for learning games. Plain human lines, no hype, no emojis in dialogue.',
      schema: GAME_SCHEMA, effort: 'medium', user: gamePrompt({ questions, title }) });
    return { game: data, usage };
  },
};

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json' };

http.createServer(async (req, res) => {
  const u = new URL(req.url, `http://localhost:${PORT}`);
  if (u.pathname.startsWith('/api/')) {
    const send = (status, obj) => { res.writeHead(status, { 'content-type': 'application/json' }); res.end(JSON.stringify(obj)); };
    const host = (req.headers.host || '').split(':')[0];
    if (!['localhost', '127.0.0.1'].includes(host)) return send(403, { error: 'Local use only.' });
    const fn = routes[`${req.method} ${u.pathname.slice(5)}`];
    if (!fn) return send(404, { error: 'No such route.' });
    try {
      let payload = u.searchParams;
      if (req.method === 'POST') { let raw = ''; for await (const c of req) raw += c; payload = raw ? JSON.parse(raw) : {}; }
      const t = Date.now();
      const out = await fn(payload);
      console.log(`${req.method} ${u.pathname} ${((Date.now() - t) / 1000).toFixed(1)}s`);
      send(200, out);
    } catch (e) {
      console.error(`${req.method} ${u.pathname} failed:`, e.message);
      send(e.status || 500, { error: e.message || 'Server error', details: e.details });
    }
    return;
  }
  const prefix = u.pathname.startsWith('/shared/') ? '/shared/' : '/';
  const base = STATIC[prefix];
  const rel = decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname.slice(prefix.length - 1));
  const file = path.join(base, rel);
  if (!file.startsWith(base) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end('Not found'); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
  fs.createReadStream(file).pipe(res);
}).on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    console.log(`Quiz Studio is already running (port ${PORT} is in use). Open http://localhost:${PORT}, or close the other window first.`);
    process.exit(1);
  }
  throw e;
}).listen(PORT, '127.0.0.1', () => console.log(`Quiz Studio → http://localhost:${PORT}  (writer: ${WRITER_MODEL}, critic: ${CRITIC_MODEL})`));
