# Classroom Quiz Rulebook

Every rule here comes from a real review comment: about 600 comments in the review inputs tracker
(around 85 sheets), the reviews of the RAG and Data Ingestion classroom quizzes, the practice content
kit's lessons, and the 37-checkpoint rubric of the MCQ generator.

The goal is that a reviewer never has to write a comment on our questions. Reviewers ask questions
such as "did we mention this in the ppt?", "is option 2 also correct?" and "what is the outcome of
this question?". When a rule tells you to ask yourself such a question, answer it honestly before you
move on.

The ID next to a rule (`[V:code]`) means `cq.py check` enforces it mechanically. The other rules need
your judgement, and the self-review pass in SKILL.md, step 6, walks through them one by one.

Rules are grouped by how often reviewers raised them. The first groups caused most of the comments.

---

## A. Answer validity (the most frequent comments: ~110)

A1. **Exactly one option is defensible.** Read each wrong option on its own and ask: "Could a student
who understood the session argue this is also right?" If yes, rewrite it.
- Watch for synonyms of the key: "Temporary and permanent memory" vs "Short-term and long-term memory".
- Watch for broader terms that contain the key: "HTTP Request" also imports feeds.
- Watch for things that are true in some setups: "Stable Diffusion needs a paid subscription" is true on hosted platforms.
- Watch for things the tool can do indirectly: "a weather report" when an MCP tool could fetch weather.

A2. **The key is technically correct and matches the material's own claim.** Verify the key against
the source section, not against memory. The explanation must agree with it.
- Do not claim internals the material does not state, such as "the model always uses X".
- Do not use category errors: comparing a model with platforms, or calling an HTTP request a "tool".

A3. **A correct option exists, and it is the one that is marked.** Re-read CORRECT after any edit;
the validator checks the count `[V:correct-count]`.

A4. **One key, even when the stem touches several facts.** Name the exact thing asked, so that no second option becomes true. There is no multi-select (F5).

A5. **No opinion and no "it depends".** Debatable, predictive, news-style or "anything is possible"
questions are not allowed. Each question has one factual answer.

A6. **Statement and True/False claims are decidable from the material.** "Mistral AI provides
database storage" is undecidable, because it might. Each statement is clearly true or clearly false.

## B. Clarity of the stem (~115)

B1. **Understood on first read.** Use plain words, short sentences and one question. A student
should not spend time decoding the question. Prefer direct asks: "What is a parser in data
ingestion?" or "Why is OCR needed for scanned PDFs?".

B2. **Self-contained context.** Every name the stem relies on is explained in the stem.
- "Table 3" becomes "a results table named 'Table 3' in an indexed research paper".
- Name the domain when it matters: "In a RAG application, …".
- If the stem says "the given code", "the given table" or "the given workflow", show it `[V:given-missing]`.

B3. **Never refer to the source or the class.** The validator bans these phrases `[V:banned-phrase]`:
"in this session", "the session", "this session", "the slides", "slide", "the ppt", "reading
material", "transcript", "according to", "as discussed", "as mentioned", "in the material",
"in the text", "our paper", "the lesson".
- Never use the session title as a frame.
- Never open with the tool or workflow name ("In the n8n workflow…") when the question is about the concept.

B4. **No running-example product names and no personas.**
- Name the generic thing instead: "a basic RAG (ingestion) pipeline", not "DocuChat's pipeline".
- No names like "Mia" and no "teammate". If a person is needed, use "a friend".
- Do not frame the stem around a role ("A developer…").
- The plan's `avoid_terms` list holds the deck's product, persona and platform names, and the
  validator rejects them `[V:avoid-term]`.

B5. **No "you".** Use "we" or a neutral form `[V:you]`. Do not call learners "students" inside a question.

B6. **No unnecessary qualifiers or hints.**
- Leave out details that are not needed, such as "in a Colab notebook", "2 hrs" or "local".
- Do not tell the usage and then ask for it.
- Do not ask "which method" when the snippet has only one method.
- Never repeat the same information twice in a stem.

B7. **Specific, not vague.** Name the subject ("Stable Diffusion", not "AI"). Avoid an unclear "it",
"some", "these terms", "various", "things", "stuff" and "etc." `[V:vague]`.

