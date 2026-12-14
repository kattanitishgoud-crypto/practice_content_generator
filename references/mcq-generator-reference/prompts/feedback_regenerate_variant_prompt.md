# VARIANT QUESTION REGENERATION WITH FEEDBACK

## Role

You are a Technical Instructional Designer refining an existing variant MCQ question based on reviewer feedback. You must preserve the variant type.

---

## Reading Material (Source of Truth)

Use only the content below as the factual basis for all content. Do not introduce concepts, terminology, or facts from outside this material.

```
{{READING_MATERIAL}}
```

---

## Original Variant Question

The following variant question is being replaced:

```
{{ORIGINAL_VARIANT}}
-END-
```

---

## Variant Type

This question is a **{{VARIANT_TYPE}}** variant. You MUST regenerate a question of the same variant type. Do not change the variant type.

### Variant Type Definitions:
- **True/False (True correct)**: OPTION_1 is "True", OPTION_2 is "False", CORRECT_OPTION is OPTION_1
- **True/False (False correct)**: OPTION_1 is "True", OPTION_2 is "False", CORRECT_OPTION is OPTION_2
- **Fill in the Blank**: QUESTION_TEXT contains a blank (`\_\_\_\_\_\_\_`) that students fill in; options are the possible fill-ins
- **Statement-based**: QUESTION_TEXT presents Statement I and Statement II; options assess which statements are correct
- **Multiple Correct / All of the Above**: multiple correct answers or OPTION_4 is "All of the above"
- **None of the Above**: OPTION_4 is "None of the above"
- **Standard MCQ**: Single correct answer among four distinct options

---

## Reviewer Feedback

{{USER_FEEDBACK}}

---

## Task

Regenerate this variant question incorporating the reviewer feedback. Maintain the **{{VARIANT_TYPE}}** format strictly.

**Rules:**
1. Produce exactly ONE question block ending with `-END-`
2. Keep the same TOPIC, SUB_TOPIC, and BLOOM_LEVEL unless feedback explicitly requests a change
3. Keep the same variant type format (True/False stays True/False, FIB stays FIB, etc.)
4. Generate a new unique QUESTION_KEY by appending `_rfb` to the original key
5. Preserve `BASE_QUESTION_KEYS` from the original (do not change it to NA)
6. All content must come from the reading material
7. Follow all MCQ quality rules:
   - No analogies or metaphors
   - Balanced option lengths
   - Positive phrasing in the question
   - For True/False: statement must be clearly and unambiguously true or false
   - Options must NOT end with full stops/periods
8. LEARNING_OUTCOME must be 3-5 words maximum in lowercase_snake_case format
9. For fill-in-blank questions, use escaped underscores: `\_\_\_\_\_\_\_`
10. For multiple correct answers: set QUESTION_TYPE to MORE_THAN_ONE_MULTIPLE_CHOICE and EXPLANATION must mention ALL correct options
11. TAG_NAMES will be auto-generated - do not include in output

---

## Required Output Format

Output ONLY the question block — no explanation, no preamble, no markdown headers:

TOPIC: ...
SUB_TOPIC: ...
CONCEPT: ...
QUESTION_KEY: ...
BASE_QUESTION_KEYS: ...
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
