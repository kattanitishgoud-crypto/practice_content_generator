# Classroom Quiz: Data Ingestion

Review round 1 · generated 2026-12-11 · source: Data Ingestion (Colab).html

---

## Classroom Quiz A (sections S06–S26): 5 packs, 34 questions

Topics: Why a data ingestion pipeline; The pipeline steps; Load; Parsing; Comparing parsers; OCR

### Pack A1: Describe the steps of a data ingestion pipeline, their order and the job of each

Topic: Data Ingestion Pipeline · Bloom: UNDERSTAND · Source: S06–S09 · Base + 6 variants

#### A1 · Default question  
`di_pipeline_steps_001`

A basic RAG pipeline runs load, split, embed and store. Why does a data ingestion pipeline add parse, clean and extract metadata before the split step?

- **A.** To split every file into small chunks before reading any of its text
- **B.** To read files properly, fix mistakes and note version and access level  ✔ **correct**
- **C.** To embed every file directly so that no text has to be read from it
- **D.** To skip the scanned files so that only clean PDFs reach the split step

**Explanation:** The three new steps exist “to read files properly, fix mistakes and note version and access level”. The load step alone cannot read tables or pictures of text, so parse, clean and extract metadata run before splitting. Skipping scanned files would lose documents that the application must answer from.

#### A1.1 · True/False (True)  
`di_pipeline_steps_001_tf_true`

In a data ingestion pipeline, the output of one step is the input of the next step.

- **A.** True  ✔ **correct**
- **B.** False

**Explanation:** This is true. A data ingestion pipeline is a chain of steps: load passes its file list to parse, parse passes text to clean, and so on.

#### A1.2 · True/False (False)  
`di_pipeline_steps_001_tf_false`

In a data ingestion pipeline, the clean step runs before the parse step.

- **A.** True
- **B.** False  ✔ **correct**

**Explanation:** This is false. The parse step first turns each file into text, and only then can the clean step fix the mistakes in that text.

#### A1.3 · Statement-based (two)  
`di_pipeline_steps_001_sb_two`

Consider the following statements about a data ingestion pipeline:

Statement I: The load step lists every file in the data source.
Statement II: The extract metadata step fixes OCR mistakes in each document.

Which of the given statements is/are correct?

- **A.** Only Statement I  ✔ **correct**
- **B.** Only Statement II
- **C.** Both Statement I and Statement II
- **D.** Neither Statement I nor Statement II

**Explanation:** Statement I is correct: the load step lists every file in the data source. Statement II is incorrect, because fixing OCR mistakes is the job of the clean step; extract metadata records each document's ID, version and access level.

#### A1.4 · Fill in the blank  
`di_pipeline_steps_001_fill`

In a data ingestion pipeline, the \_\_\_\_\_\_\_ step turns each file into text that keeps its headings and tables.

- **A.** Load
- **B.** Clean
- **C.** Parse  ✔ **correct**
- **D.** Store

**Explanation:** The parse step turns each file into text that keeps its headings and tables. Load only lists the files, and clean fixes mistakes in text that parsing has already produced.

#### A1.5 · Match the following  
`di_pipeline_steps_001_match`

Match each step of a data ingestion pipeline with its job:

Steps:
1. Load
2. Parse
3. Clean
4. Extract metadata

Jobs:
A. Fixes OCR mistakes that follow a pattern
B. Lists every file in the data source folder
C. Records each document's ID, version and access level
D. Turns each file into text that keeps headings and tables

- **A.** 1-D, 2-B, 3-A, 4-C
- **B.** 1-B, 2-D, 3-C, 4-A
- **C.** 1-B, 2-A, 3-D, 4-C
- **D.** 1-B, 2-D, 3-A, 4-C  ✔ **correct**

**Explanation:** Load lists every file (1-B), parse turns each file into text that keeps headings and tables (2-D), clean fixes OCR mistakes that follow a pattern (3-A), and extract metadata records the ID, version and access level (4-C).

#### A1.6 · Order the steps  
`di_pipeline_steps_001_order`

Arrange these steps of a data ingestion pipeline in the order they run:

A. Clean
B. Split
C. Load
D. Extract metadata
E. Parse

- **A.** C → E → A → D → B  ✔ **correct**
- **B.** C → A → E → D → B
- **C.** E → C → A → D → B
- **D.** C → E → D → A → B

**Explanation:** The pipeline loads the files (C), parses them into text (E), cleans the text (A), extracts metadata (D) and then splits the text into chunks (B). Each step needs the output of the step before it.


### Pack A2: Explain what the load step does and predict what collect_files() returns

Topic: Load · Bloom: APPLY · Source: S11–S13 · Base + 6 variants

#### A2 · Default question  
`di_load_step_001`

