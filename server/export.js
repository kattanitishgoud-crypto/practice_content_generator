// Classroom Quiz portal export: the same output as cq.py export.
//   output/<slug>/classroom_quiz_A.json, classroom_quiz_B.json, Default_new/<uuid4>.json ×2,
//   Default_new.zip (layout of the reference upload), classroom_quiz_final.md
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { ROOT } from './store.js';
import { lintCqRun, cqItems } from '../shared/lint.js';
import { cqMarkdown } from '../shared/cqmd.js';

export function portalItem(q, p, it) {
  return {
    question_id: crypto.randomUUID(),
    question_key: it.key,
    skills: [],
    toughness: p.toughness || 'EASY',
    question_type: it.type,
    question: { content: it.stem.trim(), content_type: 'MARKDOWN', tag_names: [p.bloom, q.session, p.base_key, p.outcome, p.topic], multimedia: [] },
    options: it.options.map((o) => ({ content: o.text.trim(), content_type: 'MARKDOWN', is_correct: !!o.correct, multimedia: [] })),
    explanation_for_answer: { content: it.explanation.trim(), content_type: 'MARKDOWN' },
  };
}

// Minimal ZIP writer (deflate), enough for the portal upload.
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = (buf) => { let c = 0xffffffff; for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
export function zip(files) {
  const parts = [], central = [];
  let offset = 0;
  for (const { name, data } of files) {
    const raw = Buffer.from(data, 'utf8'), comp = zlib.deflateRawSync(raw), nm = Buffer.from(name, 'utf8'), crc = crc32(raw);
    const local = Buffer.alloc(30); local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(20, 4); local.writeUInt16LE(0x0800, 6); local.writeUInt16LE(8, 8);
    local.writeUInt32LE(0, 10); local.writeUInt32LE(crc, 14); local.writeUInt32LE(comp.length, 18); local.writeUInt32LE(raw.length, 22); local.writeUInt16LE(nm.length, 26); local.writeUInt16LE(0, 28);
    parts.push(local, nm, comp);
    const c = Buffer.alloc(46); c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(0x0800, 8); c.writeUInt16LE(8, 10);
    c.writeUInt32LE(0, 12); c.writeUInt32LE(crc, 16); c.writeUInt32LE(comp.length, 20); c.writeUInt32LE(raw.length, 24); c.writeUInt16LE(nm.length, 28);
    c.writeUInt32LE(offset, 42); central.push(c, nm);
    offset += 30 + nm.length + comp.length;
  }
  const cd = Buffer.concat(central);
  const end = Buffer.alloc(22); end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10); end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, cd, end]);
}

export function exportCq(q, { force = false } = {}) {
  const lint = lintCqRun(q);
  const ne = Object.values(lint.errors).flat().length + lint.quiz.filter((x) => x[0] === 'E').length;
  if (ne && !force) {
    const details = [...Object.entries(lint.errors).flatMap(([k, es]) => es.map((e) => ({ key: k, error: e }))), ...lint.quiz.filter((x) => x[0] === 'E').map((x) => ({ key: '', error: x[1] }))];
    throw Object.assign(new Error(`${ne} checker errors remain.`), { status: 400, details });
  }
  const pending = [...cqItems(q)].filter(([, , , , it]) => it.status !== 'approved').map(([, , , , it]) => it.key);
  if (pending.length && !force) throw Object.assign(new Error(`${pending.length} questions are not approved yet.`), { status: 400 });
  const slug = (q.session_slug || 'classroom_quiz').replace(/[^\w-]+/g, '_');
  const out = path.join(ROOT, 'output', slug);
  fs.mkdirSync(path.join(out, 'Default_new'), { recursive: true });
  const files = [];
  const counts = {};
  for (const qz of ['A', 'B']) {
    const items = q.quizzes[qz].packs.flatMap((p) => p.items.map((it) => portalItem(q, p, it)));
    const ids = items.map((x) => x.question_id);
    if (new Set(ids).size !== ids.length || !ids.every((i) => /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(i))) throw new Error('question ids are not unique uuid4');
    const text = JSON.stringify(items, null, 2);
    fs.writeFileSync(path.join(out, `classroom_quiz_${qz}.json`), text, 'utf8');
    const member = `Default_new/${crypto.randomUUID()}.json`;
    fs.writeFileSync(path.join(out, member), text, 'utf8');
    files.push({ name: member, data: text });
    counts[qz] = items.length;
  }
  const z = zip(files);
  fs.writeFileSync(path.join(out, 'Default_new.zip'), z);
  fs.writeFileSync(path.join(out, 'classroom_quiz_final.md'), cqMarkdown(q), 'utf8');
  return { folder: out, counts, zip_base64: z.toString('base64'), members: files.map((f) => f.name) };
}
