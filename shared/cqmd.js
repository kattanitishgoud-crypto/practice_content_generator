// Classroom quiz Markdown: base question first, then its variants, packs under Quiz A and Quiz B.
import { VARIANTS } from './lint.js';

export function cqMarkdown(q, { round = null, statuses = false } = {}) {
  const L = [`# ${q.session}: Classroom Quiz A and B${round ? ` (review round ${round})` : ''}`, ''];
  for (const qz of ['A', 'B']) {
    const quiz = q.quizzes[qz];
    L.push(`## Classroom Quiz ${qz}`, '', `Sections: ${quiz.sections || ''}`, '');
    quiz.packs.forEach((p, pi) => {
      L.push(`### ${qz}${pi + 1}. ${p.topic}`, '', `**Learning outcome:** ${p.outcome_text}  `, `**Bloom:** ${p.bloom} · **Base key:** \`${p.base_key}\``, '');
      p.items.forEach((it, ii) => {
        L.push(`#### ${qz}${pi + 1}.${ii + 1} · ${VARIANTS[it.variant] || it.variant}${statuses && it.status === 'approved' ? ' · approved' : ''}`, '', it.stem, '');
        it.options.forEach((o, k) => L.push(`${String.fromCharCode(65 + k)}. ${o.text}${o.correct ? ' ✅' : ''}  `));
        L.push('', `**Explanation:** ${it.explanation}`, '');
      });
    });
  }
  return L.join('\n');
}

