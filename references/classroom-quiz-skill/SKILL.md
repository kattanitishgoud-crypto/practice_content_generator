---
name: classroom-quiz
description: Build review-proof Classroom Quiz A and Classroom Quiz B from one or more session files (HTML deck/page, PDF, Markdown). Reads the whole document, splits it into two halves at a topic boundary, plans base questions with 3–9 variants each (with a plan report the user approves), writes a packed review MD plus a tick-box review page, regenerates the questions the user leaves unticked (using their remarks), and exports the portal JSON with fresh uuid4 IDs. Use when someone drops a session file and asks for a classroom quiz, quiz A/B, MCQs with variants, or the portal JSON for a quiz.
---

# Classroom Quiz workflow

The aim is questions so clean that no reviewer comment comes back. Everything in `references/` comes
from real review comments. Read these three files at the start of every run, in full:

1. `references/rules.md`: the rulebook (A–I). The `[V:…]` rules are machine-checked; the rest need your judgement.
2. `references/learned-rules.md`: rules learned from this user's own remarks. These outrank `rules.md`.
3. `references/formats.md`: the variant catalogue and its preconditions, the exact shapes, the `quiz.json` schema and the portal JSON.

Scripts are in `scripts/` (Python 3, stdlib + bs4/pdfplumber/markdown). Run them with `python -I`.
`S` below means this skill's folder: `D:\classroomquiz\.claude\skills\classroom-quiz`.

There are **two places where you stop and wait for the user**: after the plan (step 4) and after each
review page (step 7). Never skip them.

---

## 1. Intake

- **Files.** Take every file the user gave (.html, .htm, .pdf, .md), in the order given.
- **Number of questions.** This is the number of base questions **per quiz** (A and B each). If the
  user did not say, ask once. Suggest 5 per quiz, which is what reviewers asked for: "5 default
  questions that cover the session".
  - If the user gives a total instead, split it evenly.
  - If a half cannot support that many valuable outcomes, say so in the plan rather than padding.
- **Run folder.** Create `<folder of the first file>/<session_slug>_classroom_quiz/`. Everything for
  this run lives there.

## 2. Read the whole document

```
python -I S/scripts/extract.py <run_dir> <file1> [file2 ...]
```

Read **all** of `<run_dir>/source.md`, in chunks if it is long. Do not skim, and never sample. While
reading, build a working inventory (in your head or in `<run_dir>/inventory.md`). For each teaching
section, note:

- the concepts and their definitions, in the material's exact wording;
- comparisons and trade-offs (X vs Y), types and categories, and why-it-matters statements;
- fixed sequences (pipelines, steps);
- code that teaches a concept, with what it does;
- common misconceptions the material corrects (these make good False items and distractors);
- **sibling sets**: groups of parallel items (parsers, steps, memory types). These are your best distractors.

Also record:
- `skip_sections`: hook, welcome, title, recap, agenda, game/activity, feedback and closing
  sections. Never test these.
- `avoid_terms`: the deck's running-example product names, persona names and platform names
  (e.g. DocuChat, Mia, Colab). Questions use the generic concept instead.

## 3. Split into Quiz A and Quiz B

Count the teaching words only (leave out `skip_sections`). `extract.py` prints the cumulative %.
Put the seam at the **topic boundary nearest the 50% point**: the end of a pipeline step, or the
start of a new major heading. Never split one concept across the two quizzes. Each half must be able
to support its own N outcomes.
- If the nearest boundary gives a 40/60 split or better, take it.
- Otherwise pick the boundary that gives the most even split of *testable concepts*, and say why in the plan.

## 4. Plan, then stop for a thumbs-up

**Choose N outcomes per quiz.** Use this priority:
1. definition or mechanism;
2. types or structure;
3. differences and trade-offs;
4. why it is needed;
5. applying it to a situation;
6. code behaviour, when the session teaches code.

Spread the outcomes over the half's topics (rules D1–D5). Never choose trivia, headings, setup
plumbing, file lists or analogies.

**Choose the variants for each outcome.** Go through the catalogue in `formats.md` §1 and keep only
the types whose precondition really holds in the source. Note one reason for each type you skip.
That count, capped at 9, is the pack's variant count. If fewer than 3 hold, the outcome is too thin:
merge it or replace it.

