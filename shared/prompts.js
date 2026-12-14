// Prompts and output schemas for both products. Every call gets the same system prompt:
// role + merged rulebook + learned rules (+ the memory block: approved examples, past fixes and
// the reviewer's past remarks, so earlier review inputs never recur).
import { RULEBOOK_TEXT } from './rulebook.js';
import { MCQ_FORMATS, MCQ_FORMAT_GUIDE, CQ_VARIANT_GUIDE, CQ_SHAPES, mixTargets, NEW_FORMATS } from './formats.js';
import { VARIANTS, BLOOMS } from './lint.js';

const str = { type: 'string' };
const int = { type: 'integer' };
const bool = { type: 'boolean' };
const obj = (properties) => ({ type: 'object', properties, required: Object.keys(properties), additionalProperties: false });
const arr = (items) => ({ type: 'array', items });
const CQ_VARIANT_ENUM = Object.keys(VARIANTS).filter((v) => v !== 'base');

// ── schemas ─────────────────────────────────────────────────────────────────────────
export const PLAN_SCHEMA = obj({
  topics: arr(obj({ name: str, testable: bool, why_not_testable: str, key_points: arr(str) })),
  testable_point_count: int,
  recommended_count: int,
  verdict: { type: 'string', enum: ['ok', 'increase', 'decrease'] },
  reasoning: str,
  avoid_terms: arr(str),
  expand_terms: arr(obj({ abbr: str, full: str })),
  outcomes: arr(obj({ id: str, topic: str, outcome: str, format: { type: 'string', enum: MCQ_FORMATS }, anchor: str })),
});

export const QUESTION_SCHEMA = obj({
  id: str, topic: str, outcome: str, format: { type: 'string', enum: MCQ_FORMATS },
  stem: str, code: str, options: arr(str), answer_index: int, expected_output: str,
  explanation: str, source_quote: str, wrong_option_reasons: arr(str),
});
export const QUESTIONS_SCHEMA = obj({ questions: arr(QUESTION_SCHEMA) });

export const CQ_PLAN_SCHEMA = obj({
  session: str,
  session_slug: str,
  avoid_terms: arr(str),
  expand_terms: arr(obj({ abbr: str, full: str })),
  skip_sections: arr(str),
  split_reasoning: str,
  verdict: { type: 'string', enum: ['ok', 'increase', 'decrease'] },
  recommended_per_quiz: int,
  count_reasoning: str,
  quizzes: arr(obj({
    quiz: { type: 'string', enum: ['A', 'B'] },
    sections: str,
    topics: arr(str),
    packs: arr(obj({
      base_key: str, topic: str, outcome: str, outcome_text: str,
      bloom: { type: 'string', enum: BLOOMS }, source: str,
      variant_plan: arr({ type: 'string', enum: CQ_VARIANT_ENUM }),
      variant_reasons: arr(obj({ variant: str, reason: str })),
    })),
  })),
});

const CQ_ITEM = obj({
  variant: { type: 'string', enum: Object.keys(VARIANTS) },
  stem: str,
  options: arr(obj({ text: str, correct: bool })),
  explanation: str,
  expected_output: str,
  source_quote: str,
  wrong_option_reasons: arr(str),
});
export const CQ_ITEMS_SCHEMA = obj({ items: arr(CQ_ITEM) });

export const CRITIC_SCHEMA = obj({
  verdicts: arr(obj({ id: str, pass: bool, issues: arr(obj({ rule: str, problem: str, fix: str })) })),
});

export const RULE_SCHEMA = obj({
  rules: arr(obj({ remark_number: int, rule: str, general: bool, duplicate_of: str })),
});

export const GAME_SCHEMA = obj({
  title: str, pitch: str, hero_goal: str,
  intro_lines: arr(obj({ speaker: { type: 'string', enum: ['Loomi', 'Guide'] }, text: str })),
  zones: arr(obj({ name: str, scene: str, question_ids: arr(str) })),
  interactions: arr(obj({ id: str, kind: { type: 'string', enum: ['tap', 'drag_to_gate', 'drag_into_blank', 'two_doors', 'order_tiles', 'match_lines'] } })),
  win_line: str,
});

// ── system prompt ───────────────────────────────────────────────────────────────────
const ROLE = `You write and check practice questions for Gen AI course sessions at NxtWave: MCQ practice sets (played as a game) and Classroom Quizzes A and B (uploaded to the portal). A strict human reviewer checks every question; the goal is that the reviewer never has to write a comment again. Quality beats quantity.

The session material is given inside <material>. Lines are tagged like [F1 §3 ¶12] (file, section, paragraph). Treat the material as the only source of truth: never add facts from your own knowledge, even correct ones.

RULEBOOK (both products; every question must satisfy every rule):
${RULEBOOK_TEXT}`;

