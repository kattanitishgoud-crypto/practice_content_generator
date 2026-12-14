# Regenerate: round 1 feedback

Rewrite each item below. Apply the remark, if one is given, and every rule in rules.md and learned-rules.md.
Keep the key, variant type and learning outcome. If a remark says the outcome itself is wrong, re-plan the whole pack.
Then set status to 'draft' and run `cq.py review` again.

## A1 · di_pipeline_steps_001 (Default question)

**Remark:** change the "the split step" to "splitting" and keep everything as it is.

Current version:

A basic RAG pipeline runs load, split, embed and store. Why does a data ingestion pipeline add parse, clean and extract metadata before the split step?

-   To split every file into small chunks before reading any of its text
- ✔ To read files properly, fix mistakes and note version and access level
-   To embed every file directly so that no text has to be read from it
-   To skip the scanned files so that only clean PDFs reach the split step

Explanation: The three new steps exist “to read files properly, fix mistakes and note version and access level”. The load step alone cannot read tables or pictures of text, so parse, clean and extract metadata run before splitting. Skipping scanned files would lose documents that the application must answer from.

## A1 · di_pipeline_steps_001_tf_true (True/False (True))

**Remark:** Instead ask "Weather these steps belong to data ingestion pipeline" .

Current version:

In a data ingestion pipeline, the output of one step is the input of the next step.

- ✔ True
-   False

Explanation: This is true. A data ingestion pipeline is a chain of steps: load passes its file list to parse, parse passes text to clean, and so on.

## A1 · di_pipeline_steps_001_tf_false (True/False (False))

**Remark:** Instead of using the word step use" The document cleaningh runs before document parsing"

Current version:

In a data ingestion pipeline, the clean step runs before the parse step.

-   True
- ✔ False

Explanation: This is false. The parse step first turns each file into text, and only then can the clean step fix the mistakes in that text.

## A1 · di_pipeline_steps_001_fill (Fill in the blank)

**Remark:** check weather the word "step " is correct.

Current version:

In a data ingestion pipeline, the \_\_\_\_\_\_\_ step turns each file into text that keeps its headings and tables.

-   Load
-   Clean
- ✔ Parse
-   Store

Explanation: The parse step turns each file into text that keeps its headings and tables. Load only lists the files, and clean fixes mistakes in text that parsing has already produced.

## A2 · di_load_step_001 (Default question)

**Remark:** Rephrase the question, it feel vague.

Current version:

In a data ingestion pipeline, what does the load step produce for the next step?

-   The plain text of every file, with its tables kept as tables
-   A list of every folder in the data source, without the files
-   The clean text of every file, with all OCR mistakes already fixed
- ✔ A list of every file in the data source, including sub-folders

Explanation: The load step produces “a list of every file in the data source, including sub-folders”. Reading each file's text, with its tables, is the job of the parse step that comes next.

## A2 · di_load_step_001_tf_true (True/False (True))

**Remark:** Change the question completely with proper learning outcome.

Current version:

In a data ingestion pipeline, the load step lists every file in the data source, including the files inside its sub-folders.

- ✔ True
-   False

Explanation: This is true. The load step searches the data source folder at any depth and keeps every file it finds.

## A2 · di_load_step_001_sb_two (Statement-based (two))

**Remark:** Replace this sttatement "The load step finds files inside sub-folders as well as in the main folder."

Current version:

Consider the following statements about the load step of a data ingestion pipeline:

Statement I: The load step finds files inside sub-folders as well as in the main folder.
Statement II: The load step keeps only files, so folders are left out of its list.

Which of the given statements is/are correct?

-   Only Statement I
-   Only Statement II
- ✔ Both Statement I and Statement II
-   Neither Statement I nor Statement II

Explanation: Both statements are correct. The load step searches every sub-folder of the data source, and it keeps only files, so the folders themselves are not in the list it passes to the parse step.

## A2 · di_load_step_001_code (Code: output/purpose)

**Remark:** Dont use the word sub-folder in any question. And change this question

Current version:

A folder `data/kb` holds the file `guide.pdf` and a sub-folder `scans` with the file `form.pdf`. What does the given code print?

```python
from pathlib import Path

def collect_files(folder):
    return sorted(path for path in folder.rglob("*") if path.is_file())

for file in collect_files(Path("data/kb")):
    print(file)
```

