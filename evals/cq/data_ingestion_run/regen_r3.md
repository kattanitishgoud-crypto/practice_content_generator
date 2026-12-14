# Regenerate: round 3 feedback

Rewrite each item below. Apply the remark, if one is given, and every rule in rules.md and learned-rules.md.
Keep the key, variant type and learning outcome. If a remark says the outcome itself is wrong, re-plan the whole pack.
Then set status to 'draft' and run `cq.py review` again.

## B3 · di_clean_001_scenario (Scenario MCQ)

**Remark:** B3.1 · Scenario MCQ · Code-based

A scanned form contains the date O5/1O/2O26 because OCR has mistaken the letter O for the number 0.

Which of the following Python code snippets correctly fixes this OCR error using regex?

A.
re.sub(r"O", "0", "O5/1O/2O26")

B.
re.sub(r"0", "O", "O5/1O/2O26")

C.
re.sub(r"[0-9]", "0", "O5/1O/2O26")

D.
re.sub(r"O", "5", "O5/1O/2O26")

Correct answer: A

Current version:

A scanned form contains the date O5/1O/2O26 because OCR (Optical Character Recognition) has mistaken the letter O for the number 0. What should document cleaning do?

- ✔ Correct the OCR errors and convert it to 05/10/2026
-   Convert the date into a vector embedding
-   Split the date into separate document chunks
-   Remove the entire date because it contains OCR errors

Explanation: Document cleaning should “correct the OCR errors and convert it to 05/10/2026”, because a date holds only digits, so an O inside it is a predictable mistake. Embedding and splitting into chunks are later stages, and removing the date would lose correct information.

## B3 · di_clean_001_code (Code: output/purpose)

**Remark:** replace this with:
B3.5 · Scenario MCQ · Code output

A document in a RAG data ingestion pipeline contains OCR errors. For example, the letter 'O' is mistakenly read instead of the number '0'.

To correct this, a developer writes the following document cleaning code:

def clean_text(text):
    text = text.replace("O", "0")
    return text

print(clean_text("Version 3.O, date 25/02/2026"))

What does the code print?

A. Version 3.0, date 25/02/2026
B. Version 3.O, date 25/02/2026
C. Version 3.0, date 25/O2/2026
D. Version 3, date 25/02/2026

Current version:

What does the following document cleaning code print?

```python
def clean_text(text):
    text = text.replace("O", "0")
    return text

print(clean_text("Version 3.O, date 25/02/2026"))
```

- ✔ `Version 3.0, date 25/02/2026`
-   `Version 3.O, date 25/02/2026`
-   `Version 3.0, date 25/O2/2026`
-   `Version 3, date 25/02/2026`

Explanation: It prints `Version 3.0, date 25/02/2026`. replace("O", "0") changes every capital letter O in the input to the digit 0, so 3.O becomes 3.0; "Version" has no capital O, so it stays the same.