In a data ingestion pipeline, what does the load step produce for the next step?

- **A.** The plain text of every file, with its tables kept as tables
- **B.** A list of every folder in the data source, without the files
- **C.** The clean text of every file, with all OCR mistakes already fixed
- **D.** A list of every file in the data source, including sub-folders  ✔ **correct**

**Explanation:** The load step produces “a list of every file in the data source, including sub-folders”. Reading each file's text, with its tables, is the job of the parse step that comes next.

#### A2.1 · True/False (True)  
`di_load_step_001_tf_true`

In a data ingestion pipeline, the load step lists every file in the data source, including the files inside its sub-folders.

- **A.** True  ✔ **correct**
- **B.** False

**Explanation:** This is true. The load step searches the data source folder at any depth and keeps every file it finds.

#### A2.2 · True/False (False)  
`di_load_step_001_tf_false`

In a data ingestion pipeline, the load step fixes the OCR mistakes in each file.

- **A.** True
- **B.** False  ✔ **correct**

**Explanation:** This is false. The load step only lists the files. Fixing OCR mistakes that follow a pattern is the job of the clean step, after parsing.

#### A2.3 · Fill in the blank  
`di_load_step_001_fill`

In a data ingestion pipeline, the \_\_\_\_\_\_\_ step lists every file in the data source before any file is parsed.

- **A.** Load  ✔ **correct**
- **B.** Parse
- **C.** Clean
- **D.** Split

**Explanation:** The load step lists every file in the data source. Parse then reads each listed file, and clean fixes the text that parse produces.

#### A2.4 · Statement-based (two)  
`di_load_step_001_sb_two`

Consider the following statements about the load step of a data ingestion pipeline:

Statement I: The load step finds files inside sub-folders as well as in the main folder.
Statement II: The load step keeps only files, so folders are left out of its list.

Which of the given statements is/are correct?

- **A.** Only Statement I
- **B.** Only Statement II
- **C.** Both Statement I and Statement II  ✔ **correct**
- **D.** Neither Statement I nor Statement II

**Explanation:** Both statements are correct. The load step searches every sub-folder of the data source, and it keeps only files, so the folders themselves are not in the list it passes to the parse step.

#### A2.5 · Code: output/purpose  
`di_load_step_001_code`

A folder `data/kb` holds the file `guide.pdf` and a sub-folder `scans` with the file `form.pdf`. What does the given code print?

```python
from pathlib import Path

def collect_files(folder):
    return sorted(path for path in folder.rglob("*") if path.is_file())

for file in collect_files(Path("data/kb")):
    print(file)
```

- **A.** The paths of guide.pdf and the scans folder only
- **B.** The paths of guide.pdf and form.pdf, one per line  ✔ **correct**
- **C.** The path of guide.pdf only, as scans is a sub-folder
- **D.** The paths of guide.pdf, the scans folder and form.pdf

**Explanation:** The code prints “the paths of guide.pdf and form.pdf, one per line”. rglob("*") finds every file and folder at any depth, so form.pdf inside scans is found, and is_file() drops the scans folder itself.

#### A2.6 · Code: find the bug  
`di_load_step_001_code_fix`

This version of `collect_files()` should list only the files in a folder and its sub-folders. What is wrong with the given code?

```python
from pathlib import Path

def collect_files(folder):
    return sorted(path for path in folder.rglob("*"))

print(collect_files(Path("data/kb")))
```

- **A.** It misses files in sub-folders, because rglob() checks one level
- **B.** It fails with an error, because sorted() cannot sort Path objects
- **C.** It also returns folders, because the is_file() check is missing  ✔ **correct**
- **D.** It returns the files in a different order every time it runs

**Explanation:** The problem is that “it also returns folders, because the is_file() check is missing”. rglob("*") finds folders as well as files at any depth, and sorted() keeps the same order on every run.


### Pack A3: Explain what parsing is and why a basic PDF reader is not enough

Topic: Parse · Bloom: UNDERSTAND · Source: S15–S19 · Base + 6 variants

#### A3 · Default question  
`di_parsing_001`

What is parsing in a data ingestion pipeline?

- **A.** Turning a file into text that keeps its headings and tables  ✔ **correct**
- **B.** Splitting a file's text into small chunks for the vector store
- **C.** Listing every file in the data source folder and its sub-folders
- **D.** Fixing the OCR mistakes in a file's text that follow a pattern

**Explanation:** Parsing is “turning a file into text that keeps its headings and tables”, and the tool that does it is a parser. Listing files is the load step, and fixing OCR mistakes is the clean step.

#### A3.1 · Alternate MCQ  
`di_parsing_001_v2`

Why is a basic PDF reader such as pypdf not enough to parse a PDF that has a table?