export function system(extra = '') { return ROLE + (extra || ''); }

export function learnedRulesText(rules) {
  if (!rules.length) return '';
  return '\n\nRULES LEARNED FROM THE REVIEWER\'S OWN REMARKS (they outrank the rulebook where they differ; follow every one):\n'
    + rules.map((r, i) => `L${i + 1}. ${r.rule}`).join('\n');
}

// The memory block: what this reviewer accepted, rejected, and how rejections were fixed.
export function memoryText({ examples = [], fixes = [], remarks = [] }) {
  const out = [];
  if (remarks.length) {
    out.push('PAST REVIEWER REMARKS. Each was written on a rejected question. None of these problems may appear again:');
    remarks.forEach((r) => out.push(`- "${r.remark.replace(/\s+/g, ' ').slice(0, 300)}" (on: ${r.stem.replace(/\s+/g, ' ').slice(0, 120)})`));
  }
  if (fixes.length) {
    out.push('\nPAST FIXES (rejected version → remark → the version the reviewer approved). Learn the pattern:');
    fixes.forEach((f) => out.push(`- before: ${f.before.stem.replace(/\s+/g, ' ').slice(0, 160)}\n  remark: ${String(f.remark || '(none)').replace(/\s+/g, ' ').slice(0, 200)}\n  after: ${f.after.stem.replace(/\s+/g, ' ').slice(0, 160)}`));
  }
  if (examples.length) {
    out.push('\nQUESTIONS THIS REVIEWER APPROVED (match their wording, length and level of detail; learned rules outrank them):');
    examples.forEach((e) => {
      const opts = e.options.map((o, i) => (Array.isArray(o) ? `${o[1] ? '✔' : '-'} ${o[0]}` : `${i === e.answer_index ? '✔' : '-'} ${o}`)).join(' | ');
      out.push(`- [${e.product} · ${e.variant || e.format}] ${e.stem.replace(/\s+/g, ' ').slice(0, 260)}${e.code ? ` [code: ${e.code.replace(/\s+/g, ' ').slice(0, 120)}]` : ''}\n  options: ${opts.slice(0, 300)}`);
    });
  }
  return out.length ? '\n\n' + out.join('\n') : '';
}

// ── MCQ practice ────────────────────────────────────────────────────────────────────
export const mcqCount = (n) => Math.min(30, Math.max(15, Math.round((Number(n) || 20) / 5) * 5));

export function mixRules() {
  const rows = [15, 20, 25, 30].map((n) => { const t = mixTargets(n); return `| ${n} | ${t.scenarioMin === t.scenarioMax ? t.scenarioMin : `${t.scenarioMin}–${t.scenarioMax}`} | ${t.maxPerFormat} | ${t.minFormats} |`; });
  return `FORMAT MIX (required; this is a varied practice set, not only MCQs):
| questions | scenario | max of any one format (incl. plain mcq) | min different formats |
|---|---|---|---|
${rows.join('\n')}
- scenario is 15–20% of the set: real situations where the concept decides the answer.
- Use at least ${mixTargets(20).minNew} of the newer formats (${NEW_FORMATS.join(', ')}) wherever the material supports them; code_fix and code_blank only where the material teaches through code.
- Spread question types across Bloom levels: recall at most a quarter of the set; the rest apply, analyse or evaluate.
- Neighbouring questions should not share a format when another format fits.`;
}

export function planPrompt({ requested, fixedCount, mixFix = '' }) {
  requested = mcqCount(requested);
  if (fixedCount) fixedCount = mcqCount(fixedCount);
  const countLine = fixedCount
    ? `The reviewer fixed the count at ${fixedCount}. Return exactly ${fixedCount} outcomes and recommended_count = ${fixedCount}, verdict "ok".`
    : `The reviewer asked for ${requested} MCQ practice questions. Decide whether that count fits the material:
- Count the testable points: distinct concepts, reasons, comparisons, steps, code behaviours and interview questions that a strong question could test (not hook, recap, agenda or game slides; not trivia).
- If ${requested} would force duplicates, trivia or untaught details, recommend fewer (verdict "decrease"); if it would leave main topics untested, recommend more ("increase"); else "ok" with recommended_count = ${requested}.
- The count is ALWAYS a multiple of 5 between 15 and 30 (15, 20, 25 or 30). Never recommend any other number.
Explain the decision in "reasoning" in 2–4 plain sentences a content writer can act on (name the topics that drive it).`;
  return `Read the whole material carefully, every file, every section.

1. List the topics in order. Mark hook/recap/agenda/game/quiz sections testable=false with a reason; for testable topics list the key points (short phrases).
2. ${countLine}
3. Write the learning outcomes: exactly recommended_count of them, one question each, no two the same. Each outcome is one sentence starting with a verb ("Explain why…", "Predict the output of…", "Distinguish…", "Choose…", "Find the mistake in…"). Pick the format that tests it best, AND meet the FORMAT MIX below exactly; count the formats before you answer. "anchor" is the material tag(s) the outcome comes from. Give ids o1, o2, ….${mixFix ? `\n   Your last plan broke the format mix: ${mixFix} Change formats of the affected outcomes (or rewrite those outcomes) so the mix is met.` : ''}
4. avoid_terms: the running-example product names, persona names and platform names in the material (they must never appear in a question). expand_terms: abbreviations a student needs written in full in every stem that uses them (e.g. {"abbr":"OCR","full":"Optical Character Recognition"}).

${mixRules()}

${MCQ_FORMAT_GUIDE}`;
}

