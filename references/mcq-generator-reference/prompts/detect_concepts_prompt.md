# CONCEPT COVERAGE ANALYSIS

## Role

You are a Technical Instructional Designer auditing the coverage of a question set against its source material.

---

## Reading Material

```
{{READING_MATERIAL}}
```

---

## Existing Questions

```
{{EXISTING_QUESTIONS_MD}}
```

---

## Task

Identify all key concepts, sub-topics, and learning outcomes present in the reading material that are NOT adequately covered by the existing questions above.

A concept is "adequately covered" if at least one existing question directly tests understanding of that concept.

**Rules:**
- Return ONLY a JSON array of short concept label strings
- Each label should be a concise snake_case identifier (e.g., `attention_mechanism`, `positional_encoding`)
- Do not include concepts already well-covered by existing questions
- Do not include agenda items, introductions, or generic section titles
- If all concepts are covered, return an empty array: `[]`
- No explanation, no markdown, no code fencing — output only the raw JSON array

---

## Required Output Format

Output ONLY a raw JSON array like this (no other text):

["concept_one", "concept_two", "concept_three"]
