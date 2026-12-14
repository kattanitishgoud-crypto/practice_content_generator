# Plan: Data Ingestion

Files: Data Ingestion (Colab).html  
Skipped sections (hook/recap/game/closing): S01, S02, S03, S04, S05, S44, S45, S46, S47  
Names kept out of the questions: DocuChat, NxtFlux, Colab, nxtflux-it-kb, Rahul, Priya, Neha, Daniel

## Classroom Quiz A: sections S06–S26

Topics: Why a data ingestion pipeline; The pipeline steps; Load; Parsing; Comparing parsers; OCR

5 base questions, 29 variants, **34 questions in total**.

| # | Learning outcome | Bloom | Source | Variants | Types |
|---|---|---|---|---|---|
| A1 | Describe the steps of a data ingestion pipeline, their order and the job of each | UNDERSTAND | S06–S09 | 6 | True/False (True), True/False (False), Statement-based (two), Fill in the blank, Match the following, Order the steps |
| A2 | Explain what the load step does and predict what collect_files() returns | APPLY | S11–S13 | 6 | True/False (True), True/False (False), Fill in the blank, Statement-based (two), Code: output/purpose, Code: find the bug |
| A3 | Explain what parsing is and why a basic PDF reader is not enough | UNDERSTAND | S15–S19 | 6 | Alternate MCQ, Scenario MCQ, True/False (True), True/False (False), Fill in the blank, Statement-based (two) |
| A4 | Compare pypdf, PyMuPDF, Unstructured and Docling by how they read a page | ANALYZE | S20–S26 | 6 | Scenario MCQ, Match the following, True/False (True), True/False (False), Fill in the blank, Statement-based (two) |
| A5 | Explain what OCR is and why scans, photos and screenshots need it | APPLY | S18, S26 | 5 | Scenario MCQ, True/False (True), True/False (False), Fill in the blank, Statement-based (two) |

Why the variant count differs by question:

- **A1**: Scenario MCQ: skipped: no situation where only this outcome decides the answer; Code: output/purpose: skipped: taught with diagrams, not code; multi: removed: no multi-select; every question is single-answer
- **A2**: Match the following: skipped: no four parallel items; multi: skipped: only one job (listing files)
- **A3**: Match the following: skipped: covered by the parser pack; All of the given options: skipped: fewer than 3 independent true claims
- **A4**: Order the steps: skipped: parsers have no fixed order; multi: removed: no multi-select; every question is single-answer
- **A5**: Match the following: skipped: one concept, no four pairs; Code: output/purpose: skipped: OCR is not taught through code; multi: removed: no multi-select; every question is single-answer

## Classroom Quiz B: sections S27–S43

Topics: How Docling works; Why Docling; Cleaning OCR mistakes; Metadata; Joining the steps with ingest()

5 base questions, 29 variants, **34 questions in total**.

| # | Learning outcome | Bloom | Source | Variants | Types |
|---|---|---|---|---|---|
| B1 | Explain how Docling reads a page with its layout model, table model and OCR engine | UNDERSTAND | S27 | 5 | Match the following, True/False (True), True/False (False), Fill in the blank, Statement-based (two) |
| B2 | Justify choosing Docling for ingestion even though it is the slowest parser | UNDERSTAND | S28–S30 | 6 | Scenario MCQ, All of the given options, True/False (True), True/False (False), Statement-based (two), Fill in the blank |
| B3 | Decide which OCR mistakes the clean step can fix safely with patterns | APPLY | S31–S35 | 6 | Scenario MCQ, True/False (True), True/False (False), Statement-based (two), Fill in the blank, Code: output/purpose |
| B4 | Explain what metadata is and why version and access level are extracted | APPLY | S37–S40 | 6 | Scenario MCQ, Match the following, True/False (True), True/False (False), Fill in the blank, Statement-based (two) |
| B5 | Trace how ingest() joins the steps and what each returned Document holds | APPLY | S41–S43 | 6 | Match the following, Code: output/purpose, True/False (True), True/False (False), Fill in the blank, Statement-based (two) |

Why the variant count differs by question:

- **B1**: Scenario MCQ: skipped: covered by the why-Docling pack; multi: removed: no multi-select; every question is single-answer
- **B2**: None of the given options: skipped: only one 'all' or 'none' per pack
- **B3**: Match the following: skipped: only two pattern types; multi: removed: no multi-select; every question is single-answer
- **B4**: Code: output/purpose: skipped: regex details are syntax recall; multi: removed: no multi-select; every question is single-answer
- **B5**: Order the steps: skipped: the step order is tested in Quiz A

**Total: 68 questions across both quizzes.**
