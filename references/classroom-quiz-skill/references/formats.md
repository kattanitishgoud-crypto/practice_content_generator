# Formats: variant catalogue, `quiz.json` schema and the portal JSON

## 1. Variant catalogue

**Every question is a single-answer MCQ (`MULTIPLE_CHOICE`), whatever its format.** True/False has 2 options; every other format has 4, with exactly one correct. Fill in the blank offers the candidate words as options; statements use the fixed four combinations; match and order offer four mappings or sequences; code questions ask an MCQ about the code. There is **no multi-select** (`MORE_THAN_ONE_MULTIPLE_CHOICE` is never used).

A pack is one base question plus **3–9 variants**. Choose a variant type only when its
**precondition** holds for that outcome in the source. The number of variants a base can take is
the number of types whose precondition really holds, capped at 9. Never pad a pack to reach a
number. Reviewers flag a forced variant faster than a missing one.

| suffix | Type | Precondition (all must hold) | Portal type |
|---|---|---|---|
| *(none)* | Base question | A clear outcome; a concept-level MCQ (definition, why, difference, which-fits) | MULTIPLE_CHOICE |
| `_v2` | Alternate MCQ | A second, genuinely different angle on the same outcome (e.g. base asks "what", v2 asks "why" or "which one fits") | MULTIPLE_CHOICE |
| `_scenario` | Scenario MCQ | A realistic, student-relatable situation exists where the concept decides the outcome | MULTIPLE_CHOICE |
| `_tf_true` | True/False, True is the key | A complete true claim about the outcome, stated in the material | MULTIPLE_CHOICE |
| `_tf_false` | True/False, False is the key | A plausible misconception that the material clearly contradicts | MULTIPLE_CHOICE |
| `_sb_two` | Two statements | Two independent claims, each clearly true or clearly false | MULTIPLE_CHOICE |
| `_sb_three` | Three statements | Three independent claims, as above | MULTIPLE_CHOICE |
| `_fill` | Fill in the blank | The outcome has one key term that only one option fits | MULTIPLE_CHOICE |
| `_all` | All of the given options | The material gives 3 independent, fully true statements about the outcome | MULTIPLE_CHOICE |
| `_none` | None of the given options | 3 plausible statements, each fully false per the material; the stem is not negative | MULTIPLE_CHOICE |
| `_match` | Match the following | 3–5 parallel pairs in the material (step→job, parser→strength, term→definition) | MULTIPLE_CHOICE |
| `_order` | Order the steps | A sequence of 4–5 steps whose order the material fixes | MULTIPLE_CHOICE |
| `_code` | Code: output, purpose or behaviour | The outcome is taught through code in the source, and that code (or a faithful, complete reduction of it) can be shown | MULTIPLE_CHOICE |
| `_code_fix` | Code: find the bug | As `_code`, plus a realistic mistake tied to the outcome | MULTIPLE_CHOICE |

Planning rules:
- **3 variants at minimum.** If fewer than 3 types hold, the outcome is too thin to be a base. Merge it with another outcome or choose a richer one.
- **9 variants at maximum.**
- **True/False balance.** Across each quiz, include both `_tf_true` and `_tf_false` items. Within a pack, prefer one of each when both preconditions hold.
- **All/None limit.** At most two `_all`/`_none` items per quiz.
- **Statement keys vary.** The correct statement combination differs across the quiz.
- **Toughness.** Default to EASY, as in the reference files. Use MEDIUM only for multi-step scenario or code items.
- **Bloom levels.** Give each base an honest Bloom level (REMEMBER, UNDERSTAND, APPLY, ANALYZE). Variants carry their base's Bloom level and outcome.

## 2. Exact shapes

All stems and options are Markdown.

**True/False**
```
stem: "In a data ingestion pipeline, the parse step converts raw files into plain text."
options: True, False        (always in this order; exactly one correct)
```

**Statement-based (two)**
```
stem:
Consider the following statements about OCR in data ingestion:

Statement I: OCR reads text from images of pages, such as scanned PDFs.
Statement II: OCR is needed for every PDF, including PDFs with a text layer.

Which of the given statements is/are correct?
options: Only Statement I | Only Statement II | Both Statement I and Statement II | Neither Statement I nor Statement II
```

**Statement-based (three)**
```
options: Only Statement I and Statement II | Only Statement II and Statement III | Only Statement I and Statement III | All three statements
```

