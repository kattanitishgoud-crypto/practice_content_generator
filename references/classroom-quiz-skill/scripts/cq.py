"""Classroom quiz toolkit. Works on <run_dir>/quiz.json (schema: references/formats.md §3).

    python -I cq.py plan     <run_dir>                 plan report  -> plan.md (checks the plan rules)
    python -I cq.py check    <run_dir>                 validate every item (exit 1 on errors)
    python -I cq.py review   <run_dir>                 check + packed review_rN.md + review_rN.html
    python -I cq.py feedback <run_dir> <feedback.json> apply ticks/remarks -> regen_rN.md, round += 1
    python -I cq.py export   <run_dir> <out_dir>       portal JSON (fresh uuid4) + Default_new.zip
    python -I cq.py serve    <run_dir> [port]          serve the latest review page; its Submit button saves feedback_rN.json here
    python -I cq.py wait     <run_dir> [max_seconds]   block until the reviewer submits this round (run in the background)
    python -I cq.py examples [variant] [n]             approved examples and past fixes from every run (read before writing)

The rules behind every check are in references/rules.md (the [V:code] tags).
"""
import datetime
import difflib
import html
import json
import re
import sys
import uuid
import zipfile
from collections import Counter
from pathlib import Path

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

# ── catalogue ────────────────────────────────────────────────────────────────────
VARIANTS = {
    "base": "Default question", "v2": "Alternate MCQ", "scenario": "Scenario MCQ",
    "tf_true": "True/False (True)", "tf_false": "True/False (False)",
    "sb_two": "Statement-based (two)", "sb_three": "Statement-based (three)",
    "fill": "Fill in the blank", "all": "All of the given options",
    "none": "None of the given options", "match": "Match the following", "order": "Order the steps",
    "code": "Code: output/purpose", "code_fix": "Code: find the bug",
}
BLOOMS = {"REMEMBER", "UNDERSTAND", "APPLY", "ANALYZE", "EVALUATE", "CREATE"}
SB_TWO = ["Only Statement I", "Only Statement II", "Both Statement I and Statement II",
          "Neither Statement I nor Statement II"]
SB_THREE = ["Only Statement I and Statement II", "Only Statement II and Statement III",
            "Only Statement I and Statement III", "All three statements"]
SB_ASK = "Which of the given statements is/are correct?"
BLANK = r"\_\_\_\_\_\_\_"
# Types whose option lengths are fixed by the format, so length balance does not apply.
NO_LENGTH = {"tf_true", "tf_false", "sb_two", "sb_three", "all", "none", "match", "order"}
# Types whose key sits at a position we choose (for the answer-position spread).
POSITIONED = {"base", "v2", "scenario", "fill", "code", "code_fix", "match", "order"}

BANNED = [
    r"\bin this session\b", r"\bthis session\b", r"\bin the session\b", r"\bthe session(?:'s)?\b",
    r"\bslides?\b", r"\bppt\b", r"\breading material\b", r"\btranscript\b", r"\baccording to\b",
    r"\bas discussed\b", r"\bas mentioned\b", r"\b(?:in|from) the material\b", r"\bthe material\b",
    r"\bin the text\b", r"\bour paper\b", r"\bthe lesson\b", r"\bteam ?mates?\b",
    r"\bof the above\b", r"\bsub-?folders?\b", r"\bselect all that apply\b", r"^\s*true or false\b", r"\bassertion\b",
]
HYPE = r"\b(seamless(?:ly)?|powerful|robust|cutting-edge|leverag(?:e|es|ing)|accomplish(?:es)?|intuitive|widespread|enormous|designated|orchestrat(?:e|es|ing)|bad data)\b"
ANALOGY = r"\b(?:acts|works) like\b|\bthink of (?:it|this|them) as\b|\bis like an?\b|\banalog(?:y|ies)\b"
VAGUE = r"\b(?:various|stuff|things|etc\.?|some kind of)\b"
ABSOLUTE = r"\b(?:only|always|never|exclusively|cannot|can't|impossible)\b|\bin all cases\b"
HEDGE = r"\b(?:may|might|could|possibly|perhaps)\b"
YOU = r"\byou(?:r|rs|rself|'re|'ll|'ve)?\b"
SECRET = r"\bsk-[A-Za-z0-9_-]{12,}|\bAIza[0-9A-Za-z_-]{20,}|\bhf_[A-Za-z0-9]{20,}"


# Memory shared by every run: what the reviewer approved, rejected, and how rejections were fixed.
MEMORY = Path(__file__).resolve().parent.parent / "references" / "memory"
LEARNED = Path(__file__).resolve().parent.parent / "references" / "learned-rules.md"


def remember(name, rec):
    MEMORY.mkdir(parents=True, exist_ok=True)
    rec = {"date": datetime.date.today().isoformat(), **rec}
    with (MEMORY / name).open("a", encoding="utf-8") as f:
        f.write(json.dumps(rec, ensure_ascii=False) + "\n")


def snapshot(it):
    return {"stem": it["stem"], "options": [(o["text"], bool(o.get("correct"))) for o in it["options"]],
            "explanation": it["explanation"]}


def load(run):
    return json.loads((Path(run) / "quiz.json").read_text(encoding="utf-8"))


def save(run, q):
    (Path(run) / "quiz.json").write_text(json.dumps(q, indent=1, ensure_ascii=False), encoding="utf-8")


def prose(text):
    """Text with code blocks and inline code removed: what language checks should look at."""
    text = re.sub(r"```.*?```", " ", text or "", flags=re.S)
    return re.sub(r"`[^`]*`", "CODE", text)


def plain_len(text):
    return len(re.sub(r"[`*_\\]", "", text or "").strip())


def section_ids(spec):
    """'S05–S12, S15' -> {5..12, 15}"""
    out = set()
    for a, b in re.findall(r"S(\d+)\s*(?:[–\-—]\s*S?(\d+))?", spec or ""):
        lo, hi = int(a), int(b or a)
        out.update(range(lo, hi + 1))
    return out


def iter_items(q):
    for qz in ("A", "B"):
        for pi, pack in enumerate(q["quizzes"].get(qz, {}).get("packs", []), 1):
            for ii, it in enumerate(pack.get("items", [])):
                yield qz, pi, pack, ii, it