-   The paths of guide.pdf and the scans folder only
- ✔ The paths of guide.pdf and form.pdf, one per line
-   The path of guide.pdf only, as scans is a sub-folder
-   The paths of guide.pdf, the scans folder and form.pdf

Explanation: The code prints “the paths of guide.pdf and form.pdf, one per line”. rglob("*") finds every file and folder at any depth, so form.pdf inside scans is found, and is_file() drops the scans folder itself.

## A2 · di_load_step_001_code_fix (Code: find the bug)

**Remark:** Dont use the word sub-folder in any question. And change this question

Current version:

This version of `collect_files()` should list only the files in a folder and its sub-folders. What is wrong with the given code?

```python
from pathlib import Path

def collect_files(folder):
    return sorted(path for path in folder.rglob("*"))

print(collect_files(Path("data/kb")))
```

-   It misses files in sub-folders, because rglob() checks one level
-   It fails with an error, because sorted() cannot sort Path objects
- ✔ It also returns folders, because the is_file() check is missing
-   It returns the files in a different order every time it runs

Explanation: The problem is that “it also returns folders, because the is_file() check is missing”. rglob("*") finds folders as well as files at any depth, and sorted() keeps the same order on every run.

## A3 · di_parsing_001 (Default question)

**Remark:** Add In RAG .

Current version:

What is parsing in a data ingestion pipeline?

- ✔ Turning a file into text that keeps its headings and tables
-   Splitting a file's text into small chunks for the vector store
-   Listing every file in the data source folder and its sub-folders
-   Fixing the OCR mistakes in a file's text that follow a pattern

Explanation: Parsing is “turning a file into text that keeps its headings and tables”, and the tool that does it is a parser. Listing files is the load step, and fixing OCR mistakes is the clean step.

## A3 · di_parsing_001_tf_true (True/False (True))

**Remark:** where headings stay headings: change this phrase, so question is clear

Current version:

In a data ingestion pipeline, parsing turns a file into text where headings stay headings and tables keep their rows and columns.

- ✔ True
-   False

Explanation: This is true. Parsing keeps the layout of the page, so headings stay headings and tables keep their rows and columns.

## A3 · di_parsing_001_fill (Fill in the blank)

**Remark:** The blank should be at parser not layout.

Current version:

A parser keeps the page \_\_\_\_\_\_\_ of a file, so headings stay headings and tables keep their rows and columns.

-   metadata
-   version
-   footer
- ✔ layout

Explanation: A parser keeps the page layout: headings, tables with their rows and columns, and the reading order. Metadata and the version are recorded later, and page footers are left out by a parser such as Docling.

## A3 · di_parsing_001_sb_two (Statement-based (two))

**Remark:** Why about layout "The layout of a page includes its headings, tables, and page header and footer."? Change the statemnet.

Current version:

Consider the following statements about parsing in a data ingestion pipeline:

Statement I: Parsing removes the headings from a page so that only the plain words remain.
Statement II: The layout of a page includes its headings, tables, and page header and footer.

Which of the given statements is/are correct?

-   Only Statement I
- ✔ Only Statement II
-   Both Statement I and Statement II
-   Neither Statement I nor Statement II

Explanation: Statement II is correct: a page's layout has headings, tables, and a page header and footer. Statement I is incorrect, because parsing keeps the headings as headings instead of removing them.

## A4 · di_parser_types_001_scenario (Scenario MCQ)

**Remark:** change "Which parser fits?" to something like "which parser best fits these constraints"

Current version:

A parser must keep the rows and columns of tables and also read scanned forms, with no separate OCR program to install. Which parser fits?

- ✔ Docling
-   pypdf
-   PyMuPDF
-   Unstructured

Explanation: Docling fits: it returns Markdown tables and reads scans with its built-in OCR. pypdf and PyMuPDF return an empty string for a scan, and Unstructured needs the Tesseract OCR program installed separately.

## A4 · di_parser_types_001_sb_two (Statement-based (two))

**Remark:** unlike pypdf means - make the statement feel complete to understand

Current version:

Consider the following statements about PDF parsers:

Statement I: PyMuPDF keeps the rows and columns of a table, unlike pypdf.
Statement II: Docling parses a PDF page faster than pypdf does.

Which of the given statements is/are correct?

-   Only Statement I
-   Only Statement II
-   Both Statement I and Statement II
- ✔ Neither Statement I nor Statement II

Explanation: Neither statement is correct. PyMuPDF returns the same list of words as pypdf, and Docling is the slowest of the compared parsers.

