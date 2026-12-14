// Format guides per product. Shared rules are in rulebook.js; these are the shapes that differ.

export const MCQ_FORMATS = ['mcq', 'scenario', 'code', 'code_fix', 'code_blank', 'fill', 'statement', 'truefalse', 'match', 'order', 'spot_error', 'odd_one_out'];
export const CODE_FORMATS = ['code', 'code_fix', 'code_blank'];

// The mix every MCQ practice set must have (n = number of questions: 15, 20, 25 or 30).
//   scenario: 15–20% of the set · plain mcq: at most 25% · no single format above 25%
//   at least 6 different formats (5 for a set of 15) · at least 2 of the newer formats
export const NEW_FORMATS = ['code_fix', 'code_blank', 'spot_error', 'odd_one_out'];
export function mixTargets(n) {
  const sMin = Math.ceil(0.15 * n), sMax = Math.max(sMin, Math.floor(0.2 * n));
  return { n, scenarioMin: sMin, scenarioMax: sMax, maxPerFormat: Math.ceil(0.25 * n), minFormats: n <= 15 ? 5 : 6, minNew: 2 };
}

export const MCQ_FORMAT_GUIDE = `MCQ PRACTICE formats (field "format"). Every question is single-answer.
- mcq: a concept question with 4 options (what, why, difference, which fits). code is "".
- scenario: 1–3 sentences describing a realistic, student-relatable situation (no names or personas, no "a developer…" framing), then the question. The concept must decide the answer: which choice fits, what happens next, why a result came out wrong. 4 options. code is "". Not a definition question in disguise.
- code: complete runnable Python in "code" (shown under the stem, never inside the stem); the stem asks what it prints, returns or does; "expected_output" holds the exact printed output when the stem asks for output, else "". Before the code, a one- or two-sentence set-up may state the problem the code solves.
- code_fix: complete Python in "code" with exactly one realistic mistake tied to the outcome (a wrong pattern, argument, order or method the material warns about). The stem says what the code should do and what goes wrong, then asks "Which change fixes the code?". 4 options, each one specific change written with backticks (e.g. "Change \`[\\dS]\` to \`[\\dSO]\`"). expected_output is "".
- code_blank: complete Python in "code" with exactly one blank written as ____ (four underscores) on the line that carries the outcome; nothing else is missing. The stem says what the code must do and asks "Which code fills the blank?". 4 options, each a code fragment in backticks; only the key makes the code do what the stem says. expected_output is "".
- spot_error: the stem gives a short set-up, then exactly 4 lettered lines on separate lines ("A. …", "B. …", "C. …", "D. …"): steps of a process, lines of a log, or short claims. Exactly one line is wrong according to the material. The stem ends "Which line is wrong?". Options exactly "Line A", "Line B", "Line C", "Line D"; the key is the wrong line.
- odd_one_out: 4 options that are terms, tools, steps or file types; three share one property the material teaches and one does not. The stem names the property area without giving it away ("Three of these files need OCR before their text can be read. Which one does not?"). wrong_option_reasons say why each of the other three shares the property.
- fill: the stem holds exactly one _____ blank, on the learning-outcome term; 4 candidate options.
- statement: stem is "Read the two statements and choose the correct option.\\nStatement I: …\\nStatement II: …"; options exactly: "Only Statement I is true", "Only Statement II is true", "Both statements are true", "Both statements are false", in that order.
- truefalse: one declarative statement ending with a full stop; options exactly ["True", "False"].
- match: an instruction line, a descriptive left header with 3–5 numbered items, a descriptive right header with the same number of lettered items; options are mappings like "1-B, 2-A, 3-C".
- order: lettered items; options are orderings like "B → A → D → C"; only for an order the material fixes.
"All of the given options", when used, is the exact last option (at most once per set). Never "None of the given options".
For every format: "source_quote" is one exact sentence copied from the material that proves the key (no tag, verbatim). "wrong_option_reasons" has one entry per option in the same order: "" for the right option, and for each wrong option a short reason it is fully wrong, citing the material's tag like [F1 §3 ¶12].`;

export const CQ_VARIANT_GUIDE = `CLASSROOM QUIZ variants. A pack = one base question + 3–9 variants of the SAME learning outcome, each asked in a genuinely different way. Every question is single-answer MULTIPLE_CHOICE. Choose a variant only when its precondition really holds; never pad a pack.
| variant | precondition |
| base | a clear outcome; a concept MCQ (definition, why, difference, which-fits) |
| v2 | a second, genuinely different angle (base asks "what", v2 asks "why" or "which fits") |
| scenario | a realistic, student-relatable situation where the concept decides the outcome |
| tf_true | a complete true claim about the outcome, stated in the material |
| tf_false | a plausible misconception the material clearly contradicts |
| sb_two | two independent claims, each clearly true or clearly false |
| sb_three | three independent claims, as above |
| fill | the outcome has one key term that only one option fits |
| all | the material gives 3 independent, fully true statements about the outcome |
| match | 3–5 parallel pairs in the material (step→job, parser→strength, term→definition) |
| order | a sequence of 4–5 steps whose order the material fixes |
| code | the outcome is taught through code, and that code (or a faithful, complete reduction) can be shown |
| code_fix | as code, plus a realistic mistake tied to the outcome |
Never "none" (None of the given options) and never multi-select.
Per quiz: both tf_true and tf_false items; at most two "all" items; statement keys vary; keys spread over A–D.`;

export const CQ_SHAPES = `CLASSROOM QUIZ exact shapes (stems and options are Markdown):
- tf_true / tf_false: stem is one complete, contextualised statement ending with a full stop ("In a RAG application, …"); options exactly ["True", "False"]; the key is True for tf_true, False for tf_false.
- sb_two: "Consider the following statements about <topic>:\\n\\nStatement I: …\\nStatement II: …\\n\\nWhich of the given statements is/are correct?" options exactly: "Only Statement I" | "Only Statement II" | "Both Statement I and Statement II" | "Neither Statement I nor Statement II".
- sb_three: as sb_two with Statement III; options exactly: "Only Statement I and Statement II" | "Only Statement II and Statement III" | "Only Statement I and Statement III" | "All three statements".
- fill: exactly one escaped blank \\_\\_\\_\\_\\_\\_\\_ (write it with backslashes, as here) on the outcome term; 4 candidate words.
- all: three fully true options, then the exact last option "All of the given options" as the key.
- match: "Match each <left> with its <right>:\\n\\n<Left header>:\\n1. …\\n2. …\\n3. …\\n\\n<Right header>:\\nA. …\\nB. …\\nC. …" with 3–5 items each; options like "1-B, 2-A, 3-C".
- order: "Arrange these <things> in the order they run:\\n\\nA. …\\nB. …\\nC. …\\nD. …" (4–5 steps); options like "B → D → A → C".
- code / code_fix: the code goes INSIDE the stem as a fenced block with its language (\`\`\`python … \`\`\`), complete; a one- or two-sentence set-up first when it helps ("A document … contains OCR errors. To correct this, a developer writes the following document cleaning code:"), then the code, then the question. For output questions put the exact printed output in "expected_output", else "".
- base, v2, scenario, code, code_fix, fill: 4 options, one correct, nearly equal length.
Every item also has "source_quote" (one exact sentence copied from the material that proves the key, no tag) and "wrong_option_reasons" (one entry per option: "" for the key, else why it is fully wrong, citing a tag like [F1 §3 ¶12]).`;