# ── plan ─────────────────────────────────────────────────────────────────────────
def check_plan(q):
    errs = []
    outcomes = Counter()
    skip = section_ids(", ".join(q.get("skip_sections", [])))
    for qz in ("A", "B"):
        quiz = q["quizzes"].get(qz)
        if not quiz or not quiz.get("packs"):
            errs.append(f"Quiz {qz}: no packs planned")
            continue
        tf = Counter()
        allnone = 0
        for pi, p in enumerate(quiz["packs"], 1):
            tag = f"{qz}{pi} {p.get('base_key')}"
            plan = p.get("variant_plan", [])
            if not 3 <= len(plan) <= 9:
                errs.append(f"{tag}: {len(plan)} variants planned (must be 3–9)")
            bad = [v for v in plan if v not in VARIANTS or v == "base"]
            if bad:
                errs.append(f"{tag}: unknown variant types {bad}")
            if len(set(plan)) != len(plan):
                errs.append(f"{tag}: a variant type is repeated")
            for f in ("base_key", "outcome", "outcome_text", "bloom", "topic", "source"):
                if not p.get(f):
                    errs.append(f"{tag}: missing {f}")
            if p.get("bloom") and p["bloom"] not in BLOOMS:
                errs.append(f"{tag}: bloom '{p['bloom']}' not one of {sorted(BLOOMS)}")
            outcomes[p.get("outcome")] += 1
            hit = section_ids(p.get("source", "")) & skip
            if hit:
                errs.append(f"{tag}: source uses skipped (hook/recap/game) sections {sorted(hit)}")
            tf.update(v for v in plan if v.startswith("tf_"))
            allnone += sum(v in ("all", "none") for v in plan)
        if tf and not (tf["tf_true"] and tf["tf_false"]):
            errs.append(f"Quiz {qz}: plan has True/False items but not both a True-keyed and a False-keyed one")
        if allnone > 2:
            errs.append(f"Quiz {qz}: {allnone} all/none variants planned (max 2 per quiz)")
    for o, n in outcomes.items():
        if n > 1:
            errs.append(f"Outcome '{o}' is used by {n} packs (outcomes must be unique)")
    return errs


def cmd_plan(run):
    q = load(run)
    errs = check_plan(q)
    L = [f"# Plan: {q['session']}", "",
         f"Files: {', '.join(q.get('files', []))}  ",
         f"Skipped sections (hook/recap/game/closing): {', '.join(q.get('skip_sections', [])) or 'none'}  ",
         f"Names kept out of the questions: {', '.join(q.get('avoid_terms', [])) or 'none'}", ""]
    total_items = 0
    for qz in ("A", "B"):
        quiz = q["quizzes"][qz]
        packs = quiz["packs"]
        n = sum(1 + len(p["variant_plan"]) for p in packs)
        total_items += n
        L += [f"## {quiz['title']}: sections {quiz['sections']}", "",
              f"Topics: {'; '.join(quiz.get('topics', []))}", "",
              f"{len(packs)} base questions, {n - len(packs)} variants, **{n} questions in total**.", "",
              "| # | Learning outcome | Bloom | Source | Variants | Types |", "|---|---|---|---|---|---|"]
        for i, p in enumerate(packs, 1):
            L.append(f"| {qz}{i} | {p['outcome_text']} | {p['bloom']} | {p['source']} | "
                     f"{len(p['variant_plan'])} | {', '.join(VARIANTS[v] for v in p['variant_plan'] if v in VARIANTS)} |")
        L.append("")
        why = [(f"{qz}{i}", p.get("variant_reasons", {})) for i, p in enumerate(packs, 1) if p.get("variant_reasons")]
        if why:
            L += ["Why the variant count differs by question:", ""]
            for tag, r in why:
                L.append(f"- **{tag}**: " + "; ".join(f"{VARIANTS.get(k, k)}: {v}" for k, v in r.items()))
            L.append("")
    L.append(f"**Total: {total_items} questions across both quizzes.**")
    if errs:
        L += ["", "## Plan problems", ""] + [f"- {e}" for e in errs]
    (Path(run) / "plan.md").write_text("\n".join(L) + "\n", encoding="utf-8")
    print("\n".join(L))
    print(f"\n-> {Path(run) / 'plan.md'}")
    sys.exit(1 if errs else 0)