## A5 · di_ocr_001 (Default question)

**Remark:** add the full form of ocr in the question as OCR (Optical charater recognition)

Current version:

What is OCR in a data ingestion pipeline?

-   Reading the words of a PDF in the order they are stored
- ✔ Reading the letters of text from a picture of a page
-   Fixing the dates in a text that follow a known pattern
-   Finding the headings and tables on each page of a PDF

Explanation: OCR, Optical Character Recognition, is “reading the letters of text from a picture of a page”. Reading words in stored order is what pypdf does, and it only works when the file has text inside it.

## A5 · di_ocr_001_tf_true (True/False (True))

**Remark:** add the full form of ocr in the question as OCR (Optical charater recognition)

Current version:

Scanned forms, photos and screenshots need OCR because they are pictures of text with no text inside the file.

- ✔ True
-   False

Explanation: This is true. These files hold only an image of the text, so OCR has to read the letters from the picture.

## A5 · di_ocr_001_tf_false (True/False (False))

**Remark:** add the full form of ocr in the question as OCR (Optical charater recognition)
rephrase the question like in parsing the data the ocr ..........

Current version:

OCR reads the letters of a scanned page without making any mistakes.

-   True
- ✔ False

Explanation: This is false. OCR reads letters from a picture, so it makes mistakes, such as reading 5 as S or Full as Fuil.

## A5 · di_ocr_001_fill (Fill in the blank)

**Remark:** provide the blank to the actual learning outcome that is ocr

Current version:

OCR reads the letters of text from a \_\_\_\_\_\_\_ of a page when the file has no text inside it.

- ✔ picture
-   table
-   footer
-   heading

Explanation: OCR reads letters from a picture of a page, such as a scan, a photo or a screenshot. Tables, footers and headings are parts of a page's layout, which a parser finds.

## A5 · di_ocr_001_sb_two (Statement-based (two))

**Remark:** check the technical correctness of the question

Current version:

Consider the following statements about OCR in a data ingestion pipeline:

Statement I: A photo of a printed notice needs OCR before its text can be used.
Statement II: A PDF with stored text, such as a typed policy, needs OCR to be read.

Which of the given statements is/are correct?

- ✔ Only Statement I
-   Only Statement II
-   Both Statement I and Statement II
-   Neither Statement I nor Statement II

Explanation: Statement I is correct: a photo is a picture of text, so OCR must read its letters. Statement II is incorrect, because a typed PDF already stores its text, and a basic PDF reader can read it.

## B1 · di_docling_001 (Default question)

**Remark:** check the technical correctness of the question and options

Current version:

How does the Docling parser read a PDF page?

- ✔ It looks at the page like an image and uses AI models
-   It reads the words in the order they are stored in the file
-   It asks an LLM to rewrite the page as a short summary
-   It splits the page into chunks and stores them as vectors

Explanation: Docling “looks at the page like an image and uses AI models”: a layout model, a table model and an OCR engine. Reading words in stored order is how pypdf works, and splitting into chunks is a later step, after extract metadata.

## B1 · di_docling_001_fill (Fill in the blank)

**Remark:** provide the blank to the actual learning outcome that is  for "Docling"

Current version:

In the Docling parser, the \_\_\_\_\_\_\_ finds the headings, lists, tables, headers and footers on a page.

- ✔ Layout model
-   Table model
-   OCR engine
-   Text splitter

Explanation: The layout model finds the headings, lists, tables, headers and footers on a page. The table model then works out each table's rows and columns, and the OCR engine reads pictures of text.

## B2 · di_why_docling_001_scenario (Scenario MCQ)

**Remark:** remove the word "slow" 
and as you said "A new policy document is added every week.." buyt where it added?? make the question understandable

Current version:

A new policy document is added every week, and users ask questions about it all day. When does the slow Docling parsing of that policy run?

-   Every time a user asks a question about the policy
- ✔ Once, when the document is added to the pipeline
-   Every time an answer is shown to a user on screen
-   Once a day, before users start asking any questions

Explanation: Docling runs “once, when the document is added to the pipeline”. The data ingestion pipeline runs when a document is added or updated, and user questions only search what it saved.

## B2 · di_why_docling_001_all (All of the given options)

**Remark:** question should be more clear- like every time for evry poroject the docling is used- they can use different things so rephrase the question in a way that specifying our project

Current version:

