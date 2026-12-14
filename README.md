# Quiz Studio: MCQ practice + Classroom Quiz A/B

One app with two tabs: **MCQ Practice** and **Classroom Quiz**. Each tab has its own upload, settings and run list. Both share one rulebook, one set of learned rules, one memory and one eval set, so a remark left in either tab improves both. Every review makes the next run better.

## Run it

```bash
cd D:\quiz-studio
node server/server.mjs        # or: npm start
```

Open http://localhost:5180. Every step runs `claude -p` through your signed-in Claude Code account (no API key) and counts against your Claude plan. Models: `MODEL_WRITER` and `MODEL_CRITIC` env vars (default `sonnet`).

## Workflow

1. **Upload** in the tab you need. MCQ Practice: 15, 20, 25 or 30 questions (always a multiple of 5). Classroom Quiz: base questions per quiz.
2. **Plan.** Everything is read first.
   - MCQ: topics, a count check, and one learning outcome and format per question. Formats mix freely.
   - Classroom quiz: the Quiz A / Quiz B split at the topic boundary nearest 50% of the teaching words, then one pack per base question. Each pack has 3–9 variants, chosen only where their precondition holds, with a reason for every variant left out.
   - You approve with 👍, or re-plan with another count.
3. **Write + check.** Each MCQ batch and each classroom-quiz pack is written with:
   - the merged rulebook;
   - every learned rule;
   - the reviewer's approved examples, past fixes and past remarks.

   Then it goes through:
   - the checker (`shared/lint.js`);
   - a code run in the browser (Pyodide);
   - a word-for-word source-quote check;
   - a strict critic.

   Failed questions are rewritten up to 2 times. Classroom-quiz answer positions are rebalanced automatically.
4. **Review**: classroom quiz items sit in Quiz A and Quiz B tabs, each pack showing the base question then its variants. Tick what you accept, and leave remarks on the rest. **Submit review**:
   - saves approvals, rejections and fixes to memory;
   - turns remarks into learned rules for both products;
   - adds each rejected question to the eval set;
   - rewrites the unticked questions and opens the next round by itself.

   Approved questions stay locked.
5. **Export.** Before export, the whole quiz is checked again against the material. If an approved question still fails a check, you can send it back for a rewrite or export anyway.
   - Classroom quiz: the portal files in `output/<slug>/`: `classroom_quiz_A.json`, `classroom_quiz_B.json`, `Default_new/<uuid4>.json` and `Default_new.zip`, all with fresh uuid4 ids, plus a final MD.
   - MCQ practice: the game HTML (questions injected word for word) and a JSON file.

## Rules, memory, evals

| What | Where |
|---|---|
| Merged rulebook (54 rules) covering the MCQ app's 34 rules, the classroom quiz's 52 and the reference generator's 37 rubric checkpoints | `shared/rulebook.js` |
| Per-product shapes: MCQ statement texts, classroom quiz `\_\_\_` blank, code inside the stem, … | `shared/formats.js` |
| Learned rules from both products (55 at merge) | `data/rules.json` (Rulebook button) |
| Memory: approved examples, rejected questions with remarks, before → after fixes | `data/memory/*.jsonl` |
| Checker (a faithful port of `cq.py` plus the MCQ app's lint, one shared set of wording checks) | `shared/lint.js` |

Conflicts between the sources were resolved as follows (newest reviewer rule wins, else the stricter rule):
- "None of the given options" is banned in both products.
- Import and install commands are tested only when the material teaches that command as a step.
- Option length uses the ±25% limit.
- "A developer" is allowed only in the set-up line "a developer writes the following … code:".

### Evals

```bash
node evals/run-eval.mjs                  # free
node evals/run-eval.mjs --critic         # + critic on reviewer-flagged cases (uses your plan)
node evals/run-eval.mjs --golden 8       # + corrupted-key test on golden quizzes
```

| Eval | Source |
|---|---|
| Checker parity with `cq.py` on the planted-defect quiz and the Data Ingestion quiz (before and after review) | `evals/parity.mjs`, `evals/cq/` |
| No source rule lost | `evals/rule-coverage.mjs` |
| 60 tracker cases | `evals/mcq/tracker_cases.json` (from the MCQ app) |
| Reviewer-rejected questions with their remarks (classroom quiz rounds 1–4, MCQ app runs) | `data/memory/rejected-log.jsonl` |
| Approved questions must pass the checker | `data/memory/approved-examples.jsonl` |
| Corrupted-key detection (reference generator's `critic_eval.py`) | `evals/golden/` |
| New cases from every review in this app | `evals/learned/cases.jsonl` |

`references/` keeps every original:
- the classroom-quiz skill (rules, learned rules, `cq.py`, memory);
- the MCQ app's original learned rules;
- the reference generator's prompts, rubric and specs;
- the review tracker xlsx and its text dump;
- the practice-content kit;
- the reference `Default_new.zip`.