# ── item validation ──────────────────────────────────────────────────────────────
def check_item(q, pack, idx, it):
    E, W = [], []
    v = it.get("variant", "")
    stem, expl = it.get("stem", ""), it.get("explanation", "")
    opts = it.get("options", [])
    texts = [o.get("text", "") for o in opts]
    correct = [i for i, o in enumerate(opts) if o.get("correct")]
    sp = prose(stem)

    # identity
    if v not in VARIANTS:
        E.append(f"[key] unknown variant '{v}'")
    want = pack["base_key"] + ("" if v == "base" else f"_{v}")
    if it.get("key") != want:
        E.append(f"[key] key should be '{want}'")
    if idx == 0 and v != "base":
        E.append("[key] the first item of a pack must be the base question")
    if not re.fullmatch(r"[a-z0-9_]+", it.get("key", "")):
        E.append("[key] keys are lowercase snake_case")

    # type and correct count
    multi = v == "multi"
    if it.get("type") != "MULTIPLE_CHOICE":
        E.append("[type] every question is single-answer MULTIPLE_CHOICE (no multi-select)")
    if multi and not 2 <= len(correct) <= 3:
        E.append(f"[multi] multi-select needs 2–3 correct options, has {len(correct)}")
    if not multi and len(correct) != 1:
        E.append(f"[correct-count] needs exactly one correct option, has {len(correct)}")

    # options
    n_expected = 2 if v.startswith("tf_") else 4
    if len(opts) != n_expected:
        E.append(f"[option-count] {len(opts)} options (needs {n_expected})")
    norm = [re.sub(r"\W+", " ", t).strip().lower() for t in texts]
    if len(set(norm)) != len(norm):
        E.append("[dup-option] two options are the same")
    for t in texts:
        if not t.strip():
            E.append("[option-count] empty option")
        if re.search(r"[^.]\.\s*$", t) and "```" not in t:
            E.append(f"[option-period] option ends with a full stop: “{t[-40:]}”")
        if ";" in prose(t):
            W.append(f"[semicolon] stray semicolon in option: “{t[:50]}”")

    # variant shapes
    if v.startswith("tf_"):
        if texts != ["True", "False"]:
            E.append("[tf] options must be exactly True, False (in that order)")
        elif correct != [0 if v == "tf_true" else 1]:
            E.append(f"[tf] the key must be {'True' if v == 'tf_true' else 'False'} for {v}")
        if sp.rstrip().endswith("?"):
            E.append("[tf] a True/False stem is a statement, not a question")
    if v in ("sb_two", "sb_three"):
        want_opts = SB_TWO if v == "sb_two" else SB_THREE
        if texts != want_opts:
            E.append(f"[sb] options must be exactly: {' | '.join(want_opts)}")
        need = ["Statement I:", "Statement II:"] + (["Statement III:"] if v == "sb_three" else [])
        for s in need:
            if s not in stem:
                E.append(f"[sb] stem is missing “{s}”")
        if v == "sb_two" and "Statement III:" in stem:
            E.append("[sb] sb_two has a third statement")
        if not stem.rstrip().endswith(SB_ASK):
            E.append(f"[sb] stem must end with “{SB_ASK}”")
    if v == "fill":
        n = stem.count(BLANK)
        if n != 1:
            E.append(f"[fill] needs exactly one blank {BLANK} (found {n})")
        if re.search(r"(?<!\\)_{3,}", stem.replace(BLANK, "")):
            E.append("[fill] unescaped ___ blank; use \\_\\_\\_\\_\\_\\_\\_")
    elif BLANK in stem:
        E.append("[fill] only fill variants contain a blank")
    if v in ("all", "none"):
        last = "All of the given options" if v == "all" else "None of the given options"
        if not texts or texts[-1] != last:
            E.append(f"[all-none] the last option must be exactly “{last}”")
        if correct != [len(opts) - 1]:
            E.append(f"[all-none] the key must be the last option (“{last}”)")
        if v == "none" and re.search(r"\b(?:not|except)\b", sp, re.I):
            E.append("[all-none] a 'none' variant must not use a negative stem")
    elif any("of the given options" in t for t in texts):
        E.append("[all-none] 'All/None of the given options' appears outside an all/none variant")
    if v == "match":
        nums = re.findall(r"(?m)^\s*(\d)\.\s+\S", stem)
        lets = re.findall(r"(?m)^\s*([A-E])\.\s+\S", stem)
        if not (3 <= len(nums) <= 5 and len(nums) == len(lets)):
            E.append(f"[match] needs 3–5 numbered items and the same number of lettered items (found {len(nums)}/{len(lets)})")
        if re.search(r"\blist\s+i{1,2}\b|\bcolumn\s+(?:[ab12]|i{1,2})\b", stem, re.I):
            E.append("[match] use descriptive headers, not List I / Column A")
        k = len(nums)
        for t in texts:
            pairs = re.findall(r"(\d)-([A-E])", t)
            if (not re.fullmatch(r"\d-[A-E](?:, \d-[A-E])+", t.strip()) or len(pairs) != k
                    or sorted(a for a, _ in pairs) != [str(i) for i in range(1, k + 1)]
                    or len({b for _, b in pairs}) != k):
                E.append(f"[match] option “{t}” is not a full mapping like 1-B, 2-A, 3-D, 4-C")
                break
    if v == "order":
        lets = re.findall(r"(?m)^\s*([A-E])\.\s+\S", stem)
        if not 4 <= len(lets) <= 5:
            E.append(f"[order] needs 4–5 lettered steps (found {len(lets)})")
        for t in texts:
            seq = [s.strip() for s in t.split("→")]
            if sorted(seq) != sorted(lets) or len(seq) != len(lets):
                E.append(f"[order] option “{t}” is not a full sequence like B → A → D → C")
                break
    if v in ("code", "code_fix"):
        if not re.search(r"```[a-zA-Z]+\n", stem):
            E.append("[code-fence] code variants show the code in a fenced block with its language")
    for block in re.findall(r"```.*?```", stem + "\n" + "\n".join(texts), flags=re.S):
        if re.search(r"(?m)^\s*(?:#\s*)?(?:\.\.\.|…)\s*$", block):
            E.append("[code-ellipsis] code has an elided '...' line; show the full code")
    if re.search(r"\bgiven (?:code|snippet|program|function)\b|\bcode below\b|\bfollowing code\b", sp, re.I) and "```" not in stem:
        E.append("[given-missing] stem refers to code that is not shown")
    if re.search(r"\bgiven (?:table)\b", sp, re.I) and "|" not in stem:
        E.append("[given-missing] stem refers to a table that is not shown")
    if re.search(r"\b(?:given|following|below|above|shown)\s+(?:image|diagram|screenshot|picture|figure)\b"
                 r"|\b(?:image|diagram|screenshot|picture|figure)\s+(?:below|above|shown)\b", sp, re.I):
        E.append("[given-missing] no images in classroom quizzes; describe it in text instead")

    # length balance
    # Short term options (names, single words) are exempt: their length is the term itself.
    if v not in NO_LENGTH and len(texts) >= 3 and correct and max(plain_len(t) for t in texts) > 20:
        L = [plain_len(t) for t in texts]
        if multi:
            mx, mn = max(L), max(1, min(L))
            if mx > 20 and mx / mn > 1.8:
                E.append(f"[length] option lengths {L} are too uneven (max/min {mx / mn:.1f} > 1.8)")
        else:
            c = L[correct[0]]
            wrong = [l for i, l in enumerate(L) if i != correct[0]]
            mx, mn = max(L), max(1, min(L))
            if c > 1.15 * max(wrong) and c - max(wrong) >= 5:
                E.append(f"[length] the key ({c} chars) is clearly the longest (longest distractor {max(wrong)})")
            elif c == mx and c > max(wrong):
                W.append(f"[length] the key ({c} chars) is the longest option; trim it or lengthen a distractor")
            if mx > 20 and mx / mn > 1.8:
                E.append(f"[length] option lengths {L} are too uneven (max/min {mx / mn:.1f} > 1.8)")
            elif mx > 20 and mx / mn > 1.5:
                W.append(f"[length] option lengths {L} are uneven (max/min {mx / mn:.1f})")

    # elimination tells
    if v in POSITIONED and not multi and len(correct) == 1 and len(texts) == 4:
        right = texts[correct[0]]
        wrong = [t for i, t in enumerate(texts) if i != correct[0]]
        if not re.search(ABSOLUTE, prose(right), re.I) and all(re.search(ABSOLUTE, prose(w), re.I) for w in wrong):
            E.append("[absolutes] every distractor has only/always/never and the key has none")
        if re.search(HEDGE, prose(right), re.I):
            W.append("[hedge] the key hedges (may/might/could); state it definitively")

    # language: stem, options, explanation
    fields = [("stem", stem), ("explanation", expl)] + [(f"option {chr(65 + i)}", t) for i, t in enumerate(texts)]
    avoid = [t for t in q.get("avoid_terms", []) if t.strip()]
    for name, text in fields:
        p = prose(text)
        for pat in BANNED:
            m = re.search(pat, p, re.I | re.M)
            if m:
                E.append(f"[banned-phrase] {name}: “{m.group(0)}”")
                break
        for term in avoid:
            if re.search(r"\b" + re.escape(term) + r"\b", p, re.I):
                E.append(f"[avoid-term] {name}: “{term}” (running-example name; use the generic term)")
        m = re.search(YOU, p, re.I)
        if m:
            E.append(f"[you] {name}: “{m.group(0)}” (use 'we' or a neutral form)")
        m = re.search(HYPE, p, re.I)
        if m:
            E.append(f"[hype] {name}: “{m.group(0)}”")
        m = re.search(ANALOGY, p, re.I)
        if m:
            W.append(f"[analogy] {name}: “{m.group(0)}” (no analogies in quizzes)")
        m = re.search(VAGUE, p, re.I)
        if m:
            W.append(f"[vague] {name}: “{m.group(0)}”")
        m = re.search(r"\b(\w{2,})\s+\1\b", p, re.I)
        if m and m.group(1).lower() not in ("that", "had"):
            E.append(f"[grammar] {name}: doubled word “{m.group(0)}”")
        if re.search(r"\s[,.?!:]|  +\S", p.strip()) and "```" not in text:
            W.append(f"[grammar] {name}: space before punctuation or double space")
        if re.search(r"https?://|\]\(", text):
            E.append(f"[link] {name}: no links or URLs")
        if re.search(SECRET, text):
            E.append(f"[secret] {name}: looks like an API key")

    # learned rules: abbreviations expanded in each stem, no odd glyphs, activity names over "the X step"
    for abbr, full in q.get("expand_terms", {}).items():
        if re.search(r"\b" + re.escape(abbr) + r"\b", sp) and full.lower() not in sp.lower():
            E.append(f"[expand] stem uses {abbr} without its full form “{abbr} ({full})”")
    for name, text in fields:
        m = re.search(r"[\u2E80-\u9FFF\uF900-\uFAFF]", prose(text))
        if m:
            E.append(f"[glyph] {name}: unusual symbol “{m.group(0)}”; describe the case in words")
    m = re.search(r"\bthe (?:\w+ ){1,2}step\b", sp, re.I)
    if m:
        W.append(f"[step-name] stem says “{m.group(0)}”; prefer the activity name (document parsing, document cleaning…)")

    # stem length (prose only, without statement/list lines)
    body = "\n".join(l for l in prose(stem).splitlines()
                     if not re.match(r"\s*(?:Statement [IV]+:|\d\.\s|[A-E]\.\s|\|)", l))
    words = len(re.findall(r"\w+", body))
    limit = 60 if v in ("scenario", "code", "code_fix") else 35
    if words > limit:
        W.append(f"[stem-long] stem prose is {words} words (aim for ≤ {limit})")

    # explanation
    if not expl.strip():
        E.append("[explanation] missing")
    elif len(expl) < 60:
        W.append("[explanation] very short; say why the key is right and why the closest distractor is wrong")
    if re.search(r"\boption[_ ]?\d\b|\boption [a-d]\b|\bOPTION_", expl, re.I):
        E.append("[expl-option-ref] quote the option's text instead of 'Option 2'")
    if v.startswith("tf_") and re.search(r"^\s*(?:true|false)\b\.?\s*$", expl, re.I):
        E.append("[explanation] explain why, not just True/False")
    return E, W