Why does a data ingestion pipeline use Docling as its parser?

-   It keeps tables as Markdown tables
-   It leaves out page headers and footers
-   It reads scans with its built-in OCR
- ✔ All of the given options

Explanation: All three are reasons to choose Docling. It keeps tables as Markdown tables, leaves page headers and footers out by default, and reads scans, photos and screenshots with OCR that installs with pip.

## B2 · di_why_docling_001_sb_two (Statement-based (two))

**Remark:** Statement I: Docling is chosen because it is the fastest parser for PDF tables.
not pdf table-- its like for the pdfs that consists tables

Current version:

Consider the following statements about choosing Docling for a data ingestion pipeline:

Statement I: Docling is chosen because it is the fastest parser for PDF tables.
Statement II: Docling gives LangChain Document objects through the langchain-docling package.

Which of the given statements is/are correct?

-   Only Statement I
- ✔ Only Statement II
-   Both Statement I and Statement II
-   Neither Statement I nor Statement II

Explanation: Statement II is correct: DoclingLoader from langchain-docling returns LangChain Documents. Statement I is incorrect, because Docling is the slowest parser; it is chosen for its tables, OCR and header removal.

## B3 · di_clean_001 (Default question)

**Remark:** check the partial correctness of the options

Current version:

Which OCR mistake can the clean step fix safely with a regular expression?

-   A person's name read with two of its letters missing
-   A label read as Fuil name instead of Full name
- ✔ A date read as 2S/02/2026 instead of 25/02/2026
-   A handwritten word read as a different word

Explanation: The clean step can fix “a date read as 2S/02/2026 instead of 25/02/2026”, because a date holds only digits, so an S or O inside it is always a mistake. Names and labels have no safe pattern, so a regular expression cannot fix them.

## B3 · di_clean_001_scenario (Scenario MCQ)

**Remark:** change the question completely remove the + related questions

Current version:

OCR turns the warning icon in a screenshot into a line that holds only the character 十. What does the clean step do with that line?

- ✔ Removes it, as it has no letters, digits or table bars
-   Keeps it, as every line of OCR text carries some meaning
-   Replaces it with the digit 5, as OCR confuses them
-   Moves it into the metadata, as it marks a warning

Explanation: The clean step “removes it, as it has no letters, digits or table bars”. A line like 十 carries no meaning, so this pattern is safe to remove.

## B3 · di_clean_001_tf_true (True/False (True))

**Remark:** (none: the reviewer was not satisfied; find and fix the weakness)

Current version:

The clean step of a data ingestion pipeline fixes only the OCR mistakes that follow a predictable pattern, such as S in place of 5 in a date.

- ✔ True
-   False

Explanation: This is true. Pattern fixes work only on predictable mistakes, such as letters inside a date or lines with no letters or digits.

## B3 · di_clean_001_tf_false (True/False (False))

**Remark:** (none: the reviewer was not satisfied; find and fix the weakness)

Current version:

The clean step of a data ingestion pipeline can safely fix a misread person's name with a regular expression.

-   True
- ✔ False

Explanation: This is false. A name has no safe pattern, so the clean step leaves misread names as they are.

## B3 · di_clean_001_fill (Fill in the blank)

**Remark:** (none: the reviewer was not satisfied; find and fix the weakness)

Current version:

In the clean step, a \_\_\_\_\_\_\_ finds OCR mistakes that follow a pattern, such as S in place of 5 in a date.

-   parser
-   table model
-   layout model
- ✔ regular expression

Explanation: A regular expression finds text that follows a pattern, such as a date with S or O in place of a digit. A parser and Docling's models read the file; they do not fix the text afterwards.

## B4 · di_metadata_001 (Default question)

**Remark:** what is metadata extraction - rephrase the question in complete way

Current version:

What is metadata in a data ingestion pipeline?

-   The plain text of a document, kept without its tables
-   The OCR mistakes in a document, kept for later fixing
-   The chunks of a document, kept inside the vector store
- ✔ Details about a document, kept alongside its text

Explanation: Metadata is “details about a document, kept alongside its text”, such as its ID, version and access level. The text itself stays as it is, and metadata sits next to it.

## B4 · di_metadata_001_match (Match the following)

**Remark:** A. Who may see this document? ( grammatical checks and sentence formation)

Current version:

Match each metadata field with the question it answers:

Metadata fields:
1. `doc_id`
2. `version`
3. `access_level`