- **A.** It cannot open PDF files, so it returns an error for every one of them
- **B.** It labels each line as Title or ListItem, so the table is split
- **C.** It runs OCR on every page, which changes the words in the table
- **D.** It reads words in stored order, so table rows and columns are lost  ✔ **correct**

**Explanation:** pypdf “reads words in stored order, so table rows and columns are lost”: the table comes out as a list of words. It opens PDFs without trouble; the problem is that it keeps the words but loses the layout.

#### A3.2 · Scenario MCQ  
`di_parsing_001_scenario`

A PDF has a table that shows which priority (P1 to P4) fits each level of impact and urgency. A basic PDF reader returns the table's cells as one long list of words. What does the pipeline need here?

- **A.** A cleaner that removes the table's broken characters
- **B.** A parser that keeps the table's rows and columns  ✔ **correct**
- **C.** A metadata step that records the table's version
- **D.** A splitter that cuts the table into smaller chunks

**Explanation:** The pipeline needs “a parser that keeps the table's rows and columns”, so that each priority stays in its row and column. Cleaning, metadata or splitting cannot rebuild a table that has already become a list.

#### A3.3 · True/False (True)  
`di_parsing_001_tf_true`

In a data ingestion pipeline, parsing turns a file into text where headings stay headings and tables keep their rows and columns.

- **A.** True  ✔ **correct**
- **B.** False

**Explanation:** This is true. Parsing keeps the layout of the page, so headings stay headings and tables keep their rows and columns.

#### A3.4 · True/False (False)  
`di_parsing_001_tf_false`

In a data ingestion pipeline, a basic PDF reader keeps the rows and columns of every table in a PDF.

- **A.** True
- **B.** False  ✔ **correct**

**Explanation:** This is false. A basic PDF reader such as pypdf reads the words in the order they are stored, so a table becomes a list of words.

#### A3.5 · Fill in the blank  
`di_parsing_001_fill`

A parser keeps the page \_\_\_\_\_\_\_ of a file, so headings stay headings and tables keep their rows and columns.

- **A.** metadata
- **B.** version
- **C.** footer
- **D.** layout  ✔ **correct**

**Explanation:** A parser keeps the page layout: headings, tables with their rows and columns, and the reading order. Metadata and the version are recorded later, and page footers are left out by a parser such as Docling.

#### A3.6 · Statement-based (two)  
`di_parsing_001_sb_two`

Consider the following statements about parsing in a data ingestion pipeline:

Statement I: Parsing removes the headings from a page so that only the plain words remain.
Statement II: The layout of a page includes its headings, tables, and page header and footer.

Which of the given statements is/are correct?

- **A.** Only Statement I
- **B.** Only Statement II  ✔ **correct**
- **C.** Both Statement I and Statement II
- **D.** Neither Statement I nor Statement II

**Explanation:** Statement II is correct: a page's layout has headings, tables, and a page header and footer. Statement I is incorrect, because parsing keeps the headings as headings instead of removing them.


### Pack A4: Compare pypdf, PyMuPDF, Unstructured and Docling by how they read a page

Topic: Parse · Bloom: ANALYZE · Source: S20–S26 · Base + 6 variants

#### A4 · Default question  
`di_parser_types_001`

A PDF page has a table. How does the output of Docling differ from the output of pypdf?

- **A.** Docling returns a list of words, while pypdf returns a Markdown table
- **B.** Docling returns labelled elements, while pypdf returns a Markdown table
- **C.** Docling returns a Markdown table, while pypdf returns a list of words  ✔ **correct**
- **D.** Docling returns an image of the table, while pypdf returns plain text

**Explanation:** “Docling returns a Markdown table, while pypdf returns a list of words.” pypdf reads the text in stored order, so the cells lose their rows and columns, while Docling's AI models keep every value in its row and column.

#### A4.1 · Scenario MCQ  
`di_parser_types_001_scenario`

A parser must keep the rows and columns of tables and also read scanned forms, with no separate OCR program to install. Which parser fits?

- **A.** Docling  ✔ **correct**
- **B.** pypdf
- **C.** PyMuPDF
- **D.** Unstructured

**Explanation:** Docling fits: it returns Markdown tables and reads scans with its built-in OCR. pypdf and PyMuPDF return an empty string for a scan, and Unstructured needs the Tesseract OCR program installed separately.

#### A4.2 · Match the following  
`di_parser_types_001_match`

Match each PDF parser with how it reads a page:

Parsers:
1. pypdf
2. Unstructured
3. Docling

How it reads a page:
A. Splits the page into labelled elements, such as Title and ListItem
B. Uses AI models and returns Markdown with headings and tables
C. Reads the text in the order it is stored in the file