def check_all(q):
    errors, warns = {}, {}
    seen = {}
    for qz, pi, pack, ii, it in iter_items(q):
        E, W = check_item(q, pack, ii, it)
        k = it.get("key", f"{qz}{pi}.{ii}")
        if k in seen:
            E.append(f"[key] duplicate key (also in {seen[k]})")
        seen[k] = f"{qz}{pi}"
        errors[k], warns[k] = E, W

    # stems: exact and near duplicates across the whole run
    stems = [(it["key"], re.sub(r"\W+", " ", prose(it.get("stem", ""))).lower().strip())
             for *_, it in iter_items(q)]
    for i in range(len(stems)):
        for j in range(i + 1, len(stems)):
            a, b = stems[i][1], stems[j][1]
            if not a or not b or min(len(a.split()), len(b.split())) < 12:
                continue
            r = 1.0 if a == b else difflib.SequenceMatcher(None, a, b).ratio()
            if r >= 0.97 and not stems[j][0].endswith(("tf_true", "tf_false")):
                errors[stems[j][0]].append(f"[duplicate] stem is the same as {stems[i][0]}")
            elif r >= 0.88:
                warns[stems[j][0]].append(f"[duplicate] stem is very close to {stems[i][0]} ({r:.0%})")

    quiz_issues = []
    outcomes = Counter()
    for qz in ("A", "B"):
        quiz = q["quizzes"].get(qz, {})
        items = [(p, it) for p in quiz.get("packs", []) for it in p.get("items", [])]
        for p in quiz.get("packs", []):
            outcomes[p.get("outcome")] += 1
            nv = sum(1 for it in p.get("items", []) if it.get("variant") != "base")
            if p.get("items") and not 3 <= nv <= 9:
                quiz_issues.append(("E", f"Quiz {qz} · {p['base_key']}: {nv} variants (must be 3–9)"))
            planned = set(p.get("variant_plan", []))
            have = {it.get("variant") for it in p.get("items", [])} - {"base"}
            if p.get("items") and planned != have:
                quiz_issues.append(("W", f"Quiz {qz} · {p['base_key']}: variants differ from the plan "
                                         f"(missing {sorted(planned - have)}, extra {sorted(have - planned)})"))
        tf = Counter(it["variant"] for _, it in items if it.get("variant", "").startswith("tf_"))
        if tf and not (tf["tf_true"] and tf["tf_false"]):
            quiz_issues.append(("E", f"Quiz {qz}: has True/False items but not both a True-keyed and a False-keyed one [tf-balance]"))
        an = sum(it.get("variant") in ("all", "none") for _, it in items)
        if an > 2:
            quiz_issues.append(("E", f"Quiz {qz}: {an} all/none items (max 2) [all-none]"))
        pos = [next(i for i, o in enumerate(it["options"]) if o.get("correct"))
               for _, it in items if it.get("variant") in POSITIONED and it.get("type") == "MULTIPLE_CHOICE"
               and sum(bool(o.get("correct")) for o in it.get("options", [])) == 1]
        if len(pos) >= 5:
            c = Counter(pos)
            top, n = c.most_common(1)[0]
            if n / len(pos) > 0.40:
                quiz_issues.append(("E", f"Quiz {qz}: {n} of {len(pos)} keys sit at option {chr(65 + top)} "
                                         f"(max 40%); spread to {dict(sorted((chr(65 + k), v) for k, v in c.items()))} [positions]"))
        sb = [next(i for i, o in enumerate(it["options"]) if o.get("correct"))
              for _, it in items if it.get("variant", "").startswith("sb_") and any(o.get("correct") for o in it["options"])]
        if len(sb) >= 3 and len(set(sb)) == 1:
            quiz_issues.append(("W", f"Quiz {qz}: every statement-based item has the same key; vary it [positions]"))
    for o, n in outcomes.items():
        if n > 1:
            quiz_issues.append(("E", f"Outcome '{o}' is used by {n} packs (must be unique) [duplicate]"))
    return errors, warns, quiz_issues


def cmd_check(run, quiet=False):
    q = load(run)
    errors, warns, quiz_issues = check_all(q)
    ne = sum(map(len, errors.values())) + sum(1 for s, _ in quiz_issues if s == "E")
    nw = sum(map(len, warns.values())) + sum(1 for s, _ in quiz_issues if s == "W")
    if not quiet:
        for k in errors:
            for e in errors[k]:
                print(f"ERROR {k}: {e}")
            for w in warns[k]:
                print(f"warn  {k}: {w}")
        for s, m in quiz_issues:
            print(("ERROR " if s == "E" else "warn  ") + m)
        n = sum(1 for _ in iter_items(q))
        print(f"\n{n} questions checked: {ne} errors, {nw} warnings")
        print("CHECK PASSED" if ne == 0 else "CHECK FAILED: fix every ERROR, then judge each warning")
    (Path(run) / "check.json").write_text(json.dumps(
        {"errors": errors, "warnings": warns, "quiz": quiz_issues}, indent=1, ensure_ascii=False), encoding="utf-8")
    return ne, errors, warns


