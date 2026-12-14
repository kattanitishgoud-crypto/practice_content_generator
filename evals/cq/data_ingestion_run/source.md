# FILE: Data Ingestion (Colab).html

## [S01] - Opening frame. Welcome learners as they join; the session starts on the next slide. (Fra
<!-- Data Ingestion (Colab).html · 22 words -->

- Opening frame. Welcome learners as they join; the session starts on the next slide. (Frame slide, not part of the TR Doc.)

## [S02] Data Ingestion
<!-- Data Ingestion (Colab).html · 45 words -->

Data Ingestion

Pipeline

PDF

JPG

PNG

- Welcome to the Data Ingestion Pipeline session.

- In this session, we build a data ingestion pipeline. It takes many kinds of files, like PDFs, scans, photos and screenshots, and turns them into clean text that our application can use.

## [S03] Recap
<!-- Data Ingestion (Colab).html · 145 words -->

Recap

Introduction to Production RAG

RAG steps

Where it falls short

Production abilities

NxtFlux

Workflow and architecture

This sessionData ingestion pipeline

We recalled RAG, saw where it falls short and designed the Enterprise IT Support Copilot

In this session, we start building it with the data ingestion pipeline

- Let's recall the last session, Introduction to Production RAG. We recalled the RAG steps, and saw where a basic RAG application falls short with real users and messy documents. We learned the abilities production RAG adds. Then we designed the Enterprise IT Support Copilot for NxtFlux, its agentic workflow and its architecture. The camera flies through each of these by itself, so talk over it.

- In this session, we start building the copilot with the data ingestion pipeline, which turns NxtFlux's documents into chunks that can be searched. Here is the plan for this session.

## [S04] Agenda
<!-- Data Ingestion (Colab).html · 98 words -->

Agenda

Session Agenda

Data Ingestion
Pipelinethis session

Data Sources and Load

Parse

Clean

Extract Metadata

- Here is the plan for this session. We follow the steps of the data ingestion pipeline. First, the data source and the load step, where we set up the project and list every file.

- Then parse. We see what a basic PDF reader gets, compare parsers, choose Docling and read the scans with OCR.

- Then clean. We fix the OCR mistakes that follow a pattern.

- Finally, extract metadata. We add each document's ID, version and access level, and join all the steps.

## [S05] Session Goal
<!-- Data Ingestion (Colab).html · 295 words -->

Session Goal

Interview Questions on Data Ingestion

Company

Interview Question

Avira Digital

?How does an LLM get documentation/data?

Stapubox

?How is data ingested into a RAG system?

Juniper Square

?What is the use of a parser in a RAG pipeline?

Thomson Reuters

?How would you handle tables in PDFs while building a RAG pipeline?

Juniper Square

?Suppose you are uploading a document and the text is not getting extracted. How would you handle this case?

Thomson Reuters

?How do you handle cases where large PDFs exceed the maximum context window of an LLM during automated ingestion?

By the end of this session, you will answer all of these

- These are real interview questions for Gen AI roles, from our hiring data. Each click first shows the company that asked it, with its logo, then the question. Read the company name, then read the question aloud, as if you are the interviewer. Some words, like parser and OCR, are new for now.

- How does an LLM get documentation/data? This was asked at Avira Digital. How is data ingested into a RAG system? This was asked at Stapubox. What is the use of a parser in a RAG pipeline? This was asked at Juniper Square. How would you handle tables in PDFs while building a RAG pipeline? This was asked at Thomson Reuters. Suppose you are uploading a document and the text is not getting extracted. How would you handle this case? This was asked at Juniper Square. How do you handle cases where large PDFs exceed the maximum context window of an LLM during automated ingestion? This was asked at Thomson Reuters.

- On the last click, all the questions are bright again. By the end of this session, you will answer all of them.

## [S06] Introduction
<!-- Data Ingestion (Colab).html · 259 words -->

Introduction

Let's Start Building Our Copilot

DATA INGESTION PIPELINE

QUERY WORKFLOW

Load

Split

Embed

Store

Answer each employee query

?

The data ingestion pipeline turns NxtFlux's documents into chunks that can be searched
The query workflow searches those chunks to answer each employee query

The query workflow searches only what the pipeline saved, so we start with load

Previously, we built the DocuChat application, where load read one clean PDF

But NxtFlux has tables, scans, photos and screenshots

These are the files our copilot must read

- Let's start building our production RAG project, the Enterprise IT Support Copilot for NxtFlux. Its architecture has two separate processes that run at different times. The data ingestion pipeline runs offline, when IT staff add or update a document, and turns the documents into chunks that can be searched, saved in a vector store. The query workflow runs online, each time an employee asks a query, and answers it with the agentic workflow.

- The query workflow can only search what the data ingestion pipeline saved. So we start with the data ingestion pipeline, and with its first step, load.

- Previously, we built the DocuChat application. Its pipeline ran load, split, embed and store, and its load step read one clean PDF. That was enough.

- NxtFlux's documents are not that simple. There are tables, scanned forms filled in by hand, a photo of a notice and screenshots of error messages. Ask the class, will the Load step from DocuChat read all of these?

- These are the files our copilot must read.

## [S07] Introduction
<!-- Data Ingestion (Colab).html · 105 words -->

Introduction

Can DocuChat Read These?

Can DocuChat's load step read all of these files?

?

YOUR GUESS

"Yes, all of them""Only the PDFs"

No, scans, photos and screenshots are only pictures of text

- Every final response comes from these files, so we must read them all correctly. Ask the class, can DocuChat's load step read all of these files correctly?

- Take two or three guesses. The answer is no. Scans, photos and screenshots are only pictures of text, with no text inside the file. Reading text from a picture can also get letters wrong, such as S for 5. Garbage in, garbage out.

## [S08] Introduction
<!-- Data Ingestion (Colab).html · 216 words -->

Introduction

The Data Ingestion Pipeline

DATA INGESTION PIPELINE

NOT ENOUGH

Data Sources

Load

Parse

Clean

Extract Metadata

Split

Embed

Store

This session

So load, split, embed and store are not enough

Before splitting, we must read each file properly, fix its mistakes,
and note each document's version and who may see it

With these steps added, our pipeline becomes a chain of steps, called the data ingestion pipeline

In this session, we build the steps from data sources to extract metadata

- No, DocuChat's load step cannot read all of these files. So load, split, embed and store are not enough.

- Before splitting, we must read each file properly, fix its mistakes, and note each document's version and who may see it. These become three new steps after load. Parse reads each file properly, even tables and pictures of text. Clean fixes the mistakes. Extract metadata notes each document's ID, version and who may see it.

- With these steps added, our pipeline becomes a chain of steps, called the data ingestion pipeline. It starts from the data sources, where the documents live. The output of one step is the input of the next.

- In this session, we build the steps from data sources to extract metadata. Let's start with the data source.

## [S09] Data Ingestion Pipeline
<!-- Data Ingestion (Colab).html · 48 words -->

Data Ingestion Pipeline

Data Sources and Load

Data Ingestion Pipeline

Data Sources

Load

Parse

Clean

Extract Metadata

First, we set up the data source and build the load step

- Let's start with the first steps of the data ingestion pipeline, the data source and the load step.

## [S10] Step 1 · Data Sources
<!-- Data Ingestion (Colab).html · 317 words -->

Step 1 · Data Sources

NxtFlux's IT Files

nxtflux-it-kbNxtFlux IT knowledge base

PDFTables, headers, footers

Scanned PDFHandwriting, ticks

PDF and scanTyped and scanned

PhotoOn a laptop

ScreenshotError messages

Download the data source (zip)

Our data source is NxtFlux's IT knowledge base, a folder named nxtflux-it-kb

There are 3 PDFs with tables, and a header and footer on every page

There are 3 scanned forms, filled in by hand

There is a typed change request with a scanned approval page

There is a photo of a Wi-Fi notice on a laptop screen

There are screenshots of error messages that employees see

Next, we put this folder into our project

