# Learned rules

These rules were distilled from the user's remarks on unticked questions. Read them with `rules.md`
at the start of every run. They outrank `rules.md` where the two differ.

To add a rule:
- Write one line per rule, in the imperative.
- Make it general enough to apply to future sessions.
- Add a short example and the date.
- Do not paste the remark verbatim.

## From the RAG and Data Ingestion classroom quiz reviews (Dec 2026)

1. Never write "in this session"; state the fact directly. (e.g. "In this session's pipeline…" → "In a basic RAG ingestion pipeline…")
2. Never use the deck's product name for the running example. Say "a basic RAG (ingestion) pipeline" instead of "DocuChat's pipeline". Use "a friend", not "a teammate".
3. Ask concept questions with real learning value:
   - what X is (data ingestion, a parser, OCR, metadata, the load step);
   - the types of X (types of parsers);
   - X vs Y (pypdf vs Docling);
   - why X is needed.
   Never ask about the demo's file list, folder names, file counts or file types ("every file is a PDF").
4. Do not ask about helper-function plumbing (`rglob`, `is_file`, `sorted`, `collect_files`) as recall. When code is the point, show the complete function and ask what it does or returns.
5. True/False statements are complete and say where they apply ("In a RAG application, re-ranking …"), never a bare fragment.
6. In a fill-in-the-blank, the blank is the exact learning-outcome term ("\_\_\_\_\_\_\_ converts a scanned page into text" → OCR), never a side word.
7. Order and match items are self-contained: each item says what it is, so the student never has to recall a slide's wording. Order questions are used only for fixed pipelines.
8. Explain every named artefact in the stem:
   - "Table 3" is a results table in an indexed research paper;
   - "Attention Is All You Need" is a paper that was indexed;
   - the "Incident Priority Matrix" is an IT support document.
9. Scenario questions are always single-answer MCQs. The portal has no short-answer type.
10. Make keyword-style options explicit: "Keyword search across internal documents", not just "Keyword search".
11. Keep option lengths nearly equal; reviewers check whether the longest option is the key. Write all four options to the same template.
12. Show the default (base) question first, then its variants, in one pack.
13. Do not repeat the same input or fact twice in one stem.
14. Every question is a single-answer MCQ, whatever its format: fill in the blank offers the words as options, True/False has 2 options, statements have the 4 combinations. Never use multi-select (MORE_THAN_ONE_MULTIPLE_CHOICE). (Dec 2026)

## From the Data Ingestion review, round 1 (Dec 2026)

15. Name the domain in the stem when the concept belongs to it: "In a RAG data ingestion pipeline, …", "In a RAG application, …". (e.g. "What is parsing in a RAG data ingestion pipeline?")
16. Refer to pipeline stages as activities, not as "the X step": loading, document parsing, document cleaning, metadata extraction, splitting. (e.g. "document cleaning runs before document parsing", not "the clean step runs before the parse step")
17. Expand every abbreviation in each stem where it appears: "OCR (Optical Character Recognition)". The run's `expand_terms` list in quiz.json is enforced by the checker. A fill blank may still have the bare term as its key.
18. Never use the word "sub-folder"; say "a folder inside it", or avoid nesting details altogether.
19. No idioms or wordplay ("headings stay headings"). Say it explicitly: "keeps its headings, and keeps the rows and columns of its tables".
20. Each statement is a complete sentence that can be judged alone; never a fragment such as "unlike pypdf". Write "PyMuPDF keeps the rows and columns, while pypdf returns a list of words".
21. Any question that names a function from the deck's code (e.g. `ingest()`) shows that code, complete, in every variant, including True/False and statement items.
22. When a question is about a data structure the code produces (metadata, a Document), show a sample output in the stem.
23. "Why was X chosen" questions state the needs in the stem ("A RAG application must read PDFs with tables and scanned forms…"); never imply X is the universal choice for every project.
24. Scenarios say where things happen ("a new policy PDF is added to the document folder of a RAG application"), never a bare "is added".
25. No unusual symbols or glyphs (e.g. 十) in questions; describe the case in words or pick another case.
26. Constraint scenarios end with "Which X best fits these constraints?"
27. A metadata or extraction question asks the complete thing: "What is metadata extraction in a RAG data ingestion pipeline?", not a bare "What is metadata?"

## From the Data Ingestion review, round 2 (Dec 2026)

28. Define processes in standard technical terms, not plain-life wording: "Extracting text from images or scanned documents" (OCR), not "Reading the letters of text from a picture of a page"; "Extracting text and structured content from a document while preserving its original structure" (parsing), not "Turning a file into text…".
29. Say how the content is stored, precisely: "their text is stored as images rather than readable text", "contains text as an image"; never "has no text inside the file".
30. When a stage hands over to the next one, write the order in one clear clause: "loading collects the list of files before document parsing turns each file into text"; never a trailing "…that document parsing then reads".
31. Put exclusivity in the option: "Only once, when the document is added…", where the point of the question is that something happens just once.
32. Write scenario triggers as conditions: "If a new policy PDF is added to the document folder, when…", not a statement of fact.
33. Call OCR inside a tool an "OCR engine", never an "OCR program".
34. Keep code questions short and focused on one idea (3–5 lines), e.g. a two-line `clean_text()` with `.replace("O", "0")`. Don't reuse long helper code from the deck when a smaller snippet tests the same thing.
35. In "what should document cleaning do" scenarios, take distractors from the other pipeline stages (embedding it, splitting it into chunks, removing it) so that each one is plainly the wrong stage.

## From the Data Ingestion review, round 3 (Dec 2026)

36. Code questions start with a one- or two-sentence setup: the problem the code solves, with a concrete example ("the letter 'O' is mistakenly read instead of the number '0'"), then "a developer writes the following … code:", then the code, then the question ("What does the code print?").
37. A fix scenario can ask "Which of the following Python code snippets correctly fixes this …?", with four short one-line snippets as options. The distractors are near-misses of the key: arguments swapped, a pattern that is too broad, a wrong replacement value.

## From the Data Ingestion review, round 4 (Dec 2026)

38. When a stem names characters that look alike (letter O and digit 0, letter S and digit 5, l and 1), put each one in double quotes: the letter "O" for the number "0".