Write `<run_dir>/quiz.json` (`formats.md` §3) with packs whose `items` are still empty, then run:
```
python -I S/scripts/cq.py plan <run_dir>
```
Fix any "Plan problems". Then show the user a short plan:
- the A/B split, with its section ranges and topics;
- one line per pack: the outcome, Bloom level, number of variants and their types;
- the reason when a pack has fewer variants;
- the total question count;
- the path to `plan.md`.

**STOP. Wait for the user's thumbs-up or edits.** Apply any edits, re-run `cq.py plan`, and re-confirm
if the changes were large.

## 5. Write the questions

Fill `items` for each pack in `quiz.json`: the base first, then the variants in plan order. Set
`status: "draft"` on every item.

**First, study what this reviewer has accepted and rejected before.** Run:
```
python -I S/scripts/cq.py examples - 3
```
It prints, for each format, the latest approved questions from every past run, and the past fixes
(the rejected version, the reviewer's remark, and the version that was later approved). Match the
approved ones for wording, length and level of detail, and never repeat what a fix corrected.
`learned-rules.md` outranks an example when the two disagree. Also skim
`references/memory/rejected-log.jsonl` for remarks on the same concepts as this deck.

Then use this procedure for **every** item:

1. **Anchor.** Find the exact sentence(s) in `source.md` that make the key true. If you cannot point
   to them, do not write the item.
2. **Stem.**
   - Plain words, one question, and the context needed to understand it (B1, B2).
   - Use the generic concept name, never an `avoid_terms` name.
   - No "you"; no reference to the session or slides.
   - Use the variant's exact shape from `formats.md` §2.
3. **Key.** Write it first, in the material's terms.
4. **Distractors.**
   - Take them from the sibling set: other parsers, other steps, other memory types. Each one must
     be **fully wrong** for this stem (A1); ask "could a student argue this is also right?".
   - Use only taught words (C2).
   - Use the same grammatical template as the key (E3).
   - Match the key's length to within ±15% (E2).
5. **Option order.** Place the key so that positions A–D are spread across the quiz (E8).
6. **Explanation.** Two to four sentences: why the key is right, quoting its text; and why the most
   tempting distractor is wrong. Never write "Option B" (G1–G3).
7. **Variants.** Each variant tests the **same outcome** in a genuinely different way. Never write a
   rephrased copy of the base (F1).

For large runs (more than about 60 items) you may hand Quiz A and Quiz B to two subagents
(model: sonnet). Give each one `source.md`, the three reference files, and its half of the plan. Each
returns its packs as JSON. You merge them and own the quality gate.

## 6. Quality gate (before the user sees anything)

**a. Mechanical check.** Run this and repeat until it reports 0 errors:
```
python -I S/scripts/cq.py check <run_dir>
```
For each warning, either fix it or decide, item by item, that it is a false alarm.

**b. Self-review.** Walk every item against this checklist and fix anything that fails:
- A1: every distractor is fully wrong; no synonym, broader term or "true in some setups" option.
- A2: the key is correct per the anchor sentence, and the explanation agrees with it.
- C1/C2: every fact and word is in the teaching sections.
- B1/B2/B6: the stem is understood on first read, is self-contained, and has no hints or repeats.
- D2/D3: the item has real learning value; no trivia, no analogy.
- F1: the variant is genuinely different from the base and the other variants.
- B9: grammar and spelling are clean.

**c. Independent critic.** Write `cq.py review`'s MD first if needed (it refuses while errors
remain), or run `check` and render the MD. Then spawn **one** fresh general-purpose subagent
(model: sonnet) with this brief:

> "You are a strict content reviewer for classroom quizzes. Read `<run_dir>/source.md`,
> `S/references/rules.md`, `S/references/learned-rules.md` and `<run_dir>/review_rN.md` in full.
> For every question, look for anything a reviewer would comment on:
> - a partly correct distractor, or a wrong key;
> - a term or fact not in the source;
> - an unclear or vague stem, or missing context;
> - no learning value;
> - an analogy;
> - options of uneven length, or an elimination tell;
> - a variant that duplicates its base;
> - a grammar error;
> - a mention of the session, slides or the running-example names.
> Report only real problems, as `key | rule id | problem | suggested fix`. Say 'NONE' if a question is clean."

Verify each finding against the source yourself. Fix the confirmed ones and re-run `check`. Do not
show the user anything until the critic's confirmed findings are fixed.

## 7. Review page, then wait for the Submit

```
python -I S/scripts/cq.py review <run_dir>
```
This writes `review_rN.md`, the packed MD (each base followed by its variants, packs grouped under
Quiz A and Quiz B), and `review_rN.html`, the tick-box page.

