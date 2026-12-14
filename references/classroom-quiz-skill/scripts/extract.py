"""Turn one or more session files (HTML deck/page, PDF, Markdown) into numbered sections.

    python -I extract.py <run_dir> <file1> [file2 ...]

Writes, inside <run_dir>:
  source.md      every section, numbered [S01], [S02]... in the order the files were given
  sections.json  index, file, title, word count, and whether the section has code
and prints a table plus the section nearest the word-count midpoint (a starting point for the
Quiz A / Quiz B split, which is then moved to the nearest real topic boundary).

HTML: each element whose class list contains "slide" is a section (web-slide decks). Without slides,
the page is split at <h1>/<h2>. PDF: one section per page. Markdown: split at #/## headings.
Images, data URIs, scripts and styles are dropped; <pre>/<code> blocks are kept as fenced code.
"""
import json
import re
import sys
from pathlib import Path

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass


def _clean(text: str) -> str:
    lines = [re.sub(r"[ \t ]+", " ", ln).strip() for ln in text.splitlines()]
    out, blank = [], False
    for ln in lines:
        if not ln:
            if not blank and out:
                out.append("")
            blank = True
        else:
            out.append(ln)
            blank = False
    return "\n".join(out).strip()


def _html_block_text(node) -> str:
    """Text of a BeautifulSoup node with code blocks fenced and block elements on their own lines."""
    from bs4 import NavigableString, Tag

    parts = []

    def walk(n):
        if isinstance(n, NavigableString):
            parts.append(str(n))
            return
        if not isinstance(n, Tag):
            return
        name = n.name.lower()
        if name in ("script", "style", "img", "svg", "noscript", "iframe", "video", "audio"):
            return
        if name == "pre":
            code = n.get_text()
            parts.append("\n```\n" + code.strip("\n") + "\n```\n")
            return
        if name == "br":
            parts.append("\n")
            return
        block = name in ("p", "div", "li", "tr", "h1", "h2", "h3", "h4", "h5", "h6", "section",
                         "article", "table", "ul", "ol", "blockquote", "figcaption", "header", "footer")
        if name == "li":
            parts.append("\n- ")
        elif block:
            parts.append("\n")
        if name in ("td", "th"):
            parts.append(" | ")
        for c in n.children:
            walk(c)
        if block:
            parts.append("\n")

    walk(node)
    return _clean("".join(parts))


def _title_of(node, fallback: str) -> str:
    h = node.find(["h1", "h2", "h3", "h4"])
    t = h.get_text(" ", strip=True) if h else ""
    return (t or fallback)[:90]


def extract_html(path: Path):
    from bs4 import BeautifulSoup

    raw = path.read_text(encoding="utf-8", errors="replace")
    raw = re.sub(r"data:[^\"')\s]+", "", raw)          # drop embedded images
    soup = BeautifulSoup(raw, "html.parser")
    for t in soup(["script", "style", "noscript"]):
        t.decompose()

    def is_slide(tag):
        cls = tag.get("class") or []
        return tag.name in ("section", "div", "article") and "slide" in cls

    slides = [s for s in soup.find_all(is_slide) if not s.find_parent(is_slide)]
    sections = []
    if slides:
        for i, s in enumerate(slides, 1):
            text = _html_block_text(s)
            if text:
                sections.append((_title_of(s, text.splitlines()[0]), text))
        return sections

    body = soup.body or soup
    current_title, buf = path.stem, []
    for el in body.find_all(["h1", "h2", "p", "pre", "ul", "ol", "table", "h3", "h4", "blockquote"]):
        if el.find_parent(["p", "pre", "ul", "ol", "table", "blockquote"]):
            continue
        if el.name in ("h1", "h2"):
            if buf:
                sections.append((current_title, _clean("\n".join(buf))))
            current_title, buf = el.get_text(" ", strip=True)[:90], [el.get_text(" ", strip=True)]
        else:
            buf.append(_html_block_text(el))
    if buf:
        sections.append((current_title, _clean("\n".join(buf))))
    return [s for s in sections if s[1]]


def extract_pdf(path: Path):
    sections = []
    try:
        import pdfplumber

        with pdfplumber.open(str(path)) as pdf:
            pages = [(p.extract_text() or "") for p in pdf.pages]
    except Exception:
        from pypdf import PdfReader

        pages = [(p.extract_text() or "") for p in PdfReader(str(path)).pages]
    for i, txt in enumerate(pages, 1):
        txt = _clean(txt)
        if txt:
            sections.append((f"Page {i}: " + txt.splitlines()[0][:80], txt))
    if not sections:
        print(f"WARNING: no text found in {path.name}. It may be a scanned PDF that needs OCR.")
    return sections


def extract_md(path: Path):
    text = path.read_text(encoding="utf-8", errors="replace")
    sections, title, buf, in_code = [], path.stem, [], False
    for ln in text.splitlines():
        if ln.strip().startswith("```"):
            in_code = not in_code
        m = None if in_code else re.match(r"^(#{1,2})\s+(.*)", ln)
        if m:
            if "".join(buf).strip():
                sections.append((title, _clean("\n".join(buf))))
            title, buf = m.group(2).strip()[:90], [ln]
        else:
            buf.append(ln)
    if "".join(buf).strip():
        sections.append((title, _clean("\n".join(buf))))
    return sections


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    run_dir = Path(sys.argv[1])
    run_dir.mkdir(parents=True, exist_ok=True)
    files = [Path(a) for a in sys.argv[2:]]
    out_md, meta, n = [], [], 0
    for f in files:
        if not f.exists():
            sys.exit(f"File not found: {f}")
        ext = f.suffix.lower()
        if ext in (".html", ".htm"):
            secs = extract_html(f)
        elif ext == ".pdf":
            secs = extract_pdf(f)
        elif ext in (".md", ".markdown", ".txt"):
            secs = extract_md(f)
        else:
            sys.exit(f"Unsupported file type: {f.name} (use .html, .pdf or .md)")
        out_md.append(f"# FILE: {f.name}\n")
        for title, text in secs:
            n += 1
            words = len(re.findall(r"\w+", text))
            has_code = "```" in text
            meta.append({"id": f"S{n:02d}", "file": f.name, "title": title, "words": words, "code": has_code})
            out_md.append(f"## [S{n:02d}] {title}\n<!-- {f.name} · {words} words{' · code' if has_code else ''} -->\n\n{text}\n")
    (run_dir / "source.md").write_text("\n".join(out_md), encoding="utf-8")
    (run_dir / "sections.json").write_text(json.dumps(meta, indent=1, ensure_ascii=False), encoding="utf-8")

    total = sum(m["words"] for m in meta) or 1
    run, mid = 0, None
    print(f"{'id':4} {'words':>6} {'cum%':>5}  title")
    for m in meta:
        run += m["words"]
        pct = 100 * run / total
        if mid is None and pct >= 50:
            mid = m["id"]
        print(f"{m['id']:4} {m['words']:6} {pct:5.0f}  {m['title'][:70]}{'  [code]' if m['code'] else ''}")
    print(f"\n{len(meta)} sections, {total} words from {len(files)} file(s) -> {run_dir / 'source.md'}")
    print(f"Word-count midpoint falls in {mid}. Move the A/B seam to the nearest topic boundary.")


if __name__ == "__main__":
    main()
