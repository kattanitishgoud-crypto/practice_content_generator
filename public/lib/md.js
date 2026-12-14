// The review MD file: one block per question, right answer marked.

const L = ['A', 'B', 'C', 'D'];

export function questionMD(q, n) {
  const lines = [];
  lines.push(`### Q${n}. ${q.topic}  \`${q.format}\``);
  lines.push('');
  lines.push(`**Learning outcome:** ${q.outcome}`);
  lines.push('');
  lines.push(q.stem.replace(/\n/g, '  \n'));
  if (q.code) {
    lines.push('');
    lines.push('```python');
    lines.push(q.code.replace(/\s+$/, ''));
    lines.push('```');
  }
  lines.push('');
  q.options.forEach((o, i) => {
    const mark = i === q.answer_index ? ' ✅' : '';
    lines.push(`${L[i]}. ${o}${mark}  `);
  });
  lines.push('');
  lines.push(`**Explanation:** ${q.explanation}`);
  lines.push('');
  lines.push(`<sub>Source: "${q.source_quote}"</sub>`);
  return lines.join('\n');
}

export function reviewMD({ title, questions, round, files }) {
  const head = [
    `# ${title}: MCQ practice (review round ${round})`,
    '',
    `Source files: ${files.map((f) => f.name).join(', ')}  `,
    `Questions: ${questions.length}`,
    '',
    '---',
    '',
  ];
  return head.join('\n') + questions.map((q, i) => questionMD(q, i + 1)).join('\n\n---\n\n') + '\n';
}

// The final MD after approval: same blocks, no review round, no material tags.
const untag = (t) => String(t ?? '').replace(/\s*\[F\d+[^\]]*\]/g, '').trim();
export function finalMD({ title, questions, files }) {
  const head = [`# ${title}: MCQ practice (approved)`, '', `Source files: ${files.map((f) => f.name).join(', ')}  `, `Questions: ${questions.length}`, '', '---', ''];
  return head.join('\n') + questions.map((q, i) => questionMD({ ...q, explanation: untag(q.explanation) }, i + 1)).join('\n\n---\n\n') + '\n';
}
