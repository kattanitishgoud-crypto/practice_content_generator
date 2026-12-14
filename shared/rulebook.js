// The merged rulebook for BOTH products (MCQ practice and Classroom Quiz).
// Sources: the MCQ app's 37 rules (mcq:*), the classroom-quiz rulebook (cq:*, built from ~600
// tracker comments, the practice-content kit and the reference generator's 37-checkpoint rubric).
// Every source rule id appears in some `from` list; evals/rule-coverage.mjs fails if one is lost.
// Format rules that differ per product live in formats.js. Learned rules live in data/rules.json.
//
// Conflicts, resolved (newest reviewer instruction wins, else the stricter rule):
//  - "None of the given options": banned in both products (MCQ app, latest reviewer rule).
//  - Import/install commands: not tested, unless the material itself teaches that command as a
//    step (the reviewer's MCQ remark on Docling); never syntax recall for its own sake.
//  - Option length: the stricter classroom-quiz limit (about ±25%) for both.
//  - "developer": no role framing, except the reviewer's own code set-up line
//    "a developer writes the following … code:" (classroom quiz review, round 3).

export const RULES = [
  // ── Answer validity ───────────────────────────────────────────────────────────────
  ['A1', 'Exactly one option is definitively correct and the material proves it. Read each wrong option on its own and ask: could a student who understood the material argue it is also right? If yes, rewrite it. Watch for synonyms of the key, broader terms that contain the key, things true in some setups, and things a tool can do indirectly.', ['mcq:A1', 'mcq:O2', 'cq:A1', 'ref:3.1']],
  ['A2', 'The key is technically correct and matches the material\'s own claim; verify it against the source, not memory (for code, trace it line by line). Do not claim internals the material does not state; no category errors. The explanation agrees with the key.', ['mcq:A1', 'cq:A2']],
  ['A3', 'A correct option exists and it is the one marked; re-check the key after every edit.', ['cq:A3']],
  ['A4', 'One key, even when the stem touches several facts: name the exact thing asked so no second option becomes true. No multi-select, ever.', ['cq:A4', 'cq:F5', 'ref:2.8']],
  ['A5', 'No opinion, prediction or "it depends": each question has one factual answer ("best"/"most popular"/"you should" only if the material states it as a fact with a reason).', ['mcq:S9', 'cq:A5', 'ref:5.2']],
  ['A6', 'Statement and True/False claims are decidable from the material: each is clearly true or clearly false.', ['cq:A6']],
  ['A7', 'Nothing gives the answer away: no keyword shared only by the stem and the key, no grammar clue ("an" before a vowel option), the key is not the longest or most specific, no hedged key ("may", "usually") among absolute distractors, no "only/always/never" on every distractor while the key has none.', ['mcq:A2', 'cq:E6', 'ref:3.2', 'ref:5.3']],
  ['A8', 'Spread the keys over positions A–D: no position holds more than 40% of a set or quiz. Statement-based keys vary too; "both" is not always right. True/False sets have both True-keyed and False-keyed items.', ['mcq:A3', 'cq:E8', 'cq:F2', 'ref:4.2']],

  // ── Stem clarity ──────────────────────────────────────────────────────────────────
  ['B1', 'Understood on first read: plain words, short sentences, one question. Prefer direct asks ("What is X?", "Why is X used?", "What is the output of the code?", "Which step comes right after X?").', ['mcq:S4', 'cq:B1', 'ref:1.1']],
  ['B2', 'Self-contained: a student who never saw the material understands what is asked. Name the thing (the tool, step, function); explain every name the stem relies on; name the domain when it matters ("In a RAG application, …"). If the stem says "the given code/table", show it. Never "the above", "this approach", "our pipeline", "Table 3", "the example shown". Use concrete cases from the material, never "some tool" or "a helper".', ['mcq:S3', 'cq:B2']],
  ['B3', 'Never refer to the source, the class or the platform: no "in this session", "the slides", "ppt", "reading material", "transcript", "according to", "as discussed", "as mentioned", "in the material", "in the text", "our paper", "the lesson", "Colab", "n8n", "notebook cell", "local setup". Never use the session title as a frame or open with the tool/workflow name when the question is about the concept.', ['mcq:S5', 'cq:B3', 'ref:1.2', 'ref:1.11']],
  ['B4', 'No running-example product names and no personas: name the generic thing ("a basic RAG (ingestion) pipeline", not "DocuChat\'s pipeline"). No names like "Mia", no "teammate" (use "a friend"). No role framing ("A developer…"), except the code set-up line "a developer writes the following … code:". Persona wrappers only when the scenario is needed, in one sentence.', ['mcq:S4', 'mcq:S5', 'cq:B4', 'ref:1.13']],
  ['B5', 'No "you". Use "we" or a neutral form. Do not call learners "students" inside a question.', ['cq:B5']],
  ['B6', 'No unnecessary qualifiers or hints ("in a Colab notebook", "2 hrs", "local"); do not tell the usage and then ask for it; do not ask "which method" when there is only one; never repeat information in a stem.', ['cq:B6']],
  ['B7', 'Specific, not vague: name the subject; no unclear "it", "some", "these terms", "various", "things", "stuff", "etc.".', ['cq:B7']],
  ['B8', 'Concise: a concept stem under about 35 words, a scenario or code stem under about 60 (code, statements and lists do not count).', ['mcq:S4', 'cq:B8', 'ref:1.13']],
  ['B9', 'Grammar and spelling: no typos, no doubled words, no missing articles, no stray spaces before punctuation. A wording fix in one item applies to every item with the same wording.', ['cq:B9']],
  ['B10', 'Use backticks for code identifiers in stems, options and explanations (`load_pdf()`, `chunk_size`, `delete=False`), so key code references stand out; ordinary words get no backticks.', ['mcq:S10', 'cq:E5', 'ref:5.5']],

  // ── Scope ─────────────────────────────────────────────────────────────────────────
  ['C1', 'Ask only what the material teaches, in its exact terms. If a fact, term, behaviour or output is not stated in the material, do not ask it and do not use it in any option. No content from earlier sessions.', ['mcq:S1', 'cq:C1', 'ref:1.14', 'ref:3.3', 'ref:5.4']],
  ['C2', 'Every word a student needs is taught: stem, every option (distractors too) and the explanation. No new jargon in options. Difficulty comes from thinking, not unfamiliar words.', ['mcq:O4', 'cq:C2', 'ref:1.7', 'ref:2.6']],
  ['C3', 'Use the material\'s exact terms and definition wording ("emotion tags", not "emotional tags"); keep parameter/argument and component/feature straight.', ['cq:C3']],
  ['C4', 'Hook, recap, agenda, game, quiz, feedback, closing and "what we will learn" sections are not testable.', ['mcq:S11', 'cq:C4']],
  ['C5', 'Nothing volatile: no prices, model sizes, context lengths, version numbers, rankings, step counts, head counts or market facts. Use the current year if a year is needed.', ['mcq:S8', 'cq:C5']],
  ['C6', 'No sensitive framing (legal, medical, named organisations). Use neutral, student-relatable scenarios.', ['cq:C6']],

  // ── Learning value ────────────────────────────────────────────────────────────────
  ['D1', 'One clear, valuable learning outcome per question (a verb plus a skill: "Distinguish a text-layer parser from an OCR-based parser"). If you cannot write it, rewrite the question.', ['mcq:S2', 'cq:D1', 'ref:1.8']],
  ['D2', 'Concept over trivia: what X is, why X is needed, types of X, X vs Y, which X fits, what happens when, the order of a pipeline, what code does. Never file names in a demo, variable names, counts of items, who said what, sample data or model-name lists. No recall of syntax, parameter spellings, method names or library versions; import/install commands only when the material teaches that command as a step. Code questions test what code does, not how to type it.', ['mcq:S2', 'mcq:S7', 'cq:D2', 'ref:1.5', 'ref:1.12']],
  ['D3', 'No analogies (kitchen, library, post office…) in stems, options or blanks, even if the material used one; never "acts like", "works like", "think of it as", "is like a". Use the technical term.', ['mcq:S6', 'cq:D3', 'ref:1.3']],
  ['D4', 'Unique outcomes, no duplicates: no two questions test the same outcome or the same fact the same way; no near-duplicate stems (across both products of a run as well).', ['mcq:T1', 'cq:D4', 'ref:1.4']],
  ['D6', 'Bloom level fits the outcome: across a set, test application, analysis and evaluation (scenarios, what happens when, which fits), not only recall.', ['ref:5.1']],
  ['D5', 'Cover the material: spread questions over every main topic; key lists, comparisons, pros/cons and interview questions are good anchors. At least a third test understanding (why, what happens, which fits) rather than plain definition.', ['mcq:T2', 'mcq:T3', 'cq:D5']],

  // ── Options ───────────────────────────────────────────────────────────────────────
  ['E1', 'Distractors are plausible, meaningful, in-domain siblings from the same material (another step, another tool, the opposite effect), never absurd filler, jokes, off-topic items or invented processes. Every distractor is fully wrong: never partly true, never "true but incomplete".', ['mcq:O2', 'mcq:O3', 'cq:E1', 'ref:2.2', 'ref:2.5']],
  ['E2', 'Equal length and detail: every option within about ±25% of the others; the key is never the longest or most detailed. Write the key first, then match the distractors to it, or trim the key.', ['mcq:O6', 'cq:E2', 'ref:2.1', 'ref:3.2']],
  ['E3', 'Parallel options: all answer the same category the stem asks for (all reasons, all steps) and share one grammar pattern; consistent terms across options. Do not start options with "Will" or "Using".', ['mcq:O5', 'cq:E3', 'ref:2.7']],
  ['E4', 'Complete, self-explanatory options with one idea each: no fragments, no "X and Y" options that combine two claims.', ['mcq:O7', 'cq:E4']],
  ['E5', 'Formatting: exactly 4 options (True/False exactly 2: "True", "False"); no duplicates; no trailing full stop; no stray semicolons; no option letters or IDs inside option text.', ['mcq:O1', 'mcq:O9', 'cq:E5']],
  ['E6', 'Never "None of the given options", "None of the above" or "All of the above". "All of the given options" is allowed only as the exact last option when every other option is fully true per the material: at most once per MCQ set and at most two per classroom quiz; never to patch a bad distractor.', ['mcq:O8', 'cq:E7', 'ref:2.3', 'ref:2.4']],

  // ── Formats (shapes are per product: see formats.js) ─────────────────────────────
  ['F1', 'A variant of a base keeps the base\'s outcome but asks it in a genuinely different way; rephrasings and reordered options are duplicates.', ['cq:F1']],
  ['F2', 'True/False: one complete, contextualised declarative statement ending with a full stop; no "True or False:" prefix; no double negatives; options exactly "True", "False".', ['mcq:F5', 'cq:F2']],
  ['F3', 'Statement-based: "Statement I:", "Statement II:" (and "Statement III:"), each an independent claim testing a different fact, naming its entity (not "It…"); the fixed option set of the product; vary the key. Never Assertion–Reason.', ['mcq:F4', 'cq:F3', 'ref:1.9']],
  ['F4', 'Fill in the blank: exactly one blank, on the learning-outcome term itself (never a trivial word, a supporting phrase or an example); the 4 options are candidates for that blank and only one fits grammatically and technically.', ['mcq:F3', 'cq:F4', 'ref:1.6']],
  ['F5', 'Match: an instruction line ("Match each … with …"), a descriptive left header with 3–5 numbered items, a descriptive right header with the same number of lettered items; options are full mappings like "1-B, 2-A, 3-D, 4-C"; the mapping is unambiguous. Never "List I / Column A".', ['mcq:F6', 'cq:F6', 'ref:4.4']],
  ['F6', 'Order: only for a sequence the material fixes; items lettered; options are sequences like "B → A → D → C". Never for steps whose order is flexible.', ['mcq:F7', 'cq:F7']],
  ['F7', 'Code: complete, runnable code (imports, data, the function, the print call); never "...", pseudo-code or fragments needing unseen context; only syntax and libraries the material used; meaningful names; no real keys; no comment that reveals the answer. Ask about behaviour, purpose, output or the bug, never "remember this code". Keep code short and focused on one idea.', ['mcq:F1', 'mcq:F2', 'cq:F8', 'ref:1.10', 'ref:4.3', 'ref:6.1', 'ref:6.2']],
  ['F11', 'Find-the-bug code: the bug arises only from breaking the learning-outcome concept, and the fix is the minimal change that restores it; no unrelated syntax or runtime trivia.', ['ref:6.5']],
  ['F8', 'Scenario: a short, realistic, student-relatable situation followed by a single-answer MCQ; never open-ended.', ['cq:F9', 'ref:5.4']],
  ['F9', 'No image-dependent questions: describe the structure in text, or use an order or match question.', ['cq:F10']],
  ['F10', 'Mix formats across a set where the material supports them.', ['mcq:T3', 'ref:4.1']],

  // ── Explanation ───────────────────────────────────────────────────────────────────
  ['G1', 'The explanation, in 2–4 sentences, says why the key is right (quoting its wording) and why each wrong option (at least the most tempting one) is wrong, using the material\'s own reasoning.', ['mcq:E1', 'cq:G1']],
  ['G2', 'Never "Option 2" or "OPTION_1"; never refer to the material, slides or session; no links.', ['mcq:E1', 'cq:G2', 'cq:G3']],

  // ── Tone ──────────────────────────────────────────────────────────────────────────
  ['H1', 'Plain and crisp. Banned: seamlessly, powerful, robust, cutting-edge, leverage, accomplish, intuitive, widespread, enormous, designated, orchestrate, "bad data". Simple verbs ("speeds up", not "accelerates").', ['cq:H1']],
  ['H2', 'Title Case for named concepts used as options ("Expert Systems"); consistent casing across variants.', ['cq:H2']],

  // ── Process ───────────────────────────────────────────────────────────────────────
  ['I1', 'A classroom-quiz pack is the base question first, then its variants; a fix to one wording applies across the pack and the quiz.', ['cq:I1']],
  ['I2', 'Self-review before anything is shown: automatic checks, then every rule, then the independent critic. Earlier review inputs must never reappear.', ['cq:I2']],
  ['I3', 'Every reviewer remark becomes a general learned rule that every later run of BOTH products follows.', ['cq:I3']],
];

export const RULEBOOK_TEXT = RULES.map(([id, text]) => `${id}. ${text}`).join('\n');

// Every source rule id, for the coverage eval.
export const SOURCE_RULE_IDS = {
  mcq: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9', 'S10', 'S11', 'O1', 'O2', 'O3', 'O4', 'O5', 'O6', 'O7', 'O8', 'O9', 'A1', 'A2', 'A3', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'T1', 'T2', 'T3', 'E1'],
  ref: ['1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8', '1.9', '1.10', '1.11', '1.12', '1.13', '1.14', '2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '2.7', '2.8', '3.1', '3.2', '3.3', '4.1', '4.2', '4.3', '4.4', '5.1', '5.2', '5.3', '5.4', '5.5', '6.1', '6.2', '6.5'],
  cq: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B9', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'D1', 'D2', 'D3', 'D4', 'D5', 'E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'G1', 'G2', 'G3', 'H1', 'H2', 'I1', 'I2', 'I3'],
};
