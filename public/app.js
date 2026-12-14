import { parseFile, buildMaterial, sectionStats } from './lib/parse.js';
import { checkCode } from './lib/pycheck.js';
import { reviewMD, finalMD } from './lib/md.js';
import { mcqMixIssues } from '/shared/lint.js';
import { lintMcqQuestion, lintMcqSet, mcqWarnings, lintCqItem, lintCqRun, lintCqPlan, normalizeMaterial, VARIANTS, cqItems, cqIssue, rebalanceCqKeys } from '/shared/lint.js';
import { cqMarkdown } from '/shared/cqmd.js';

// ── helpers ─────────────────────────────────────────────────────────────────────────
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Markdown-lite: fenced code, inline code, line breaks.
const md = (s) => String(s ?? '').split(/(```[a-zA-Z]*\n[\s\S]*?```)/g).map((part) => {
  const m = part.match(/^```[a-zA-Z]*\n([\s\S]*?)```$/);
  return m ? `<pre class="code">${esc(m[1].replace(/\n$/, ''))}</pre>` : esc(part).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\\_/g, '_').replace(/\n/g, '<br>');
}).join('');
const L4 = ['A', 'B', 'C', 'D'];
const untag = (s) => String(s ?? '').replace(/\s*\[F\d+[^\]]*\]/g, '').trim();
const BATCH = 4;
const MAX_FIX_ROUNDS = 2;
const PRICE = { in: 2, out: 10, cr: 0.1, cw: 2.5 };
const POSITIONED = new Set(['base', 'v2', 'scenario', 'fill', 'code', 'code_fix', 'match', 'order']);
// MCQ practice sets are always 15, 20, 25 or 30 questions.
const mcqCount = (n) => Math.min(30, Math.max(15, Math.round((Number(n) || 20) / 5) * 5));
const MODES = { mcq: 'MCQ Practice', cq: 'Classroom Quiz', both: 'MCQ Practice + Classroom Quiz (older run)' };

let S = fresh();
let materialNorm = '';
let MEMORY = null;

function fresh() {
  return {
    runId: null, title: '', mode: 'both', files: [], material: '', stats: '', requested: 20, perQuiz: 5,
    mcq: { plan: null, questions: [], status: {}, review: {}, round: 1, locked: false, lockedQuestions: null, game: null },
    cq: { plan: null, quiz: null, status: {}, review: {}, exported: null },
    usage: { input: 0, output: 0, cache_read: 0, cache_write: 0, reported: 0 }, stage: 'upload', log: [], tab: null,
  };
}
const want = (p) => S.mode === p || S.mode === 'both';

// ── API ─────────────────────────────────────────────────────────────────────────────
async function api(path, payload, method = 'POST') {
  const res = await fetch(`/api/${path}`, { method, headers: { 'content-type': 'application/json' }, body: method === 'POST' ? JSON.stringify(payload) : undefined });
  let data = {};
  try { data = await res.json(); } catch { /* empty */ }
  if (!res.ok) throw Object.assign(new Error(data.error || `Request failed (${res.status})`), { details: data.details });
  if (data.usage) addUsage(data.usage);
  return data;
}
function addUsage(u) {
  for (const k of ['input', 'output', 'cache_read', 'cache_write']) S.usage[k] += u[k] || 0;
  S.usage.reported += u.cost_usd || 0;
  renderCost();
}
function renderCost() {
  const u = S.usage;
  const c = u.reported || (u.input * PRICE.in + u.output * PRICE.out + u.cache_read * PRICE.cr + u.cache_write * PRICE.cw) / 1e6;
  $('#cost').textContent = `≈ $${c.toFixed(2)} this run`;
  $('#cost').title = 'List-price equivalent reported by Claude Code; it counts against your Claude plan, not an API bill.';
}
function renderMemory() {
  if (MEMORY) $('#memory').textContent = `Learned so far: ${MEMORY.rules} rules · ${MEMORY.approved} approved examples · ${MEMORY.fixes} fixes · ${MEMORY.cases} eval cases`;
}

let saveTimer = null;
function save(now = false) {
  clearTimeout(saveTimer);
  const go = async () => {
    try { const { id } = await api('runs', { id: S.runId, title: S.title, stage: S.stage, state: S }); S.runId = id; localStorage.setItem('qs-open-run', id); $('#saved').textContent = 'Saved'; }
    catch (e) { localStorage.setItem('qs-last', JSON.stringify(S)); $('#saved').textContent = 'Saved in this browser only'; console.warn(e); }
  };
  if (now) return go();
  saveTimer = setTimeout(go, 800);
}
function log(msg) {
  S.log.push(msg);
  const el = $('#log');
  if (el) { el.insertAdjacentHTML('beforeend', `<div>${esc(msg)}</div>`); el.scrollTop = el.scrollHeight; }
}
function busy(title, sub = '') {
  $('#app').innerHTML = `<section class="card center"><div class="spinner"></div><h3>${esc(title)}</h3><p class="muted">${esc(sub)}</p><div id="log" class="log tall"></div></section>`;
}
function fail(e, retry) {
  $('#app').insertAdjacentHTML('beforeend', `<section class="card"><p class="err">${esc(e.message)}</p><button class="primary" id="retry">Retry</button> <button id="homeBtn">Home</button></section>`);
  $('#retry').onclick = retry; $('#homeBtn').onclick = home;
}

// ── steps bar ───────────────────────────────────────────────────────────────────────
const STEPS = [['upload', 'Upload'], ['plan', 'Plan'], ['generate', 'Write + check'], ['review', 'Review'], ['done', 'Export']];
function steps() {
  const idx = STEPS.findIndex(([k]) => k === (S.stage === 'game' ? 'done' : S.stage));
  $('#steps').innerHTML = STEPS.map(([k, t], i) => `<li class="${i < idx ? 'done' : i === idx ? 'now' : ''}"><span>${i + 1}</span>${t}</li>`).join('');
}

// ── home ────────────────────────────────────────────────────────────────────────────
// Two separate generators, one tab each. Rules, learned rules, memory and evals are shared.
let PRODUCT = localStorage.getItem('qs-product') === 'cq' ? 'cq' : 'mcq';
const PRODUCTS = {
  mcq: ['MCQ Practice', 'A practice set of 15, 20, 25 or 30 questions, played as a game. Formats mix freely: concept, code, fill, statements, true/false, match, order.'],
  cq: ['Classroom Quiz', 'Quiz A and Quiz B, split at the middle of the content. Each base question gets 3–9 variants. Exported as the portal JSON zip.'],
};
function productTabs() {
  $('#productTabs').innerHTML = Object.entries(PRODUCTS).map(([k, [t]]) => `<button data-product="${k}" class="${k === PRODUCT ? 'on' : ''}">${t}</button>`).join('');
  document.querySelectorAll('[data-product]').forEach((b) => (b.onclick = () => {
    if (b.dataset.product === PRODUCT && S.stage === 'upload') return;
    if (S.stage === 'generate' && !window.confirm('Questions are still being written for this run. Leave it? Progress is saved and you can resume it from Earlier runs.')) return;
    PRODUCT = b.dataset.product; localStorage.setItem('qs-product', PRODUCT);
    if (S.runId) save(true);
    home();
  }));
}

