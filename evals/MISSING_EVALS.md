# Missing evals (MCQ practice)

Checked on 2026-12-14. MCQ and classroom quiz share one evaluation (rulebook, wording checks, critic), so this file lists only what is **not** covered for the MCQ side.

## What exists today
| Eval | Covers |
|---|---|
| `parity.mjs` | The JS classroom quiz checker gives the same results as `cq.py` |
| `rule-coverage.mjs` | No source rule was lost in the merged rulebook |
| `run-eval.mjs` (lint) | Tracker remarks (60) and MCQ review remarks (15) that the checker should flag; 79 approved questions that should pass |
| `run-eval.mjs --critic` | The same flagged cases sent through the critic (costs plan usage) |
| `run-eval.mjs --golden N` | The critic catches a wrong answer key on golden items |

## Missing

1. **MCQ planted defects.** The classroom quiz has `cq/planted_defects_t1`, but the MCQ side has no file of planted defects with the expected rule for each one. Planted defects to cover:
   - 3 or 5 options;
   - a statement question with non-standard options;
   - a fill-in with two blanks;
   - a code question with `...`;
   - a key that is the longest option;
   - a hedged key;
   - "None of the given options";
   - an Assertion–Reason stem;
   - a stem that says "the given code" with no code;
   - "in this session" / "teammate" / "DocuChat's pipeline";
   - a bad source quote.
   Each case should check the **rule id**, not only that something was flagged.
2. **Game wording guard.** There is no test that the built game HTML keeps every stem, option, code block and key exactly as approved. `wordingGuard()` in `public/app.js` now does this at build time, but no eval feeds it a changed question to prove it stops the build.
3. **Format change stays legal.** There is no test that each `interaction kind` is used only for its format (for example `drag_into_blank` only for a fill-in with one blank, `two_doors` only for True/False) and that anything else falls back to `tap`.
4. **Count check.** There is no test that the plan's recommended count is a multiple of 5 within 15–30, or that "Use a different count" re-plans to exactly that number.
5. **Learned rules from remarks.** There is no eval that runs `distillPrompt` on sample remarks and checks that:
   - a general rule comes out;
   - a remark that repeats an old rule is merged (`duplicate_of`), not added again;
   - the rewritten question no longer has the problem. `evals/learned/` is empty.
6. **Remark → rewrite loop.** There is no test that an unticked question with a remark is rewritten, that ticked questions stay unchanged and locked, and that the next round opens.
7. **Answer balance across the set.** `lintMcqSet` checks answer positions, formats, True/False balance and near-duplicates, but no eval feeds it a bad set to confirm each note fires.
8. **Code run check.** There is no eval for `codeIssues()` (Pyodide): a code question whose `expected_output` is wrong, and one whose keyed option differs from what the code prints.
9. **Only-taught content in options.** The critic is asked for this, but no case has a distractor with a tool or term the material never mentions.
10. **Game end-to-end.** There is no automated test that the built game:
    - plays through;
    - counts only first tries;
    - shows Qualified at 80% and above;
    - sends the feedback row.
    This was checked by hand once (see below).

## Known checker results to decide on (shared evaluation, not changed)
`run-eval.mjs` reports 4 reviewer-approved MCQ questions that fail the checker:
- **o1, o4 and o7:** the classroom-quiz bans "in the text" and "sub-folders" also apply to MCQs.
- **o13:** the glyph rule flags "十".

Either these bans should be classroom-quiz only, or those approved items were approved under older rules. This is for you to decide.

**Decided (2026-12-14):** the bans stay shared, because the reviewer's rule is that review inputs apply to both products. These 4 items were approved under older rules. They stay on file, but `staleExample()` in `shared/lint.js` now keeps them, and any fix whose "after" breaks a current wording rule, out of the writer's prompts. `run-eval.mjs` lists them as retired, not as false positives.

## Hand check done this session (not automated)
I built a 5-question sample game from `public/game-template.html` and played it in a browser with real clicks, covering tap, two doors, tap-a-chip-then-the-slot, and a real drag onto the gate. Results:
- one sentence per line;
- a wrong answer shows its reason;
- only first tries are scored (4/5 gives "Qualified, 80%");
- the feedback card stores its row with the score columns;
- no page errors.


# Classroom quiz side (added after the MCQ handoff)

`evals/cq-checks.mjs` (free; run inside `run-eval.mjs`) covers the CQ counterparts of the gaps above:

| Gap above | CQ check |
|---|---|
| 1. Planted defects with the rule id | Every planted defect in `cq/planted_defects_t1` is caught with its checker tag. Every tag maps to a merged-rulebook id (`CQ_TAG_RULE`, the same ids the MCQ checker now uses). |
| 2. Wording guard | The export is compared with the approved quiz: every option text, every key, the same key order as the reference portal file, 63 unique uuid4 ids, and fresh ids on a second export. |
| 4. Count check | The plan check refuses a pack with fewer than 3 variants and refuses the retired `none` variant. |
| 7. Answer balance | Keys bunched at A are spread to at most 40% per position. Stems, option texts and the right answer are unchanged, and an approved item never moves. |
| Export gate | Export refuses a quiz with checker errors (and lists them) and refuses unapproved questions. |
| Memory hygiene | An example with a banned phrase is detected as stale; a clean one is kept. |
| No multi-select / none | "None of the given options" and a second correct option are refused in a CQ item. |

Still missing on the CQ side:
- **Gap 5, learned rules:** needs Claude calls.
- **Gap 6, remark → rewrite loop:** checked by hand in the browser on 2026-12-14, not automated. In that run, a remark became 2 rules, the item was rewritten, round 2 opened, and a later rewrite followed the new rules.
- **Gap 8, code run check:** Pyodide runs in the browser only.

## Added 2026-12-14: varied formats and format mix (MCQ practice)
New MCQ formats: `scenario`, `code_fix`, `code_blank`, `spot_error`, `odd_one_out`. Every set must meet a mix: scenario 15–20%, at most 25% of any one format, at least 6 formats (5 for a set of 15), and at least 2 of the newer formats. The plan is checked in code and re-planned once automatically if the mix is off.

Still missing:
- **Planted cases for the new formats.** Each case should check that the checker gives the right rule id:
  - a spot_error with 3 lines;
  - a code_blank with two blanks;
  - a code_fix without "Which change fixes";
  - an odd_one_out with sentence options;
  - a scenario that is a definition in disguise.
  These were checked by hand only.
- **Mix check on real plans.** No eval runs `planPrompt` on golden material and confirms `mcqMixIssues()` is empty. That needs Claude calls.
- **code_blank run check.** Pyodide runs only `code` questions. Filling the blank with the key and running the code is not done yet.
