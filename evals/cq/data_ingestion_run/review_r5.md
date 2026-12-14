# Classroom Quiz: Data Ingestion

Review round 5 · generated 2026-12-14 · source: Data Ingestion (Colab).html

---

## Classroom Quiz A (sections S06–S26): 5 packs, 34 questions

Topics: Why a data ingestion pipeline; The pipeline steps; Load; Parsing; Comparing parsers; OCR

### Pack A1: Describe the steps of a data ingestion pipeline, their order and the job of each

Topic: Data Ingestion Pipeline · Bloom: UNDERSTAND · Source: S06–S09 · Base + 6 variants

#### A1 · Default question  
`di_pipeline_steps_001` · ✅ approved

A basic RAG pipeline runs load, split, embed and store. Why does a data ingestion pipeline add parse, clean and extract metadata before splitting?

- **A.** To split every file into small chunks before reading any of its text
- **B.** To read files properly, fix mistakes and note version and access level  ✔ **correct**
- **C.** To embed every file directly so that no text has to be read from it
- **D.** To skip all the scanned files so that only clean PDFs reach splitting

**Explanation:** The three new steps exist “to read files properly, fix mistakes and note version and access level”. Loading alone cannot read tables or pictures of text, so parse, clean and extract metadata run before splitting. Skipping scanned files would lose documents that the application must answer from.

#### A1.1 · True/False (True)  
`di_pipeline_steps_001_tf_true` · ✅ approved

In a RAG application, loading, document parsing, document cleaning and metadata extraction are all part of the data ingestion pipeline.

- **A.** True  ✔ **correct**
- **B.** False

**Explanation:** This is true. The data ingestion pipeline runs loading, document parsing, document cleaning and metadata extraction, and then splitting, embedding and storing.

#### A1.2 · True/False (False)  
`di_pipeline_steps_001_tf_false` · ✅ approved

In a RAG data ingestion pipeline, document cleaning runs before document parsing.

- **A.** True
- **B.** False  ✔ **correct**

**Explanation:** This is false. Document parsing first turns each file into text, and only then can document cleaning fix the mistakes in that text.

#### A1.3 · Statement-based (two)  
`di_pipeline_steps_001_sb_two` · ✅ approved

Consider the following statements about a RAG data ingestion pipeline:

Statement I: Loading collects every file in the data source.
Statement II: Metadata extraction fixes the OCR (Optical Character Recognition) mistakes in each document.

Which of the given statements is/are correct?

- **A.** Only Statement I  ✔ **correct**
- **B.** Only Statement II
- **C.** Both Statement I and Statement II
- **D.** Neither Statement I nor Statement II

**Explanation:** Statement I is correct: loading collects every file in the data source. Statement II is incorrect, because fixing OCR mistakes is the job of document cleaning; metadata extraction records each document's ID, version and access level.

#### A1.4 · Fill in the blank  
`di_pipeline_steps_001_fill` · ✅ approved

In a RAG data ingestion pipeline, document \_\_\_\_\_\_\_ fixes the OCR (Optical Character Recognition) mistakes that follow a pattern.

- **A.** loading
- **B.** parsing
- **C.** cleaning  ✔ **correct**
- **D.** storing

**Explanation:** Document cleaning fixes the OCR mistakes that follow a pattern, such as S in place of 5 in a date. Loading collects the files, and document parsing turns them into the text that cleaning then fixes.

#### A1.5 · Match the following  
`di_pipeline_steps_001_match` · ✅ approved

Match each stage of a RAG data ingestion pipeline with its job:

Stages:
1. Loading
2. Document parsing
3. Document cleaning
4. Metadata extraction

Jobs:
A. Fixes OCR (Optical Character Recognition) mistakes that follow a pattern
B. Collects every file in the data source folder
C. Records each document's ID, version and access level
D. Turns each file into text that keeps headings and tables

- **A.** 1-D, 2-B, 3-A, 4-C
- **B.** 1-B, 2-D, 3-C, 4-A
- **C.** 1-B, 2-A, 3-D, 4-C
- **D.** 1-B, 2-D, 3-A, 4-C  ✔ **correct**

**Explanation:** Loading collects every file (1-B), document parsing turns each file into text that keeps headings and tables (2-D), document cleaning fixes OCR mistakes that follow a pattern (3-A), and metadata extraction records the ID, version and access level (4-C).

#### A1.6 · Order the steps  
`di_pipeline_steps_001_order` · ✅ approved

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
`di_load_step_001` · ✅ approved

In a RAG data ingestion pipeline, what does loading do before any document is parsed?