**Fill in the blank**
```
stem: "\_\_\_\_\_\_\_ is the step of a data ingestion pipeline that converts a PDF page into plain text."
```

**Match**
```
stem:
Match each data ingestion step with its job:

Steps:
1. Load
2. Parse
3. Clean
4. Extract metadata

Jobs:
A. Removes headers, footers and broken characters from the text
B. Collects the source files to be processed
C. Attaches details such as the version and the access level
D. Converts each file into plain text

options: 1-B, 2-D, 3-A, 4-C | 1-D, 2-B, 3-A, 4-C | 1-B, 2-D, 3-C, 4-A | 1-B, 2-A, 3-D, 4-C
```

**Order**
```
stem:
Arrange these data ingestion steps in the order they run:

A. Clean
B. Load
C. Extract metadata
D. Parse

options: B → D → A → C | B → A → D → C | D → B → A → C | B → D → C → A
```

**Code**: the code goes inside the stem as a fenced block with its language. The code is complete.
````
stem:
What does `clean_text` return for the given input?

```python
def clean_text(text):
    lines = [line.strip() for line in text.splitlines()]
    return "\n".join(line for line in lines if line)

print(clean_text("  Leave policy  \n\n  Version 2 "))
```
````

## 3. `quiz.json`, the working file

```jsonc
{
  "session": "Data Ingestion",            // human name; goes into tag_names
  "session_slug": "data_ingestion",
  "files": ["Data Ingestion (Colab).html"],
  "avoid_terms": ["DocuChat", "Colab"],   // running-example product/persona/platform names
  "skip_sections": ["S01","S02","S03","S04","S44","S46","S47"],   // hook/recap/game/closing
  "round": 1,
  "quizzes": {
    "A": {
      "title": "Classroom Quiz A",
      "sections": "S05–S24",
      "topics": ["What data ingestion is", "Load", "Parsing and parser types"],
      "packs": [
        {
          "base_key": "data_ingestion_parser_001",
          "topic": "Parse",                          // short topic; last entry of tag_names
          "outcome": "explaining_what_a_parser_does", // snake_case; unique across the run
          "outcome_text": "Explain what a parser does in a data ingestion pipeline",
          "bloom": "UNDERSTAND",
          "toughness": "EASY",
          "source": "S15–S17",
          "variant_plan": ["tf_true","tf_false","fill","match"],
          "variant_reasons": {"order": "skipped: parsing has no fixed sub-sequence"},
          "items": [
            {
              "key": "data_ingestion_parser_001",     // base: key == base_key
              "variant": "base",                      // or a suffix without "_" e.g. "tf_true"
              "type": "MULTIPLE_CHOICE",
              "stem": "…markdown…",
              "options": [{"text": "…", "correct": false}, …],
              "explanation": "…",
              "status": "draft",                      // draft | approved | regenerate
              "remark": ""                            // user's remark from the review page
            }
          ]
        }
      ]
    },
    "B": { … }
  }
}
```

The item `key` is always `base_key` + `_` + variant suffix (`data_ingestion_parser_001_tf_true`).
Keys are lowercase snake_case and unique across both quizzes.

## 4. Portal JSON (written by `cq.py export`; never hand-written)

One JSON array per quiz, one object per item, base first and then its variants, packs in order. The
keys appear exactly in this order:

```json
{
  "question_id": "<uuid4, new at export>",
  "question_key": "data_ingestion_parser_001_tf_true",
  "skills": [],
  "toughness": "EASY",
  "question_type": "MULTIPLE_CHOICE",
  "question": {
    "content": "<stem markdown>",
    "content_type": "MARKDOWN",
    "tag_names": ["<BLOOM>", "<session>", "<base_key>", "<outcome>", "<topic>"],
    "multimedia": []
  },
  "options": [
    {"content": "True", "content_type": "MARKDOWN", "is_correct": true, "multimedia": []}
  ],
  "explanation_for_answer": {"content": "<explanation>", "content_type": "MARKDOWN"}
}
```

Export writes:
- `classroom_quiz_A.json` and `classroom_quiz_B.json` (readable copies);
- `Default_new/<uuid4>.json`, one per quiz;
- `Default_new.zip`, which holds both `Default_new` files, in the layout of the reference upload.