B8. **Concise.** Keep a concept stem under about 35 words and a scenario stem under about 60.
Code, statements and match lists do not count toward this `[V:stem-long]`.

B9. **Grammar and spelling.** No typos, no doubled words, no missing articles and no stray spaces
before punctuation `[V:grammar]`. A wording fix in one item applies to every item with the same wording.

## C. Scope: only what was taught (~90)

C1. **Every fact tested appears in the source.** Before writing a question, note the section ids it
comes from (`source`). If a fact is not in those sections, do not test it. Do not pull in content
from earlier sessions.

C2. **Every word a student needs is taught.** This applies to the stem, every option including the
distractors, and the explanation. Do not use unknown jargon: "matte paintings", "encryption",
"cloud storage", "compiler", "SQL query", "adapters" and so on. Difficulty must come from thinking,
not from unfamiliar words.

C3. **Use the material's exact terms.** Write "emotion tags", not "emotional tags". Write "use cases"
when the material says use cases. Use the material's definition wording for definitions.
- Keep parameter and argument straight, and component and feature.

C4. **Skip hook, recap, agenda, game, feedback and closing sections.** Questions come from teaching
sections only.

C5. **Nothing volatile.** Leave out numbers that change (resolutions, step counts, sizes, head counts,
prices, "lifetime free") and market facts. Use the current year if a year is needed.

C6. **No sensitive framing.** Avoid legal, medical and named organisations. Use neutral,
student-relatable scenarios: exams, notes, college documents.

## D. Value of the question: learning outcome (~70)

D1. **One clear, valuable learning outcome per base question.** Write it as a verb plus a skill, for
example "Distinguish a text-layer parser from an OCR-based parser". If you cannot write it, the
question is vague, so rewrite it.

D2. **Concept over trivia.** Prefer these kinds of question:
- what X is;
- why X is needed;
- the types of X;
- the difference between X and Y;
- which X fits a situation;
- what happens when;
- the order of a pipeline.

Never ask about:
- file lists, folder names or file counts;
- import lines, pip or CLI commands;
- exact syntax recall;
- what a printed value looks like for its own sake;
- remembering sample data or model-name lists.

D3. **No analogy questions.** Analogies are teaching aids. Never test them, never put them in options
or blanks, and never use "acts like", "works like", "think of it as" or "is like a" `[V:analogy]`.
Use the technical term.

D4. **Unique outcomes and no duplicates.** No two base questions share an outcome. No two items, in
either quiz, test the same fact in the same way `[V:duplicate]`. Quiz B may revisit an idea from
Quiz A only in a new context.

D5. **Cover the session.** Spread the base questions over the main topics of each half. Do not pile
them onto one sub-topic, and do not skip a major taught concept.

## E. Options (~85)

E1. **Distractors are plausible, from the same category, and meaningful.**
- If the stem asks for an application, every option is an application.
- The best distractors are sibling concepts from the same session: other parsers, other pipeline steps, other memory types.
- No absurd or off-topic options ("a physical window in the computer", "React" in an audio question).
- No invented processes.

E2. **Equal length and detail.** The correct option must not be the longest or the most detailed.
Keep every option within about ±25% of the others' length `[V:length]`. Write the key first, then
give the distractors the same structure and detail, or trim the key.

E3. **Parallel grammar.** All options are the same kind of phrase: all noun phrases, or all
"It removes…/It splits…" clauses. Do not start options with "Will" or "Using". Use consistent terms
across options, for example "audio" everywhere, not "sound" in one option.

E4. **Complete and self-explanatory.** No fragments ("after creation of what?"). Each option says what happens.

E5. **Formatting.**
- No trailing full stop `[V:option-period]`.
- No stray semicolons `[V:semicolon]`.
- Exactly 4 options, except True/False, which has exactly 2 `[V:option-count]`.
- No duplicates `[V:dup-option]`.
- Code identifiers go in backticks; ordinary words do not.

E6. **No elimination tells.**
- No "only/always/never" on every distractor while the key has none `[V:absolutes]`.
- No option that copies the stem's wording while the others don't.
- No "AI-powered" only in the key.
- No hedging ("may", "might") in the key `[V:hedge]`.

E7. **"All of the given options" and "None of the given options"** use exactly that wording, never
"…of the above" `[V:all-none]`.
- Use them only when the material gives three or more fully true (all) or fully false (none) statements.
- Never use one to patch a bad distractor.
- At most two per quiz.

