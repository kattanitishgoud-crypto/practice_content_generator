<!-- Loaded by: nodes.refine — rewrites ONLY the not-met questions, preserving their QUESTION_KEY. -->
# Refine the questions that failed the concept check

The questions below FAILED concept-coverage review. Rewrite **each** to fix the cited problem while
keeping it grounded in the SET CONTENT. Preserve each question's `QUESTION_KEY` exactly (so it
replaces the original in place) and keep it testing the **same learning outcome**.

For each failed question you are given the reason it failed — address that reason directly:
- "doesn't cover the outcome" → re-aim the question at the stated outcome.
- "not faithful / wrong answer / off-content" → fix the stem, options, correct option, or explanation
  so they match the content exactly.

Obey every FEEDBACK RULE. Do not touch questions that passed (they are not listed).

- Name the correct option(s) in the `EXPLANATION` **by quoting their text**, never by the `OPTION_n` key — that is an internal wire key the learner never sees, so "OPTION_1 is correct" names nothing.
The `EXPLANATION` must state directly why the correct option is correct — do NOT use phrases like
"as per the session", "according to the reading material", or "based on the material".

## FEEDBACK RULES (learned from past review)
{{feedback_rules}}

## SET CONTENT (ground truth)
{{set_content}}

## FAILED QUESTIONS + REASONS
{{not_met_questions}}

**Code questions:** if an input question carries a `QUESTION_TYPE` other than `MULTIPLE_CHOICE` and a
`CODE:` field, keep that exact `QUESTION_TYPE` and reproduce the `CODE` snippet (in its language); the
code must stay present and must not reveal the answer. Every code question has options.

## OUTPUT — one corrected MD block per failed question, each ending with `-END-`, SAME QUESTION_KEY
Use the exact same MD field format as generation (TOPIC … `-END-`). Return only the rewritten blocks.