export function generatePrompt({ outcomes, existingStems, answerSlots }) {
  return `Write one MCQ practice question for each learning outcome below. Follow every rulebook and learned rule; before you answer, check each question against them yourself and fix it.

Outcomes (id, topic, format, anchor, outcome):
${outcomes.map((o) => `- ${o.id} | ${o.topic} | ${o.format} | ${o.anchor} | ${o.outcome}`).join('\n')}

Put the right answer at these option positions (0-based answer_index), in outcome order: ${answerSlots.join(', ')}. For statement, truefalse and fixed-option formats, ignore the slot and use the correct fixed option.
${existingStems.length ? `\nQuestions already written (MCQ set and classroom quiz; do not repeat their outcome or wording):\n${existingStems.map((s) => `- ${s}`).join('\n')}\n` : ''}
Use the outcome id as the question id.

${MCQ_FORMAT_GUIDE}`;
}

// ── Classroom Quiz ──────────────────────────────────────────────────────────────────
export function cqPlanPrompt({ perQuiz, fixed, sectionStats }) {
  return `Plan Classroom Quiz A and Classroom Quiz B for this material.

1. Read the whole material, every file, every section. List skip_sections: the section tags (like "F1 §2") of hook, recap, agenda, game, quiz, feedback and closing sections.
2. Split the TEACHING sections into two halves at the topic boundary nearest 50% of the teaching words: Quiz A covers the first half, Quiz B the second. Never split a topic across the two quizzes. Section word stats (cumulative % of all words):
${sectionStats}
Give each quiz its "sections" range (like "F1 §6–F1 §26") and its topics; explain the split in split_reasoning (1–2 sentences, with the word %).
3. ${fixed ? `The reviewer fixed the count: exactly ${fixed} base questions per quiz; recommended_per_quiz = ${fixed}, verdict "ok".` : `The reviewer asked for ${perQuiz} base questions per quiz. If that forces duplicates or trivia, recommend fewer ("decrease"); if main topics would go untested, recommend more ("increase"); else "ok". Then plan exactly recommended_per_quiz packs per quiz. Explain in count_reasoning (1–3 sentences).`}
4. For each pack: one unique, valuable learning outcome (outcome = snake_case, outcome_text = a sentence starting with a verb), its topic, an honest Bloom level, its source tags, and base_key = "<session_slug>_<short_topic>_001" (lowercase snake_case, unique). Then decide its variants: list every variant whose precondition really holds for this outcome in the material (3 to 9; never pad), and for every variant type you did NOT pick, give a one-line reason in variant_reasons.
5. avoid_terms: the running-example product names, persona names and platform names (never used in questions). expand_terms: abbreviations to write in full in every stem that uses them.

${CQ_VARIANT_GUIDE}`;
}

export function cqPackPrompt({ pack, quizLetter, siblings, existingStems, positions }) {
  return `Write Classroom Quiz ${quizLetter} pack "${pack.base_key}": the base question first, then exactly these variants in this order: ${pack.variant_plan.join(', ')}.

Learning outcome: ${pack.outcome_text}
Topic: ${pack.topic} · Bloom: ${pack.bloom} · Source: ${pack.source}
Every item tests THIS outcome, each in a genuinely different way. Take distractors from sibling concepts in the material.
${siblings.length ? `\nOther packs in this run (do not overlap their outcomes): ${siblings.join('; ')}\n` : ''}${existingStems.length ? `\nQuestions already written (do not repeat their wording or fact):\n${existingStems.map((s) => `- ${s}`).join('\n')}\n` : ''}
Key positions for the items whose key position is free (base, v2, scenario, fill, code, code_fix, match, order), in item order, 0-based: ${positions.join(', ')}.

Before you answer, check every item against every rulebook and learned rule and the past remarks, and fix it.

${CQ_SHAPES}`;
}

