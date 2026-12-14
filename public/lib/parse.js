// Turns uploaded HTML / PDF / MD files into one tagged plain-text material.
// Every paragraph gets a tag [F<file> §<section> ¶<paragraph>] so the writer
// and critic can cite exactly where an answer comes from.

const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs';
const PDFJS_WORKER = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs';

const BLOCK = 'pre,h1,h2,h3,h4,h5,h6,p,li,td,th,blockquote,figcaption,dt,dd,caption,summary,div,section,article,main,aside,header,footer,body';

function clean(s) {
  return s.replace(/ /g, ' ').replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, ' ').trim();
}

/** HTML → [{heading, paras:[...]}] */
function sectionsFromHTML(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script,style,noscript,svg,canvas,iframe,template,nav,button,input,select').forEach((n) => n.remove());
  const sections = [];
  let cur = { heading: doc.title || 'Start', paras: [] };
  let lastSlide = null;
  const seen = new Set();
  const walker = doc.createTreeWalker(doc.body || doc.documentElement, NodeFilter.SHOW_TEXT);
  const order = [];
  while (walker.nextNode()) {
    const t = walker.currentNode;
    if (!t.nodeValue.trim()) continue;
    const el = t.parentElement?.closest(BLOCK);
    if (!el) continue;
    const pre = t.parentElement.closest('pre');
    const key = pre || el;
    if (seen.has(key)) {
      if (!pre) key.__txt.push(t.nodeValue);
      continue;
    }
    seen.add(key);
    key.__txt = [t.nodeValue];
    order.push(key);
  }
  for (const el of order) {
    const slide = el.closest('section, .slide, [data-slide], .reveal .slides > section');
    const isHeading = /^H[1-3]$/.test(el.tagName);
    if ((slide && slide !== lastSlide && cur.paras.length) || (isHeading && cur.paras.length)) {
      sections.push(cur);
      cur = { heading: '', paras: [] };
    }
    lastSlide = slide || lastSlide;
    if (el.tagName === 'PRE') {
      cur.paras.push('```\n' + el.textContent.replace(/\s+$/, '') + '\n```');
      continue;
    }
    const text = clean(el.__txt.join(' '));
    if (!text) continue;
    if (isHeading) { cur.heading = cur.heading ? `${cur.heading} / ${text}` : text; continue; }
    if (!cur.heading && /^H[4-6]$/.test(el.tagName)) cur.heading = text;
    cur.paras.push(el.tagName === 'LI' ? `• ${text}` : text);
  }
  if (cur.paras.length) sections.push(cur);
  return mergeShort(sections);
}

/** Merge very short fragments (slide labels) into the next paragraph. */
function mergeShort(sections) {
  for (const s of sections) {
    const out = [];
    let carry = '';
    for (const p of s.paras) {
      if (p.startsWith('```')) { if (carry) { out.push(carry); carry = ''; } out.push(p); continue; }
      const t = carry ? `${carry} ${p}` : p;
      if (t.length < 40 && !/[.?!:]$/.test(t)) carry = t;
      else { out.push(t); carry = ''; }
    }
    if (carry) out.push(carry);
    s.paras = out.filter((p, i) => p !== out[i - 1]);
  }
  return sections.filter((s) => s.paras.length);
}

function sectionsFromMD(md) {
  const sections = [];
  let cur = { heading: 'Start', paras: [] };
  const blocks = md.replace(/\r/g, '').split(/\n(?=```)|(?<=```)\n/);
  let buf = [];
  const lines = md.replace(/\r/g, '').split('\n');
  let inCode = false, code = [];
  const flush = () => { const t = clean(buf.join('\n')); if (t) cur.paras.push(t); buf = []; };
  for (const line of lines) {
    if (/^```/.test(line)) {
      if (inCode) { cur.paras.push('```\n' + code.join('\n') + '\n```'); code = []; inCode = false; }
      else { flush(); inCode = true; }
      continue;
    }
    if (inCode) { code.push(line); continue; }
    const h = line.match(/^#{1,3}\s+(.*)/);
    if (h) { flush(); if (cur.paras.length) sections.push(cur); cur = { heading: h[1].trim(), paras: [] }; continue; }
    if (!line.trim()) { flush(); continue; }
    if (/^\s*([-*+]|\d+\.)\s+/.test(line)) { flush(); buf.push('• ' + line.replace(/^\s*([-*+]|\d+\.)\s+/, '')); flush(); continue; }
    buf.push(line);
  }
  flush();
  if (cur.paras.length) sections.push(cur);
  void blocks;
  return sections;
}

async function sectionsFromPDF(arrayBuffer) {
  const pdfjs = await import(PDFJS);
  pdfjs.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
  const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
  const sections = [];
  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    const tc = await page.getTextContent();
    const lines = [];
    let line = '';
    for (const it of tc.items) {
      line += it.str;
      if (it.hasEOL) { lines.push(line); line = ''; }
    }
    if (line) lines.push(line);
    const paras = [];
    let buf = '';
    for (const l of lines.map((x) => x.trim())) {
      if (!l) { if (buf) { paras.push(buf); buf = ''; } continue; }
      buf = buf ? `${buf} ${l}` : l;
      if (/[.?!:]$/.test(l) && buf.length > 60) { paras.push(buf); buf = ''; }
    }
    if (buf) paras.push(buf);
    if (paras.length) sections.push({ heading: `Page ${p}`, paras: paras.map(clean) });
  }
  return sections;
}

export async function parseFile(file) {
  const name = file.name;
  const ext = name.toLowerCase().split('.').pop();
  if (ext === 'pdf') return { name, sections: await sectionsFromPDF(await file.arrayBuffer()) };
  const text = await file.text();
  if (ext === 'html' || ext === 'htm') return { name, sections: sectionsFromHTML(text) };
  if (ext === 'md' || ext === 'markdown' || ext === 'txt') return { name, sections: sectionsFromMD(text) };
  throw new Error(`${name}: only HTML, PDF and MD files are supported.`);
}

/** Build the tagged material string from parsed files. */
export function buildMaterial(parsed) {
  const out = [];
  parsed.forEach((f, fi) => {
    out.push(`=== F${fi + 1}: ${f.name} ===`);
    f.sections.forEach((s, si) => {
      out.push(`\n## [F${fi + 1} §${si + 1}] ${s.heading || '(untitled)'}`);
      s.paras.forEach((p, pi) => out.push(`[F${fi + 1} §${si + 1} ¶${pi + 1}] ${p}`));
    });
    out.push('');
  });
  return out.join('\n');
}

/** Word share of every section, for the Quiz A / Quiz B split: "F1 §6 (31%) Heading". */
export function sectionStats(parsed) {
  const rows = [];
  parsed.forEach((f, fi) => f.sections.forEach((s, si) => {
    rows.push({ tag: `F${fi + 1} §${si + 1}`, heading: s.heading || '(untitled)', words: s.paras.join(' ').split(/\s+/).filter(Boolean).length });
  }));
  const total = rows.reduce((a, r) => a + r.words, 0) || 1;
  let cum = 0;
  return rows.map((r) => { cum += r.words; return `${r.tag} (${Math.round((100 * cum) / total)}%) ${r.heading.slice(0, 80)}`; }).join('\n');
}