E8. **Answer positions spread.** Across a quiz, no position (A–D) holds more than 40% of the
single-answer keys `[V:positions]`. Statement-based keys vary too; "both" is not always right.

## F. Variant formats (per-format rules; exact shapes are in `formats.md`)

F1. **Variants keep the base's learning outcome, but each one asks it in a genuinely different way.**
A variant that only reorders options or rephrases the base is a duplicate. If a variant would test a
different outcome, it belongs in a new base question.

F2. **True/False.**
- The options are exactly "True" and "False" `[V:tf]`.
- The stem is a complete, contextualised declarative sentence that ends with a full stop: "In a RAG application, …".
- No "True or False:" prefix `[V:tf-prefix]`.
- No double negatives.
- Every quiz has both true-keyed and false-keyed items `[V:tf-balance]`.

F3. **Statement-based.**
- Use "Statement I:" and "Statement II:" (and "Statement III:"). Each is an independent claim, not a continuation.
- Name the exact entity in each statement ("The parser…", not "It…").
- End with "Which of the given statements is/are correct?" `[V:sb]`.
- Use the fixed option set from `formats.md`.
- Never use Assertion–Reason `[V:assertion]`.

F4. **Fill in the blank.**
- Exactly one escaped blank `\_\_\_\_\_\_\_` `[V:fill]`.
- The blank sits on the learning-outcome term itself, never on a supporting phrase or an example.
- Only one option fits the blank grammatically and technically.

F5. **No multi-select.** Every question has exactly one correct option and the type `MULTIPLE_CHOICE` `[V:type]`. Where several facts are true, test them with a statement-based question or 'All of the given options' instead. No "(Select all that apply)" `[V:select-all]`.

F6. **Match.**
- A lead-in line, then a descriptive left header (not "List I") with 3–5 numbered items, then a descriptive right header with the same number of lettered items.
- Options are mappings such as `1-B, 2-A, 3-D, 4-C`, with exactly one correct `[V:match]`.
- The stem says what to match.

F7. **Order.**
- Use it only for a sequence the material fixes, such as a pipeline.
- Items lettered A–D (or A–E). Options are sequences such as `B → A → D → C` `[V:order]`.
- Never use it for steps whose order is flexible.

F8. **Code.**
- Show the complete code in a fenced block with its language, under the question `[V:code-fence]`.
- No `...` or elided lines `[V:code-ellipsis]`.
- Meaningful names. Only syntax and libraries that were taught. No real keys `[V:secret]`.
- Ask about behaviour, purpose, output or the bug ("What is the purpose of `X` in the given code?"), never "remember this code".

F9. **Scenario.**
- A short, realistic, student-relatable situation, followed by a single-answer MCQ.
- No short-answer or open-ended format, because the portal accepts only MCQ types.

F10. **No image-dependent questions.** The quiz has no images (`multimedia` is `[]`). Describe the
structure in text, or use an order or match question.

## G. Explanation

G1. **Two to four sentences that explain *why*:** why the key is right, and briefly why the most
tempting distractor is wrong.

G2. **Quote the key's wording, never "Option 2" or "OPTION_1"** `[V:expl-option-ref]`. Never refer to
the material, slides or session `[V:banned-phrase]`.

G3. **No hyperlinks** `[V:link]`.

## H. Tone

H1. **Plain and crisp.** These words are banned `[V:hype]`: seamlessly, powerful, robust,
cutting-edge, leverage, accomplish, intuitive, widespread, enormous, designated, orchestrate,
"bad data". Use simple verbs: "speeds up", not "accelerates".

H2. **Use Title Case for named concepts as options** ("Expert Systems"). Keep casing consistent across variants.

## I. Process rules

I1. **Base question first, then its variants, in one pack.** Any fix to a base or variant wording
applies across the pack and the quiz.

I2. **Self-review before showing anything.** Run `cq.py check`, then walk sections A–H for every item,
then run the independent critic (SKILL.md, step 6). Earlier review inputs must never reappear.

I3. **Learned rules.** Every remark the user writes on an unticked question is generalised into a rule
in `learned-rules.md`. That file is read at the start of every run, alongside this one.
