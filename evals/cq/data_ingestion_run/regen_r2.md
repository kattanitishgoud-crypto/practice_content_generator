# Regenerate: round 2 feedback

Rewrite each item below. Apply the remark, if one is given, and every rule in rules.md and learned-rules.md.
Keep the key, variant type and learning outcome. If a remark says the outcome itself is wrong, re-plan the whole pack.
Then set status to 'draft' and run `cq.py review` again.

## A2 · di_load_step_001_tf_true (True/False (True))

**Remark:** Is this correct "that document parsing then reads"? 
Its either missplaced or vague

Current version:

In a RAG data ingestion pipeline, loading collects the list of files that document parsing then reads.

- ✔ True
-   False

Explanation: This is true. Loading only collects the files; document parsing then reads each file on that list and turns it into text.

## A3 · di_parsing_001 (Default question)

**Remark:** Is this technically correct:
"Turning a file into text that keeps its headings and tables" maybe replace with something like:
"Extracting text and structured content from a document while preserving its original structure."

Current version:

What is parsing in a RAG data ingestion pipeline?

- ✔ Turning a file into text that keeps its headings and tables
-   Splitting a file's text into small chunks for the vector store
-   Collecting every file in the data source folder, at any depth
-   Fixing the mistakes in a file's text that follow a pattern

Explanation: Parsing is “turning a file into text that keeps its headings and tables”, and the tool that does it is a parser. Collecting files is loading, and fixing OCR mistakes is document cleaning.

## A3 · di_parsing_001_tf_true (True/False (True))

**Remark:** replace the question with:
"In a RAG data ingestion pipeline, parsing extracts content from a file while preserving its headings and table structure."

Current version:

In a RAG data ingestion pipeline, parsing turns a file into text that keeps its headings, and keeps the rows and columns of its tables.

- ✔ True
-   False

Explanation: This is true. Parsing keeps the layout of the page: it keeps the headings, and keeps the rows and columns of its tables.

## A5 · di_ocr_001 (Default question)

**Remark:** change the option "Reading the letters of text from a picture of a page" to "Extracting text from images or scanned documents."

Current version:

What is OCR (Optical Character Recognition) in a RAG data ingestion pipeline?

-   Reading the words of a PDF in the order they are stored
- ✔ Reading the letters of text from a picture of a page
-   Fixing the dates in a text that follow a known pattern
-   Finding the headings and tables on each page of a PDF

Explanation: OCR, Optical Character Recognition, is “reading the letters of text from a picture of a page”. Reading words in stored order is what pypdf does, and it only works when the file has text inside it.

## A5 · di_ocr_001_tf_true (True/False (True))

**Remark:** replace the qesution with:
"In a RAG data ingestion pipeline, scanned forms, photos, and screenshots need OCR because their text is stored as images rather than readable text."

Current version:

In a RAG data ingestion pipeline, scanned forms, photos and screenshots need OCR (Optical Character Recognition) because they are pictures of text with no text inside the file.

- ✔ True
-   False

Explanation: This is true. These files hold only an image of the text, so OCR (Optical Character Recognition) has to read the letters from the picture.

## A5 · di_ocr_001_fill (Fill in the blank)

**Remark:** change the question to:
"In a RAG data ingestion pipeline, _______ extracts text from a picture of a page, such as a scanned form."

Current version:

In a RAG data ingestion pipeline, \_\_\_\_\_\_\_ reads the letters of text from a picture of a page, such as a scanned form.

- ✔ OCR
-   pypdf
-   Markdown
-   chunking

Explanation: OCR, Optical Character Recognition, reads letters from a picture of a page. pypdf reads only text stored inside a PDF, Markdown is a text format, and chunking splits text that already exists.

## A5 · di_ocr_001_sb_two (Statement-based (two))

**Remark:** change statement 1 to : "A photo of a notice contains text as an image, so OCR is needed to extract its words as readable text."

Current version:

Consider the following statements about OCR (Optical Character Recognition) in a RAG data ingestion pipeline:

Statement I: A photo of a notice holds no text inside the file, so OCR is needed to read its words.
Statement II: A PDF that stores its text, such as a typed policy, can be read only with OCR.

Which of the given statements is/are correct?

- ✔ Only Statement I
-   Only Statement II
-   Both Statement I and Statement II
-   Neither Statement I nor Statement II

Explanation: Statement I is correct: a photo is only a picture of text, so OCR must read its letters. Statement II is incorrect, because a typed PDF already stores its text, and a basic PDF reader such as pypdf reads it without OCR.

## B1 · di_docling_001_tf_false (True/False (False))

**Remark:** replace the question with:
"In the Docling parser, OCR is responsible for identifying the rows and columns of a table."

Current version:

In the Docling parser, the OCR (Optical Character Recognition) engine works out the rows and columns of each table.