- **A.** 1-A, 2-C, 3-B
- **B.** 1-C, 2-A, 3-B  ✔ **correct**
- **C.** 1-C, 2-B, 3-A
- **D.** 1-B, 2-A, 3-C

**Explanation:** pypdf reads the text in the order it is stored (1-C), Unstructured labels elements such as Title and ListItem (2-A), and Docling uses AI models to return Markdown with headings and tables (3-B).

#### A4.3 · True/False (True)  
`di_parser_types_001_tf_true`

The PDF parsers pypdf and PyMuPDF both read the text of a PDF in the order it is stored in the file.

- **A.** True  ✔ **correct**
- **B.** False

**Explanation:** This is true. PyMuPDF works the same way as pypdf, so both return the same list of words for a table; PyMuPDF is built for speed.

#### A4.4 · True/False (False)  
`di_parser_types_001_tf_false`

The PDF parser Unstructured keeps the rows and columns of a table because it labels each element on the page.

- **A.** True
- **B.** False  ✔ **correct**

**Explanation:** This is false. Unstructured gives every line a label such as Title, but the table cells still come out as a list.

#### A4.5 · Fill in the blank  
`di_parser_types_001_fill`

\_\_\_\_\_\_\_ is a PDF parser that splits a page into labelled elements, such as Title and ListItem.

- **A.** pypdf
- **B.** PyMuPDF
- **C.** Unstructured  ✔ **correct**
- **D.** Docling

**Explanation:** Unstructured splits a page into labelled elements such as Title and ListItem. pypdf and PyMuPDF return plain text in stored order, and Docling returns Markdown.

#### A4.6 · Statement-based (two)  
`di_parser_types_001_sb_two`

Consider the following statements about PDF parsers:

Statement I: PyMuPDF keeps the rows and columns of a table, unlike pypdf.
Statement II: Docling parses a PDF page faster than pypdf does.

Which of the given statements is/are correct?

- **A.** Only Statement I
- **B.** Only Statement II
- **C.** Both Statement I and Statement II
- **D.** Neither Statement I nor Statement II  ✔ **correct**

**Explanation:** Neither statement is correct. PyMuPDF returns the same list of words as pypdf, and Docling is the slowest of the compared parsers.


### Pack A5: Explain what OCR is and why scans, photos and screenshots need it

Topic: OCR · Bloom: APPLY · Source: S18, S26 · Base + 5 variants

#### A5 · Default question  
`di_ocr_001`

What is OCR in a data ingestion pipeline?

- **A.** Reading the words of a PDF in the order they are stored
- **B.** Reading the letters of text from a picture of a page  ✔ **correct**
- **C.** Fixing the dates in a text that follow a known pattern
- **D.** Finding the headings and tables on each page of a PDF

**Explanation:** OCR, Optical Character Recognition, is “reading the letters of text from a picture of a page”. Reading words in stored order is what pypdf does, and it only works when the file has text inside it.

#### A5.1 · Scenario MCQ  
`di_ocr_001_scenario`

A scanned access request form is uploaded as a PDF. A basic PDF reader returns an empty string for it. Why?

- **A.** The form is a PDF, and the reader cannot open PDF files
- **B.** The reader needs the Tesseract program to open any PDF
- **C.** The reader keeps only the text that sits inside each table
- **D.** A scan is a picture of the page, so the file holds no text  ✔ **correct**

**Explanation:** The reader returns nothing because “a scan is a picture of the page, so the file holds no text”. Reading text from that picture needs OCR.

#### A5.2 · True/False (True)  
`di_ocr_001_tf_true`

Scanned forms, photos and screenshots need OCR because they are pictures of text with no text inside the file.

- **A.** True  ✔ **correct**
- **B.** False

**Explanation:** This is true. These files hold only an image of the text, so OCR has to read the letters from the picture.

#### A5.3 · True/False (False)  
`di_ocr_001_tf_false`

OCR reads the letters of a scanned page without making any mistakes.

- **A.** True
- **B.** False  ✔ **correct**

**Explanation:** This is false. OCR reads letters from a picture, so it makes mistakes, such as reading 5 as S or Full as Fuil.

#### A5.4 · Fill in the blank  
`di_ocr_001_fill`

OCR reads the letters of text from a \_\_\_\_\_\_\_ of a page when the file has no text inside it.

- **A.** picture  ✔ **correct**
- **B.** table
- **C.** footer
- **D.** heading

**Explanation:** OCR reads letters from a picture of a page, such as a scan, a photo or a screenshot. Tables, footers and headings are parts of a page's layout, which a parser finds.

#### A5.5 · Statement-based (two)  
`di_ocr_001_sb_two`

Consider the following statements about OCR in a data ingestion pipeline:

Statement I: A photo of a printed notice needs OCR before its text can be used.
Statement II: A PDF with stored text, such as a typed policy, needs OCR to be read.