**Serve it once per run** (background; keep the same server for every round, because it always serves
the latest page and reads the round from `quiz.json`):
```
python -I S/scripts/cq.py serve <run_dir>        # prints http://127.0.0.1:8765/review_rN.html
```
Open that URL for the user (`Start-Process "<url>"` on Windows).

**Then start the waiter in the background, every round:**
```
python -I S/scripts/cq.py wait <run_dir>         # run_in_background; exits when Submit is clicked
```
Tell the user:

> "Tick every question you accept. Leave the rest unticked; add a remark if you want something
> specific changed. Then click **Submit to Claude**. I start on it automatically, and the next round
> opens on the same page. Approved questions stay ticked and locked, so nothing is reviewed twice."

When the waiter exits with `FEEDBACK READY: <path>`, go straight to step 8 with that file. Do not wait
for the user to type "done". While you work, the page shows a "Claude is rewriting…" overlay. It
moves to `review_r(N+1).html` by itself as soon as `cq.py review` writes it, and shows "exported"
after `cq.py export`.

Fallbacks:
- If the user types "done" first, use `<run_dir>/feedback_rN.json`.
- If they used **Download feedback.json**, look for `feedback_<slug>_rN.json` in their Downloads
  folder.
- If the waiter times out (6 h), start it again when the user returns.

**STOP. Wait for the waiter to exit, or for the user.**

## 8. Apply the feedback and regenerate

Save the pasted JSON as `<run_dir>/feedback_rN.json` if it came as text. Then run:
```
python -I S/scripts/cq.py feedback <run_dir> <feedback.json>
```
This marks the ticked items approved, marks the rest `regenerate` (with their remarks), writes
`regen_rN.md` and bumps the round. It also learns automatically, in `references/memory/`, which is
shared by every run:
- `approved-examples.jsonl`: every newly approved question (read by `cq.py examples` in step 5);
- `rejected-log.jsonl`: every rejected question with its remark;
- `fixes.jsonl`: rejected version → remark → the version later approved.

`cq.py review` refuses to build the next page until `learned-rules.md` has been updated after a
round with remarks, so step 1 below cannot be skipped.

For each item in `regen_rN.md`:
1. **Learn first.** Turn each non-empty remark into a general rule and add it to
   `references/learned-rules.md` (one line, imperative, with an example), unless an existing rule
   already covers it; if so, sharpen that rule.
   - If the remark exposes a pattern a regex could catch, also add a check to `scripts/cq.py`.
2. **Rewrite the item.** Keep its key, variant and outcome. Apply the remark and every rule.
   - If there is no remark, find the weakness yourself: re-run the step 6b checklist on it.
   - If the remark questions the outcome itself, re-plan the whole pack: tell the user, and re-open
     its approved variants for review.
3. **Fix it everywhere.** Apply the same fix to any approved item with the same flaw. A fix to one
   variant usually applies to its siblings. Set those items back to `draft` and mention them to the
   user.
4. Set each rewritten item's status to `draft`, and leave approved items untouched. Edit
   `quiz.json` items in place; never rebuild the whole file, which would lose approvals and history.

Then repeat step 6 (gate) and step 7: run `review`, but do not start a second server. Start a new
`wait` in the background. The open page moves to the new round by itself. Loop until every item is
approved, then go to step 9 automatically (the page shows "exported"), and stop the server.

## 9. Export

```
python -I S/scripts/cq.py export <run_dir> <run_dir>/output
```
This refuses while any check error remains or any item is unapproved (`--force` exports anyway, but
only use it if the user asks). It writes:
- `classroom_quiz_A.json` and `classroom_quiz_B.json`: the portal format, keys in the exact order,
  a **fresh `uuid.uuid4()` per question** generated at export time, and `tag_names` set to
  `[BLOOM, session, base_key, outcome, topic]`;
- `Default_new/<uuid>.json` (one per quiz) and `Default_new.zip`, in the same layout as the reference upload;
- `classroom_quiz_final.md`: the approved content.

Report the paths and the per-quiz counts.

---

## Notes

- **Question type.** Every question is a single-answer MCQ (`MULTIPLE_CHOICE`) in every format.
  There is no multi-select.
- **No images and no links.** There is no `multimedia` and there are no URLs. Code goes inside the
  stem as a fenced block.
- **The user's ticks are final.** Never change an approved item without saying so.