- **A.** It turns every file into text that keeps its tables as tables
- **B.** It fixes the OCR (Optical Character Recognition) mistakes in every file
- **C.** It records the version and access level of every single file
- **D.** It collects a list of every file in the data source folder  ✔ **correct**

**Explanation:** Loading “collects a list of every file in the data source folder”, so that document parsing knows which files to read. Turning files into text is document parsing, and recording the version and access level is metadata extraction.

#### A2.1 · True/False (True)  
`di_load_step_001_tf_true` · ✅ approved

In a RAG data ingestion pipeline, loading collects the list of files before document parsing turns each file into text.

- **A.** True  ✔ **correct**
- **B.** False

**Explanation:** This is true. Loading only collects the list of files; after that, document parsing turns each file on the list into text.

#### A2.2 · True/False (False)  
`di_load_step_001_tf_false` · ✅ approved

In a RAG data ingestion pipeline, loading fixes the OCR (Optical Character Recognition) mistakes in each file.

- **A.** True
- **B.** False  ✔ **correct**

**Explanation:** This is false. Loading only collects the files. Fixing OCR mistakes that follow a pattern is the job of document cleaning, after document parsing.

#### A2.3 · Fill in the blank  
`di_load_step_001_fill` · ✅ approved

In a RAG data ingestion pipeline, \_\_\_\_\_\_\_ collects every file in the data source before any file is parsed.

- **A.** loading  ✔ **correct**
- **B.** parsing
- **C.** cleaning
- **D.** splitting

**Explanation:** Loading collects every file in the data source. Document parsing then reads each collected file, and document cleaning fixes the text that parsing produces.

#### A2.4 · Statement-based (two)  
`di_load_step_001_sb_two` · ✅ approved

Consider the following statements about loading in a RAG data ingestion pipeline:

Statement I: Loading turns each file into Markdown text with its tables kept as tables.
Statement II: Loading keeps only files, so folders are left out of the list it returns.

Which of the given statements is/are correct?

- **A.** Only Statement I
- **B.** Only Statement II  ✔ **correct**
- **C.** Both Statement I and Statement II
- **D.** Neither Statement I nor Statement II

**Explanation:** Statement II is correct: loading keeps only files, so the folders are not in its list. Statement I is incorrect, because turning each file into Markdown text with its tables is the job of document parsing.

#### A2.5 · Code: output/purpose  
`di_load_step_001_code` · ✅ approved

Loading in a RAG data ingestion pipeline uses the given code. What does `collect_files()` return?

```python
from pathlib import Path

def collect_files(folder):
    return sorted(path for path in folder.rglob("*") if path.is_file())

files = collect_files(Path("data/kb"))
```

- **A.** A list of the text inside each file, read from the folder in order
- **B.** A sorted list of the paths of every file in the folder, at any depth  ✔ **correct**
- **C.** A sorted list of the names of every folder inside the given folder
- **D.** A list of LangChain Documents, one for each of the files in the folder

**Explanation:** collect_files() returns “a sorted list of the paths of every file in the folder, at any depth”. rglob("*") finds every file and folder at any depth, is_file() keeps only the files, and sorted() keeps the same order on every run. Reading text and making Documents is the job of document parsing.

#### A2.6 · Code: find the bug  
`di_load_step_001_code_fix` · ✅ approved

This version of `collect_files()` leaves out the `is_file()` check. What does it return?

```python
from pathlib import Path

def collect_files(folder):
    return sorted(path for path in folder.rglob("*"))

files = collect_files(Path("data/kb"))
```

- **A.** The paths of every file inside it, with no folders
- **B.** The paths of every folder inside it, with no files
- **C.** The paths of every file and every folder inside it  ✔ **correct**
- **D.** The text of every file inside it, one item per file

**Explanation:** Without is_file(), it returns “the paths of every file and every folder inside it”, because rglob("*") finds folders as well as files. The is_file() check is what keeps only the files in the list that loading passes to document parsing.


### Pack A3: Explain what parsing is and why a basic PDF reader is not enough

Topic: Parse · Bloom: UNDERSTAND · Source: S15–S19 · Base + 6 variants

#### A3 · Default question  
`di_parsing_001` · ✅ approved

What is parsing in a RAG data ingestion pipeline?

- **A.** Extracting text and structured content from a document while preserving its original structure  ✔ **correct**
- **B.** Splitting the text of a document into small chunks so that they can be stored in the vector store
- **C.** Collecting every file in the data source folder so that each file can be read in the next stage
- **D.** Fixing the mistakes in a document's extracted text that follow a known pattern, such as a date