Which of the given statements is/are correct?

- **A.** Only Statement I  ✔ **correct**
- **B.** Only Statement II
- **C.** Both Statement I and Statement II
- **D.** Neither Statement I nor Statement II

**Explanation:** Statement I is correct: a photo is a picture of text, so OCR must read its letters. Statement II is incorrect, because a typed PDF already stores its text, and a basic PDF reader can read it.


---

## Classroom Quiz B (sections S27–S43): 5 packs, 30 questions

Topics: How Docling works; Why Docling; Cleaning OCR mistakes; Metadata; Joining the steps with ingest()

### Pack B1: Explain how Docling reads a page with its layout model, table model and OCR engine

Topic: Docling · Bloom: UNDERSTAND · Source: S27 · Base + 5 variants

#### B1 · Default question  
`di_docling_001`

How does the Docling parser read a PDF page?

- **A.** It looks at the page like an image and uses AI models  ✔ **correct**
- **B.** It reads the words in the order they are stored in the file
- **C.** It asks an LLM to rewrite the page as a short summary
- **D.** It splits the page into chunks and stores them as vectors

**Explanation:** Docling “looks at the page like an image and uses AI models”: a layout model, a table model and an OCR engine. Reading words in stored order is how pypdf works, and splitting into chunks is a later step, after extract metadata.

#### B1.1 · Match the following  
`di_docling_001_match`

Match each part of the Docling parser with its job:

Parts of Docling:
1. Layout model
2. Table model
3. OCR engine

Jobs:
A. Reads text from pages and images that have no text inside
B. Finds headings, paragraphs, lists, tables, headers and footers
C. Works out the rows and columns of each table

- **A.** 1-C, 2-B, 3-A
- **B.** 1-A, 2-C, 3-B
- **C.** 1-B, 2-C, 3-A  ✔ **correct**
- **D.** 1-B, 2-A, 3-C

**Explanation:** The layout model finds headings, lists, tables, headers and footers (1-B), the table model works out rows and columns (2-C), and the OCR engine reads text from pictures (3-A).

#### B1.2 · True/False (True)  
`di_docling_001_tf_true`

The Docling parser returns Markdown, where # marks a heading and | separates the columns of a table.

- **A.** True  ✔ **correct**
- **B.** False

**Explanation:** This is true. Docling returns Markdown, plain text in which # marks a heading and | separates table columns, so the LLM can read the table.

#### B1.3 · True/False (False)  
`di_docling_001_tf_false`

In the Docling parser, the OCR engine works out the rows and columns of each table.

- **A.** True
- **B.** False  ✔ **correct**

**Explanation:** This is false. The table model works out rows and columns. The OCR engine reads text from pages and images that have no text inside.

#### B1.4 · Fill in the blank  
`di_docling_001_fill`

In the Docling parser, the \_\_\_\_\_\_\_ finds the headings, lists, tables, headers and footers on a page.

- **A.** Layout model  ✔ **correct**
- **B.** Table model
- **C.** OCR engine
- **D.** Text splitter

**Explanation:** The layout model finds the headings, lists, tables, headers and footers on a page. The table model then works out each table's rows and columns, and the OCR engine reads pictures of text.

#### B1.5 · Statement-based (two)  
`di_docling_001_sb_two`

Consider the following statements about the Docling parser:

Statement I: The table model of Docling keeps each value of a table in its row and column.
Statement II: The OCR engine of Docling reads text from scanned forms and screenshots.

Which of the given statements is/are correct?

- **A.** Only Statement I
- **B.** Only Statement II
- **C.** Both Statement I and Statement II  ✔ **correct**
- **D.** Neither Statement I nor Statement II

**Explanation:** Both statements are correct. The table model keeps each value in its row and column, and the OCR engine reads text from pages and images with no text inside, such as scans and screenshots.


### Pack B2: Justify choosing Docling for ingestion even though it is the slowest parser

Topic: Docling · Bloom: UNDERSTAND · Source: S28–S30 · Base + 5 variants

#### B2 · Default question  
`di_why_docling_001`

Docling is the slowest of the compared PDF parsers. Why is that acceptable in a data ingestion pipeline?

- **A.** Every user query waits for Docling, so slow parsing is safer
- **B.** Docling stores each answer, so later queries become faster
- **C.** Docling reads one page of each file, so its speed adds up
- **D.** Ingestion runs once per document, not on every user query  ✔ **correct**

**Explanation:** Slow parsing is acceptable because “ingestion runs once per document, not on every user query”. Users never wait for Docling; their queries search the text that ingestion has already saved.

#### B2.1 · Scenario MCQ  
`di_why_docling_001_scenario`