# ── review outputs ───────────────────────────────────────────────────────────────
def md_item(it, label, num):
    L = [f"#### {num} · {label}  ", f"`{it['key']}`" + (f" · {it['type']}" if it["type"] != "MULTIPLE_CHOICE" else "")
         + (" · ✅ approved" if it.get("status") == "approved" else ""), "", it["stem"].strip(), ""]
    for i, o in enumerate(it["options"]):
        L.append(f"- **{chr(65 + i)}.** {o['text']}" + ("  ✔ **correct**" if o.get("correct") else ""))
    L += ["", f"**Explanation:** {it['explanation'].strip()}", ""]
    return L


def build_md(q):
    rnd = q.get("round", 1)
    L = [f"# Classroom Quiz: {q['session']}", "",
         f"Review round {rnd} · generated {datetime.date.today().isoformat()} · source: {', '.join(q.get('files', []))}", ""]
    for qz in ("A", "B"):
        quiz = q["quizzes"][qz]
        n = sum(len(p["items"]) for p in quiz["packs"])
        L += ["---", "", f"## {quiz['title']} (sections {quiz['sections']}): {len(quiz['packs'])} packs, {n} questions", "",
              f"Topics: {'; '.join(quiz.get('topics', []))}", ""]
        for pi, p in enumerate(quiz["packs"], 1):
            nv = len(p["items"]) - 1
            L += [f"### Pack {qz}{pi}: {p['outcome_text']}", "",
                  f"Topic: {p['topic']} · Bloom: {p['bloom']} · Source: {p['source']} · Base + {nv} variants", ""]
            for ii, it in enumerate(p["items"]):
                num = f"{qz}{pi}.{ii}" if ii else f"{qz}{pi}"
                L += md_item(it, VARIANTS.get(it["variant"], it["variant"]), num)
            L.append("")
    return "\n".join(L)


def md_html(text):
    import markdown
    return markdown.markdown(text or "", extensions=["fenced_code", "tables", "nl2br"])