**Explanation:** Parsing is “extracting text and structured content from a document while preserving its original structure”: headings stay marked as headings and tables keep their rows and columns. Collecting files is loading, and fixing patterned mistakes is document cleaning.

#### A3.1 · Alternate MCQ  
`di_parsing_001_v2` · ✅ approved

Why is a basic PDF reader such as pypdf not enough to parse a PDF that has a table?

- **A.** It cannot open PDF files, so it returns an error for every one of them
- **B.** It labels each line as Title or ListItem, so the table is split
- **C.** It runs OCR on every page, which changes the words in the table
- **D.** It reads words in stored order, so table rows and columns are lost  ✔ **correct**

**Explanation:** pypdf “reads words in stored order, so table rows and columns are lost”: the table comes out as a list of words. It opens PDFs without trouble; the problem is that it keeps the words but loses the layout.

#### A3.2 · Scenario MCQ  
`di_parsing_001_scenario` · ✅ approved

A PDF has a table that shows which priority (P1 to P4) fits each level of impact and urgency. A basic PDF reader returns the table's cells as one long list of words. What does the pipeline need here?

- **A.** A cleaner that removes the table's broken characters
- **B.** A parser that keeps the table's rows and columns  ✔ **correct**
- **C.** A metadata step that records the table's version
- **D.** A splitter that cuts the table into smaller chunks

**Explanation:** The pipeline needs “a parser that keeps the table's rows and columns”, so that each priority stays in its row and column. Cleaning, metadata or splitting cannot rebuild a table that has already become a list.

#### A3.3 · True/False (True)  
`di_parsing_001_tf_true` · ✅ approved

In a RAG data ingestion pipeline, parsing extracts content from a file while preserving its headings and table structure.

- **A.** True  ✔ **correct**
- **B.** False

**Explanation:** This is true. Parsing extracts the content and preserves the structure of the page: it keeps the headings, and keeps the rows and columns of its tables.

#### A3.4 · True/False (False)  
`di_parsing_001_tf_false` · ✅ approved

In a data ingestion pipeline, a basic PDF reader keeps the rows and columns of every table in a PDF.

- **A.** True
- **B.** False  ✔ **correct**

**Explanation:** This is false. A basic PDF reader such as pypdf reads the words in the order they are stored, so a table becomes a list of words.

#### A3.5 · Fill in the blank  
`di_parsing_001_fill` · ✅ approved

In a RAG data ingestion pipeline, a \_\_\_\_\_\_\_ turns a file into text that keeps its headings and tables.

- **A.** vector store
- **B.** text splitter
- **C.** regular expression
- **D.** parser  ✔ **correct**

**Explanation:** A parser turns a file into text that keeps its headings and tables. A vector store saves chunks, a text splitter cuts text into chunks, and a regular expression fixes text that follows a pattern.

#### A3.6 · Statement-based (two)  
`di_parsing_001_sb_two` · ✅ approved

Consider the following statements about parsing in a RAG data ingestion pipeline:

Statement I: Parsing removes the headings from a page so that only the plain words remain.
Statement II: Parsing keeps the rows and columns of a table, so the LLM can read the table.

Which of the given statements is/are correct?

- **A.** Only Statement I
- **B.** Only Statement II  ✔ **correct**
- **C.** Both Statement I and Statement II
- **D.** Neither Statement I nor Statement II

**Explanation:** Statement II is correct: parsing keeps a table's rows and columns, so the LLM can read which value belongs to which row and column. Statement I is incorrect, because parsing keeps the headings instead of removing them.


### Pack A4: Compare pypdf, PyMuPDF, Unstructured and Docling by how they read a page

Topic: Parse · Bloom: ANALYZE · Source: S20–S26 · Base + 6 variants

#### A4 · Default question  
`di_parser_types_001` · ✅ approved

A PDF page has a table. How does the output of Docling differ from the output of pypdf?

- **A.** Docling returns a list of words, while pypdf returns a Markdown table
- **B.** Docling returns labelled elements, while pypdf returns a Markdown table
- **C.** Docling returns a Markdown table, while pypdf returns a list of words  ✔ **correct**
- **D.** Docling returns an image of the table, while pypdf returns plain text

**Explanation:** “Docling returns a Markdown table, while pypdf returns a list of words.” pypdf reads the text in stored order, so the cells lose their rows and columns, while Docling's AI models keep every value in its row and column.

#### A4.1 · Scenario MCQ  
`di_parser_types_001_scenario` · ✅ approved

A RAG application needs a parser that keeps the rows and columns of tables and also reads scanned forms, with no separate OCR (Optical Character Recognition) program to install. Which parser best fits these constraints?