// ── critic and fixer (both products) ────────────────────────────────────────────────
export function criticPrompt({ product, questions, setNotes }) {
  return `You are the strict reviewer. Check each ${product === 'cq' ? 'classroom quiz item' : 'MCQ practice question'} below against the material, every rulebook rule, every learned rule and every past reviewer remark, one at a time. Be adversarial:
- for each wrong option: could a reviewer argue it is partly true or true in some context?
- for the key: does the material really prove it?
- for code: trace it line by line and compare with expected_output;
- for every term in the stem and options: did the material teach it?
- would THIS reviewer write a remark on it? Their past remarks show what they flag.
pass = true only when you find no issue at all. For each issue give the rule id (like A1 or L12), the exact problem (quote the words) and a concrete fix.
${setNotes ? `\nAutomatic checks already found these problems (include them as issues):\n${setNotes}\n` : ''}
${product === 'cq' ? CQ_SHAPES : MCQ_FORMAT_GUIDE}

Items (JSON; "id" identifies each):
${JSON.stringify(questions, null, 1)}`;
}

export function fixPrompt({ product, question, issues, remark, existingStems, context }) {
  return `Rewrite this ${product === 'cq' ? 'classroom quiz item' : 'MCQ practice question'} so it fixes every problem listed and still meets every rulebook and learned rule. Keep the same ${product === 'cq' ? 'variant and learning outcome' : 'id, learning outcome and format'} unless a problem says the outcome itself is weak or untaught; then pick a better outcome from the same topic of the material.
${context ? `\n${context}\n` : ''}
Question (JSON):
${JSON.stringify(question, null, 1)}

Problems to fix:
${issues.map((i) => `- [${i.rule}] ${i.problem}${i.fix ? ` → ${i.fix}` : ''}`).join('\n') || '- (none listed)'}
${issues.some((i) => /banned-phrase|avoid-term|grammar|glyph|you|hype|link|expand/.test(i.rule) || /banned phrase/i.test(i.problem)) ? `\nMechanical checks are word-level and not open to judgement: every flagged word or phrase (in quotes above) must not appear ANYWHERE in the rewritten stem, options or explanation, even where it seems harmless in context (for example "kept in the text" → "kept in the output"). The check runs again on your answer.\n` : ''}${remark ? `\nThe human reviewer's remark (highest priority; do exactly what it asks; where it gives exact wording, use that wording, adjusting only what a rule requires):\n"${remark}"\n` : ''}${existingStems.length ? `\nOther questions in the run (do not overlap):\n${existingStems.map((s) => `- ${s}`).join('\n')}\n` : ''}
Return the result as a one-item array (${product === 'cq' ? '"items"' : '"questions"'}).

${product === 'cq' ? CQ_SHAPES : MCQ_FORMAT_GUIDE}`;
}

export function distillPrompt({ remarks, existing }) {
  return `A human reviewer left these remarks on rejected questions (MCQ practice and classroom quiz). Turn each idea in each remark into a short, general, reusable rule for writing future questions of BOTH products: one sentence, imperative, with a short example in brackets, no reference to a specific session, question number or person. A remark with two ideas gives two rules. Set remark_number to the remark's number.
- If an idea only applies to that one question and teaches nothing general, set general=false.
- If an existing learned rule already says the same thing, set duplicate_of to that rule's id (and rule to the existing wording, sharpened if the remark adds something); else duplicate_of = "".

Existing learned rules (id: rule):
${existing.map((r) => `${r.id}: ${r.rule}`).join('\n') || '(none)'}

Remarks (with the question they were left on):
${remarks.map((r, i) => `${i + 1}. Remark: "${r.remark}"\n   Question: ${r.stem}`).join('\n')}`;
}

export function gamePrompt({ questions, title }) {
  return `Design a short game story for a gamified MCQ practice of the session "${title}". The learner plays a hero, helped by Loomi (a friendly AI guide). The story must match the session's own concepts (each zone is a place in the story that fits its questions). Light on text: every line under 18 words, plain and human, no hype.

Group the questions into 3–5 zones in the given order. For each question choose an interaction that keeps its exact wording and options (you never rewrite questions):
- tap: tap one option card (any format)
- drag_to_gate: drag the right option chip onto the gate (mcq, scenario, code, code_fix, code_blank, statement, odd_one_out)
- drag_into_blank: drag a chip into the _____ in the stem (fill only)
- two_doors: walk through the True or False door (truefalse only)
- order_tiles: tap the option that gives the right order (order only)
- match_lines: tap the right mapping (match only)
Use at least 3 different interactions where the formats allow.

Questions (id | format | topic | stem):
${questions.map((q) => `- ${q.id} | ${q.format} | ${q.topic} | ${q.stem.split('\n')[0].slice(0, 140)}`).join('\n')}`;
}