PAGE = r"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Review: __TITLE__</title>
<style>
:root{--bg:#f6f7f9;--card:#fff;--ink:#1d2330;--mut:#5d6677;--line:#dde1e8;--ok:#1a7f4b;--okbg:#e8f6ee;--bad:#b3261e;--badbg:#fdeceb;--warn:#8a5a00;--warnbg:#fff6e0;--acc:#2f5bd3}
*{box-sizing:border-box}body{margin:0;font:15px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--bg);color:var(--ink)}
header{position:sticky;top:0;z-index:5;background:#fff;border-bottom:1px solid var(--line);padding:12px 20px;display:flex;flex-wrap:wrap;gap:12px;align-items:center}
header h1{font-size:17px;margin:0 12px 0 0}.tabs button{border:1px solid var(--line);background:#fff;padding:6px 14px;border-radius:999px;cursor:pointer;font:inherit}
.tabs button.on{background:var(--ink);color:#fff;border-color:var(--ink)}.stat{color:var(--mut);font-size:14px}.grow{flex:1}
.btn{border:0;background:var(--acc);color:#fff;padding:8px 14px;border-radius:8px;cursor:pointer;font:inherit;font-weight:600}.btn.alt{background:#fff;color:var(--acc);border:1px solid var(--acc)}
main{max-width:980px;margin:0 auto;padding:18px 16px 80px}.intro{color:var(--mut);margin:0 0 14px}
.pack{background:var(--card);border:1px solid var(--line);border-radius:12px;margin:0 0 22px;overflow:hidden}
.ph{padding:14px 18px;border-bottom:1px solid var(--line);display:flex;gap:12px;align-items:flex-start}.ph h2{font-size:16px;margin:0 0 4px}.meta{color:var(--mut);font-size:13px}
.item{padding:14px 18px;border-top:1px solid var(--line);display:grid;grid-template-columns:34px 1fr;gap:10px}.item:first-of-type{border-top:0}
.item.ok{background:#fbfefc}.item.no{background:#fffdfd}
.item input[type=checkbox]{width:22px;height:22px;margin-top:2px;cursor:pointer;accent-color:var(--ok)}
.lab{font-size:12px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;color:var(--mut)}.lab code{text-transform:none;font-weight:500}
.stem p{margin:.35em 0}.stem pre,.ex pre{background:#f1f3f7;padding:10px 12px;border-radius:8px;overflow:auto;font-size:13px}
ol.opts{margin:8px 0;padding-left:0;list-style:none}ol.opts li{padding:6px 10px;border:1px solid var(--line);border-radius:8px;margin:5px 0;display:flex;gap:8px}
ol.opts li b{color:var(--mut)}ol.opts li.c{border-color:var(--ok);background:var(--okbg)}ol.opts li.c::after{content:"✔ correct";margin-left:auto;color:var(--ok);font-size:12px;font-weight:700;white-space:nowrap}
.ex{font-size:14px;color:#333;background:#f8f9fb;border-left:3px solid var(--line);padding:6px 10px;border-radius:4px}.ex p{margin:.2em 0}
.flag{font-size:12.5px;color:var(--warn);background:var(--warnbg);padding:4px 8px;border-radius:6px;margin-top:6px}
.remark{display:none;margin-top:8px}.item.no .remark{display:block}.remark textarea{width:100%;min-height:58px;border:1px solid #e3b3af;border-radius:8px;padding:8px;font:inherit;background:var(--badbg)}
.remark span{font-size:12.5px;color:var(--bad);font-weight:600}.pill{font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;background:var(--okbg);color:var(--ok);margin-left:6px}
.packbtn{margin-left:auto;white-space:nowrap;border:1px solid var(--line);background:#fff;border-radius:8px;padding:5px 10px;cursor:pointer;font:inherit;font-size:13px}
.prev{font-size:12.5px;color:#5b3d00;background:#fff3d6;border-left:3px solid #e0a800;padding:5px 9px;border-radius:4px;margin-top:6px}.pill.re{background:#fff3d6;color:#8a5a00}
#toast{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:var(--ink);color:#fff;padding:10px 16px;border-radius:8px;display:none}
</style></head><body>
<header><h1>__TITLE__</h1><div class="tabs" id="tabs"></div><span class="stat" id="stat"></span><span class="grow"></span>
<button class="btn alt" onclick="tickAll()">Tick all</button><button class="btn alt" onclick="copyFb()">Copy feedback</button><button class="btn alt" onclick="saveFb()">Download feedback.json</button><button class="btn" id="submit" onclick="submitFb()" style="display:none">Submit to Claude</button></header>
<main><p class="intro">Tick each question you accept. Leave a question unticked to have it regenerated, and optionally write what to change in its remark box. Your ticks are saved in this browser, so closing the page loses nothing. Questions you approved in an earlier round stay ticked and locked; rewritten questions show your earlier remark. When you finish, click <b>Submit to Claude</b>: Claude starts on it automatically and the next round opens on this page. (Opened as a file instead? Use <b>Download feedback.json</b> and tell Claude you are done.)</p><div id="root"></div></main>
<div id="toast"></div>
<div id="wait" style="display:none;position:fixed;inset:0;background:rgba(15,23,42,.55);align-items:center;justify-content:center;z-index:50"><div style="background:#fff;border-radius:14px;padding:28px 34px;max-width:440px;text-align:center;font-size:16px;line-height:1.6;box-shadow:0 10px 40px rgba(0,0,0,.25)"><div class="spin" style="width:34px;height:34px;border:4px solid #e2e8f0;border-top-color:#2563eb;border-radius:50%;margin:0 auto 14px;animation:sp 1s linear infinite"></div><div id="waitmsg">Sending…</div></div></div>
<style>@keyframes sp{to{transform:rotate(360deg)}}</style>
<script>
const DATA = __DATA__;
const KEY = "cq-review-" + DATA.session_slug + "-r" + DATA.round;
let st = JSON.parse(localStorage.getItem(KEY) || "null") || {};
DATA.items.forEach(it => { if (!(it.key in st)) st[it.key] = {ok: it.status === "approved", remark: ""}; if (it.status === "approved") st[it.key].ok = true; });
if (location.protocol.startsWith("http")) document.getElementById("submit").style.display = "";
let tab = "A";
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function persist(){ localStorage.setItem(KEY, JSON.stringify(st)); stat(); }
function stat(){ const t = DATA.items.length, ok = DATA.items.filter(i => st[i.key].ok).length;
  document.getElementById("stat").textContent = `${ok} ticked · ${t - ok} to regenerate · ${t} total`; }
function render(){
  document.getElementById("tabs").innerHTML = DATA.quizzes.map(q => `<button class="${q.id===tab?'on':''}" onclick="tab='${q.id}';render()">${esc(q.title)}</button>`).join("");
  const q = DATA.quizzes.find(q => q.id === tab);
  document.getElementById("root").innerHTML = `<p class="intro"><b>${esc(q.title)}</b> · sections ${esc(q.sections)} · ${esc(q.topics)}</p>` +
   q.packs.map(p => `<section class="pack"><div class="ph"><div><h2>${esc(p.tag)} · ${esc(p.outcome_text)}</h2>
     <div class="meta">Topic: ${esc(p.topic)} · Bloom: ${esc(p.bloom)} · Source: ${esc(p.source)} · Base + ${p.items.length-1} variants</div></div>
     <button class="packbtn" onclick="tickPack('${p.tag}')">Tick whole pack</button></div>` +
     p.items.map(k => { const it = DATA.items.find(i => i.key === k), s = st[k];
      return `<div class="item ${s.ok?'ok':'no'}" id="i-${k}"><input type="checkbox" ${s.ok?'checked':''} ${it.status==='approved'?'disabled':''} onchange="tick('${k}',this.checked)" title="Accept this question">
      <div><div class="lab">${esc(it.num)} · ${esc(it.label)} · <code>${esc(k)}</code>${it.type!=='MULTIPLE_CHOICE'?' · multi-select':''}${it.status==='approved'?'<span class="pill">approved earlier</span>':''}${it.prev?'<span class="pill re">rewritten</span>':''}</div>
      <div class="stem">${it.stem}</div>
      <ol class="opts">${it.options.map((o,i)=>`<li class="${o.c?'c':''}"><b>${String.fromCharCode(65+i)}.</b><span>${o.h}</span></li>`).join("")}</ol>
      <div class="ex"><b>Explanation:</b> ${it.expl}</div>
      ${it.prev?`<div class="prev"><b>Your remark last round:</b> ${esc(it.prev)}</div>`:''}
      ${it.flags.map(f=>`<div class="flag">⚠ ${esc(f)}</div>`).join("")}
      <div class="remark"><span>Will be regenerated. Remark (optional):</span><textarea placeholder="What should change? e.g. option C is also partly correct" oninput="remark('${k}',this.value)">${esc(s.remark)}</textarea></div>
      </div></div>`; }).join("") + `</section>`).join("");
  stat();
}
function tick(k, v){ st[k].ok = v; persist(); document.getElementById("i-"+k).className = "item " + (v?"ok":"no"); }
function remark(k, v){ st[k].remark = v; persist(); }
function tickPack(tag){ const p = DATA.quizzes.flatMap(q=>q.packs).find(p=>p.tag===tag); p.items.forEach(k=>st[k].ok=true); persist(); render(); }
function tickAll(){ const q = DATA.quizzes.find(q=>q.id===tab); q.packs.forEach(p=>p.items.forEach(k=>st[k].ok=true)); persist(); render(); }
function fb(){ return JSON.stringify({session_slug: DATA.session_slug, round: DATA.round,
  approved: DATA.items.filter(i=>st[i.key].ok).map(i=>i.key),
  regenerate: DATA.items.filter(i=>!st[i.key].ok).map(i=>({key:i.key, remark:(st[i.key].remark||"").trim()}))}, null, 1); }
function toast(m){ const t=document.getElementById("toast"); t.textContent=m; t.style.display="block"; setTimeout(()=>t.style.display="none",2200); }
function saveFb(){ const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([fb()],{type:"application/json"}));
  a.download=`feedback_${DATA.session_slug}_r${DATA.round}.json`; a.click(); toast("feedback.json downloaded"); }
function submitFb(){ fetch("/feedback", {method:"POST", headers:{"Content-Type":"application/json"}, body: fb()})
  .then(r => r.ok ? r.text() : Promise.reject(r.status)).then(() => waitNext())
  .catch(e => toast("Could not submit (" + e + "); use Download feedback.json instead")); }
function waitNext(){
  const ov = document.getElementById("wait"); ov.style.display = "flex";
  const msg = document.getElementById("waitmsg"); const t0 = Date.now();
  const tick = () => fetch("/status", {cache:"no-store"}).then(r => r.json()).then(s => {
      if (s.latest > DATA.round) { location.href = "review_r" + s.latest + ".html"; return; }
      if (s.exported) { msg.innerHTML = "<b>All questions approved and exported.</b><br>The portal files are ready in the run's output folder. You can close this page."; return; }
      const m = Math.floor((Date.now() - t0) / 60000);
      msg.innerHTML = "<b>Sent to Claude.</b><br>Your feedback is being applied and the questions rewritten." +
        "<br>The next round will open here automatically." + (m ? `<br><small>${m} min so far</small>` : "");
      setTimeout(tick, 4000);
    }).catch(() => { msg.innerHTML = "<b>Sent to Claude.</b><br>Lost contact with the review server; check the Claude session."; setTimeout(tick, 8000); });
  tick();
}
function copyFb(){ navigator.clipboard.writeText(fb()).then(()=>toast("Feedback copied; paste it to Claude")); }
render();
</script></body></html>"""


def build_html(q, warns):
    items, quizzes = [], []
    for qz in ("A", "B"):
        quiz = q["quizzes"][qz]
        packs = []
        for pi, p in enumerate(quiz["packs"], 1):
            keys = []
            for ii, it in enumerate(p["items"]):
                keys.append(it["key"])
                items.append({
                    "key": it["key"], "num": f"{qz}{pi}.{ii}" if ii else f"{qz}{pi}",
                    "label": VARIANTS.get(it["variant"], it["variant"]), "type": it["type"],
                    "status": it.get("status", "draft"), "prev": it.get("remark", "") if it.get("status") != "approved" else "",
                    "stem": md_html(it["stem"]), "expl": md_html(it["explanation"]),
                    "options": [{"h": md_html(o["text"]).removeprefix("<p>").removesuffix("</p>"), "c": bool(o.get("correct"))}
                                for o in it["options"]],
                    "flags": warns.get(it["key"], []),
                })
            packs.append({"tag": f"{qz}{pi}", "outcome_text": p["outcome_text"], "topic": p["topic"],
                          "bloom": p["bloom"], "source": p["source"], "items": keys})
        quizzes.append({"id": qz, "title": quiz["title"], "sections": quiz["sections"],
                        "topics": "; ".join(quiz.get("topics", [])), "packs": packs})
    data = {"session_slug": q["session_slug"], "round": q.get("round", 1), "items": items, "quizzes": quizzes}
    blob = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
    title = html.escape(f"{q['session']} · Classroom Quiz review · round {q.get('round', 1)}")
    return PAGE.replace("__TITLE__", title).replace("__DATA__", blob)


def cmd_review(run):
    q = load(run)
    pend = q.get("lessons_pending")
    if pend:
        if LEARNED.exists() and LEARNED.stat().st_mtime > pend["since"]:
            q.pop("lessons_pending")
            save(run, q)
        else:
            sys.exit(f"Round {pend['round']} had {pend['count']} remark(s) that are not yet learned. Distil each one into a "
                     f"general rule in {LEARNED} (see regen_r{pend['round']}.md), then run review again.")
    ne, _, warns = cmd_check(run)
    if ne:
        print("\nNot writing review files: fix the errors first.")
        sys.exit(1)
    rnd = q.get("round", 1)
    md = Path(run) / f"review_r{rnd}.md"
    page = Path(run) / f"review_r{rnd}.html"
    md.write_text(build_md(q), encoding="utf-8")
    page.write_text(build_html(q, warns), encoding="utf-8")
    print(f"\nReview MD   -> {md}\nReview page -> {page}")


# ── feedback ─────────────────────────────────────────────────────────────────────
def cmd_feedback(run, fb_path):
    q = load(run)
    fb = json.loads(Path(fb_path).read_text(encoding="utf-8-sig"))
    if fb.get("session_slug") not in (None, q["session_slug"]):
        sys.exit(f"feedback is for '{fb.get('session_slug')}', this run is '{q['session_slug']}'")
    byk = {it["key"]: (qz, pi, p, it) for qz, pi, p, _, it in iter_items(q)}
    approved, regen = set(fb.get("approved", [])), {r["key"]: r.get("remark", "") for r in fb.get("regenerate", [])}
    unknown = [k for k in list(approved) + list(regen) if k not in byk]
    if unknown:
        print(f"warning: unknown keys ignored: {unknown}")
    rnd = q.get("round", 1)
    log = Path(run) / "remarks_log.jsonl"
    L = [f"# Regenerate: round {rnd} feedback", "",
         "Rewrite each item below. Apply the remark, if one is given, and every rule in rules.md and learned-rules.md.",
         "Keep the key, variant type and learning outcome. If a remark says the outcome itself is wrong, re-plan the whole pack.",
         "Then set status to 'draft' and run `cq.py review` again.", ""]
    with log.open("a", encoding="utf-8") as f:
        for k, (qz, pi, p, it) in byk.items():
            base = {"session": q["session"], "key": k, "variant": it["variant"], "outcome": p.get("outcome_text", "")}
            if k in approved:
                if it.get("status") != "approved":
                    remember("approved-examples.jsonl", {**base, **snapshot(it)})
                    if it.get("history"):
                        last = it["history"][-1]
                        remember("fixes.jsonl", {**base, "remark": last["remark"], "before": last["before"],
                                                 "after": snapshot(it)})
                it["status"], it["remark"] = "approved", ""
            elif k in regen:
                it.setdefault("history", []).append({"round": rnd, "remark": regen[k], "before": snapshot(it)})
                remember("rejected-log.jsonl", {**base, "round": rnd, "remark": regen[k], **snapshot(it)})
                it["status"], it["remark"] = "regenerate", regen[k]
                f.write(json.dumps({"round": rnd, "key": k, "variant": it["variant"], "remark": regen[k],
                                    "stem": it["stem"]}, ensure_ascii=False) + "\n")
                L += [f"## {qz}{pi} · {k} ({VARIANTS.get(it['variant'], it['variant'])})", "",
                      f"**Remark:** {regen[k] or '(none: the reviewer was not satisfied; find and fix the weakness)'}", "",
                      "Current version:", "", it["stem"], ""] + \
                     [f"- {'✔' if o.get('correct') else ' '} {o['text']}" for o in it["options"]] + \
                     ["", f"Explanation: {it['explanation']}", ""]
    q["round"] = rnd + 1
    n_rem = sum(1 for r in regen.values() if r.strip())
    if n_rem:
        import time
        q["lessons_pending"] = {"round": rnd, "since": time.time(), "count": n_rem}
    save(run, q)
    out = Path(run) / f"regen_r{rnd}.md"
    out.write_text("\n".join(L), encoding="utf-8")
    print(f"{len(approved & set(byk))} approved, {len(set(regen) & set(byk))} to regenerate "
          f"({sum(1 for r in regen.values() if r)} with remarks) -> {out}")
    left = [k for k, (*_, it) in byk.items() if it.get("status") != "approved"]
    print("All questions approved. Ready to export." if not left else f"{len(left)} not yet approved.")
    if n_rem:
        print(f"LEARN FIRST: distil the {n_rem} remark(s) into {LEARNED}; `review` stays blocked until you do.")


def cmd_examples(variant=None, n=3):
    """Print approved examples (latest first, across every run) and past before→after fixes."""
    def read(name):
        f = MEMORY / name
        return [json.loads(l) for l in f.read_text(encoding="utf-8").splitlines() if l.strip()] if f.exists() else []
    ex, fixes = read("approved-examples.jsonl"), read("fixes.jsonl")
    kinds = [variant] if variant else sorted({e["variant"] for e in ex} | {f["variant"] for f in fixes})
    for v in kinds:
        print(f"\n=== {VARIANTS.get(v, v)} ({v}) ===")
        seen, shown = set(), 0
        for e in reversed([e for e in ex if e["variant"] == v]):
            if (e["session"], e["key"]) in seen or shown >= n:
                continue
            seen.add((e["session"], e["key"])); shown += 1
            print(f"\n[approved · {e['session']}] {e['stem']}")
            for t, c in e["options"]:
                print(f"  {'✔' if c else '-'} {t}")
        for fx in [f for f in fixes if f["variant"] == v][-n:]:
            print(f"\n[fix · {fx['session']}] remark: {fx['remark'] or '(none)'}\n  before: {fx['before']['stem'][:160]}\n  after:  {fx['after']['stem'][:160]}")


# ── export ───────────────────────────────────────────────────────────────────────
def portal_item(q, p, it):
    return {
        "question_id": str(uuid.uuid4()),
        "question_key": it["key"],
        "skills": [],
        "toughness": p.get("toughness", "EASY"),
        "question_type": it["type"],
        "question": {
            "content": it["stem"].strip(),
            "content_type": "MARKDOWN",
            "tag_names": [p["bloom"], q["session"], p["base_key"], p["outcome"], p["topic"]],
            "multimedia": [],
        },
        "options": [{"content": o["text"].strip(), "content_type": "MARKDOWN",
                     "is_correct": bool(o.get("correct")), "multimedia": []} for o in it["options"]],
        "explanation_for_answer": {"content": it["explanation"].strip(), "content_type": "MARKDOWN"},
    }


def cmd_export(run, out, force=False):
    q = load(run)
    ne, *_ = cmd_check(run, quiet=True)
    if ne:
        sys.exit(f"{ne} validation errors: run `cq.py check {run}` and fix them before exporting.")
    pending = [it["key"] for *_, it in iter_items(q) if it.get("status") != "approved"]
    if pending and not force:
        sys.exit(f"{len(pending)} questions are not approved yet (e.g. {pending[:3]}). "
                 "Finish the review, or pass --force to export anyway.")
    out = Path(out)
    (out / "Default_new").mkdir(parents=True, exist_ok=True)
    zpath = out / "Default_new.zip"
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as zf:
        for qz in ("A", "B"):
            arr = [portal_item(q, p, it) for p in q["quizzes"][qz]["packs"] for it in p["items"]]
            ids = [a["question_id"] for a in arr]
            assert len(set(ids)) == len(ids) and all(uuid.UUID(i).version == 4 for i in ids)
            text = json.dumps(arr, indent=2, ensure_ascii=False)
            (out / f"classroom_quiz_{qz}.json").write_text(text, encoding="utf-8")
            member = f"Default_new/{uuid.uuid4()}.json"
            (out / member).write_text(text, encoding="utf-8")
            zf.writestr(member, text)
            print(f"Quiz {qz}: {len(arr)} questions -> {out / f'classroom_quiz_{qz}.json'} and {member}")
    (out / "classroom_quiz_final.md").write_text(build_md(q), encoding="utf-8")
    print(f"Zip -> {zpath}\nFinal MD -> {out / 'classroom_quiz_final.md'}")
    q = load(run)
    q["exported"] = datetime.datetime.now().isoformat(timespec="seconds")
    save(run, q)


def cmd_serve(run, port=8765):
    """Serve the run folder on localhost. POST /feedback saves feedback_rN.json for the current round."""
    import http.server
    import functools
    run = Path(run).resolve()
    rnd = load(run).get("round", 1)
    page = f"review_r{rnd}.html"
    if not (run / page).exists():
        sys.exit(f"{page} not found: run `cq.py review {run}` first")

    def status():
        q = load(run)
        pages = [int(m.group(1)) for f in run.glob("review_r*.html") if (m := re.fullmatch(r"review_r(\d+)\.html", f.name))]
        return {"round": q.get("round", 1), "latest": max(pages, default=0), "exported": bool(q.get("exported"))}

    class H(http.server.SimpleHTTPRequestHandler):
        def do_GET(self):
            if self.path.split("?")[0] == "/status":
                body = json.dumps(status()).encode()
                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.send_header("Cache-Control", "no-store")
                self.end_headers()
                self.wfile.write(body)
                return
            super().do_GET()

        def end_headers(self):
            self.send_header("Cache-Control", "no-store")
            super().end_headers()

        def do_POST(self):
            if self.path != "/feedback":
                self.send_error(404)
                return
            body = self.rfile.read(int(self.headers.get("Content-Length", 0)))
            try:
                fb = json.loads(body)
                assert isinstance(fb.get("approved"), list) and isinstance(fb.get("regenerate"), list)
            except Exception:
                self.send_error(400, "not a feedback JSON")
                return
            name = f"feedback_r{fb.get('round', load(run).get('round', 1))}.json"
            (run / name).write_text(json.dumps(fb, indent=1, ensure_ascii=False), encoding="utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.end_headers()
            self.wfile.write(name.encode())
            print(f"feedback saved -> {run / name}", flush=True)

        def log_message(self, *a):
            pass

    srv = http.server.ThreadingHTTPServer(("127.0.0.1", port), functools.partial(H, directory=str(run)))
    print(f"Review page: http://127.0.0.1:{port}/{page}", flush=True)
    srv.serve_forever()


def cmd_wait(run, max_s=6 * 3600):
    """Block until feedback for the current round arrives, then print its path (exit 0); exit 2 on timeout."""
    import time
    run = Path(run).resolve()
    rnd = load(run).get("round", 1)
    target = run / f"feedback_r{rnd}.json"
    page = run / f"review_r{rnd}.html"
    since = page.stat().st_mtime if page.exists() else 0
    end = time.time() + max_s
    while time.time() < end:
        if target.exists() and target.stat().st_mtime >= since:
            time.sleep(1)  # let the write finish
            print(f"FEEDBACK READY: {target}", flush=True)
            return
        time.sleep(3)
    print(f"no feedback for round {rnd} after {max_s}s", flush=True)
    sys.exit(2)


def main():
    a = sys.argv[1:]
    if a[:1] == ["examples"]:
        cmd_examples(a[1] if len(a) >= 2 and a[1] != "-" else None, int(a[2]) if len(a) >= 3 else 3)
        return
    if len(a) < 2:
        sys.exit(__doc__)
    cmd, run = a[0], a[1]
    if cmd == "plan":
        cmd_plan(run)
    elif cmd == "check":
        ne, *_ = cmd_check(run)
        sys.exit(1 if ne else 0)
    elif cmd == "review":
        cmd_review(run)
    elif cmd == "feedback" and len(a) >= 3:
        cmd_feedback(run, a[2])
    elif cmd == "wait":
        cmd_wait(run, int(a[2]) if len(a) >= 3 else 6 * 3600)
    elif cmd == "serve":
        cmd_serve(run, int(a[2]) if len(a) >= 3 else 8765)
    elif cmd == "export" and len(a) >= 3:
        cmd_export(run, a[2], force="--force" in a)
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main()