- **A.** Docling  ✔ **correct**
- **B.** pypdf
- **C.** PyMuPDF
- **D.** Unstructured

**Explanation:** Docling fits: it returns Markdown tables and reads scans with its built-in OCR. pypdf and PyMuPDF return an empty string for a scan, and Unstructured needs the Tesseract OCR program installed separately.

#### A4.2 · Match the following  
`di_parser_types_001_match` · ✅ approved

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
`di_parser_types_001_tf_true` · ✅ approved

The PDF parsers pypdf and PyMuPDF both read the text of a PDF in the order it is stored in the file.

- **A.** True  ✔ **correct**
- **B.** False

**Explanation:** This is true. PyMuPDF works the same way as pypdf, so both return the same list of words for a table; PyMuPDF is built for speed.

#### A4.4 · True/False (False)  
`di_parser_types_001_tf_false` · ✅ approved

The PDF parser Unstructured keeps the rows and columns of a table because it labels each element on the page.

- **A.** True
- **B.** False  ✔ **correct**

**Explanation:** This is false. Unstructured gives every line a label such as Title, but the table cells still come out as a list.

#### A4.5 · Fill in the blank  
`di_parser_types_001_fill` · ✅ approved

\_\_\_\_\_\_\_ is a PDF parser that splits a page into labelled elements, such as Title and ListItem.

- **A.** pypdf
- **B.** PyMuPDF
- **C.** Unstructured  ✔ **correct**
- **D.** Docling

**Explanation:** Unstructured splits a page into labelled elements such as Title and ListItem. pypdf and PyMuPDF return plain text in stored order, and Docling returns Markdown.

#### A4.6 · Statement-based (two)  
`di_parser_types_001_sb_two` · ✅ approved

Consider the following statements about PDF parsers:

Statement I: PyMuPDF keeps the rows and columns of a table, while pypdf returns the table as a list of words.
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
`di_ocr_001` · ✅ approved

What is OCR (Optical Character Recognition) in a RAG data ingestion pipeline?

- **A.** Reading the words of a PDF in the order they are stored
- **B.** Extracting text from images or scanned documents  ✔ **correct**
- **C.** Fixing the dates in a text that follow a known pattern
- **D.** Finding the headings and tables on each page of a PDF

**Explanation:** OCR, Optical Character Recognition, is “extracting text from images or scanned documents”. Reading words in stored order is what pypdf does, and it only works when the file already stores its text.

#### A5.1 · Scenario MCQ  
`di_ocr_001_scenario` · ✅ approved

A scanned access request form is uploaded as a PDF. A basic PDF reader returns an empty string for it. Why?

- **A.** The form is a PDF, and the reader cannot open PDF files
- **B.** The reader needs the Tesseract program to open any PDF
- **C.** The reader keeps only the text that sits inside each table
- **D.** A scan is a picture of the page, so the file holds no text  ✔ **correct**

**Explanation:** The reader returns nothing because “a scan is a picture of the page, so the file holds no text”. Reading text from that picture needs OCR.

#### A5.2 · True/False (True)  
`di_ocr_001_tf_true` · ✅ approved

In a RAG data ingestion pipeline, scanned forms, photos, and screenshots need OCR (Optical Character Recognition) because their text is stored as images rather than readable text.

- **A.** True  ✔ **correct**
- **B.** False

**Explanation:** This is true. These files store their text only as an image, so OCR (Optical Character Recognition) has to extract the text from the picture.

#### A5.3 · True/False (False)  
`di_ocr_001_tf_false` · ✅ approved

In document parsing, OCR (Optical Character Recognition) reads the letters of a scanned page without any mistakes.

- **A.** True
- **B.** False  ✔ **correct**

**Explanation:** This is false. OCR reads letters from a picture, so it makes mistakes, such as reading 5 as S or Full as Fuil.

#### A5.4 · Fill in the blank  
`di_ocr_001_fill` · ✅ approved

In a RAG data ingestion pipeline, \_\_\_\_\_\_\_ extracts text from a picture of a page, such as a scanned form.

- **A.** OCR  ✔ **correct**
- **B.** pypdf
- **C.** Markdown
- **D.** chunking

**Explanation:** OCR, Optical Character Recognition, extracts text from a picture of a page. pypdf reads only text already stored inside a PDF, Markdown is a text format, and chunking splits text that already exists.

#### A5.5 · Statement-based (two)  
`di_ocr_001_sb_two` · ✅ approved

Consider the following statements about OCR (Optical Character Recognition) in a RAG data ingestion pipeline:

Statement I: A photo of a notice contains text as an image, so OCR is needed to extract its words as readable text.
Statement II: A PDF that stores its text, such as a typed policy, can be read only with OCR.