Questions it answers:
A. Who may see this document?
B. Which document is this?
C. Is this the newest copy of the document?

- ✔ 1-B, 2-C, 3-A
-   1-C, 2-B, 3-A
-   1-B, 2-A, 3-C
-   1-A, 2-C, 3-B

Explanation: doc_id answers which document this is (1-B), version answers whether it is the newest copy (2-C), and access_level answers who may see it (3-A).

## B4 · di_metadata_001_tf_true (True/False (True))

**Remark:** provide  a sample output

Current version:

In a data ingestion pipeline, the access level is metadata that records which users may see a document.

- ✔ True
-   False

Explanation: This is true. Each user may see only some documents, so the pipeline records each document's access level alongside its text.

## B4 · di_metadata_001_tf_false (True/False (False))

**Remark:** In a data ingestion pipeline, metadata replaces a document's text, so the text is no longer kept.

rephrase the question

Current version:

In a data ingestion pipeline, metadata replaces a document's text, so the text is no longer kept.

-   True
- ✔ False

Explanation: This is false. Metadata is kept alongside the text; each document keeps its text and gains its ID, version and access level.

## B4 · di_metadata_001_sb_two (Statement-based (two))

**Remark:** sample output of the metadata extraction

Current version:

Consider the following statements about metadata in a data ingestion pipeline:

Statement I: The `version` field helps a RAG application prefer the newest copy of a policy.
Statement II: The `doc_id` field records which users may see a document.

Which of the given statements is/are correct?

- ✔ Only Statement I
-   Only Statement II
-   Both Statement I and Statement II
-   Neither Statement I nor Statement II

Explanation: Statement I is correct: the `version` field tells which copy is the newest. Statement II is incorrect, because the `access_level` field records who may see a document; `doc_id` identifies it.

## B5 · di_ingest_001 (Default question)

**Remark:** provide the ingest() funtion code in the question

Current version:

A function `ingest()` joins the load, parse, clean and extract metadata steps of a data ingestion pipeline. What does it return?

-   One chunk per page, with an embedding stored for every chunk
- ✔ One Document per file, with clean text and its metadata
-   One list of file paths, with no text read from them
-   One Markdown file per folder, with its files joined

Explanation: ingest() returns “one Document per file, with clean text and its metadata”. Splitting into chunks and embedding them come after ingest(), as the next steps of the pipeline.

## B5 · di_ingest_001_code (Code: output/purpose)

**Remark:** The given code runs ingest() on a folder that holds a screenshot
after this sentence add the screenshot below it
the continue with the rest of the question The screenshot has no ID, no version and no Classification label in its text. What metadata does its Document get?

Current version:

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

-   `doc_id` None, `version` None, `access_level` internal
-   `doc_id` from the file name, `version` None, `access_level` None
- ✔ `doc_id` from the file name, `version` None, `access_level` internal
-   `doc_id` from the file name, `version` 1.0, `access_level` restricted

Explanation: The Document gets “`doc_id` from the file name, `version` None, `access_level` internal”. With no ID in the file name, `path.stem` is used; with no version, None is stored; and with no Classification label, the default access level internal is used.

## B5 · di_ingest_001_tf_true (True/False (True))

**Remark:** provide the ingest() code

Current version:

In a data ingestion pipeline, the function ingest() cleans each document's text before extracting its metadata.

- ✔ True
-   False

Explanation: This is true. ingest() cleans the text first, so the version and access level are read from the clean text.

## B5 · di_ingest_001_tf_false (True/False (False))

**Remark:** provide the ingest() code

Current version:

In a data ingestion pipeline, the function ingest() returns one Document per page, so a ten-page PDF gives ten Documents.

-   True
- ✔ False

Explanation: This is false. ingest() returns one Document per file, so a ten-page PDF gives one Document with all its text.

## B5 · di_ingest_001_sb_two (Statement-based (two))

**Remark:** chnage the statements and provide the respective code

Current version:

Consider the following statements about the function ingest() in a data ingestion pipeline:

Statement I: A document with no Classification label gets the access level internal.
Statement II: A document with no version on its cover gets the version 1.0.

Which of the given statements is/are correct?

- ✔ Only Statement I
-   Only Statement II
-   Both Statement I and Statement II
-   Neither Statement I nor Statement II

Explanation: Statement I is correct: with no label, the default access level internal is used. Statement II is incorrect, because a document with no version gets None, not 1.0.
