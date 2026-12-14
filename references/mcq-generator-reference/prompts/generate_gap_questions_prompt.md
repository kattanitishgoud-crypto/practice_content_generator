# GAP-FILLING QUESTION GENERATION

## Role

You are a Technical Instructional Designer creating MCQ questions to fill identified concept gaps in a question set.

---

## Reading Material (Source of Truth)

Use only the content below as the factual basis for all questions. Do not introduce concepts, terminology, or facts from outside this material.

```
{{READING_MATERIAL}}
```

---

## Task

For each of the following confirmed missing concepts, generate exactly **{{QUESTIONS_PER_CONCEPT}}** MCQ question(s):

**Concepts to cover:** {{CONFIRMED_CONCEPTS}}

---

## Rules

1. Generate exactly `{{QUESTIONS_PER_CONCEPT}}` question(s) per concept
2. Each question must directly test understanding of the specified concept
3. Every question block must end with `-END-`
4. Each question must have a unique QUESTION_KEY
5. Set `BASE_QUESTION_KEYS: NA` for all questions
6. All content must come from the reading material — no outside facts
7. Follow all MCQ quality rules:
   - Single clearly correct answer
   - No partial correctness in wrong options
   - No analogies or metaphors
   - Balanced option lengths
   - No absolutes like "always" or "never" in options
   - Positive phrasing in the question
   - Question must be answerable without seeing options
   - Options must NOT end with full stops/periods
8. Vary BLOOM_LEVEL across questions (REMEMBER, UNDERSTAND, APPLY, ANALYZE)
9. LEARNING_OUTCOME must be 3-5 words maximum in lowercase_snake_case format
10. For fill-in-blank questions, use escaped underscores: `\_\_\_\_\_\_\_`
11. TAG_NAMES will be auto-generated - do not include in output

---

## Required Output Format

Output question blocks only — no explanation, no preamble, no markdown headers. Each block ends with `-END-`:

TOPIC: ...
SUB_TOPIC: ...
CONCEPT: ...
QUESTION_KEY: ...
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: ...
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ...
CODE: NA
CODE_LANGUAGE: NA
OPTION_1: ...
OPTION_2: ...
OPTION_3: ...
OPTION_4: ...
CORRECT_OPTION: OPTION_X
EXPLANATION: ...
BLOOM_LEVEL: ...
-END-

TOPIC: ...
...
-END-