Which of the given statements is/are correct?

- **A.** Only Statement I  ✔ **correct**
- **B.** Only Statement II
- **C.** Both Statement I and Statement II
- **D.** Neither Statement I nor Statement II

**Explanation:** Statement I is correct: a photo contains its text only as an image, so OCR must extract the words as readable text. Statement II is incorrect, because a typed PDF already stores readable text, and a basic PDF reader such as pypdf reads it without OCR.


---

## Classroom Quiz B (sections S27–S43): 5 packs, 29 questions

Topics: How Docling works; Why Docling; Cleaning OCR mistakes; Metadata; Joining the steps with ingest()

### Pack B1: Explain how Docling reads a page with its layout model, table model and OCR engine

Topic: Docling · Bloom: UNDERSTAND · Source: S27 · Base + 5 variants

#### B1 · Default question  
`di_docling_001` · ✅ approved

How does the Docling parser read a PDF page?

- **A.** It uses AI models to find the layout, tables and text of the page  ✔ **correct**
- **B.** It reads the words only in the order they are stored in the file
- **C.** It labels each line of the page as Title, NarrativeText or ListItem
- **D.** It returns the page as one list of words, without any table rows

**Explanation:** Docling “uses AI models to find the layout, tables and text of the page”: a layout model, a table model and an OCR (Optical Character Recognition) engine. Reading words in stored order is how pypdf works, and labelling lines as Title or ListItem is how Unstructured works.

#### B1.1 · Match the following  
`di_docling_001_match` · ✅ approved

Match each part of the Docling parser with its job:

Parts of Docling:
1. Layout model
2. Table model
3. OCR (Optical Character Recognition) engine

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
`di_docling_001_tf_true` · ✅ approved

The Docling parser returns Markdown, where # marks a heading and | separates the columns of a table.

- **A.** True  ✔ **correct**
- **B.** False

**Explanation:** This is true. Docling returns Markdown, plain text in which # marks a heading and | separates table columns, so the LLM can read the table.

#### B1.3 · True/False (False)  
`di_docling_001_tf_false` · ✅ approved

In the Docling parser, OCR (Optical Character Recognition) is responsible for identifying the rows and columns of a table.

- **A.** True
- **B.** False  ✔ **correct**

**Explanation:** This is false. The table structure model identifies the rows and columns of a table. OCR extracts text from pages and images that store their text as an image.

#### B1.4 · Fill in the blank  
`di_docling_001_fill` · ✅ approved

\_\_\_\_\_\_\_ is a document parser that uses a layout model, a table structure model, and an OCR (Optical Character Recognition) engine to understand documents.

- **A.** pypdf
- **B.** Docling  ✔ **correct**
- **C.** PyMuPDF
- **D.** Unstructured

**Explanation:** Docling uses a layout model, a table model and an OCR engine, and returns Markdown. pypdf and PyMuPDF read the stored text in order, and Unstructured labels each element of the page.

#### B1.5 · Statement-based (two)  
`di_docling_001_sb_two` · ✅ approved

Consider the following statements about the Docling parser:

Statement I: The table model of Docling keeps each value of a table in its row and column.
Statement II: The OCR (Optical Character Recognition) engine of Docling reads text from scanned forms and screenshots.

Which of the given statements is/are correct?

- **A.** Only Statement I
- **B.** Only Statement II
- **C.** Both Statement I and Statement II  ✔ **correct**
- **D.** Neither Statement I nor Statement II

**Explanation:** Both statements are correct. The table model keeps each value in its row and column, and the OCR engine reads text from pages and images with no text inside, such as scans and screenshots.


### Pack B2: Justify choosing Docling for ingestion even though it is the slowest parser

Topic: Docling · Bloom: UNDERSTAND · Source: S28–S30 · Base + 5 variants

#### B2 · Default question  
`di_why_docling_001` · ✅ approved

Docling is the slowest of the compared PDF parsers. Why is that acceptable in a data ingestion pipeline?

- **A.** Every user query waits for Docling, so slow parsing is safer
- **B.** Docling stores each answer, so later queries become faster
- **C.** Docling reads one page of each file, so its speed adds up
- **D.** Ingestion runs once per document, not on every user query  ✔ **correct**

**Explanation:** Slow parsing is acceptable because “ingestion runs once per document, not on every user query”. Users never wait for Docling; their queries search the text that ingestion has already saved.

#### B2.1 · Scenario MCQ  
`di_why_docling_001_scenario` · ✅ approved