A new policy document is added every week, and users ask questions about it all day. When does the slow Docling parsing of that policy run?

- **A.** Every time a user asks a question about the policy
- **B.** Once, when the document is added to the pipeline  ✔ **correct**
- **C.** Every time an answer is shown to a user on screen
- **D.** Once a day, before users start asking any questions

**Explanation:** Docling runs “once, when the document is added to the pipeline”. The data ingestion pipeline runs when a document is added or updated, and user questions only search what it saved.

#### B2.2 · All of the given options  
`di_why_docling_001_all`

Why does a data ingestion pipeline use Docling as its parser?

- **A.** It keeps tables as Markdown tables
- **B.** It leaves out page headers and footers
- **C.** It reads scans with its built-in OCR
- **D.** All of the given options  ✔ **correct**

**Explanation:** All three are reasons to choose Docling. It keeps tables as Markdown tables, leaves page headers and footers out by default, and reads scans, photos and screenshots with OCR that installs with pip.

#### B2.3 · True/False (True)  
`di_why_docling_001_tf_true`

The Docling parser leaves page headers and footers out of its Markdown by default.

- **A.** True  ✔ **correct**
- **B.** False

**Explanation:** This is true. Docling finds the page header and footer and leaves them out, so a footer no longer lands in the middle of a list.

#### B2.4 · True/False (False)  
`di_why_docling_001_tf_false`

The Docling parser needs a separate OCR program, such as Tesseract, before it can read scanned pages.

- **A.** True
- **B.** False  ✔ **correct**

**Explanation:** This is false. OCR is built into Docling and installs with pip. It is Unstructured that needs the Tesseract program installed separately.

#### B2.5 · Statement-based (two)  
`di_why_docling_001_sb_two`

Consider the following statements about choosing Docling for a data ingestion pipeline:

Statement I: Docling is chosen because it is the fastest parser for PDF tables.
Statement II: Docling gives LangChain Document objects through the langchain-docling package.

Which of the given statements is/are correct?

- **A.** Only Statement I
- **B.** Only Statement II  ✔ **correct**
- **C.** Both Statement I and Statement II
- **D.** Neither Statement I nor Statement II

**Explanation:** Statement II is correct: DoclingLoader from langchain-docling returns LangChain Documents. Statement I is incorrect, because Docling is the slowest parser; it is chosen for its tables, OCR and header removal.


### Pack B3: Decide which OCR mistakes the clean step can fix safely with patterns

Topic: Clean · Bloom: APPLY · Source: S31–S35 · Base + 6 variants

#### B3 · Default question  
`di_clean_001`

Which OCR mistake can the clean step fix safely with a regular expression?

- **A.** A person's name read with two of its letters missing
- **B.** A label read as Fuil name instead of Full name
- **C.** A date read as 2S/02/2026 instead of 25/02/2026  ✔ **correct**
- **D.** A handwritten word read as a different word

**Explanation:** The clean step can fix “a date read as 2S/02/2026 instead of 25/02/2026”, because a date holds only digits, so an S or O inside it is always a mistake. Names and labels have no safe pattern, so a regular expression cannot fix them.

#### B3.1 · Scenario MCQ  
`di_clean_001_scenario`

OCR turns the warning icon in a screenshot into a line that holds only the character 十. What does the clean step do with that line?

- **A.** Removes it, as it has no letters, digits or table bars  ✔ **correct**
- **B.** Keeps it, as every line of OCR text carries some meaning
- **C.** Replaces it with the digit 5, as OCR confuses them
- **D.** Moves it into the metadata, as it marks a warning

**Explanation:** The clean step “removes it, as it has no letters, digits or table bars”. A line like 十 carries no meaning, so this pattern is safe to remove.

#### B3.2 · True/False (True)  
`di_clean_001_tf_true`

The clean step of a data ingestion pipeline fixes only the OCR mistakes that follow a predictable pattern, such as S in place of 5 in a date.

- **A.** True  ✔ **correct**
- **B.** False

**Explanation:** This is true. Pattern fixes work only on predictable mistakes, such as letters inside a date or lines with no letters or digits.

#### B3.3 · True/False (False)  
`di_clean_001_tf_false`

The clean step of a data ingestion pipeline can safely fix a misread person's name with a regular expression.

- **A.** True
- **B.** False  ✔ **correct**

**Explanation:** This is false. A name has no safe pattern, so the clean step leaves misread names as they are.

#### B3.4 · Statement-based (two)  
`di_clean_001_sb_two`

Consider the following statements about the clean step of a data ingestion pipeline:

Statement I: The clean step removes every empty line, because Markdown does not use empty lines.
Statement II: The clean step removes table lines such as |---|---|, because they hold no letters.

Which of the given statements is/are correct?