async function home() {
  localStorage.removeItem('qs-open-run');
  S = fresh(); S.mode = PRODUCT; steps(); renderCost(); productTabs();
  const [name, desc] = PRODUCTS[PRODUCT];
  $('#app').innerHTML = `
  <section class="card">
    <h2>New ${name}</h2>
    <p class="muted">${desc}</p>
    <p class="muted">Drop one or more session files (HTML, PDF or MD). The whole material is read and you approve a plan before anything is written.</p>
    <label class="drop" id="drop"><input id="files" type="file" multiple accept=".html,.htm,.pdf,.md,.markdown,.txt" hidden>
      <strong>Drop files here</strong><span>or click to choose</span></label>
    <ul id="fileList" class="files"></ul>
    <div class="row">
      <label>Session title <input id="title" placeholder="e.g. Data Ingestion"></label>
      ${PRODUCT === 'mcq'
        ? `<label>Number of questions <select id="req">${[15, 20, 25, 30].map((n) => `<option ${n === 20 ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`
        : '<label>Base questions per quiz <input id="pq" type="number" min="2" max="15" value="5"></label>'}
    </div>
    <div class="row end"><button id="analyse" class="primary" disabled>Read the material and plan</button></div>
    <p class="err" id="upErr"></p>
  </section>
  <section class="card"><h3>Earlier ${name} runs</h3><div id="runs" class="muted">Loading…</div></section>`;
  let parsed = [];
  const add = async (list) => {
    $('#upErr').textContent = '';
    for (const f of list) {
      try { const p = await parseFile(f); parsed.push({ ...p, chars: p.sections.reduce((a, s) => a + s.paras.join(' ').length, 0) }); }
      catch (e) { $('#upErr').textContent = e.message; }
    }
    $('#fileList').innerHTML = parsed.map((p, i) => `<li><b>F${i + 1}</b> ${esc(p.name)} <span class="muted">· ${p.sections.length} sections · ${(p.chars / 1000).toFixed(1)}k chars</span> <button class="link" data-rm="${i}">remove</button></li>`).join('');
    $('#fileList').querySelectorAll('[data-rm]').forEach((b) => (b.onclick = (ev) => { ev.preventDefault(); parsed.splice(+b.dataset.rm, 1); add([]); }));
    if (!$('#title').value && parsed[0]) $('#title').value = parsed[0].name.replace(/\.(html?|pdf|md|markdown|txt)$/i, '').replace(/[_-]+/g, ' ').replace(/\s*\(.*?\)\s*/g, ' ').trim();
    $('#analyse').disabled = !parsed.length;
  };
  $('#files').onchange = (e) => add(e.target.files);
  const drop = $('#drop');
  drop.ondragover = (e) => { e.preventDefault(); drop.classList.add('over'); };
  drop.ondragleave = () => drop.classList.remove('over');
  drop.ondrop = (e) => { e.preventDefault(); drop.classList.remove('over'); add(e.dataTransfer.files); };
  $('#analyse').onclick = async () => {
    S.mode = PRODUCT;
    S.title = $('#title').value.trim() || 'Untitled session';
    if ($('#req')) S.requested = mcqCount($('#req').value);
    if ($('#pq')) S.perQuiz = Math.max(2, Math.min(15, parseInt($('#pq').value, 10) || 5));
    S.files = parsed.map((p) => ({ name: p.name, sections: p.sections.length, chars: p.chars }));
    S.material = buildMaterial(parsed);
    S.stats = sectionStats(parsed);
    materialNorm = normalizeMaterial(S.material);
    await runPlans();
  };
  try {
    const runs = (await api('runs', null, 'GET')).runs.filter((r) => r.mode === PRODUCT || (r.mode === 'both'));
    $('#runs').innerHTML = runs.length
      ? `<ul class="runs">${runs.map((r) => `<li><button class="link" data-run="${r.id}">${esc(r.title)}</button> <span class="muted">· ${esc(MODES[r.mode] || r.mode)} · ${esc(r.stage)} · ${new Date(r.updated_at).toLocaleString()}</span></li>`).join('')}</ul>`
      : 'No runs yet.';
    $('#runs').querySelectorAll('[data-run]').forEach((b) => (b.onclick = () => resume(b.dataset.run)));
  } catch (e) { $('#runs').textContent = `Could not load saved runs (${e.message}).`; }
}

async function resume(id) {
  const { run } = await api(`runs?id=${encodeURIComponent(id)}`, null, 'GET');
  const st = run.state;
  // Runs saved by the old MCQ app keep the MCQ fields at the top level.
  if (!st.mcq) {
    const qs = (st.questions || []).map((q) => ({ ...q, status: q.status || (st.review?.[q.id]?.ok && st.stage === 'game' ? 'approved' : 'draft') }));
    S = { ...fresh(), title: run.title, files: st.files || [], material: st.material || '', requested: st.requested || 20, usage: { ...fresh().usage, ...(st.usage || {}) }, mode: 'mcq',
      stage: st.stage === 'count' ? 'plan' : st.stage, mcq: { plan: st.plan, questions: qs, status: st.status || {}, review: st.review || {}, round: st.round || 1, locked: st.locked, lockedQuestions: st.lockedQuestions, game: st.game } };
  } else S = { ...fresh(), ...st };
  S.runId = run.id;
  localStorage.setItem('qs-open-run', run.id);
  if (S.mode !== 'both') { PRODUCT = S.mode; localStorage.setItem('qs-product', PRODUCT); }
  productTabs();
  materialNorm = normalizeMaterial(S.material || '');
  renderCost();
  ({ plan: renderPlan, generate: () => renderGenerate(true), review: renderReview, game: renderGame, done: renderReview }[S.stage] || home)();
}

// ── plan ────────────────────────────────────────────────────────────────────────────
async function runPlans({ mcqFixed = 0, cqFixed = 0, only = null } = {}) {
  S.stage = 'plan'; steps();
  busy('Reading every file…', `Mapping topics and planning: ${MODES[S.mode]}. This takes a minute or two.`);
  try {
    const run = S; // results belong to the run that asked for them, even if the screen changed meanwhile
    const jobs = [];
    if (want('mcq') && only !== 'cq') jobs.push(api('plan', { material: run.material, requested: run.requested, fixedCount: mcqFixed }).then(({ plan }) => { run.mcq.plan = plan; log('MCQ practice plan ready.'); }));
    if (want('cq') && only !== 'mcq') jobs.push(api('cq/plan', { material: run.material, perQuiz: run.perQuiz, fixed: cqFixed, sectionStats: run.stats }).then(({ plan }) => { run.cq.plan = plan; run.cq.quiz = quizFromPlan(plan, run); log('Classroom quiz plan ready.'); }));
    await Promise.all(jobs);
    if (S !== run) { S = run; }
    save(); renderPlan();
  } catch (e) { fail(e, () => runPlans({ mcqFixed, cqFixed, only })); }
}

function quizFromPlan(p, run = S) {
  const quizzes = {};
  for (const z of p.quizzes) {
    quizzes[z.quiz] = { title: `Classroom Quiz ${z.quiz}`, sections: z.sections, topics: z.topics,
      packs: z.packs.map((k) => ({ ...k, toughness: 'EASY', variant_reasons: Object.fromEntries((k.variant_reasons || []).map((r) => [r.variant, r.reason])), items: [] })) };
  }
  return { session: run.title || p.session, session_slug: (p.session_slug || run.title).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, ''),
    files: run.files.map((f) => f.name), avoid_terms: p.avoid_terms, expand_terms: Object.fromEntries((p.expand_terms || []).map((x) => [x.abbr, x.full])),
    skip_sections: p.skip_sections, round: 1, quizzes };
}

function renderPlan() {
  S.stage = 'plan'; steps();
  const parts = [];
  if (want('mcq') && S.mcq.plan) {
    const p = S.mcq.plan;
    const verdict = { ok: `${S.requested} questions fits this material.`, increase: `Add questions: ${p.recommended_count} instead of ${S.requested}.`, decrease: `Fewer questions: ${p.recommended_count} instead of ${S.requested}.` }[p.verdict];
    parts.push(`<section class="card"><h2>MCQ practice plan</h2>
      <div class="verdict ${p.verdict}"><strong>${esc(verdict)}</strong><p>${esc(p.reasoning)}</p><p class="muted">${p.testable_point_count} testable points across ${p.topics.filter((t) => t.testable).length} topics.</p></div>
      <h3>Topics</h3><ul class="topics">${p.topics.map((t) => `<li class="${t.testable ? '' : 'off'}"><b>${esc(t.name)}</b>${t.testable ? ` <span class="muted">${t.key_points.map(esc).join(' · ')}</span>` : ` <span class="tag">not tested</span> <span class="muted">${esc(t.why_not_testable)}</span>`}</li>`).join('')}</ul>
      ${p.outcomes.length % 5 || p.outcomes.length < 15 || p.outcomes.length > 30 ? `<div class="issues"><b>The plan has ${p.outcomes.length} questions; MCQ practice must be 15, 20, 25 or 30. Re-plan with one of those counts.</b></div>` : ''}
      ${(() => { const mi = mcqMixIssues(p.outcomes.map((o) => o.format)); const c = {}; p.outcomes.forEach((o) => (c[o.format] = (c[o.format] || 0) + 1));
        return `<p class="muted"><b>Format mix:</b> ${Object.entries(c).sort((a, b) => b[1] - a[1]).map(([f, k]) => `${esc(f)} ${k}`).join(' · ')}</p>` + (mi.length ? `<div class="issues"><b>The format mix is off (re-plan to fix)</b><ul>${mi.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''); })()}
      <h3>Planned questions (${p.outcomes.length})</h3><ol class="outcomes">${p.outcomes.map((o) => `<li><span class="fmt">${esc(o.format)}</span> ${esc(o.outcome)} <span class="muted">${esc(o.topic)}</span></li>`).join('')}</ol>
      <div class="row end gap"><label class="inline">Use a different count <select id="mcqOther">${[15, 20, 25, 30].map((n) => `<option ${n === mcqCount(p.recommended_count) ? 'selected' : ''}>${n}</option>`).join('')}</select></label><button id="mcqReplan">Re-plan MCQ practice</button></div></section>`);
  }
  if (want('cq') && S.cq.quiz) {
    const p = S.cq.plan, q = S.cq.quiz;
    const errs = lintCqPlan(q);
    const verdict = { ok: `${S.perQuiz} base questions per quiz fits.`, increase: `More base questions: ${p.recommended_per_quiz} per quiz instead of ${S.perQuiz}.`, decrease: `Fewer base questions: ${p.recommended_per_quiz} per quiz instead of ${S.perQuiz}.` }[p.verdict];
    const count = (qz) => q.quizzes[qz].packs.reduce((a, k) => a + 1 + k.variant_plan.length, 0);
    parts.push(`<section class="card"><h2>Classroom Quiz plan</h2>
      <div class="verdict ${p.verdict}"><strong>${esc(verdict)}</strong><p>${esc(p.count_reasoning)}</p><p><b>Split:</b> ${esc(p.split_reasoning)}</p>
        <p class="muted">Not tested: ${esc((q.skip_sections || []).join(', ') || 'none')} · Names kept out of questions: ${esc((q.avoid_terms || []).join(', ') || 'none')}</p></div>
      ${errs.length ? `<div class="issues"><b>Plan problems (re-plan to fix)</b><ul>${errs.map((e) => `<li>${esc(e)}</li>`).join('')}</ul></div>` : ''}
      <div class="split">${['A', 'B'].map((qz) => `<div><h3>Quiz ${qz} <span class="muted small">${esc(q.quizzes[qz].sections)} · ${q.quizzes[qz].packs.length} packs · ${count(qz)} questions</span></h3>
        <ol class="packs">${q.quizzes[qz].packs.map((k) => `<li><b>${esc(k.outcome_text)}</b> <span class="muted">${esc(k.topic)} · ${esc(k.bloom)}</span>
          <div class="chips">${['base', ...k.variant_plan].map((v) => `<span class="fmt" title="${esc(VARIANTS[v] || v)}">${esc(v)}</span>`).join('')}</div>
          <details><summary class="muted small">Why not the other variants</summary><ul class="small">${Object.entries(k.variant_reasons || {}).map(([v, r]) => `<li><code>${esc(v)}</code> ${esc(r)}</li>`).join('')}</ul></details></li>`).join('')}</ol></div>`).join('')}</div>
      <div class="row end gap"><label class="inline">Base questions per quiz <input id="cqOther" type="number" min="2" max="15" value="${p.recommended_per_quiz}"></label><button id="cqReplan">Re-plan classroom quiz</button></div></section>`);
  }
  const total = (want('mcq') ? S.mcq.plan?.outcomes.length || 0 : 0) + (want('cq') && S.cq.quiz ? ['A', 'B'].reduce((a, z) => a + S.cq.quiz.quizzes[z].packs.reduce((b, k) => b + 1 + k.variant_plan.length, 0), 0) : 0);
  $('#app').innerHTML = parts.join('') + `<section class="card"><div class="row end gap"><span class="muted">${total} questions in total. Nothing is written until you approve.</span><button id="thumbs" class="primary">👍 Approve the plan and write</button></div></section>`;
  if ($('#mcqReplan')) $('#mcqReplan').onclick = () => runPlans({ mcqFixed: mcqCount($('#mcqOther').value), only: 'mcq' });
  if ($('#cqReplan')) $('#cqReplan').onclick = () => runPlans({ cqFixed: parseInt($('#cqOther').value, 10), only: 'cq' });
  $('#thumbs').onclick = () => {
    if (want('cq') && lintCqPlan(S.cq.quiz).length && !window.confirm('The classroom quiz plan still has problems. Write it anyway? (Re-planning is better.)')) return;
    S.mcq.questions = []; S.mcq.status = {}; S.mcq.slots = null;
    if (S.cq.quiz) for (const qz of ['A', 'B']) S.cq.quiz.quizzes[qz].packs.forEach((k) => (k.items = []));
    S.stage = 'generate'; save(); renderGenerate(false);
  };
}

// ── generate: write → automatic checks → critic → fix ───────────────────────────────
function allStems(exceptId) {
  const a = S.mcq.questions.filter((q) => q.id !== exceptId).map((q) => q.stem.split('\n')[0].slice(0, 160));
  const b = S.cq.quiz ? [...cqItems(S.cq.quiz)].map((r) => r[4]).filter((it) => it.key !== exceptId).map((it) => it.stem.replace(/```[\s\S]*?```/g, '').split('\n')[0].slice(0, 160)) : [];
  return [...a, ...b].slice(-120);
}
function slots(n) {
  const out = [];
  while (out.length < n) { const f = [0, 1, 2, 3]; for (let i = 3; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [f[i], f[j]] = [f[j], f[i]]; } out.push(...f); }
  return out.slice(0, n);
}
const ctx = () => ({ avoid_terms: S.cq.quiz?.avoid_terms || S.mcq.plan?.avoid_terms || [], expand_terms: S.cq.quiz?.expand_terms || Object.fromEntries((S.mcq.plan?.expand_terms || []).map((x) => [x.abbr, x.full])) });

async function codeIssues(q) {
  const code = await checkCode(q);
  const issues = [];
  if (code.status === 'fail') issues.push({ rule: 'A2', problem: `Running the code printed "${code.got}" but expected_output is "${q.expected_output}".`, fix: 'Make expected_output, the key and the options match what the code really prints.' });
  if (code.status === 'error') issues.push({ rule: 'F7', problem: `The code raised an error when run: ${code.got}`, fix: 'Make the code complete and runnable.' });
  const key = q.options?.[q.answer_index];
  if (code.status === 'pass' && key && /print|output/i.test(q.stem) && key.replace(/[`\s]+/g, '') !== code.got.replace(/[`\s]+/g, '')) {
    issues.push({ rule: 'A3', problem: `The code prints "${code.got}" but the keyed option is "${key}".`, fix: 'Make the keyed option exactly the printed output.' });
  }
  return { issues, code };
}
async function mcqAuto(q) {
  const issues = lintMcqQuestion(q, materialNorm, ctx());
  const c = await codeIssues(q);
  return { issues: [...issues, ...c.issues], code: c.code };
}
function cqAsMcq(it) { // for the Pyodide check
  const m = (it.stem || '').match(/```python\n([\s\S]*?)```/);
  return { format: m ? 'code' : 'x', code: m ? m[1] : '', expected_output: it.expected_output || '', stem: it.stem, options: it.options.map((o) => o.text), answer_index: it.options.findIndex((o) => o.correct) };
}
function packOf(key) { for (const [qz, pi, p, ii, it] of cqItems(S.cq.quiz)) if (it.key === key) return { qz, pi, p, ii, it }; return null; }
async function cqAuto(it) {
  const f = packOf(it.key);
  const { E } = lintCqItem(S.cq.quiz, f.p, f.ii, it, materialNorm);
  const issues = E.map(cqIssue);
  const c = await codeIssues(cqAsMcq(it));
  return { issues: [...issues, ...c.issues], code: c.code };
}
const cqForCritic = (it) => ({ id: it.key, variant: it.variant, stem: it.stem, options: it.options, explanation: it.explanation, expected_output: it.expected_output, source_quote: it.source_quote, wrong_option_reasons: it.wrong_option_reasons });
const mcqStrip = (q) => { const { history, regenerated, status, ...rest } = q; void history; void regenerated; void status; return rest; };
const uniq = (issues) => { const seen = new Set(); return issues.filter((x) => { const k = x.rule + x.problem; if (seen.has(k)) return false; seen.add(k); return true; }); };

function renderGenerate(resumed) {
  S.stage = 'generate'; steps();
  const mcqTotal = want('mcq') ? S.mcq.plan.outcomes.length : 0;
  const cqTotal = want('cq') ? ['A', 'B'].reduce((a, z) => a + S.cq.quiz.quizzes[z].packs.length, 0) : 0;
  $('#app').innerHTML = `<section class="card"><h2>Writing and checking</h2>
    <p class="muted">Every batch is written with the full rulebook, every learned rule, your approved examples and your past remarks; then it goes through the automatic checks (rules, code run, source quote) and a strict critic. Failed questions are rewritten up to ${MAX_FIX_ROUNDS} times.</p>
    ${mcqTotal ? `<p>MCQ practice <span id="mcqN" class="muted"></span></p><div class="bar"><div id="mcqProg"></div></div>` : ''}
    ${cqTotal ? `<p>Classroom quiz packs <span id="cqN" class="muted"></span></p><div class="bar"><div id="cqProg"></div></div>` : ''}
    <div id="log" class="log tall"></div><div class="row end"><button id="stop">Pause</button></div></section>`;
  let stop = false;
  const run = S;
  const left = () => S !== run;
  $('#stop').onclick = () => { stop = true; $('#stop').disabled = true; $('#stop').textContent = 'Pausing after this batch…'; };
  const prog = () => {
    if (mcqTotal) { $('#mcqProg').style.width = `${(100 * S.mcq.questions.length) / mcqTotal}%`; $('#mcqN').textContent = `${S.mcq.questions.length}/${mcqTotal}`; }
    if (cqTotal) { const d = ['A', 'B'].reduce((a, z) => a + S.cq.quiz.quizzes[z].packs.filter((k) => k.items.length).length, 0); $('#cqProg').style.width = `${(100 * d) / cqTotal}%`; $('#cqN').textContent = `${d}/${cqTotal}`; }
  };
  prog();
  if (resumed) log('Resuming where the run stopped.');
  (async () => {
    try {
      if (mcqTotal) {
        const outcomes = S.mcq.plan.outcomes;
        const done = new Set(S.mcq.questions.map((q) => q.id));
        const todo = outcomes.filter((o) => !done.has(o.id));
        const sl = S.mcq.slots || (S.mcq.slots = slots(outcomes.length));
        for (let i = 0; i < todo.length; i += BATCH) {
          if (stop || left()) { if (!left()) { log('Paused. Resume this run from the home page.'); save(true); } return; }
          const batch = todo.slice(i, i + BATCH);
          await withRetry(() => mcqBatch(batch, batch.map((o) => sl[outcomes.indexOf(o)])));
          prog(); save();
        }
        mcqSetPass();
      }
      if (cqTotal) {
        for (const qz of ['A', 'B']) {
          for (const pack of S.cq.quiz.quizzes[qz].packs) {
            if (pack.items.length) continue;
            if (stop || left()) { if (!left()) { log('Paused. Resume this run from the home page.'); save(true); } return; }
            await withRetry(() => cqPack(qz, pack));
            prog(); save();
          }
        }
        cqRunPass();
      }
      S.stage = 'review'; save(true); renderReview();
    } catch (e) { log(`⚠ ${e.message}`); save(true); fail(e, () => renderGenerate(true)); }
  })();
}
async function withRetry(fn) {
  for (let a = 0; ; a++) {
    try { return await fn(); } catch (e) { if (a >= 1) throw e; log(`⚠ ${e.message}; retrying once…`); }
  }
}

async function mcqBatch(batch, batchSlots) {
  log(`MCQ: writing ${batch.map((o) => o.id).join(', ')}…`);
  const { questions } = await api('generate', { material: S.material, outcomes: batch, existingStems: allStems(), answerSlots: batchSlots });
  for (const q of questions) { q.history = []; q.status = 'draft'; S.mcq.status[q.id] = { attempts: 1, issues: [], pass: false, code: null }; }
  await mcqCheckLoop(questions, '');
}
async function mcqCheckLoop(pending, remark) {
  for (let round = 0; round <= MAX_FIX_ROUNDS && pending.length; round++) {
    const auto = {};
    for (const q of pending) auto[q.id] = await mcqAuto(q);
    const notes = pending.flatMap((q) => auto[q.id].issues.map((x) => `${q.id}: [${x.rule}] ${x.problem}`)).join('\n');
    log(`MCQ: critic reviewing ${pending.map((q) => q.id).join(', ')}${round ? ` (rewrite ${round})` : ''}…`);
    const { verdicts } = await api('critic', { product: 'mcq', material: S.material, questions: pending.map(mcqStrip), setNotes: notes });
    const failed = [];
    for (const q of pending) {
      const v = verdicts.find((x) => x.id === q.id) || { issues: [{ rule: '?', problem: 'Critic returned no verdict.', fix: '' }] };
      const issues = uniq([...auto[q.id].issues, ...v.issues]);
      S.mcq.status[q.id] = { ...(S.mcq.status[q.id] || {}), issues, pass: !issues.length, code: auto[q.id].code, warns: mcqWarnings(q, ctx()) };
      mcqUpsert(q);
      if (issues.length) failed.push(q);
    }
    log(`MCQ: ${pending.length - failed.length}/${pending.length} passed${failed.length ? `; rewriting ${failed.map((q) => q.id).join(', ')}` : ''}.`);
    if (!failed.length || round === MAX_FIX_ROUNDS) break;
    pending = [];
    for (const q of failed) {
      const { question } = await api('fix', { product: 'mcq', material: S.material, question: mcqStrip(q), issues: S.mcq.status[q.id].issues, remark, existingStems: allStems(q.id) });
      Object.assign(question, { history: q.history || [], regenerated: q.regenerated, status: 'draft' });
      S.mcq.status[q.id].attempts = (S.mcq.status[q.id].attempts || 1) + 1;
      pending.push(question);
    }
  }
}
function mcqUpsert(q) {
  const i = S.mcq.questions.findIndex((x) => x.id === q.id);
  if (i >= 0) S.mcq.questions[i] = q; else S.mcq.questions.push(q);
  const order = S.mcq.plan.outcomes.map((o) => o.id);
  S.mcq.questions.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
}
function mcqSetPass() {
  S.mcq.setNotes = lintMcqSet(S.mcq.questions);
  for (const n of S.mcq.setNotes) {
    log(`MCQ set check: [${n.rule}] ${n.problem}`);
    (n.ids || []).slice(1).forEach((id) => { const st = S.mcq.status[id]; const q = S.mcq.questions.find((x) => x.id === id); if (st && q?.status !== 'approved') { st.issues.push({ rule: n.rule, problem: n.problem, fix: '' }); st.pass = false; } });
  }
}

// Classroom quiz: one pack = base + its variants in one call.
function positionsFor(qz, pack) {
  const items = S.cq.quiz.quizzes[qz].packs.flatMap((k) => k.items).filter((it) => POSITIONED.has(it.variant));
  const used = [0, 0, 0, 0];
  items.forEach((it) => { const i = it.options.findIndex((o) => o.correct); if (i >= 0) used[i]++; });
  return ['base', ...pack.variant_plan].filter((v) => POSITIONED.has(v)).map(() => {
    const min = Math.min(...used); const free = [0, 1, 2, 3].filter((i) => used[i] === min);
    const p = free[Math.floor(Math.random() * free.length)]; used[p]++; return p;
  });
}
function toCqItem(pack, raw) {
  const key = pack.base_key + (raw.variant === 'base' ? '' : `_${raw.variant}`);
  return { key, variant: raw.variant, type: 'MULTIPLE_CHOICE', stem: raw.stem, options: raw.options, explanation: raw.explanation, expected_output: raw.expected_output || '',
    source_quote: raw.source_quote, wrong_option_reasons: raw.wrong_option_reasons, status: 'draft', remark: '' };
}
async function cqPack(qz, pack) {
  log(`Classroom quiz ${qz}: writing pack ${pack.base_key} (base + ${pack.variant_plan.length} variants)…`);
  const siblings = ['A', 'B'].flatMap((z) => S.cq.quiz.quizzes[z].packs).filter((k) => k !== pack).map((k) => k.outcome_text);
  const { items } = await api('cq/pack', { material: S.material, pack, quizLetter: qz, siblings, existingStems: allStems(), positions: positionsFor(qz, pack) });
  const order = ['base', ...pack.variant_plan];
  const got = new Map(items.map((r) => [r.variant, r]));
  const missing = order.filter((v) => !got.has(v));
  if (missing.length) log(`  pack ${pack.base_key}: the writer skipped ${missing.join(', ')}; they are left out of the plan.`);
  pack.items = order.filter((v) => got.has(v)).map((v) => toCqItem(pack, got.get(v)));
  pack.variant_plan = pack.items.map((it) => it.variant).filter((v) => v !== 'base');
  pack.items.forEach((it) => { S.cq.status[it.key] = { attempts: 1, issues: [], pass: false }; it.history = []; });
  await cqCheckLoop(pack.items, {});
}
async function cqCheckLoop(pending, remarks) {
  for (let round = 0; round <= MAX_FIX_ROUNDS && pending.length; round++) {
    const auto = {};
    for (const it of pending) auto[it.key] = await cqAuto(it);
    const notes = pending.flatMap((it) => auto[it.key].issues.map((x) => `${it.key}: [${x.rule}] ${x.problem}`)).join('\n');
    log(`Classroom quiz: critic reviewing ${pending.length} item(s)${round ? ` (rewrite ${round})` : ''}…`);
    const { verdicts } = await api('critic', { product: 'cq', material: S.material, questions: pending.map(cqForCritic), setNotes: notes });
    const failed = [];
    for (const it of pending) {
      const v = verdicts.find((x) => x.id === it.key) || { issues: [{ rule: '?', problem: 'Critic returned no verdict.', fix: '' }] };
      const issues = uniq([...auto[it.key].issues, ...v.issues]);
      const f = packOf(it.key);
      S.cq.status[it.key] = { ...(S.cq.status[it.key] || {}), issues, pass: !issues.length, code: auto[it.key].code, warns: lintCqItem(S.cq.quiz, f.p, f.ii, it).W };
      if (issues.length) failed.push(it);
    }
    log(`Classroom quiz: ${pending.length - failed.length}/${pending.length} passed${failed.length ? `; rewriting ${failed.map((it) => it.key).join(', ')}` : ''}.`);
    if (!failed.length || round === MAX_FIX_ROUNDS) break;
    const next = [];
    for (const it of failed) next.push(await cqRewrite(it, S.cq.status[it.key].issues, remarks[it.key] || ''));
    pending = next;
  }
}
async function cqRewrite(it, issues, remark) {
  const f = packOf(it.key);
  const context = `Classroom Quiz ${f.qz}, pack ${f.p.base_key}. Learning outcome: ${f.p.outcome_text}. Variant: ${it.variant} (${VARIANTS[it.variant]}). Keep the variant "${it.variant}".`;
  const { question } = await api('fix', { product: 'cq', material: S.material, question: cqForCritic(it), issues, remark, existingStems: allStems(it.key), context });
  const next = toCqItem(f.p, { ...question, variant: it.variant });
  Object.assign(next, { history: it.history || [], regenerated: it.regenerated, remark: it.remark || '', status: 'draft' });
  f.p.items[f.ii] = next;
  S.cq.status[it.key].attempts = (S.cq.status[it.key].attempts || 1) + 1;
  return next;
}
function cqRunPass() {
  rebalanceCqKeys(S.cq.quiz);
  const r = lintCqRun(S.cq.quiz, materialNorm);
  S.cq.runNotes = r.quiz;
  for (const [k, errs] of Object.entries(r.errors)) {
    const dup = errs.filter((e) => /^\[duplicate\]/.test(e));
    if (dup.length && S.cq.status[k]) { S.cq.status[k].issues.push(...dup.map(cqIssue)); S.cq.status[k].pass = false; }
  }
  for (const [lv, m] of r.quiz) log(`Classroom quiz ${lv === 'E' ? 'problem' : 'note'}: ${m}`);
}

// ── review ──────────────────────────────────────────────────────────────────────────
function tabs() {
  const t = [];
  if (want('mcq')) t.push(['mcq', `MCQ practice (${S.mcq.questions.length})`]);
  if (want('cq')) for (const qz of ['A', 'B']) t.push([`cq${qz}`, `Classroom Quiz ${qz} (${S.cq.quiz.quizzes[qz].packs.reduce((a, k) => a + k.items.length, 0)})`]);
  return t;
}
function reviewState() {
  const mcq = want('mcq') ? S.mcq.questions.map((q) => ({ id: q.id, ok: q.status === 'approved' || !!S.mcq.review[q.id]?.ok, locked: q.status === 'approved' })) : [];
  const cq = want('cq') ? [...cqItems(S.cq.quiz)].map((r) => r[4]).map((it) => ({ id: it.key, ok: it.status === 'approved' || !!S.cq.review[it.key]?.ok, locked: it.status === 'approved' })) : [];
  return { mcq, cq, all: [...mcq, ...cq] };
}

function renderReview() {
  if (S.stage !== 'done') S.stage = 'review';
  steps();
  const T = tabs();
  if (!S.tab || !T.find(([k]) => k === S.tab)) S.tab = T[0][0];
  const st = reviewState();
  const ok = st.all.filter((x) => x.ok).length, total = st.all.length;
  const mcqDone = want('mcq') && st.mcq.length && st.mcq.every((x) => x.locked);
  const cqDone = want('cq') && st.cq.length && st.cq.every((x) => x.locked);
  const round = Math.max(S.mcq.round || 1, S.cq.quiz?.round || 1);
  const open = st.all.filter((x) => !x.locked).length;
  $('#app').innerHTML = `
  <section class="card help"><p class="muted">${open ? 'Tick each question you accept. Leave a question unticked to have it rewritten; the remark box is optional but helps. Approved questions stay ticked and locked. <b>Submit review</b> learns from your ticks and remarks, rewrites the unticked ones, and opens the next round here by itself.' : 'Every question is approved.'}</p></section>
  <section class="card sticky">
    <div class="revhead">
      <div><h2>Review round ${round} <span class="muted small">${ok}/${total} ticked</span></h2></div>
      <div class="actions">
        <button id="dl">Download review MD</button>
        ${open ? '<button id="tickAll">Tick all on this tab</button><button id="submit" class="primary">Submit review</button>' : ''}
      </div>
    </div>
    <nav class="tabs ${T.length < 2 ? 'hide' : ''}">${T.map(([k, t]) => `<button data-tab="${k}" class="${k === S.tab ? 'on' : ''}">${esc(t)}</button>`).join('')}</nav>
    ${mcqDone || cqDone ? `<div class="done">${mcqDone ? '<button id="lock" class="primary">MCQ practice approved: make the game</button> <button id="mcqFinal">Download final MD</button> <button id="mcqJson">Download MCQ JSON</button>' : ''} ${cqDone ? '<button id="export" class="primary">Classroom quiz approved: export portal files</button>' : ''}<span id="exportMsg" class="muted">${S.cq.exported ? ` Last export: ${esc(S.cq.exported.folder)}` : ''}</span></div>` : ''}
  </section>
  <div id="qs">${S.tab === 'mcq' ? S.mcq.questions.map(mcqCard).join('') : cqQuizView(S.tab.slice(2))}</div>`;
  document.querySelectorAll('[data-tab]').forEach((b) => (b.onclick = () => { S.tab = b.dataset.tab; save(); renderReview(); }));
  $('#dl').onclick = downloadMD;
  if ($('#tickAll')) $('#tickAll').onclick = () => {
    if (S.tab === 'mcq') S.mcq.questions.forEach((q) => (S.mcq.review[q.id] = { ...(S.mcq.review[q.id] || {}), ok: true }));
    else S.cq.quiz.quizzes[S.tab.slice(2)].packs.forEach((k) => k.items.forEach((it) => (S.cq.review[it.key] = { ...(S.cq.review[it.key] || {}), ok: true })));
    save(); renderReview();
  };
  if ($('#submit')) $('#submit').onclick = submitReview;
  if ($('#lock')) $('#lock').onclick = () => lockMcq();
  if ($('#mcqFinal')) $('#mcqFinal').onclick = () => download(`${slug()}_mcq_practice_final.md`, finalMD({ title: S.title, questions: S.mcq.questions.map(mcqStrip), files: S.files }));
  if ($('#mcqJson')) $('#mcqJson').onclick = () => download(`${slug()}_mcq_practice.json`, JSON.stringify(S.mcq.questions.map(mcqStrip), null, 2), 'application/json');
  if ($('#export')) $('#export').onclick = () => exportCq();
  $('#qs').querySelectorAll('[data-ok]').forEach((cb) => (cb.onchange = () => {
    const [prod, id] = cb.dataset.ok.split('|');
    const r = prod === 'mcq' ? S.mcq.review : S.cq.review;
    r[id] = { ...(r[id] || {}), ok: cb.checked };
    save(); renderReview();
    document.getElementById(`card-${id}`)?.scrollIntoView({ block: 'center' });
  }));
  $('#qs').querySelectorAll('[data-remark]').forEach((ta) => (ta.oninput = () => {
    const [prod, id] = ta.dataset.remark.split('|');
    const r = prod === 'mcq' ? S.mcq.review : S.cq.review;
    r[id] = { ...(r[id] || {}), remark: ta.value }; save();
  }));
  $('#qs').querySelectorAll('[data-hist]').forEach((b) => (b.onclick = () => b.nextElementSibling.classList.toggle('hide')));
}
const slug = () => S.title.replace(/[^\w-]+/g, '_');

// Before the game is made, the whole approved set is checked again against the material
// (like the classroom quiz export check). Problems are listed; the reviewer can send them back or go on.
async function lockMcq(force = false) {
  const qs = S.mcq.questions.map(mcqStrip);
  if (!force) {
    busy('Checking the approved set again…', 'Checker, code run, source quotes and set rules, against the material.');
    const errs = [];
    for (const q of qs) {
      const r = await mcqAuto(q);
      r.issues.forEach((x) => errs.push({ id: q.id, ...x }));
    }
    lintMcqSet(qs).forEach((x) => errs.push({ id: (x.ids || []).join(', ') || 'set', ...x }));
    if (errs.length) {
      $('#app').innerHTML = `<section class="card"><h2>${errs.length} problem${errs.length > 1 ? 's' : ''} found in the approved set</h2>
        <p class="muted">These were found when the approved questions were checked again. Send the questions back for a rewrite, or make the game anyway.</p>
        <ul class="issues">${errs.map((e) => `<li><b>${esc(e.id)}</b> <code>${esc(e.rule)}</code> ${esc(e.problem)}</li>`).join('')}</ul>
        <div class="row end gap"><button id="lkBack">Back to review</button><button id="lkAnyway">Make the game anyway</button></div></section>`;
      $('#lkBack').onclick = () => { renderReview(); };
      $('#lkAnyway').onclick = () => lockMcq(true);
      return;
    }
  }
  S.mcq.locked = true; S.mcq.lockedQuestions = JSON.parse(JSON.stringify(qs)); S.stage = 'game'; save(true); renderGame();
}

// The wording guard: read the questions back out of the BUILT file and compare them with the approved ones.
function wordingGuard(html, approved) {
  const m = html.match(/const DATA = (\{[\s\S]*?\});\n/);
  if (!m) return 'the game data could not be read back from the built file';
  let data; try { data = JSON.parse(m[1]); } catch (e) { return 'the game data in the built file is not valid JSON'; }
  const byId = Object.fromEntries((data.questions || []).map((q) => [q.id, q]));
  for (const q of approved) {
    const g = byId[q.id];
    if (!g) return `${q.id} is missing from the game`;
    if (g.stem !== q.stem) return `${q.id}: the stem changed`;
    if ((g.code || '') !== (q.code || '')) return `${q.id}: the code changed`;
    if (JSON.stringify(g.options) !== JSON.stringify(q.options)) return `${q.id}: the options changed`;
    if (g.answer !== q.answer_index) return `${q.id}: the answer changed`;
  }
  if ((data.questions || []).length !== approved.length) return 'the game has a different number of questions';
  return '';
}

function badges(st, locked, regenerated) {
  const code = st?.code;
  const codeBadge = code ? { pass: '<span class="badge ok">code ran ✓ output matches</span>', fail: '<span class="badge bad">code output differs</span>', error: '<span class="badge bad">code error</span>' }[code.status] || '' : '';
  return `${locked ? '<span class="badge ok">approved</span>' : st?.pass ? '<span class="badge ok">all checks passed</span>' : '<span class="badge bad">checker notes</span>'} ${codeBadge} ${regenerated && !locked ? '<span class="badge new">rewritten</span>' : ''}`;
}
function notesBlock(st, locked) {
  if (locked) return '';
  const issues = !st?.pass && st?.issues?.length ? `<div class="issues"><b>Checker notes</b><ul>${st.issues.map((x) => `<li><code>${esc(x.rule)}</code> ${esc(x.problem)}</li>`).join('')}</ul></div>` : '';
  const warns = st?.warns?.length ? `<div class="warns"><b>Worth a look</b><ul>${st.warns.map((w) => `<li>${esc(w)}</li>`).join('')}</ul></div>` : '';
  return issues + warns;
}
function prevRemark(history, locked) {
  const last = (history || []).filter((h) => h.remark).pop();
  return last && !locked ? `<p class="prev">Your remark last round: “${esc(last.remark)}”</p>` : '';
}
function remarkBox(prod, id, ok, locked, review) {
  return ok || locked ? '' : `<textarea data-remark="${prod}|${id}" placeholder="Optional remark: what should change? (e.g. 'option C is partly true', 'ask why, not what')">${esc(review?.remark || '')}</textarea>`;
}
function historyBlock(history) {
  return history?.length ? `<button class="link" data-hist>Earlier versions (${history.length})</button><div class="hide hist">${history.map((h, k) => `<div><b>v${k + 1}</b> ${md(h.stem)}${h.remark ? `<br><i>Your remark: ${esc(h.remark)}</i>` : ''}</div>`).join('')}</div>` : '';
}

function mcqCard(q, i) {
  const st = S.mcq.status[q.id] || {}, rv = S.mcq.review[q.id] || {};
  const locked = q.status === 'approved', ok = locked || rv.ok;
  return `<article class="q ${ok ? 'ok' : ''}" id="card-${q.id}">
    <header><label class="tick"><input type="checkbox" data-ok="mcq|${q.id}" ${ok ? 'checked' : ''} ${locked ? 'disabled' : ''}> <b>Q${i + 1}</b></label>
      <span class="fmt">${esc(q.format)}</span> <span class="muted">${esc(q.topic)}</span> ${badges(st, locked, q.regenerated)}</header>
    <p class="outcome">Outcome: ${md(q.outcome)}</p>
    ${prevRemark(q.history, locked)}
    <div class="stem">${md(q.stem)}</div>
    ${q.code ? `<pre class="code">${esc(q.code)}</pre>` : ''}
    <ol class="opts">${q.options.map((o, k) => `<li class="${k === q.answer_index ? 'right' : ''}"><span>${L4[k]}</span><div class="otext">${md(o)}</div>${k !== q.answer_index && q.wrong_option_reasons?.[k] ? `<small>${md(untag(q.wrong_option_reasons[k]))}</small>` : ''}</li>`).join('')}</ol>
    <p class="expl"><b>Explanation.</b> ${md(q.explanation)}</p>
    ${q.source_quote ? `<p class="src">Source: “${esc(q.source_quote)}”</p>` : ''}
    ${notesBlock(st, locked)}${historyBlock(q.history)}${remarkBox('mcq', q.id, ok, locked, rv)}
  </article>`;
}
function cqQuizView(qz) {
  const quiz = S.cq.quiz.quizzes[qz];
  const run = (S.cq.runNotes || []).filter(([, m]) => m.includes(`Quiz ${qz}`));
  return `<section class="card"><p class="muted">Sections ${esc(quiz.sections)} · Topics: ${esc((quiz.topics || []).join(', '))}</p>
    ${run.length ? `<div class="issues"><ul>${run.map(([lv, m]) => `<li>${lv === 'E' ? '<b>Problem:</b>' : 'Note:'} ${esc(m)}</li>`).join('')}</ul></div>` : ''}</section>`
    + quiz.packs.map((p, pi) => `<section class="pack"><h3>${qz}${pi + 1}. ${esc(p.topic)} <span class="muted small">${esc(p.bloom)} · ${p.items.length} questions</span></h3>
      <p class="outcome">Outcome: ${esc(p.outcome_text)}</p>${p.items.map((it, ii) => cqCard(qz, pi, it, ii)).join('')}</section>`).join('');
}
function cqCard(qz, pi, it, ii) {
  const st = S.cq.status[it.key] || {}, rv = S.cq.review[it.key] || {};
  const locked = it.status === 'approved', ok = locked || rv.ok;
  return `<article class="q ${ok ? 'ok' : ''} ${ii === 0 ? 'base' : 'variant'}" id="card-${it.key}">
    <header><label class="tick"><input type="checkbox" data-ok="cq|${it.key}" ${ok ? 'checked' : ''} ${locked ? 'disabled' : ''}> <b>${qz}${pi + 1}.${ii + 1}</b></label>
      <span class="fmt">${esc(VARIANTS[it.variant] || it.variant)}</span> ${badges(st, locked, it.regenerated)}</header>
    ${prevRemark(it.history, locked)}
    <div class="stem">${md(it.stem)}</div>
    <ol class="opts">${it.options.map((o, k) => `<li class="${o.correct ? 'right' : ''}"><span>${L4[k]}</span><div class="otext">${md(o.text)}</div>${!o.correct && it.wrong_option_reasons?.[k] ? `<small>${md(untag(it.wrong_option_reasons[k]))}</small>` : ''}</li>`).join('')}</ol>
    <p class="expl"><b>Explanation.</b> ${md(it.explanation)}</p>
    ${it.source_quote ? `<p class="src">Source: “${esc(it.source_quote)}”</p>` : ''}
    ${notesBlock(st, locked)}${historyBlock(it.history)}${remarkBox('cq', it.key, ok, locked, rv)}
  </article>`;
}

function download(name, text, type = 'text/markdown') {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function downloadMD() {
  if (want('mcq') && S.mcq.questions.length) download(`${slug()}_mcq_review_round${S.mcq.round}.md`, reviewMD({ title: S.title, questions: S.mcq.questions, round: S.mcq.round, files: S.files }));
  if (want('cq') && S.cq.quiz) download(`${slug()}_classroom_quiz_review_round${S.cq.quiz.round}.md`, cqMarkdown(S.cq.quiz, { round: S.cq.quiz.round, statuses: true }));
}

// ── submit: learn first, then rewrite ───────────────────────────────────────────────
const snapMcq = (q) => ({ stem: q.stem, code: q.code || '', options: q.options, answer_index: q.answer_index, explanation: q.explanation });
const snapCq = (it) => ({ stem: it.stem, options: it.options.map((o) => [o.text, !!o.correct]), explanation: it.explanation });

async function submitReview() {
  const approved = [], rejected = [], fixes = [];
  const mcqRedo = [], cqRedo = [];
  if (want('mcq')) for (const q of S.mcq.questions) {
    if (q.status === 'approved') continue;
    const rv = S.mcq.review[q.id] || {};
    const base = { product: 'mcq', session: S.title, key: q.id, variant: q.format, format: q.format, outcome: q.outcome };
    if (rv.ok) {
      q.status = 'approved';
      approved.push({ ...base, ...snapMcq(q) });
      const last = (q.history || []).filter((h) => h.snap).pop();
      if (last) fixes.push({ ...base, remark: last.remark, before: last.snap, after: snapMcq(q) });
    } else {
      const remark = (rv.remark || '').trim();
      rejected.push({ ...base, round: S.mcq.round, remark, ...snapMcq(q) });
      mcqRedo.push({ q, remark });
    }
  }
  if (want('cq')) for (const [qz, , p, , it] of cqItems(S.cq.quiz)) {
    if (it.status === 'approved') continue;
    const rv = S.cq.review[it.key] || {};
    const base = { product: 'cq', session: S.cq.quiz.session, key: it.key, variant: it.variant, outcome: p.outcome_text, quiz: qz };
    if (rv.ok) {
      it.status = 'approved'; it.remark = '';
      approved.push({ ...base, ...snapCq(it) });
      const last = (it.history || []).filter((h) => h.snap).pop();
      if (last) fixes.push({ ...base, remark: last.remark, before: last.snap, after: snapCq(it) });
    } else {
      const remark = (rv.remark || '').trim();
      rejected.push({ ...base, round: S.cq.quiz.round, remark, ...snapCq(it) });
      cqRedo.push({ it, remark });
    }
  }
  S.stage = 'review'; save(true);
  busy(`Learning from your review, then rewriting ${mcqRedo.length + cqRedo.length} question(s)…`, 'Your remarks become rules for every future run of both products. Rewrites go through the same checks and critic. The next round opens here when it is ready.');
  try {
    log(`Saving ${approved.length} approved, ${rejected.length} rejected and ${fixes.length} fix example(s)…`);
    const res = await api('learn', { approved, rejected, fixes, runId: S.runId });
    res.saved.forEach((r) => log(`New rule: ${r.rule}`));
    res.confirmed.forEach((r) => log(`Rule confirmed again: ${r.rule}`));
    MEMORY = res.memory; renderMemory();

    for (const { q, remark } of mcqRedo) {
      log(`MCQ: rewriting ${q.id}${remark ? ' with your remark' : ''}…`);
      const prev = S.mcq.status[q.id]?.issues || [];
      const issues = remark ? prev : [...prev, { rule: 'R', problem: 'The reviewer rejected this question without a remark. Write a clearly better question: a stronger outcome, fully wrong distractors, a tighter stem.', fix: '' }];
      const { question } = await api('fix', { product: 'mcq', material: S.material, question: mcqStrip(q), issues, remark, existingStems: allStems(q.id) });
      Object.assign(question, { history: [...(q.history || []), { stem: q.stem, remark, snap: snapMcq(q) }], regenerated: true, status: 'draft' });
      mcqUpsert(question);
      S.mcq.review[q.id] = { ok: false, remark: '' };
      await mcqCheckLoop([question], remark);
      save();
    }
    if (mcqRedo.length) { mcqSetPass(); S.mcq.round++; }

    for (const { it, remark } of cqRedo) {
      log(`Classroom quiz: rewriting ${it.key}${remark ? ' with your remark' : ''}…`);
      it.history = [...(it.history || []), { stem: it.stem, remark, snap: snapCq(it) }];
      it.remark = remark; it.regenerated = true;
      const prev = S.cq.status[it.key]?.issues || [];
      const issues = remark ? prev : [...prev, { rule: 'R', problem: 'The reviewer rejected this item without a remark. Find its weakness and write a clearly better item.', fix: '' }];
      const next = await cqRewrite(it, issues, remark);
      S.cq.review[it.key] = { ok: false, remark: '' };
      await cqCheckLoop([next], { [it.key]: remark });
      save();
    }
    if (cqRedo.length) { cqRunPass(); S.cq.quiz.round++; }
    S.stage = 'review'; save(true); renderReview();
  } catch (e) { log(`⚠ ${e.message}`); save(true); fail(e, renderReview); }
}

// ── export ──────────────────────────────────────────────────────────────────────────
// Export checks the whole quiz first (with the material, so source quotes are checked too).
// Approved questions that still fail a check can be sent back for a rewrite, or exported anyway.
async function exportCq(force = false) {
  if (!force) {
    const lint = lintCqRun(S.cq.quiz, materialNorm);
    const errs = [...Object.entries(lint.errors).flatMap(([k, es]) => es.map((e) => ({ key: k, error: e }))), ...lint.quiz.filter((x) => x[0] === 'E').map((x) => ({ key: '', error: x[1] }))];
    if (errs.length) return exportBlocked(errs);
  }
  $('#exportMsg').textContent = ' Exporting…';
  try {
    const r = await api('cq/export', { quiz: S.cq.quiz, force });
    const bytes = Uint8Array.from(atob(r.zip_base64), (c) => c.charCodeAt(0));
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([bytes], { type: 'application/zip' })); a.download = 'Default_new.zip'; a.click();
    S.cq.exported = { at: new Date().toISOString(), folder: r.folder, counts: r.counts };
    S.stage = 'done'; save(true); steps();
    $('#exportMsg').textContent = ` Exported Quiz A (${r.counts.A}) and Quiz B (${r.counts.B}). Files: ${r.folder}. Default_new.zip was downloaded too.`;
  } catch (e) { if (e.details?.length) exportBlocked(e.details); else $('#exportMsg').textContent = ` ${e.message}`; }
}
function exportBlocked(errs) {
  const keys = [...new Set(errs.map((x) => x.key).filter(Boolean))];
  $('#exportMsg').innerHTML = `<div class="issues"><b>The checker still finds ${errs.length} problem(s) in approved questions:</b>
    <ul>${errs.map((x) => `<li>${x.key ? `<code>${esc(x.key)}</code> ` : ''}${esc(x.error)}</li>`).join('')}</ul>
    ${keys.length ? `<button id="sendBack" class="primary">Send ${keys.length} back for a rewrite</button> ` : ''}<button id="forceExport">Export anyway</button></div>`;
  if ($('#sendBack')) $('#sendBack').onclick = () => {
    for (const k of keys) {
      const f = packOf(k); if (!f) continue;
      f.it.status = 'draft';
      S.cq.review[k] = { ok: false, remark: '' };
      const st = S.cq.status[k] || (S.cq.status[k] = {});
      st.pass = false; st.issues = errs.filter((x) => x.key === k).map((x) => cqIssue(x.error));
    }
    S.stage = 'review'; save(true); renderReview();
  };
  $('#forceExport').onclick = () => exportCq(true);
}

// ── game (MCQ practice) ─────────────────────────────────────────────────────────────
async function renderGame() {
  S.stage = 'game'; steps();
  if (!S.mcq.game) {
    busy('Writing the game story…', 'Questions stay exactly as you approved them; only the story and the way each one is answered are chosen.');
    try { const { game } = await api('game', { questions: S.mcq.lockedQuestions, title: S.title }); S.mcq.game = game; save(true); }
    catch (e) { fail(e, renderGame); return; }
  }
  const g = S.mcq.game;
  const byId = Object.fromEntries(S.mcq.lockedQuestions.map((q, i) => [q.id, { q, n: i + 1 }]));
  const kind = Object.fromEntries(g.interactions.map((x) => [x.id, x.kind]));
  $('#app').innerHTML = `<section class="card"><h2>${esc(g.title)}</h2><p>${esc(g.pitch)}</p><p class="muted">Goal: ${esc(g.hero_goal)}</p>
    <h3>Opening</h3><ul class="lines">${g.intro_lines.map((l) => `<li><b>${esc(l.speaker)}:</b> ${esc(l.text)}</li>`).join('')}</ul>
    <h3>Zones</h3>${g.zones.map((z) => `<div class="zone"><b>${esc(z.name)}</b> <span class="muted">${esc(z.scene)}</span><ul>${z.question_ids.filter((id) => byId[id]).map((id) => `<li>Q${byId[id].n} <span class="fmt">${esc(byId[id].q.format)}</span> → <span class="fmt alt">${esc(kind[id] || 'tap')}</span></li>`).join('')}</ul></div>`).join('')}
    <div class="row end gap"><button id="newStory">Another story</button><button id="backToReview">Back to review</button><button id="build" class="primary">Build the game HTML</button></div><p class="err" id="gErr"></p></section>`;
  $('#newStory').onclick = () => { S.mcq.game = null; renderGame(); };
  $('#backToReview').onclick = () => { S.stage = 'review'; save(); renderReview(); };
  $('#build').onclick = buildGame;
}
async function buildGame() {
  const g = S.mcq.game, L = S.mcq.lockedQuestions;
  const ids = L.map((q) => q.id), placed = new Set();
  const zones = g.zones.map((z) => ({ ...z, question_ids: z.question_ids.filter((id) => ids.includes(id) && !placed.has(id) && placed.add(id)) })).filter((z) => z.question_ids.length);
  const missing = ids.filter((id) => !placed.has(id));
  if (missing.length) zones[zones.length - 1].question_ids.push(...missing);
  const allowed = { tap: () => true, drag_to_gate: (q) => ['mcq', 'scenario', 'code', 'code_fix', 'code_blank', 'statement', 'odd_one_out'].includes(q.format), drag_into_blank: (q) => q.format === 'fill' && /_{3,}/.test(q.stem), two_doors: (q) => q.format === 'truefalse', order_tiles: (q) => q.format === 'order', match_lines: (q) => q.format === 'match' };
  const kinds = Object.fromEntries(g.interactions.map((x) => [x.id, x.kind]));
  const questions = L.map((q) => ({ id: q.id, topic: q.topic, format: q.format, stem: q.stem, code: q.code, options: q.options, answer: q.answer_index, explanation: untag(q.explanation), why_wrong: (q.wrong_option_reasons || []).map(untag), kind: allowed[kinds[q.id]]?.(q) ? kinds[q.id] : 'tap' }));
  const data = { title: g.title, session: S.title, pitch: g.pitch, goal: g.hero_goal, intro: g.intro_lines, win: g.win_line, zones, questions };
  const tpl = await (await fetch('/game-template.html')).text();
  const html = tpl.replace('/*__GAME_DATA__*/null', JSON.stringify(data).replace(/</g, '\\u003c'));
  // compare with the questions as the reviewer approved them (S.mcq.questions), not only the locked copy
  const bad = wordingGuard(html, S.mcq.questions.map(mcqStrip)) || wordingGuard(html, L);
  if (bad) { $('#gErr').textContent = `Wording check failed: ${bad}. The game was not built.`; return; }
  const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
  const a = document.createElement('a'); a.href = url; a.download = `${slug()}_mcq_practice_game.html`; a.click();
  window.open(url, '_blank');
  save(true);
}

// ── rulebook dialog and boot ────────────────────────────────────────────────────────
// The pinned review bar sits right under the page header, whatever height the header wraps to.
const topH = () => document.documentElement.style.setProperty('--top-h', `${document.querySelector('header.top').offsetHeight}px`);
new ResizeObserver(topH).observe(document.querySelector('header.top'));
$('#homeLink').onclick = (e) => { e.preventDefault(); home(); };
$('#rulesLink').onclick = async (e) => {
  e.preventDefault();
  const { base, learned } = await api('rules', null, 'GET');
  const d = document.createElement('div');
  d.className = 'modal';
  d.innerHTML = `<div class="card wide"><div class="row between"><h3>Rulebook (both products)</h3><button id="closeRules">Close</button></div>
    <h4>Learned from your remarks (${learned.length})</h4>
    <ul class="rules">${learned.slice().reverse().map((r) => `<li><label><input type="checkbox" data-rule="${r.id}" ${r.active ? 'checked' : ''}> ${esc(r.rule)}</label>${r.hits > 1 ? ` <span class="badge ok">confirmed ×${r.hits}</span>` : ''}<br><small class="muted">${esc(r.origin || r.product || '')} · From: “${esc(String(r.source_remark).slice(0, 240))}”</small></li>`).join('')}</ul>
    <h4>Base rules (${base.length})</h4><ul class="rules">${base.map((r) => `<li><code>${r.id}</code> ${esc(r.text)} <small class="muted">${esc(r.from.join(', '))}</small></li>`).join('')}</ul></div>`;
  document.body.appendChild(d);
  d.querySelector('#closeRules').onclick = () => d.remove();
  d.querySelectorAll('[data-rule]').forEach((cb) => (cb.onchange = () => api('rules', { id: cb.dataset.rule, active: cb.checked })));
};

(async () => {
  try {
    const info = await api('ping', null, 'GET');
    $('#models').textContent = `Running on this computer through Claude Code · writer ${info.writer} · critic ${info.critic}`;
    MEMORY = info.memory; renderMemory();
  } catch (e) { $('#models').textContent = `Server not reachable: ${e.message}`; }
  // After a reload, reopen the run that was open (review and later; a run that was mid-writing resumes from its saved point).
  const open = localStorage.getItem('qs-open-run');
  if (open) { try { await resume(open); return; } catch (e) { console.warn('could not reopen run', e); } }
  home();
})();