In a RAG application, users ask questions about company policies all day. If a new policy PDF is added to the document folder, when does Docling parse that policy?

- **A.** Every time a user asks a question about this policy
- **B.** Only once, when the document is added to the pipeline  ✔ **correct**
- **C.** Every time an answer is shown to a user on screen
- **D.** Once every day, before any of the users start asking

**Explanation:** Docling parses the policy “only once, when the document is added to the pipeline”. The data ingestion pipeline runs when a document is added or updated, and user questions only search the text it saved.

#### B2.2 · All of the given options  
`di_why_docling_001_all` · ✅ approved

A RAG application must read PDFs with tables, policies with a header and footer on every page, and scanned forms. Why is Docling chosen as its parser?

- **A.** It keeps every table as a Markdown table with rows and columns
- **B.** It leaves the page headers and footers out of its Markdown
- **C.** It reads scans with built-in OCR (Optical Character Recognition)
- **D.** All of the given options  ✔ **correct**

**Explanation:** All three needs are met by Docling. It keeps tables as Markdown tables, leaves page headers and footers out by default, and reads scanned forms with its built-in OCR (Optical Character Recognition), so all the given options are reasons to choose it.

#### B2.3 · True/False (True)  
`di_why_docling_001_tf_true` · ✅ approved

The Docling parser leaves page headers and footers out of its Markdown by default.

- **A.** True  ✔ **correct**
- **B.** False

**Explanation:** This is true. Docling finds the page header and footer and leaves them out, so a footer no longer lands in the middle of a list.

#### B2.4 · True/False (False)  
`di_why_docling_001_tf_false` · ✅ approved

The Docling parser needs a separate OCR (Optical Character Recognition) engine, such as Tesseract, before it can read scanned pages.

- **A.** True
- **B.** False  ✔ **correct**

**Explanation:** This is false. The OCR engine is built into Docling and installs with pip. It is Unstructured that needs the Tesseract engine installed separately.

#### B2.5 · Statement-based (two)  
`di_why_docling_001_sb_two` · ✅ approved

Consider the following statements about choosing Docling for a RAG data ingestion pipeline:

Statement I: Docling is chosen because it is the fastest parser for PDFs that contain tables.
Statement II: Docling gives LangChain Document objects through the langchain-docling package.

Which of the given statements is/are correct?

- **A.** Only Statement I
- **B.** Only Statement II  ✔ **correct**
- **C.** Both Statement I and Statement II
- **D.** Neither Statement I nor Statement II

**Explanation:** Statement II is correct: DoclingLoader from langchain-docling returns LangChain Documents. Statement I is incorrect, because Docling is the slowest parser; it is chosen for its tables, OCR and header removal.


### Pack B3: Decide which OCR mistakes the clean step can fix safely with patterns

Topic: Clean · Bloom: APPLY · Source: S31–S35 · Base + 5 variants

#### B3 · Default question  
`di_clean_001` · ✅ approved

In a RAG data ingestion pipeline, which OCR (Optical Character Recognition) mistake can document cleaning fix safely with a regular expression?

- **A.** A handwritten name read with two letters missing
- **B.** A handwritten signature read as random letters
- **C.** A date read as 2S/02/2026 instead of 25/02/2026  ✔ **correct**
- **D.** A word in a sentence read as a different word

**Explanation:** Document cleaning can fix “a date read as 2S/02/2026 instead of 25/02/2026”, because a date holds only digits, so an S or O inside it is always a mistake. Names, signatures and ordinary words have no safe pattern, so a regular expression cannot fix them.

#### B3.1 · Scenario MCQ  
`di_clean_001_scenario`

A scanned form contains the date O5/1O/2O26 because OCR (Optical Character Recognition) has mistaken the letter "O" for the number "0". Which of the following Python code snippets correctly fixes this OCR error using regex?

- **A.** `re.sub(r"O", "0", "O5/1O/2O26")`  ✔ **correct**
- **B.** `re.sub(r"0", "O", "O5/1O/2O26")`
- **C.** `re.sub(r"[0-9]", "0", "O5/1O/2O26")`
- **D.** `re.sub(r"O", "5", "O5/1O/2O26")`

**Explanation:** `re.sub(r"O", "0", "O5/1O/2O26")` replaces every letter O with the digit 0 and returns 05/10/2026. The second snippet swaps the two arguments, the third turns every digit into 0, and the fourth puts 5 in place of each O.

#### B3.2 · True/False (True)  
`di_clean_001_tf_true` · ✅ approved

In a RAG data ingestion pipeline, document cleaning fixes only the OCR (Optical Character Recognition) mistakes that follow a predictable pattern, such as S in place of 5 in a date.