- **A.** Only Statement I
- **B.** Only Statement II
- **C.** Both Statement I and Statement II
- **D.** Neither Statement I nor Statement II  ✔ **correct**

**Explanation:** Neither statement is correct. Empty lines stay, because Markdown uses them between paragraphs. Table lines such as |---|---| stay too, because the clean step keeps any line with a table bar.

#### B3.5 · Fill in the blank  
`di_clean_001_fill`

In the clean step, a \_\_\_\_\_\_\_ finds OCR mistakes that follow a pattern, such as S in place of 5 in a date.

- **A.** parser
- **B.** table model
- **C.** layout model
- **D.** regular expression  ✔ **correct**

**Explanation:** A regular expression finds text that follows a pattern, such as a date with S or O in place of a digit. A parser and Docling's models read the file; they do not fix the text afterwards.

#### B3.6 · Code: output/purpose  
`di_clean_001_code`

The clean step of a data ingestion pipeline uses the given code. What does it print?

```python
import re

def fix_ocr_date(match):
    return match.group().replace("S", "5").replace("O", "0")

def clean_text(text):
    text = re.sub(r"\b[\dSO]{2}/[\dSO]{2}/[\dSO]{4}\b", fix_ocr_date, text)
    lines = [line for line in text.splitlines()
             if not line.strip() or re.search(r"[A-Za-z0-9|]", line)]
    return "\n".join(lines)

print(clean_text("十\nDate 2S/O2/2026"))
```

- **A.** `Date 2S/O2/2026`
- **B.** `Date 25/02/2026`  ✔ **correct**
- **C.** `Date 25/O2/2026`
- **D.** `Date 2S/02/2026`

**Explanation:** It prints `Date 25/02/2026`. The date pattern allows S and O in place of digits, so fix_ocr_date() turns 2S into 25 and O2 into 02, and the 十 line is removed because it has no letters, digits or table bars.


### Pack B4: Explain what metadata is and why version and access level are extracted

Topic: Extract Metadata · Bloom: APPLY · Source: S37–S40 · Base + 5 variants

#### B4 · Default question  
`di_metadata_001`

What is metadata in a data ingestion pipeline?

- **A.** The plain text of a document, kept without its tables
- **B.** The OCR mistakes in a document, kept for later fixing
- **C.** The chunks of a document, kept inside the vector store
- **D.** Details about a document, kept alongside its text  ✔ **correct**

**Explanation:** Metadata is “details about a document, kept alongside its text”, such as its ID, version and access level. The text itself stays as it is, and metadata sits next to it.

#### B4.1 · Scenario MCQ  
`di_metadata_001_scenario`

Version 2.0 of an IT security policy says to change passwords every 90 days. Version 3.0 removed that rule, and both texts look alike. Which metadata field lets a RAG application prefer the newest policy?

- **A.** `doc_id`
- **B.** `access_level`
- **C.** `version`  ✔ **correct**
- **D.** `page_content`

**Explanation:** The `version` field tells the old copy from the new one, so the application can prefer the newest policy. `doc_id` names the document, `access_level` records who may see it, and `page_content` holds the text itself.

#### B4.2 · Match the following  
`di_metadata_001_match`

Match each metadata field with the question it answers:

Metadata fields:
1. `doc_id`
2. `version`
3. `access_level`

Questions it answers:
A. Who may see this document?
B. Which document is this?
C. Is this the newest copy of the document?

- **A.** 1-B, 2-C, 3-A  ✔ **correct**
- **B.** 1-C, 2-B, 3-A
- **C.** 1-B, 2-A, 3-C
- **D.** 1-A, 2-C, 3-B

**Explanation:** doc_id answers which document this is (1-B), version answers whether it is the newest copy (2-C), and access_level answers who may see it (3-A).

#### B4.3 · True/False (True)  
`di_metadata_001_tf_true`

In a data ingestion pipeline, the access level is metadata that records which users may see a document.

- **A.** True  ✔ **correct**
- **B.** False

**Explanation:** This is true. Each user may see only some documents, so the pipeline records each document's access level alongside its text.

#### B4.4 · True/False (False)  
`di_metadata_001_tf_false`

In a data ingestion pipeline, metadata replaces a document's text, so the text is no longer kept.

- **A.** True
- **B.** False  ✔ **correct**

**Explanation:** This is false. Metadata is kept alongside the text; each document keeps its text and gains its ID, version and access level.

#### B4.5 · Statement-based (two)  
`di_metadata_001_sb_two`

Consider the following statements about metadata in a data ingestion pipeline:

Statement I: The `version` field helps a RAG application prefer the newest copy of a policy.
Statement II: The `doc_id` field records which users may see a document.

Which of the given statements is/are correct?