- Our data source is NxtFlux's IT knowledge base, a folder named nxtflux-it-kb. Let's open it and see what kinds of files are inside. Students download the folder from the button under the title, (link https://media-content.ccbp.in/ccbp_beta/media/content_loading/uploads/e81ca665-a308-4187-87c4-3b85c21f72d4_nxtflux-it-kb.zip).

- Three PDFs. The IT Security Policy covers passwords, MFA, laptops and VPN. The Hardware and Software Standards lists laptop types and approved software, in two columns with spec tables. The IT Service Catalogue lists IT services, priority levels and how fast IT must respond, mostly in tables. Every page has a header and a footer.

- Three scanned PDFs. These are request forms filled in by hand, with ticks, signatures and stamps. A scan is a picture of the page.

- A firewall change request. It is typed, and it has a scanned approval page at the end.

- A photo of a Wi-Fi notice on a laptop screen.

- Three screenshots of error messages that employees see on their laptops. VPN error 809, a BitLocker recovery screen and Outlook disconnected.

- Every final response the copilot gives will come from these eleven files. Next, we put this folder into our project.

## [S11] Step 1 · Data Sources and Project Setup
<!-- Data Ingestion (Colab).html · 214 words -->

Step 1 · Data Sources and Project Setup

Set Up the Project

FILES

sample_dataColab's own folder

nxtflux-it-kb.zip

data

nxtflux-it-kbNxtFlux's files

COLAB SETUP CELL · RUN FIRST

download nxtflux-it-kb.zip

unzip it into data/

list the files

Open the session's Colab notebook, with no virtual environment to set up

Run the Colab Setup cell, which downloads NxtFlux's folder

The files are now in data/nxtflux-it-kb, the path our code uses

- Open the Colab notebook for this session, data-ingestion-pipeline-colab.ipynb, in Google Colab. Colab gives each session its own Python environment, so there is no virtual environment to set up. Open the Files panel with the folder icon on the left. It shows only sample_data, a folder that Colab adds itself.

- Run the Colab Setup cell, the first code cell. Its wget line downloads nxtflux-it-kb.zip, its mkdir and unzip lines put the folder inside data, and its ls line lists the files. Colab deletes these files when the session ends, so run this cell again in each new session.

- The data folder now has nxtflux-it-kb, at data/nxtflux-it-kb, the same path our code uses. This folder is our data source. Next is the load step.

## [S12] Step 2 · Load
<!-- Data Ingestion (Colab).html · 395 words -->

Step 2 · Load

List Every File

We write our own function that lists every file in NxtFlux's folder

Colab notebooknewRunDone

1from pathlib import Path

2

3DATA_DIR = Path("data/nxtflux-it-kb")

4

5

6def collect_files(folder):

7 return functionsorted(itempath for itempath in iterablefolder.rglob("*") if conditionpath.is_file())

RESULTdata/nxtflux-it-kb

01-pdf-parsing

NXF-IT-STD-002_Hardware...pdf

NXF-ITSEC-001_IT_Security...pdf

NXF-ITSM-003_IT_Service...pdf

02-ocr

CR-2026-0142_Firewall...pdf

IMG_20260216_WiFi...jpg

NXF-FRM-101_Hardware...pdf

... 5 more files

11 files

To work with paths, Python's built-in pathlib has Path

This is the path to NxtFlux's folder, from the project folder

Our function collect_files() takes a folder and returns its files

It returns a list built from a generator expression

Python's built-in sorted() keeps the same order on every run

path holds each item that we find

rglob("*"), a Path method, finds every file and folder, at any depth

is_file(), another Path method, keeps only files

- We first need a list of every file in NxtFlux's folder, including its sub-folders. In the Colab notebook, we add a new code cell under Step 2. The notebook holds all our data ingestion pipeline code.

- To work with folder and file paths, we need a path object. Python's built-in pathlib module has Path, so there is nothing to install. We import it.

- DATA_DIR is the path to NxtFlux's folder, written from Colab's working folder. The setup cell put the folder there, so this relative path works.

- Next, we write a function, collect_files(). It takes a folder and returns every file inside it.

- Here is the shape of the return line. A function wraps a generator expression. For each item in an iterable, keep it if a condition is true.

- The function is sorted(). It returns a list in the same order on every run.

- Each item is a path, so we name it path.

- The iterable is folder.rglob("*"). It finds every file and folder inside folder, at any depth, so the files in the sub-folders are included too.

- The condition is path.is_file(). It keeps only files, so the folders 01-pdf-parsing and 02-ocr are left out. The result is the eleven files.

Official docsPython docs · Path.rglob()
Look atrglob("*") finds every file and folder at any depth

## [S13] Step 2 · Load
<!-- Data Ingestion (Colab).html · 221 words · code -->

Step 2 · Load

Test the File List

To test it, we add a new cell that prints every file

Colab notebooknewRunDone

1for file in collect_files(DATA_DIR):

2 print(file)

Cell output

```
data/nxtflux-it-kb/01-pdf-parsing/NXF-IT-STD-002_Hardware_and_Software_Standards.pdf
data/nxtflux-it-kb/01-pdf-parsing/NXF-ITSEC-001_IT_Security_Policy_v3.0.pdf
data/nxtflux-it-kb/01-pdf-parsing/NXF-ITSM-003_IT_Service_Catalogue_and_SLA_Matrix.pdf
data/nxtflux-it-kb/02-ocr/CR-2026-0142_Firewall_Change_Request_with_CAB_approval.pdf
data/nxtflux-it-kb/02-ocr/IMG_20260216_WiFi_notice_photo.jpg
data/nxtflux-it-kb/02-ocr/NXF-FRM-101_Hardware_Request_Priya_Raman_scan.pdf
data/nxtflux-it-kb/02-ocr/NXF-FRM-102_Access_Request_Rahul_Verma_scan.pdf
data/nxtflux-it-kb/02-ocr/NXF-FRM-103_Equipment_Return_Daniel_Hughes_scan.pdf
data/nxtflux-it-kb/02-ocr/screenshot_bitlocker_recovery.png
data/nxtflux-it-kb/02-ocr/screenshot_outlook_disconnected.png
data/nxtflux-it-kb/02-ocr/screenshot_vpn_error_809.png
```

Print each path that our collect_files() returns

- To test it, we add a new cell that prints every file.

- To test collect_files(), we add two lines in a new cell, below the function cell. They call it on our folder and print each file it returns.

- Run the cell with Shift+Enter. Every file is listed, from both sub-folders, and no folders. If your list also shows other files, check that only the nxtflux-it-kb files are inside the data folder.

## [S14] Data Ingestion Pipeline
<!-- Data Ingestion (Colab).html · 43 words -->

Data Ingestion Pipeline

Parse

Data Ingestion Pipeline

Data Sources

Load

Parse

Clean

Extract Metadata

Load is done, so next we build the parse step

- We have the list of files. Now let's see what a basic PDF reader actually gets from them.

## [S15] Step 3 · Parse
<!-- Data Ingestion (Colab).html · 141 words -->

Step 3 · Parse

Will the LLM Get the Table?

EMPLOYEEHow quickly must IT fix a high-priority (P2) problem?

If we read this PDF the way DocuChat did, will the LLM receive the table?

IT SERVICE CATALOGUE · INCIDENT PRIORITY MATRIX

YOUR GUESS

"Yes, as a table""Only the words"

Let's check, and print exactly what the LLM would receive

- An employee asks, how quickly must IT fix a high-priority P2 problem? The information is in a table, the Incident Priority Matrix, in the IT Service Catalogue. The P2 cells are outlined. If we read this PDF the way DocuChat did, will the LLM receive the table? Ask the class.

- Take two or three guesses. Then let's check. DocuChat's loader used the pypdf library underneath, so we use pypdf directly and print exactly what the LLM would receive.

## [S16] Step 3 · Parse
<!-- Data Ingestion (Colab).html · 252 words -->

Step 3 · Parse

Load the PDF With DocuChat's Code

COLAB CELL · INSTALL FIRST

%pip install langchain-community pypdf

We reuse the loading code from our DocuChat application

Colab notebooknewchangedRunDone

1from langchain_community.document_loaders import PyPDFLoader

2

3file_path = "./attention_all_you_need.pdfdata/nxtflux-it-kb/01-pdf-parsing/NXF-ITSM-003_IT_Service_Catalogue_and_SLA_Matrix.pdf"

4loader = PyPDFLoader(file_path)

5doc = loader.load()

6print(doc[0].page_content)

This is the loading code from our DocuChat application

We change only the path, to NxtFlux's IT Service Catalogue

We print the first page, exactly what the LLM would receive

- We reuse the loading code from our DocuChat application. Before any import, we install its packages in a cell with %pip install langchain-community pypdf.

- In the notebook, the Parse cells are where we try different PDF readers. This is the code we used in our DocuChat application to load a PDF. PyPDFLoader reads a PDF with the pypdf library and returns one Document per page. So in our comparison, we call this reader pypdf.

- We change only the path, to NxtFlux's IT Service Catalogue, the file with the priority matrix.

- doc[0] is the first page, and page_content is its text. We print it, exactly what the LLM would receive. Run the cell, and let's look at what we get.

Official docsLangChain docs · PDF document loaders
CopyOur DocuChat code, which uses PyPDFLoader from this list

ChangeOnly file_path, to the IT Service Catalogue path

NoteLangChain lists PyPDFLoader under the unmaintained langchain-community package, one more reason we move to Docling

## [S17] Step 3 · Parse
<!-- Data Ingestion (Colab).html · 198 words -->

Step 3 · Parse

What pypdf Returns

THE PAGE

WHAT pypdf RETURNS

Urgency

High: work stopped, no

workaround

Medium: work degraded,

workaround exists

Low: inconvenience

Impact

High: whole site, a business-critical service or

50+ users

P1

P2

P3

Medium: a department or 5 to 49 users

P2

P3

P4

Low: one user

P3

P4

P4

?

The table became a list

Nothing says which P2 belongs to which row and column

We need a reader that understands the page layout, not only the words

- Here is the Incident Priority Matrix part of the output, from a real run. pypdf reads the words in the order they are stored in the file. The table became a list. Urgency, the three urgency labels, Impact, then each impact label followed by three P-codes.

- Ask the class, which P2 is for high impact and medium urgency? Nothing in the text says which P2 belongs to which row and column. The LLM receives the same list, so it cannot read the table either.

- So pypdf keeps the words but loses the layout. We need a reader that understands the page layout, not only the words. First, let's check NxtFlux's other files.

## [S18] Step 3 · Parse
<!-- Data Ingestion (Colab).html · 270 words · code -->

Step 3 · Parse

The Same Reader on Other Files

IT SECURITY POLICY · PAGES 6 AND 7

pypdf text

```
Intune;
screen lock after 5 minutes of inactivity;
Microsoft Defender for Endpoint running and up to date;
NXTFLUX
IT Security Policy | NXF-ITSEC-001 | Version 3.0
CONFIDENTIAL - INTERNAL USE ONLY. Printed copies are uncontrolled.
Page 6 of 10
operating system security updates installed within 14 days of release, and critical updates within 72
hours;
```

SCANNED ACCESS REQUEST FORM

''

PHOTO AND SCREENSHOTS

pypdf.errors.PdfStreamError:
Stream has ended unexpectedly

The page footer lands in the middle of a list

A scanned form gives empty text

A photo is not a PDF, so pypdf cannot open it

- The same reader fails on NxtFlux's other files too. In the IT Security Policy, the Section 8.1 list runs from page 6 to page 7. The footer is stored at the end of each page, and pypdf keeps that order, so NXTFLUX, the document line, CONFIDENTIAL and Page 6 of 10 land in the middle of the list, between Defender and the security updates item. The LLM would read the footer as part of the list.

- The scanned access request form gives an empty string. A scan is a picture of the page, so there is no text inside the file for pypdf to read.

- The photo and the screenshots are image files, not PDFs. pypdf reads only PDFs, so it cannot open them. This is the real error we get when we pass the Wi-Fi photo to PdfReader. So we need a reader that understands the page layout, not only the words.

## [S19] Step 3 · Parse
<!-- Data Ingestion (Colab).html · 184 words -->

Step 3 · Parse

What Is Parsing?

HeadingHeadingTableTableHeaderPage number

ParsingTurning a file into text where headings stay headings and tables keep their rows and columns
The tool that does it is a parser

A page has a layout

It has headings

It has tables, with rows and columns

It has a page header and footer

Parsing turns a file into text that keeps this layout

- We need a reader that understands the page layout. A page has a layout. Here is the first page of the IT Service Catalogue.

- It has headings, like the title and 2. Incident Priority Matrix.

- It has tables, with rows and columns. The priority matrix is one of them.

- It has a page header at the top and a page number at the bottom. On every page of the Security Policy there is also a footer.

- Parsing means turning a file into text that keeps this layout. Headings stay headings, and tables keep their rows and columns. The tool that does it is a parser. Python has several PDF parsers. Let's compare four of them on the same page.

## [S20] Step 3 · Parse
<!-- Data Ingestion (Colab).html · 187 words -->

Step 3 · Parse

Four PDF Parsers

pypdf

Stored order

PyMuPDF

Stored order, built for speed

Unstructured

Labelled elements

Docling

AI models, returns Markdown

pypdf reads the text in the order it is stored in the file

PyMuPDF works the same way, but it is built for speed

Unstructured splits the page into labelled elements, like Title and ListItem

Docling uses AI models, and returns Markdown, plain text that marks headings and tables

Let's add them to the notebook one at a time

- We compare four parsers on the same page of the IT Service Catalogue. pypdf, which we just used, reads the text in the order it is stored in the file.

- PyMuPDF has the same idea as pypdf, and it is built for speed.

- Unstructured splits the page into labelled elements, such as Title, NarrativeText and ListItem.

- Docling uses AI models to find headings, tables and reading order. It returns Markdown, plain text where # marks a heading and | separates table columns. We see more on this soon.

- We add them to the notebook one at a time, and print the matrix part from each one.

## [S21] Step 3 · Parse
<!-- Data Ingestion (Colab).html · 256 words -->

Step 3 · Parse

Add PyMuPDF

COLAB CELL · INSTALL FIRST

%pip install pymupdf

Let's put each parser in our own function that returns the page text

Colab notebooknewRunDone

1from langchain_community.document_loaders import PyPDFLoader

2import pymupdf

3

4file_path = "data/nxtflux-it-kb/01-pdf-parsing/NXF-ITSM-003_IT_Service_Catalogue_and_SLA_Matrix.pdf"

5

6

7def with_pypdf():

8 return PyPDFLoader(file_path).load()[0].page_content

9

10

11def with_pymupdf():

12 return pymupdf.open(file_path)[0].get_text()

Every parser reads the same page of the same file

We wrap the PyPDFLoader reading in our own function, with_pypdf()

PyMuPDF is imported as pymupdf

PyMuPDF's get_text() returns the text of the first page

- Let's put each parser in our own function that returns the page text. We will use PyMuPDF in this step, so first we install it in a cell with %pip install pymupdf.

- To run several parsers the same way, we put each one in a function that returns the page text. We write it in a new cell. The import and the file_path line from the earlier cell stay the same.

- with_pypdf() does the same PyPDFLoader reading as before, inside a function. It returns the text instead of printing it.

- PyMuPDF, which we installed at the start of this slide, is imported as pymupdf.

- with_pymupdf() opens the PDF with pymupdf.open() and returns get_text() of the first page.

Official docsPyMuPDF docs · Extract text from a PDF
Copydoc = pymupdf.open("a.pdf") and page.get_text()

ChangeOpen our file_path, take only the first page with [0], and return its text from with_pymupdf()

## [S22] Step 3 · Parse
<!-- Data Ingestion (Colab).html · 312 words · code -->

Step 3 · Parse

Compare Their Outputs

We add a loop that prints only the matrix part from each parser

Colab notebooknewRunDone

from langchain_community.document_loaders import PyPDFLoader

import pymupdf

file_path = "data/nxtflux-it-kb/01-pdf-parsing/NXF-ITSM-003_IT_Service_Catalogue_and_SLA_Matrix.pdf"

def with_pypdf():

return PyPDFLoader(file_path).load()[0].page_content

def with_pymupdf():

return pymupdf.open(file_path)[0].get_text()

for name, parse in [("pypdf", with_pypdf), ("PyMuPDF", with_pymupdf)]:

text = parse()

matrix = text[text.find("2. Incident Priority Matrix"):text.find("3. Service Level Targets")]

print(f"===== {name} =====")

print(matrix)

Cell output

```
===== pypdf =====
...
Impact
High: whole site, a business-critical service or
50+ users
P1
P2
P3
Medium: a department or 5 to 49 users
P2
P3
...===== PyMuPDF =====
...
Impact
High: whole site, a business-critical service or
50+ users
P1
P2
P3
Medium: a department or 5 to 49 users
P2
P3
...
```

pypdf and PyMuPDF return exactly the same list

The loop goes through pairs of a name and a function

parse holds one of our functions, so parse() runs that parser

Python's find() and slicing keep only the matrix part

It prints the parser's name, then its matrix part

- We add a loop that prints only the matrix part from each parser.

- Everything above stays the same. We add a loop at the bottom.

- The list holds pairs of a name and a function. The loop gives us each name and each parse function.

- parse() runs one parser and returns its text.

- text.find() returns where a heading starts. We cut out the text from the matrix heading to the next heading, so the outputs are easy to compare.

- We print the parser's name, then its matrix part. Run the cell.

- Here is the real output, shortened. pypdf and PyMuPDF return exactly the same list. Neither keeps the table.

Official docsPython docs · str.find()
Look atReturns the position of a word, or -1

## [S23] Step 3 · Parse
<!-- Data Ingestion (Colab).html · 348 words -->

Step 3 · Parse

Add Unstructured

COLAB CELL · INSTALL FIRST

%pip install "unstructured[pdf]"

Next, we add Unstructured, which labels each part of the page

Colab notebooknewRunDone

from langchain_community.document_loaders import PyPDFLoader

import pymupdf

from unstructured.partition.pdf import partition_pdf

file_path = "data/nxtflux-it-kb/01-pdf-parsing/NXF-ITSM-003_IT_Service_Catalogue_and_SLA_Matrix.pdf"

def with_pypdf():

return PyPDFLoader(file_path).load()[0].page_content

def with_pymupdf():

return pymupdf.open(file_path)[0].get_text()

def with_unstructured():

elements = partition_pdf(filename=file_path, strategy="fast")

return "\n".join(f"[{element.category}] {element.text}" for element in elements

if element.metadata.page_number == 1)

for name, parse in [("pypdf", with_pypdf), ("PyMuPDF", with_pymupdf)]:

text = parse()

matrix = text[text.find("2. Incident Priority Matrix"):text.find("3. Service Level Targets")]

print(f"===== {name} =====")

print(matrix)

Unstructured's own function, partition_pdf(), reads the PDF

strategy="fast" reads the text stored in the PDF, and returns a list of elements, each with a label

Each line starts with the element's label, element.category

- Next, we add Unstructured, which labels each part of the page. First, we install it in a cell with %pip install "unstructured[pdf]". Our PDF has stored text, so we pass strategy="fast" to read that text directly, with no other programs. Without it, Unstructured may switch to OCR, which needs poppler and Tesseract installed on the computer.

- The earlier cells stay the same.

- Unstructured reads a PDF with partition_pdf, so we import it.

- with_unstructured() calls partition_pdf(filename=file_path, strategy="fast"). It returns a list of elements. element.category is the label Unstructured gave each one, such as Title or NarrativeText.

- We join the elements into one text. Each line starts with its label in brackets, and we keep only the elements on page 1, so it matches the other two parsers. The return line is long, so it continues on the next line inside the brackets.

Official docsUnstructured docs · partition_pdf
Copyelements = partition_pdf("example-docs/pdf/copy-protected.pdf", strategy="fast"), the docs recommend "fast" for PDFs with extractable text

ChangePass filename=file_path with strategy="fast", keep the elements of page 1, and join each element's category and text

## [S24] Step 3 · Parse
<!-- Data Ingestion (Colab).html · 392 words · code -->

Step 3 · Parse

Time Each Parser

Unstructured is much slower, so we also time each parser

Colab notebooknewchangedRunDone

import time

from langchain_community.document_loaders import PyPDFLoader

import pymupdf

from unstructured.partition.pdf import partition_pdf

file_path = "data/nxtflux-it-kb/01-pdf-parsing/NXF-ITSM-003_IT_Service_Catalogue_and_SLA_Matrix.pdf"

def with_pypdf():

return PyPDFLoader(file_path).load()[0].page_content

def with_pymupdf():

return pymupdf.open(file_path)[0].get_text()

def with_unstructured():

elements = partition_pdf(filename=file_path, strategy="fast")

return "\n".join(f"[{element.category}] {element.text}" for element in elements

if element.metadata.page_number == 1)

for name, parse in [("pypdf", with_pypdf), ("PyMuPDF", with_pymupdf),

("Unstructured", with_unstructured)]:

start = time.time()

text = parse()

seconds = round(time.time() - start, 1)

matrix = text[text.find("2. Incident Priority Matrix"):text.find("3. Service Level Targets")]

print(f"===== {name} ({seconds} s) =====")

print(matrix)

Cell output

```
===== Unstructured (5.4 s) =====
...
[NarrativeText] High: work stopped, no workaround
[NarrativeText] Medium: work degraded, workaround exists
[Title] Low: inconvenience
[Title] High: whole site, a business-critical service or 50+ users
[Title] P1
[Title] P2
[Title] P3
[Title] Impact
[Title] Medium: a department or 5 to 49 users
[Title] P2
...
```

Every line has a label, but the cells are still a list

Unstructured joins the list

The time after the parser runs, minus the time before

time is built into Python, so there is nothing to install

The header now shows the seconds

- Unstructured is much slower, so we also time each parser.

- Unstructured is much slower than the first two, so we also time each parser. First, we add Unstructured to the list. The line is long, so it continues inside the brackets.

- start is the time before the parser runs. time.time() returns the current time in seconds. seconds is the time after, minus start, rounded to one decimal place.

- To measure time, Python's built-in time module has time.time(), so there is nothing to install. We import it at the top.

- The header now prints the seconds next to the parser's name. Run the cell.

- Here is the Unstructured part of the real output. It labels every line, but the cells are still a list, and it calls the P-codes Title. In our TR doc run it took 5.4 seconds. The time changes from computer to computer, so your number can be different.

Official docsPython docs · time.time()
Look atReturns the current time in seconds

## [S25] Step 3 · Parse
<!-- Data Ingestion (Colab).html · 705 words · code -->

Step 3 · Parse

Add Docling

COLAB CELL · INSTALL FIRST

%pip install "langchain-docling[local]"

Last, we add Docling, which uses AI models to read the layout

Colab notebooknewchangedRunDone

import time

from langchain_community.document_loaders import PyPDFLoader

import pymupdf

from unstructured.partition.pdf import partition_pdf

from langchain_docling import DoclingLoader

from langchain_docling.loader import ExportType

file_path = "data/nxtflux-it-kb/01-pdf-parsing/NXF-ITSM-003_IT_Service_Catalogue_and_SLA_Matrix.pdf"

def with_pypdf():

return PyPDFLoader(file_path).load()[0].page_content

def with_pymupdf():

return pymupdf.open(file_path)[0].get_text()

def with_unstructured():

elements = partition_pdf(filename=file_path, strategy="fast")

return "\n".join(f"[{element.category}] {element.text}" for element in elements

if element.metadata.page_number == 1)

def with_docling():

return DoclingLoader(file_path=file_path, export_type=ExportType.MARKDOWN).load()[0].page_content

for name, parse in [("pypdf", with_pypdf), ("PyMuPDF", with_pymupdf),

("Unstructured", with_unstructured), ("Docling", with_docling)]:

start = time.time()

text = parse()

seconds = round(time.time() - start, 1)

matrix = text[text.find("2. Incident Priority Matrix"):text.find("3. Service Level Targets")]

print(f"===== {name} ({seconds} s) =====")

print(matrix)

Cell output

```
===== Docling (36.4 s) =====
...
| | | Urgency - High: work stopped, no workaround | Urgency - Medium: work degraded, workaround exists | Urgency - Low: inconvenience |
|---|---|---|---|---|
| Impact | High: whole site, a business-critical service or 50+ users | P1 | P2 | P3 |
| | Medium: a department or 5 to 49 users | P2 | P3 | P4 |
| | Low: one user | P3 | P4 | P4 |
```

| | | Urgency · High
work stopped, no workaround | Urgency · Medium
work degraded, workaround exists | Urgency · Low
inconvenience

| Impact | High
whole site, a business-critical service or 50+ users | P1 | P2 | P3

| Medium
a department or 5 to 49 users | P2 | P3 | P4

| Low
one user | P3 | P4 | P4

Docling returns a Markdown table

Every P-code stays in its row and column

DoclingLoader comes from a separate package, like PyPDFLoader

ExportType, also from langchain-docling, chooses what the loader returns

It asks for the whole file as Markdown

Docling joins the comparison

- Last, we add Docling, which uses AI models to read the layout. First, we install langchain-docling, the package that connects Docling to LangChain, in a cell with %pip install "langchain-docling[local]". The local extra also installs Docling itself, with its AI models and an OCR engine, RapidOCR. The first run downloads the models, so it needs internet and takes a few minutes.

- Here are our parser cells so far, with the three parsers we already added.

- Docling itself has no LangChain code. The separate langchain-docling package, from the Docling team, gives us DoclingLoader, just as langchain-community gives us PyPDFLoader for pypdf. We import it.

- By default, DoclingLoader also splits the text into chunks. ExportType lets us choose. So we import it too.

- with_docling() loads the file with export_type=ExportType.MARKDOWN, which returns the whole file as one Markdown text. load() returns a list of LangChain Documents, and page_content is the text of the first one.

- We add Docling to the loop list. The loop body stays the same. Run the cell.

- Here is the Docling part of the real output. Docling returns a Markdown table. Every P-code is in its row and column.

- Here is the same Markdown shown as a table. High impact and medium urgency is P2, and the LLM can now read that.

Official docsLangChain docs · Docling loader
Copyloader = DoclingLoader(file_path=FILE_PATH) and docs = loader.load()

ChangeUse our file_path, add export_type=ExportType.MARKDOWN (import ExportType from langchain_docling.loader), and return [0].page_content

NoteThe setup line on that page, pip install -qU langchain-docling, now installs only the client for a Docling server. With only that, our code fails with ImportError, the docling-parse package is required to parse PDF files. To parse files on our laptop, we use pip install "langchain-docling[local]", as the langchain-docling README says

Official docslangchain-docling README · Installation (Docling team)
Look atThe plain install is a lightweight client for a Docling server, and to convert documents locally, install the local extra, pip install "langchain-docling[local]"

Official docslangchain-docling pyproject.toml · where [local] is defined
Look atlocal = ["docling-slim[standard]~=2.103"], which adds the PDF parser, the AI models, RapidOCR and PyTorch

Official docslangchain-docling v3.0.0 release notes
Look atReleased 2026-08-14, the breaking change that made the plain install a server client, which is why the LangChain page still shows the older command

## [S26] Step 3 · Parse
<!-- Data Ingestion (Colab).html · 295 words -->

Step 3 · Parse

OCR and the Scorecard

OCROptical Character Recognition
Reading the letters from a picture

PARSERONE PAGEPRIORITY MATRIXSCANNED FORM

pypdf0.0 sList of words'' (empty)

PyMuPDF0.0 sList of words'' (empty)

Unstructured5.4 sLabelled lines, still a listError, unless Tesseract OCR is installed

Docling36.4 sMarkdown tableRead with OCR, no extra setup

A scanned page is a picture of text, so there is no text inside the file

Reading the letters from a picture is called OCR

We also ran the scanned access request form through each parser

PyMuPDF gives the same result as pypdf

Unstructured needs Tesseract, a separate OCR program

Docling is the slowest, but it reads the table and the scan

Docling is the only parser that handles both

- One more test. A scanned page is a picture of text, so there is no text inside the file. That is why pypdf returned an empty string.

- Reading the letters from a picture is called OCR, Optical Character Recognition.

- We also ran the scanned access request form through each parser. pypdf is fast, gives a list of words for the matrix, and an empty string for the form.

- PyMuPDF gives the same result as pypdf.

- Unstructured labels the lines, but the matrix is still a list. For the scanned form it raised an error, because it needs the Tesseract OCR program installed on the computer separately. We ran it, and got TesseractNotFoundError.

- Docling took 36.4 seconds in the TR doc's run, and that includes loading its models. It returns a Markdown table, and it reads the form with OCR, with no extra setup. Times change from computer to computer.

- So Docling is the only parser here that handles both the table and the scan. Let's see what Docling is.

## [S27] Step 3 · Parse
<!-- Data Ingestion (Colab).html · 265 words -->

Step 3 · Parse

What Is Docling?

## 2. Incident Priority Matrix

The Service Desk sets the priority ...

| Impact | High: ... | P1 | P2 | P3 |
| | Medium: ...| P2 | P3 | P4 |
| | Low: ... | P3 | P4 | P4 |

Open source · built by IBM Research · hosted by LF AI & Data

Layout model
Finds headings, lists, tables, headers, footers

Table model
Works out rows and columns

OCR engine
Reads text from pictures

Docling looks at each page like an image and uses AI models

A layout model finds headings, paragraphs, lists, tables, headers and footers

A table model works out the rows and columns of each table

An OCR engine reads text from pages and images with no text inside

It returns Markdown, where # marks a heading and | separates table columns

- Docling is an open-source parser built by IBM Research and hosted by the LF AI and Data Foundation (docling-project.github.io/docling). It does not just read the stored text. It looks at each page like an image and uses AI models.

- A layout model finds headings, paragraphs, lists, tables, and page headers and footers. Here the boxes mark what it finds on the first page of the Service Catalogue.

- A table model works out the rows and columns of each table. That is how the P-codes stay in their cells.

- An OCR engine reads text from pages and images that have no text inside them, like the scanned forms, the photo and the screenshots.

- Docling returns the document as Markdown, plain text where # marks a heading and | separates table columns. LLMs read Markdown tables well, so the table keeps its meaning.

## [S28] Step 3 · Parse
<!-- Data Ingestion (Colab).html · 290 words -->

Step 3 · Parse

Why We Use Docling

Keep tables as tablesMarkdown tables

Drop page headers and footersLeft out by default

Read scans, photos and screenshotsOCR built in, installs with pip

Give LangChain Document objectsThrough langchain-docling

Ingestiononce per document

Employee queriesevery day

Docling keeps tables as Markdown tables

Page headers and footers are left out by default

OCR is built in and installs with pip

The langchain-docling package gives LangChain Documents through DoclingLoader

Docling is the slowest, but ingestion runs only when a document is added or updated

Docling is one of the strongest open-source choices for layout-aware document parsing in RAG pipelines

- Let's check Docling against what we need for NxtFlux. We need tables kept as tables. Docling returns Markdown tables.

- We need page headers and footers dropped, so they do not land inside a list. Docling leaves them out of the Markdown by default.

- We need scans, photos and screenshots read. OCR is built into Docling and installs with pip, with no separate program. Docling downloads its models on the first run, so that run needs internet.

- We need LangChain Document objects, because the next steps, chunking and embedding, work with Documents. DoclingLoader gives us those.

- Docling is the slowest of the parsers. That is fine here, because ingestion runs once for each document, not on every employee query.

- Docling is one of the strongest open-source choices for layout-aware document parsing in RAG pipelines. Layout-aware means it reads the page layout, so headings, lists and tables stay in place. It is free, MIT-licensed, built by IBM Research and hosted by the LF AI and Data Foundation, and its GitHub repository has about 70 thousand stars (github.com/docling-project/docling).

## [S29] Step 3 · Parse
<!-- Data Ingestion (Colab).html · 322 words -->

Step 3 · Parse

Parse the Files

In a new cell, we write our own function that parses the files with Docling

Colab notebooknewRunDone

1from pathlib import Path

2

3from langchain_docling import DoclingLoader

4from langchain_docling.loader import ExportType

5

6DATA_DIR = Path("data/nxtflux-it-kb")

7

8

9def collect_files(folder):

10 return sorted(path for path in folder.rglob("*") if path.is_file())

11

12

13def parse_files(files):

14 loader = DoclingLoader(

15 file_path=paths[str(path) for path in files],

16 export_type=formatExportType.MARKDOWN,

17 )

18 return loader.load()

RESULTparse_files()

DoclingMarkdown

Documentpage_contentmetadata

Documentpage_contentmetadata

Documentpage_contentmetadata

Documentpage_contentmetadata

We use the same loader as in our parser comparison

The loader takes the files and an export format

These are the files to parse, as strings

It returns one Markdown text per file

LangChain's load() returns one Document per file

- In a new cell, we write our own function that parses the files with Docling.

- In a new cell, we parse the files that collect_files() returns. The code from Step 1 stays the same.

- We use the same DoclingLoader and ExportType as in our parser comparison, so we import them.

- parse_files() takes the list of files. It creates a DoclingLoader. The loader needs two things, the files to parse and the format to return.

- file_path takes the files as text paths. collect_files() gives Path objects, so we turn each one into a string with str(path).

- export_type=ExportType.MARKDOWN returns each file as one Markdown text. The default, ExportType.DOC_CHUNKS, would also split the text. We split it ourselves in the next session.

- loader.load() parses every file and returns one LangChain Document per file. Each Document has page_content, the Markdown, and metadata, which holds the file path as source.

Official docsLangChain docs · Docling loader
CopyThe DoclingLoader(file_path=FILE_PATH, export_type=EXPORT_TYPE) example, where FILE_PATH is a list

ChangePass our collected files as a list of strings, [str(path) for path in files], and set export_type=ExportType.MARKDOWN

## [S30] Step 3 · Parse
<!-- Data Ingestion (Colab).html · 315 words · code -->

Step 3 · Parse

Test the Parser

Let's test it on the IT Security Policy, where pypdf put the footer inside a list

Colab notebooknewRunDone

1documents = parse_files([DATA_DIR / "01-pdf-parsing/NXF-ITSEC-001_IT_Security_Policy_v3.0.pdf"])

2print(documents[0].page_content)

Cell output

```
## 8.1 Company Laptops
...
- screen lock after 5 minutes of inactivity;
- Microsoft Defender for Endpoint running and up to date;

- operating system security updates installed within 14 days of release, and critical updates within 72 hours;
```

pypdf

```
screen lock after 5 minutes of inactivity;
Microsoft Defender for Endpoint running and up to date;
NXTFLUX
IT Security Policy | NXF-ITSEC-001 | Version 3.0
CONFIDENTIAL - INTERNAL USE ONLY. Printed copies are uncontrolled.
Page 6 of 10
operating system security updates installed within 14 days of release, and critical updates within 72
```

Docling

```
- screen lock after 5 minutes of inactivity;
- Microsoft Defender for Endpoint running and up to date;

- operating system security updates installed within 14 days of release, and critical updates within 72 hours;
```

The list is complete, and no footer text appears inside it

Docling left out the page header and footer

Call our parse_files() on one file, then print its Markdown

- Let's test it on the IT Security Policy, where pypdf put the footer inside a list.

- We test parse_files() on the IT Security Policy, where pypdf put the page footer inside the Section 8.1 list. We change the test cell.

- Run the cell. Here is Section 8.1 from the real output. The list is complete, and no footer text appears inside it. Docling marks the heading with ## and each list item with -.

- Compare it with pypdf. pypdf put NXTFLUX, the document line, CONFIDENTIAL and Page 6 of 10 between two list items. Docling found that these lines are a page header and footer, and left them out. But what about the scanned form, where pypdf returned empty text?

## [S31] Step 3 · Parse
<!-- Data Ingestion (Colab).html · 173 words -->

Step 3 · Parse

Read the Scanned Form

documents = parse_files([DATA_DIR / "02-ocr/NXF-FRM-102_Access_Request_Rahul_Verma_scan.pdf"])
print(documents[0].page_content)

Cell output

...

## Access Request: Confidential and Restricted Data

...

Fuil name

Rahul Verma

...

Employee ID NXF-05310

...

Line manager - name Neh Kpor

...

- [x] Read only

- [x] Restricted

...

Date 2S/02/2026

Docling runs OCR by default, so we only change the file in the test cell

The handwritten form is readable

Docling even found the ticked boxes

- Docling runs OCR by default on any page or image without text, so parse_files() already handles the scans, the photo and the screenshots. We only change the file in the test cell, to the scanned access request form.

- Run the cell. Here are selected lines from the real output. The form is readable. The name, the employee ID and the manager's name all come out as text.

- Docling even found the ticked boxes. Read only and Restricted come out as - [x], a Markdown checkbox that is ticked. But look closely at the text. OCR makes mistakes.

## [S32] Step 3 · Parse
<!-- Data Ingestion (Colab).html · 242 words -->

Step 3 · Parse

OCR Errors

ON THE PAGE

OCR READFuil nameFull nameno safe pattern

ON THE PAGE

OCR READNeh KporNeha Kapoorno safe pattern

ON THE PAGE

OCR READ2S/02/202625/02/2026follows a pattern

ON THE PAGE

OCR READ十a stray characterfollows a pattern

OCR read Full name as Fuil name

Neha Kapoor became Neh Kpor

OCR often confuses 5 with S, and 0 with O

The VPN screenshot has a stray character under its title

Which of these mistakes could a regular expression fix?

Some mistakes follow a pattern, so regular expressions can fix them

- OCR reads letters from a picture, so it makes mistakes. On the form, the label says Full name. OCR read it as Fuil name.

- The line manager is Neha Kapoor, handwritten. OCR read Neh Kpor.

- The date 25/02/2026 came out as 2S/02/2026. OCR often confuses 5 with S, and 0 with O.

- The VPN error screenshot has a stray character, 十, on its own line under the title. OCR read the red warning icon as a character.

- Ask the class, which of these mistakes could a regular expression fix safely?

- A date holds only digits, so S and O inside a date are always mistakes. A line with no letters or digits, like 十, carries no meaning. Both follow a pattern, so regular expressions can fix them. Names have no safe pattern, so we leave them. Pattern fixes work only on predictable mistakes.

## [S33] Data Ingestion Pipeline
<!-- Data Ingestion (Colab).html · 41 words -->

Data Ingestion Pipeline

Clean

Data Ingestion Pipeline

Data Sources

Load

Parse

Clean

Extract Metadata

Parse is done, so next we build the clean step

- Docling reads every file, but OCR makes mistakes. Let's clean the mistakes that follow a pattern.

## [S34] Step 4 · Clean
<!-- Data Ingestion (Colab).html · 395 words -->

Step 4 · Clean

Fix OCR Errors in Dates

We write our own functions that fix only safe patterns, starting with dates

Colab notebooknewRunDone

from pathlib import Path

import re

from langchain_docling import DoclingLoader

from langchain_docling.loader import ExportType

DATA_DIR = Path("data/nxtflux-it-kb")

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

text = re.sub(patternr"\b[\dSO]{2}/[\dSO]{2}/[\dSO]{4}\b", functionfix_ocr_date, text)

return text

RESULTclean_text()

Date 2S5/02/2026

[\dSO]{2}/[\dSO]{2}/[\dSO]{4}

print(clean_text("Date 2S/02/2026"))Date 25/02/2026

Python's built-in re finds text that follows a pattern

re.sub(), from Python's re, replaces every match

The pattern finds DD/MM/YYYY dates, allowing S and O for digits

Each date found is sent to our function, fix_ocr_date()

Swaps S for 5 and O for 0

- We write our own functions that fix only safe patterns, starting with dates.

- We fix only patterns that are safe to fix. The first one is dates with S or O in place of 5 or 0. The earlier cells stay the same.

- To find text that follows a pattern, Python's built-in re module, regular expressions, has re.sub() and re.search(). We add import re at the top.

- clean_text() takes the text. re.sub() takes a pattern, a function and the text. It finds every match of the pattern, and replaces each one with what the function returns.

- The pattern finds DD/MM/YYYY dates. [\dSO] means a digit, S or O. {2} means two of them, and \b marks the edge of a word. So 2S/02/2026 matches, because S is allowed where a digit should be.

- Each date it finds is sent to fix_ocr_date.

- fix_ocr_date() gets the match. match.group() is the date text. It swaps S for 5 and O for 0, so 2S becomes 25.

- clean_text() returns the text. In a new test cell, we write print(clean_text("Date 2S/02/2026")), and run the cell. The real output is Date 25/02/2026.

Official docsPython docs · re.sub()
Look atThe replacement can be a function, like our fix_ocr_date()

## [S35] Step 4 · Clean
<!-- Data Ingestion (Colab).html · 405 words -->

Step 4 · Clean

Remove Noise Lines

Next, we remove lines with no letters, digits or table bars, like 十

Colab notebooknewchangedRunDone

from pathlib import Path

import re

from langchain_docling import DoclingLoader

from langchain_docling.loader import ExportType

DATA_DIR = Path("data/nxtflux-it-kb")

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

RESULTclean_text()

十

|---|---|

Date 2S25/02/2026

print(clean_text("十\n|---|---|\nDate 2S/02/2026"))|---|---|
Date 25/02/2026

Python's splitlines() splits the text into lines

re.search() keeps letters, digits and |

Empty lines stay, because Markdown uses them between paragraphs

Python's join() puts the lines back into one text

- Next, we remove lines with no letters, digits or table bars, like 十.

- The second pattern is lines with no letters, digits or table bars, like the stray character at the top of the VPN screenshot's text. We add two lines to clean_text().

- text.splitlines() splits the text into lines. The list comprehension goes through them one by one. The line is long, so it continues inside the brackets.

- re.search(r"[A-Za-z0-9|]", line) looks for a letter, a digit or a table bar. A line is kept only if it has one. We keep the bar because Docling's Markdown tables have a line like |---|---| with no letters or digits.

- not line.strip() is true for an empty line. Empty lines stay, because Markdown uses them between paragraphs.

- "\n".join(lines) puts the kept lines back into one text, so we change the return line.

- In a new test cell, we write three lines of text and run the cell. In the real output, the 十 line is gone, the table line stays, and the date is fixed. Neh Kpor has no safe pattern, so we leave it. Pattern fixes work only on predictable mistakes.

Official docsPython docs · str.splitlines()
Look atSplits the text into a list of lines

Official docsPython docs · re.search()
Look atFinds a pattern anywhere in the line

## [S36] Data Ingestion Pipeline
<!-- Data Ingestion (Colab).html · 40 words -->

Data Ingestion Pipeline

Extract Metadata

Data Ingestion Pipeline

Data Sources

Load

Parse

Clean

Extract Metadata

Clean is done, so next we extract metadata

- The text is clean. But the copilot still cannot tell the documents apart. Let's fix that.

## [S37] Step 5 · Extract Metadata
<!-- Data Ingestion (Colab).html · 187 words -->

Step 5 · Extract Metadata

Which Document Is This?

IT SECURITY POLICY · VERSION 2.0Change your password every 90 dayswhich version?

IT SECURITY POLICY · VERSION 3.0The 90-day expiry was removedwhich version?

RESTRICTED DOCUMENTNot for every employeewho may see it?

MetadataDetails about a document, kept alongside its text
doc_idversionaccess_level

An old and a new version look alike

So we need each document's version

Some documents are not for every employee, so we need each document's access level

Details about a document, kept alongside its text, are called metadata

- In the last session, we saw two needs that depend on which document a chunk came from. The first one. Version 2.0 of the IT Security Policy said to change passwords every 90 days. Version 3.0 removed that requirement. The two texts look alike.

- So we need each document's version. Then the copilot can prefer the newest one.

- The second need. Each employee may see only some documents. So we need each document's access level.

- Details about a document, kept alongside its text, are called metadata. We extract three, doc_id, version and access_level.

## [S38] Step 5 · Extract Metadata
<!-- Data Ingestion (Colab).html · 212 words -->

Step 5 · Extract Metadata

Metadata Sources

NXF-ITSEC-001_IT_Security_Policy_v3.0.pdf

Document IDThe file name

VersionCover-page table

Access levelCover page, as Classification

The Service Catalogue has its ID only in the page header, which Docling dropped

"If a document is not labelled, treat it as Internal"

NxtFlux keeps these details in different places

The document ID starts the file name

Policies and standards print their version in the cover-page table

The access level is the Classification row

So the file name is the reliable place for the ID

The IT Security Policy says that no label means Internal, so Internal is our default

- NxtFlux keeps these details in different places. Here is the cover page of the IT Security Policy, as a table.

- The document ID starts the file name, like NXF-ITSEC-001.

- Policies and standards print their version in the cover-page table. Version 3.0.

- The access level is the Classification row. Internal.

- The Service Catalogue printed its ID only in the page header, which Docling dropped. So the file name is the reliable place for the ID.

- NxtFlux's IT Security Policy says, if a document is not labelled, treat it as Internal. That is our default. Let's write the code, starting with the ID.

## [S39] Step 5 · Extract Metadata
<!-- Data Ingestion (Colab).html · 411 words · code -->

Step 5 · Extract Metadata

Read the Document ID

We write our own function, extract_metadata(), starting with the ID

Colab notebooknewRunDone

from pathlib import Path

import re

from langchain_docling import DoclingLoader

from langchain_docling.loader import ExportType

DATA_DIR = Path("data/nxtflux-it-kb")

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

doc_id = re.match(patternr"NXF-[A-Z-]+\d+|CR-\d{4}-\d{4}", path.name)

return {

"doc_id": doc_id.group() if doc_id else path.stem,

}

RESULTpath.name

NXF-ITSEC-001_IT_Security_Policy_v3.0.pdf

CR-2026-0142_Firewall_Change_Request...

screenshot_vpn_error_809.png

Cell output

```
{'doc_id': 'NXF-ITSEC-001'}
{'doc_id': 'screenshot_vpn_error_809'}
```

Our function takes the file's path and its text

re.match() checks the start of the file name

It matches an ID like NXF-ITSEC-001, or a change request ID

With no NxtFlux ID, we use the file name without its extension

- We write our own function, extract_metadata(), starting with the ID.

- We write extract_metadata() in a new cell. The code above it stays the same.

- extract_metadata() takes two things, the file's path and its text. We use the path for the ID now, and the text for the version and access level next.

- re.match() checks a pattern at the start of the text. Here the text is path.name, the file name.

- The pattern matches an NxtFlux ID, NXF, letters and dashes, then digits, like NXF-ITSEC-001. The | means or, so it also matches a change request ID like CR-2026-0142.

- We return a dictionary. If there is a match, doc_id.group() is the ID. If not, path.stem is the file name without its extension, used when a file has no NxtFlux ID.

- In a new test cell, we write two calls, the IT Security Policy and the VPN screenshot, with empty text. Run the cell. Here is the real output.

Official docsPython docs · re.match()
Look atMatches a pattern only at the start of the text

Official docsPython docs · PurePath.stem
Look atThe file name without its extension

## [S40] Step 5 · Extract Metadata
<!-- Data Ingestion (Colab).html · 441 words · code -->

Step 5 · Extract Metadata

Read the Version and Access Level

Next, we add two searches in the text and two new keys

Colab notebooknewRunDone

from pathlib import Path

import re

from langchain_docling import DoclingLoader

from langchain_docling.loader import ExportType

DATA_DIR = Path("data/nxtflux-it-kb")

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

doc_id = re.match(r"NXF-[A-Z-]+\d+|CR-\d{4}-\d{4}", path.name)

version = re.search(r"Version:?\s*\|?\s*([\d.]+)", text)

level = re.search(r"Classification:?\s*\|?\s*(Public|Internal|Confidential|Restricted)", text)

return {

"doc_id": doc_id.group() if doc_id else path.stem,

"version": version.group(1) if version else None,

"access_level": level.group(1).lower() if level else "internal",

}

Cell output

```
{'doc_id': 'NXF-ITSEC-001', 'version': '3.0', 'access_level': 'internal'}
{'doc_id': 'screenshot_vpn_error_809', 'version': None, 'access_level': 'internal'}
```

It finds Version and its number, in plain text or a table cell

It finds one of the four access levels after Classification

group(1), a match method, is the part in brackets, the number

We store the level in lower case, or internal when there is no label

- Next, we add two searches in the text and two new keys.

- Next, the version and the access level. They are in the text, so we add two searches and two keys.

- re.search() looks anywhere in the text. The pattern finds Version, an optional colon, spaces and an optional | from a Markdown table cell, then the number. The brackets mark the part we want to keep.

- The second search finds Classification, then one of the four access levels.

- version.group(1) is the part inside the brackets, the number like 3.0. If there is no version, we store None.

- level.group(1).lower() gives the access level in lower case. If there is no label, we use internal, the policy's default.

- We test with cover-page text written like Docling's Markdown table, and a screenshot. Run the cell. The policy gets version 3.0 and internal. The screenshot has no version or label, so it gets None and the default internal.

Official docsPython docs · re.search()
Look atgroup(1) returns the part inside the brackets

## [S41] Join All the Steps
<!-- Data Ingestion (Colab).html · 433 words -->

Join All the Steps

Join the Steps With ingest()

We write our own function, ingest(), that joins all the steps

Colab notebooknewRunDone

from pathlib import Path

import re

from langchain_docling import DoclingLoader

from langchain_docling.loader import ExportType

DATA_DIR = Path("data/nxtflux-it-kb")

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

doc_id = re.match(r"NXF-[A-Z-]+\d+|CR-\d{4}-\d{4}", path.name)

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

RESULTingest()

Load

Parse

Clean

Metadata

Documents

It calls our collect_files() and parse_files()

source is the file path that DoclingLoader stores

Our clean_text() cleans each document's text

Python's update() adds our metadata next to source

It returns one Document per file, with clean text and metadata

- We write our own function, ingest(), that joins all the steps.

- ingest() joins all the steps, load, parse, clean and extract metadata. We write it in a new cell.

- collect_files() lists the files, and parse_files() reads them all with Docling. documents is the list of LangChain Documents, one per file.

- For each document, document.metadata["source"] is the file path that DoclingLoader stores. We turn it into a Path, because extract_metadata() reads path.name and path.stem.

- clean_text() fixes the OCR mistakes that follow a pattern, and we store the clean text back in page_content.

- extract_metadata() reads the ID, version and access level from the path and the clean text. metadata.update() adds them next to source.

- We return the documents. Each one now has clean text and metadata.

Official docsLangChain reference · Document
CopyNothing to copy, this page shows that a Document has page_content and a metadata dict

ChangeWe set page_content to the cleaned text and add our fields with metadata.update(...)

## [S42] Join All the Steps
<!-- Data Ingestion (Colab).html · 261 words · code -->

Join All the Steps

Run It on Every File

Colab · test cell

```
for document in ingest(DATA_DIR): print(document.metadata)Test lines deleted
```

| FILE | doc_id | version | access_level

| NXF-IT-STD-002_Hardware_and_Sof... | NXF-IT-STD-002 | 2.1 | internal

| NXF-ITSEC-001_IT_Security_Polic... | NXF-ITSEC-001 | 3.0 | internal

| NXF-ITSM-003_IT_Service_Catalog... | NXF-ITSM-003 | None | internal

| CR-2026-0142_Firewall_Change_Re... | CR-2026-0142 | None | internal

| IMG_20260216_WiFi_notice_photo.jpg | IMG_20260216_WiFi_notice_photo | None | internal

| NXF-FRM-101_Hardware_Request_Pr... | NXF-FRM-101 | None | internal

| NXF-FRM-102_Access_Request_Rahu... | NXF-FRM-102 | None | internal

| NXF-FRM-103_Equipment_Return_Da... | NXF-FRM-103 | None | internal

| screenshot_bitlocker_recovery.png | screenshot_bitlocker_recovery | None | internal

| screenshot_outlook_disconnected... | screenshot_outlook_disconnected | None | internal

| screenshot_vpn_error_809.png | screenshot_vpn_error_809 | None | internal

We call our ingest() on the whole folder and print each document's metadata

Every file is now a Document, with its doc_id, version and access level

- We add two test lines in a new cell. They call our own function, ingest(), on the whole folder, and print the metadata of each document it returns. Run the cell. In our test run on a laptop without a graphics card, this took about two minutes for all eleven files. On Colab, the time depends on the runtime.

- Here is the real output, shown as a table. Each row is one Document. The IT Security Policy and the Hardware and Software Standards have a version on their cover, 3.0 and 2.1. The Service Catalogue prints its version only in the page header, which Docling drops, so it gets None, like the forms, the photo and the screenshots. Every file has the default access level, internal.

## [S43] Join All the Steps
<!-- Data Ingestion (Colab).html · 213 words -->

Join All the Steps

How the Data Ingestion Pipeline Works

collect_files()Lists every file

parse_files()Docling, Markdown

OCRScans and images

clean_text()Fixes OCR patterns

extract_metadata()ID, version, access

ingest()One Document per file

doc_idversionaccess_levelsource

Load · our collect_files() lists every file in the folder

Parse · our parse_files() reads each file with Docling into Markdown

Parse · Docling runs OCR on scans and images

Clean · our clean_text() fixes OCR mistakes that follow a pattern

Extract metadata · our extract_metadata() adds the ID, version and level

Our ingest() runs all of these and returns one Document per file

Every NxtFlux file is now clean text with metadata

- Let's walk through the whole data ingestion pipeline. collect_files() lists every file in the folder.

- parse_files() reads each file with Docling into Markdown that keeps headings and tables, without page headers and footers.

- Docling runs OCR on scans and images, so the forms, the photo and the screenshots become text too.

- clean_text() fixes OCR mistakes that follow a pattern, dates with S or O, and lines with no letters, digits or table bars.

- extract_metadata() adds the document ID, version and access level.

- ingest() runs all of these and returns one LangChain Document per file.

- Every NxtFlux file is now clean text with metadata, ready for chunking in the next session.

## [S44] Recap Games
<!-- Data Ingestion (Colab).html · 163 words -->

Game Time

Recap What We Learned

INGESTION CROSSWORD
DOCUMENTOVCMEFLERGLOBINGESTSONAITGPYPDFLOADERAANROCRTSSACLEANEAMARKDOWN

Recap Games

this session13 terms5 steps

The crossword recaps every term
Run the Pipeline recaps every step

Play the crosswordRun the pipeline

- Let's recap everything we learned with two games. Both open full screen inside the deck. Start with the crossword. It has thirteen terms from this session, from PyPDFLoader to metadata. Click a square or a clue and type. Check word marks wrong letters in red, and each solved word fills with its own colour.

- Then Run the Pipeline. There are five stations, one for each step of the data ingestion pipeline. Data sources, tap the files that must not be in the folder. Load, tap what collect_files() returns. Parse, try each parser on our two files. Clean, predict what clean_text() does to each OCR line. Extract metadata, pick doc_id, version and access_level. Ask one learner to drive while the class calls out answers. Back to slides with the button or Esc.

## [S45] Summary
<!-- Data Ingestion (Colab).html · 215 words · code -->

Summary

What We Covered

Data Sources

11 files

Load

collect_files()

Parse

Docling + OCR

Clean

clean_text()

Extract Metadata

doc_id, version, level

ONE DOCUMENT PER FILE · NXF-ITSEC-001_IT_Security_Policy_v3.0.pdf

```
## 8.1 Company Laptops
- screen lock after 5 minutes of inactivity;
```

doc_id NXF-ITSEC-001version 3.0access_level internal

We built the data ingestion pipeline, from the data source to the metadata

Every NxtFlux file is now one Document, with clean text and metadata

- In this session, we built the data ingestion pipeline for NxtFlux, step by step. The data source is the nxtflux-it-kb folder with eleven files. Load lists them with collect_files(). Parse reads them with Docling, which keeps tables as Markdown tables and runs OCR on scans and pictures. Clean fixes OCR mistakes that follow a pattern with clean_text(). Extract metadata adds the doc_id, version and access level.

- Every NxtFlux file is now one LangChain Document, with clean text and metadata. Here is the real one for the IT Security Policy: Section 8.1 as Markdown, with doc_id NXF-ITSEC-001, version 3.0 and access level internal. But each Document is a whole file. The IT Security Policy alone is ten pages, far more than we want to send to the LLM for one query. That is what the next session handles.

## [S46] Feedback
<!-- Data Ingestion (Colab).html · 37 words -->

Feedback

How was this session? Tell us

- Thank you for this session. Please share your feedback. Tell us what worked, and what we can make clearer before the next session, where we split the documents into chunks.

## [S47] - Thank learners for their time and close the session. (Closing frame, not part of the TR 
<!-- Data Ingestion (Colab).html · 17 words -->

- Thank learners for their time and close the session. (Closing frame, not part of the TR Doc.)