- **A.** True  ✔ **correct**
- **B.** False

**Explanation:** This is true. Pattern fixes work only on predictable mistakes, such as letters inside a date or lines with no letters or digits; other mistakes are left as they are.

#### B3.3 · True/False (False)  
`di_clean_001_tf_false` · ✅ approved

In a RAG data ingestion pipeline, document cleaning can safely fix a misread person's name in OCR (Optical Character Recognition) text with a regular expression.

- **A.** True
- **B.** False  ✔ **correct**

**Explanation:** This is false. A name has no safe pattern, so document cleaning leaves misread names as they are.

#### B3.4 · Statement-based (two)  
`di_clean_001_sb_two` · ✅ approved

Consider the following statements about document cleaning in a RAG data ingestion pipeline:

Statement I: Document cleaning removes every empty line, because Markdown does not use empty lines.
Statement II: Document cleaning removes table lines such as |---|---|, because they hold no letters.

Which of the given statements is/are correct?

- **A.** Only Statement I
- **B.** Only Statement II
- **C.** Both Statement I and Statement II
- **D.** Neither Statement I nor Statement II  ✔ **correct**

**Explanation:** Neither statement is correct. Empty lines stay, because Markdown uses them between paragraphs. Table lines such as |---|---| stay too, because document cleaning keeps any line with a table bar.

#### B3.5 · Code: output/purpose  
`di_clean_001_code` · ✅ approved

A document in a RAG data ingestion pipeline contains OCR (Optical Character Recognition) errors. For example, the letter 'O' is mistakenly read instead of the number '0'. To correct this, a developer writes the following document cleaning code:

```python
def clean_text(text):
    text = text.replace("O", "0")
    return text

print(clean_text("Version 3.O, date 25/02/2026"))
```

What does the code print?

- **A.** `Version 3.0, date 25/02/2026`  ✔ **correct**
- **B.** `Version 3.O, date 25/02/2026`
- **C.** `Version 3.0, date 25/O2/2026`
- **D.** `Version 3, date 25/02/2026`

**Explanation:** It prints `Version 3.0, date 25/02/2026`. replace("O", "0") changes every capital letter O in the input to the digit 0, so 3.O becomes 3.0; "Version" has no capital O, so it stays the same.


### Pack B4: Explain what metadata is and why version and access level are extracted

Topic: Extract Metadata · Bloom: APPLY · Source: S37–S40 · Base + 5 variants

#### B4 · Default question  
`di_metadata_001` · ✅ approved

What is metadata extraction in a RAG data ingestion pipeline?

- **A.** Turning each document into text that keeps its headings and its tables
- **B.** Fixing the mistakes in each document's text that follow a known pattern
- **C.** Splitting each document's text into small chunks for storing in the vector store
- **D.** Collecting information such as the ID, version and access level of each document  ✔ **correct**

**Explanation:** Metadata extraction is “collecting information such as the ID, version and access level of each document”. These details are kept alongside the document's text, which stays as it is.

#### B4.1 · Scenario MCQ  
`di_metadata_001_scenario` · ✅ approved

Version 2.0 of an IT security policy says to change passwords every 90 days. Version 3.0 removed that rule, and both texts look alike. Which metadata field lets a RAG application prefer the newest policy?

- **A.** `doc_id`
- **B.** `access_level`
- **C.** `version`  ✔ **correct**
- **D.** `page_content`

**Explanation:** The `version` field tells the old copy from the new one, so the application can prefer the newest policy. `doc_id` names the document, `access_level` records who may see it, and `page_content` holds the text itself.

#### B4.2 · Match the following  
`di_metadata_001_match` · ✅ approved

Match each metadata field with what it tells us about a document:

Metadata fields:
1. `doc_id`
2. `version`
3. `access_level`

What it tells us:
A. Which users are allowed to see the document
B. Which document it is
C. Which copy of the document it is, old or new

- **A.** 1-B, 2-C, 3-A  ✔ **correct**
- **B.** 1-C, 2-B, 3-A
- **C.** 1-B, 2-A, 3-C
- **D.** 1-A, 2-C, 3-B

**Explanation:** `doc_id` tells which document it is (1-B), `version` tells which copy it is, so the newest can be preferred (2-C), and `access_level` tells which users are allowed to see it (3-A).

#### B4.3 · True/False (True)  
`di_metadata_001_tf_true` · ✅ approved

A RAG data ingestion pipeline extracts this metadata for a policy document:

```python
{'source': 'data/it-kb/DOC-SEC-001_security_policy.pdf', 'doc_id': 'DOC-SEC-001',
 'version': '3.0', 'access_level': 'internal'}
```