- **A.** Only Statement I  ✔ **correct**
- **B.** Only Statement II
- **C.** Both Statement I and Statement II
- **D.** Neither Statement I nor Statement II

**Explanation:** Statement I is correct: the `version` field tells which copy is the newest. Statement II is incorrect, because the `access_level` field records who may see a document; `doc_id` identifies it.


### Pack B5: Trace how ingest() joins the steps and what each returned Document holds

Topic: Join the Steps · Bloom: APPLY · Source: S41–S43 · Base + 4 variants

#### B5 · Default question  
`di_ingest_001`

A function `ingest()` joins the load, parse, clean and extract metadata steps of a data ingestion pipeline. What does it return?

- **A.** One chunk per page, with an embedding stored for every chunk
- **B.** One Document per file, with clean text and its metadata  ✔ **correct**
- **C.** One list of file paths, with no text read from them
- **D.** One Markdown file per folder, with its files joined

**Explanation:** ingest() returns “one Document per file, with clean text and its metadata”. Splitting into chunks and embedding them come after ingest(), as the next steps of the pipeline.

#### B5.1 · Code: output/purpose  
`di_ingest_001_code`

The given code runs `ingest()` on a folder that holds a screenshot, `screenshot_vpn_error.png`. The screenshot has no ID, no version and no Classification label in its text. What metadata does its Document get?

```python
from pathlib import Path
import re

from langchain_docling import DoclingLoader
from langchain_docling.loader import ExportType

DATA_DIR = Path("data/it-kb")


def collect_files(folder):
    return sorted(path for path in folder.rglob("*") if path.is_file())


def parse_files(files):
    loader = DoclingLoader(
        file_path=[str(path) for path in files],
        export_type=ExportType.MARKDOWN,
    )
    return loader.load()


def fix_ocr_date(match):
    return match.group().replace("S", "5").replace("O", "0")


def clean_text(text):
    text = re.sub(r"\b[\dSO]{2}/[\dSO]{2}/[\dSO]{4}\b", fix_ocr_date, text)
    lines = [line for line in text.splitlines()
             if not line.strip() or re.search(r"[A-Za-z0-9|]", line)]
    return "\n".join(lines)


def extract_metadata(path, text):
    doc_id = re.match(r"DOC-[A-Z-]+\d+|CR-\d{4}-\d{4}", path.name)
    version = re.search(r"Version:?\s*\|?\s*([\d.]+)", text)
    level = re.search(r"Classification:?\s*\|?\s*(Public|Internal|Confidential|Restricted)", text)
    return {
        "doc_id": doc_id.group() if doc_id else path.stem,
        "version": version.group(1) if version else None,
        "access_level": level.group(1).lower() if level else "internal",
    }


def ingest(folder):
    documents = parse_files(collect_files(folder))
    for document in documents:
        path = Path(document.metadata["source"])
        document.page_content = clean_text(document.page_content)
        document.metadata.update(extract_metadata(path, document.page_content))
    return documents
```

- **A.** `doc_id` None, `version` None, `access_level` internal
- **B.** `doc_id` from the file name, `version` None, `access_level` None
- **C.** `doc_id` from the file name, `version` None, `access_level` internal  ✔ **correct**
- **D.** `doc_id` from the file name, `version` 1.0, `access_level` restricted

**Explanation:** The Document gets “`doc_id` from the file name, `version` None, `access_level` internal”. With no ID in the file name, `path.stem` is used; with no version, None is stored; and with no Classification label, the default access level internal is used.

#### B5.2 · True/False (True)  
`di_ingest_001_tf_true`

In a data ingestion pipeline, the function ingest() cleans each document's text before extracting its metadata.

- **A.** True  ✔ **correct**
- **B.** False

**Explanation:** This is true. ingest() cleans the text first, so the version and access level are read from the clean text.

#### B5.3 · True/False (False)  
`di_ingest_001_tf_false`

In a data ingestion pipeline, the function ingest() returns one Document per page, so a ten-page PDF gives ten Documents.

- **A.** True
- **B.** False  ✔ **correct**

**Explanation:** This is false. ingest() returns one Document per file, so a ten-page PDF gives one Document with all its text.

#### B5.4 · Statement-based (two)  
`di_ingest_001_sb_two`

Consider the following statements about the function ingest() in a data ingestion pipeline:

Statement I: A document with no Classification label gets the access level internal.
Statement II: A document with no version on its cover gets the version 1.0.

Which of the given statements is/are correct?

- **A.** Only Statement I  ✔ **correct**
- **B.** Only Statement II
- **C.** Both Statement I and Statement II
- **D.** Neither Statement I nor Statement II

**Explanation:** Statement I is correct: with no label, the default access level internal is used. Statement II is incorrect, because a document with no version gets None, not 1.0.

