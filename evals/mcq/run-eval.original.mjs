// Eval: can the checks catch what reviewers flagged?
//   node eval/run-eval.mjs           -> lint only (free, no API calls)
//   node eval/run-eval.mjs --critic  -> also runs the Claude critic on each case
//                                       (runs through local Claude Code; uses your plan)
// A case counts as "caught" if the lint or the critic reports at least one issue.
// Cases with a fixed_version are also checked the other way: the fix should pass.
import fs from 'node:fs';
import { lintQuestion } from '../public/lib/lint.js';

const cases = JSON.parse(fs.readFileSync(new URL('./tracker_cases.json', import.meta.url)));
const useCritic = process.argv.includes('--critic');
let critic = null;
if (useCritic) {
  const { callJSON, CRITIC_MODEL } = await import('../server/claude-cli.js');
  const { system, criticPrompt, CRITIC_SCHEMA } = await import('../api/_lib/prompts.js');
  critic = async (q) => (await callJSON({
    model: CRITIC_MODEL, system: system(''),
    material: '(The session material is not available for this eval case. Judge only rules that do not need the material; for rules S1/O4/A1 flag only clear problems.)',
    user: criticPrompt({ questions: [q], setNotes: '' }), schema: CRITIC_SCHEMA, effort: 'high',
  })).data.verdicts[0];
}

const toQ = (c, stem) => {
  const code = (stem.match(/```(?:python)?\n([\s\S]*?)```/) || [])[1] || '';
  const opts = c.options || [];
  const fmt = /statement i\b/i.test(stem) ? 'statement' : /_{3,}/.test(stem) ? 'fill' : code ? 'code' : opts.length === 2 ? 'truefalse' : 'mcq';
  const ai = Math.max(0, opts.findIndex((o) => c.answer && o.trim() === String(c.answer).trim()));
  return { id: c.id, topic: c.sheet, outcome: 'Reviewer case from the tracker (outcome not recorded).', format: fmt, stem: stem.replace(/^\s*QUESTION_TEXT:\s*/i, '').replace(/```[\s\S]*?```/, '').trim(), code, options: opts, answer_index: ai, expected_output: '', explanation: 'Not recorded in the tracker for this case; the eval only checks stem and option rules here.', source_quote: '', wrong_option_reasons: opts.map(() => '') };
};
const IGNORE = new Set(['E1', 'S2']); // tracker rows carry no explanation / outcome; don't count those

let caught = 0, fixedPass = 0, fixedTotal = 0;
const rows = [];
for (const c of cases) {
  const q = toQ(c, c.question);
  const lint = lintQuestion(q, null).filter((x) => !IGNORE.has(x.rule) && !(['O1', 'A1'].includes(x.rule) && !q.options.length));
  let crit = [];
  if (critic) { try { crit = (await critic(q))?.issues || []; } catch (e) { crit = []; console.error(c.id, e.message); } }
  const hit = lint.length + crit.length > 0;
  caught += hit;
  rows.push(`${hit ? 'CAUGHT' : 'missed'}  ${c.id}  ${c.problem_type.padEnd(26)} lint:${lint.map((x) => x.rule).join(',') || '-'}${critic ? `  critic:${crit.map((x) => x.rule).join(',') || '-'}` : ''}`);
  if (c.fixed_version && critic) {
    fixedTotal++;
    const fq = toQ({ ...c, options: c.options }, c.fixed_version);
    const v = await critic(fq);
    if (v?.pass) fixedPass++;
  }
}
console.log(rows.join('\n'));
console.log(`\nCaught ${caught}/${cases.length} flagged questions (${useCritic ? 'lint + critic' : 'lint only'}).`);
if (critic) console.log(`Reviewer-fixed versions that passed the critic: ${fixedPass}/${fixedTotal}.`);