In this output, `access_level` records which users are allowed to see the document.

- **A.** True  ✔ **correct**
- **B.** False

**Explanation:** This is true. `access_level` records who may see a document; here it is internal. `doc_id` names the document and `version` tells which copy it is.

#### B4.4 · True/False (False)  
`di_metadata_001_tf_false` · ✅ approved

In a RAG data ingestion pipeline, metadata extraction removes a document's text and keeps only its ID, version and access level.

- **A.** True
- **B.** False  ✔ **correct**

**Explanation:** This is false. Metadata is kept alongside the text: each document keeps its text and gains its ID, version and access level.

#### B4.5 · Statement-based (two)  
`di_metadata_001_sb_two` · ✅ approved

A RAG data ingestion pipeline extracts this metadata for a policy document:

```python
{'source': 'data/it-kb/DOC-SEC-001_security_policy.pdf', 'doc_id': 'DOC-SEC-001',
 'version': '3.0', 'access_level': 'internal'}
```

Consider the following statements about this output:

Statement I: `version` tells which copy of the policy this is, so the newest copy can be preferred.
Statement II: `doc_id` tells which users are allowed to see this document.

Which of the given statements is/are correct?

- **A.** Only Statement I  ✔ **correct**
- **B.** Only Statement II
- **C.** Both Statement I and Statement II
- **D.** Neither Statement I nor Statement II

**Explanation:** Statement I is correct: `version` tells which copy this is (3.0). Statement II is incorrect, because `access_level` records who may see the document; `doc_id` identifies it.


### Pack B5: Trace how ingest() joins the steps and what each returned Document holds

Topic: Join the Steps · Bloom: APPLY · Source: S41–S43 · Base + 4 variants

#### B5 · Default question  
`di_ingest_001` · ✅ approved

Consider the given `ingest()` function of a RAG data ingestion pipeline. What does it return?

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

- **A.** One chunk per page, with an embedding stored for every chunk
- **B.** One Document per file, with clean text and its metadata  ✔ **correct**
- **C.** One list of file paths, with no text read from any of them
- **D.** One Markdown file per folder, with all of its files joined

**Explanation:** ingest() returns “one Document per file, with clean text and its metadata”. Splitting into chunks and embedding them come after ingest(), as the next stages of the pipeline.

#### B5.1 · Code: output/purpose  
`di_ingest_001_code` · ✅ approved

The given code runs `ingest()` on a folder that holds one screenshot:

```text
data/it-kb/screenshot_vpn_error.png
```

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

The screenshot has no ID, no version and no Classification label in its text. What metadata does its Document get?

- **A.** `doc_id` None, `version` None, `access_level` internal
- **B.** `doc_id` from the file name, `version` None, `access_level` None
- **C.** `doc_id` from the file name, `version` None, `access_level` internal  ✔ **correct**
- **D.** `doc_id` from the file name, `version` 1.0, `access_level` restricted

**Explanation:** The Document gets “`doc_id` from the file name, `version` None, `access_level` internal”. With no ID in the file name, `path.stem` is used; with no version, None is stored; and with no Classification label, the default access level internal is used.

#### B5.2 · True/False (True)  
`di_ingest_001_tf_true` · ✅ approved

In the given code, `ingest()` cleans each document's text before it extracts the metadata.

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

- **A.** True  ✔ **correct**
- **B.** False

**Explanation:** This is true. ingest() stores the cleaned text in page_content first, and then extract_metadata() reads the version and access level from that clean text.

#### B5.3 · True/False (False)  
`di_ingest_001_tf_false` · ✅ approved

In the given code, `ingest()` returns one Document per page, so a ten-page PDF gives ten Documents.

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

- **A.** True
- **B.** False  ✔ **correct**

**Explanation:** This is false. parse_files() returns one Document per file, so a ten-page PDF gives one Document with all its text.

#### B5.4 · Statement-based (two)  
`di_ingest_001_sb_two` · ✅ approved

A RAG data ingestion pipeline uses the given code:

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

Consider the following statements about the given code:

Statement I: `extract_metadata()` reads the version from the cleaned text of each document.
Statement II: `collect_files()` returns the Markdown text of each file.

Which of the given statements is/are correct?

- **A.** Only Statement I  ✔ **correct**
- **B.** Only Statement II
- **C.** Both Statement I and Statement II
- **D.** Neither Statement I nor Statement II

**Explanation:** Statement I is correct: ingest() cleans page_content first and passes that clean text to extract_metadata(). Statement II is incorrect, because collect_files() returns only the file paths; parse_files() returns the Markdown text.

