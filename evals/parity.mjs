// Parity: the JS checker must report exactly what cq.py reported on the same quizzes.
import fs from 'node:fs';
import { lintCqRun } from '../shared/lint.js';
const exp = JSON.parse(fs.readFileSync(new URL('./cq/checker_parity_expected.json', import.meta.url)));
const files = { planted_t1: 'cq/planted_defects_t1/quiz.json', data_ingestion_final: 'cq/data_ingestion_run/quiz.json', data_ingestion_before_r2: 'cq/data_ingestion_run/quiz_before_r2.json' };
const tag = (s) => (s.match(/^\[([\w-]+)\]/) || [, s.slice(0, 30)])[1];
let bad = 0;
for (const [name, f] of Object.entries(files)) {
  const q = JSON.parse(fs.readFileSync(new URL(f, import.meta.url)));
  const r = lintCqRun(q);
  for (const kind of ['errors', 'warns']) {
    for (const k of new Set([...Object.keys(exp[name][kind]), ...Object.keys(r[kind])])) {
      const a = JSON.stringify((exp[name][kind][k] || []).slice().sort()), b = JSON.stringify((r[kind][k] || []).map(tag).sort());
      if (a !== b) { bad++; console.log(`DIFF ${name} ${kind} ${k}\n  py: ${a}\n  js: ${b}`); }
    }
  }
  const qa = JSON.stringify(exp[name].quiz.map((x) => x[0])), qb = JSON.stringify(r.quiz.map((x) => x[0]));
  if (qa !== qb) { bad++; console.log(`DIFF ${name} quiz-level py ${JSON.stringify(exp[name].quiz)} js ${JSON.stringify(r.quiz)}`); }
  const ne = Object.values(r.errors).flat().length, nw = Object.values(r.warns).flat().length;
  console.log(`${name}: ${ne} errors, ${nw} warnings`);
}
console.log(bad ? `PARITY FAILED: ${bad} difference(s)` : 'PARITY OK: the JS checker matches cq.py exactly');
process.exit(bad ? 1 : 0);