-   True
- ✔ False

Explanation: This is false. The table model works out rows and columns. The OCR engine reads text from pages and images that have no text inside.

## B1 · di_docling_001_fill (Fill in the blank)

**Remark:** replace the question with:
"_______ is a document parser that uses a layout model, a table structure model, and an OCR engine to understand documents."

Current version:

\_\_\_\_\_\_\_ is a PDF parser that uses a layout model, a table model and an OCR (Optical Character Recognition) engine to read a page.

-   pypdf
- ✔ Docling
-   PyMuPDF
-   Unstructured

Explanation: Docling uses a layout model, a table model and an OCR engine, and returns Markdown. pypdf and PyMuPDF read the stored text in order, and Unstructured labels each element of the page.

## B2 · di_why_docling_001_scenario (Scenario MCQ)

**Remark:** at "a new policy PDF is added" add if : "if a new policy PDF is added".
And add "only" to the option B, like "B. Only once, when the document is added to the pipeline"

Current version:

In a RAG application, a new policy PDF is added to the document folder every week, and users ask questions about it all day. When does Docling parse that policy?

-   Every time a user asks a question about the policy
- ✔ Once, when the document is added to the pipeline
-   Every time an answer is shown to a user on screen
-   Once a day, before users start asking any questions

Explanation: Docling parses the policy “once, when the document is added to the pipeline”. The data ingestion pipeline runs when a document is added or updated, and user questions only search the text it saved.

## B2 · di_why_docling_001_tf_false (True/False (False))

**Remark:** Replace the word "program" with "engine"

Current version:

The Docling parser needs a separate OCR (Optical Character Recognition) program, such as Tesseract, before it can read scanned pages.

-   True
- ✔ False

Explanation: This is false. OCR is built into Docling and installs with pip. It is Unstructured that needs the Tesseract program installed separately.

## B3 · di_clean_001_scenario (Scenario MCQ)

**Remark:** Replace the question with:
A scanned form contains the date O5/1O/2O26 because OCR has mistaken the letter O for the number 0. What should the document cleaning step do?
1. A. Correct the OCR errors and convert it to 05/10/2026.
2. B. Convert the date into a vector embedding.
3. C. Split the date into separate document chunks.
4. D. Remove the entire date because it contains OCR errors.

Current version:

In a RAG data ingestion pipeline, OCR (Optical Character Recognition) reads the date 05/10/2026 on a scanned form as O5/1O/2O26. What does document cleaning turn this date into?

- ✔ 05/10/2026
-   O5/1O/2O26
-   05/10/2O26
-   5/10/2026

Explanation: Document cleaning turns it into 05/10/2026. The date pattern allows the letter O where a digit should be, and every O inside the date is replaced with 0, so all three mistakes are fixed.

## B3 · di_clean_001_code (Code: output/purpose)

**Remark:** replace the question with:
What does the following document cleaning code print?
def clean_text(text):    text = text.replace("O", "0")    return textprint(clean_text("Version 3.O, date 25/02/2026"))



1. A. Version 3.0, date 25/02/2026
2. B. Version 3.O, date 25/02/2026
3. C. Version 3.0, date 25/O2/2026
4. D. Version 3, date 25/02/2026
Correct answer: A

Current version:

Document cleaning in a RAG data ingestion pipeline uses the given code. What does it print?

```python
import re

def fix_ocr_date(match):
    return match.group().replace("S", "5").replace("O", "0")

def clean_text(text):
    text = re.sub(r"\b[\dSO]{2}/[\dSO]{2}/[\dSO]{4}\b", fix_ocr_date, text)
    lines = [line for line in text.splitlines()
             if not line.strip() or re.search(r"[A-Za-z0-9|]", line)]
    return "\n".join(lines)

print(clean_text("Version 3.O, date 2S/O2/2026"))
```

-   `Version 3.0, date 25/02/2026`
- ✔ `Version 3.O, date 25/02/2026`
-   `Version 3.O, date 2S/O2/2026`
-   `Version 3.0, date 2S/O2/2026`

Explanation: It prints `Version 3.O, date 25/02/2026`. Only text that matches the DD/MM/YYYY date pattern is fixed, so 2S/O2/2026 becomes 25/02/2026, while the O in 3.O is left as it is because it is not part of a date.

## B4 · di_metadata_001 (Default question)

**Remark:** replace "Recording details" with "Collecting information"

Current version:

What is metadata extraction in a RAG data ingestion pipeline?

-   Turning each document into text that keeps its headings and its tables
-   Fixing the mistakes in each document's text that follow a known pattern
-   Splitting each document's text into small chunks for storing in the vector store
- ✔ Recording details such as the ID, version and access level of each document

Explanation: Metadata extraction is “recording details such as the ID, version and access level of each document”. These details are kept alongside the document's text, which stays as it is.
