"""The rubric phase — runs after the generation gate, in the same LangGraph run.

Flow (all in one continuation):  collect_accepted → rubric_score → rubric_gate → finalize

* **rubric_score** scores each accepted question against the per-question checkpoints, then
  auto-fixes the failures (evaluate ⟲ optimize, ≤ MAX_RUBRIC_ROUNDS). Scoring itself is the
  deterministic `domain.scoring.score_question` — the LLM only returns met/not-met + reasons.
* **rubric_gate** shows the reviewer plain-language briefing cards (built here, before the
  interrupt, so a resume never re-calls the LLM) and pauses for approve/edit/reject.
* **finalize** parks the survivors for the variants phase, and turns each rejection into a generic,
  category-tagged feedback rule — which, on recurrence, auto-refines the rubric checkpoint itself.

This module holds the rubric NODES + their LLM helpers; the generation nodes stay in `nodes.py`.
"""
from __future__ import annotations

import re
from typing import Any, Dict, List

from langgraph.types import interrupt
from pydantic import BaseModel, Field

from backend.agent.cancellation import check_stop
from backend.agent.concurrency import pmap
from backend.agent.events import emit, flush_events
from backend.agent.feedback import authoring_query
from backend.agent.improve import persist_improve_feedback
from backend.agent.llm import (as_user_message, blocks_text, fill, fill_cached,
                              get_critic_llm, get_llm, load_prompt)
from backend.agent.mcq_parser import parse_mcq_blocks, render_code_fields, structural_ok
from backend.agent.provenance import traced
from backend.domain.models import Question
from backend.domain.rubric_seed import CHECKPOINTS, category_max, checkpoint_applies
from backend.domain.scoring import score_question
from backend.domain.state import MAX_RUBRIC_ROUNDS
from backend.memory import (
    app_store, load_rubric, promote_checkpoint_from_feedback,
    put_feedback_rule, relevant_feedback_rules, top_feedback_rules,
)
from backend.settings import settings

ANSWER_VALIDITY = "Correct Answer Validity"


def present_labels(state: Dict[str, Any]) -> List[str]:
    """The grounding labels actually present in this run (Feature 8 — label-neutral rubric).

    Classroom yields ("set_a","set_b"); MCQ Practice yields ("pool",). Falls back to the classroom
    pair when no plan text is recorded yet, preserving the original behaviour exactly.
    """
    sp = state.get("set_plan", {}) or {}
    labels = [l for l in sp if (sp.get(l) or {}).get("text", "").strip()]
    return labels or ["set_a", "set_b"]

# Stable id → name/category maps (seed; ids/names/categories never change, only met_when is refined).
_CP_NAME = {c.id: c.name for c in CHECKPOINTS}
_CP_CATEGORY = {c.id: c.category for c in CHECKPOINTS}
_PER_Q_IDS = [c.id for c in CHECKPOINTS if c.scope == "per_question"]
# Display fallback for a card with no score entry. Derived, so it tracks the checkpoint set
# instead of drifting the way the old hardcoded 25 did.
_PER_Q_MAX = sum(category_max("per_question").values())


# ── Structured-output schemas ────────────────────────────────────────────────────

class _Problem(BaseModel):
    checkpoint: str = ""        # checkpoint id, e.g. "2.5"
    reason: str = ""


class _OneCriticScore(BaseModel):
    qid: str
    problems: List[_Problem] = Field(default_factory=list)   # only the NOT-met checkpoints


class _CriticBatch(BaseModel):
    scores: List[_OneCriticScore] = Field(default_factory=list)


class _OneBriefing(BaseModel):
    qid: str
    summary: str = ""
    suggested_fix: str = ""


class _BriefingBatch(BaseModel):
    cards: List[_OneBriefing] = Field(default_factory=list)


class _DistillRule(BaseModel):
    rule: str = ""
    checkpoint_ref: str = ""
    promote: bool = False


# ── Renderers ─────────────────────────────────────────────────────────────────────

def _render_checkpoints(checkpoints: List[Dict[str, Any]]) -> str:
    lines = []
    for c in checkpoints:
        lines.append(
            f"[{c['id']}] {c['name']} ({c['category']})\n"
            f"  criterion: {c['criterion']}\n"
            f"  met when: {c['met_when']}\n"
            f"  good: {c['good_example']}\n"
            f"  bad: {c['bad_example']}"
        )
    return "\n".join(lines)


def _render_questions(questions: List[Question]) -> str:
    out = []
    for q in questions:
        opts = "\n".join(f"  {k}: {v}" for k, v in sorted(q.options.items()))
        out.append(
            # Feature 7: include the CODE/INPUT/OUTPUT fields so the critic can SEE a code question's
            # snippet — otherwise checkpoints 1.10/6.1 falsely fire "code missing" on questions that
            # carry their code in the CODE field (mirrors the optimizer's render at _run_optimize).
            f"qid: {q.qid}\nQUESTION: {q.question_text}\n{render_code_fields(q)}{opts}\n"
            f"CORRECT: {q.correct_option}\nEXPLANATION: {q.explanation}\n"
            f"LEARNING_OUTCOME: {q.learning_outcome}"
        )
    return "\n---\n".join(out)


def _fb_block(category: str | None = None, query: str = "") -> str:
    """Render feedback rules for a prompt slot. `query` (a problem/dimension description) enables
    semantic selection in semantic/hybrid mode; blank query → frequency ranking (the critic, which
    runs before any failure exists, passes no query)."""
    rules = relevant_feedback_rules(app_store(), query, k=8, category=category)
    return "\n".join(f"- {r}" for r in rules) if rules else "(none yet)"


# ── LLM helpers ───────────────────────────────────────────────────────────────────

# The checkpoint a question is flagged on when the critic could NOT evaluate it. Any unmet checkpoint
# now fails the strict gate → band=red → it routes to the human reviewer instead of silently passing
# (see _run_critic_batch). 3.1 (answer validity) is used so the failure reads clearly as "key unverified".
_UNEVALUATED_CP = "3.1"


def _option_length_giveaway(q: Question) -> tuple[bool, str]:
    """Deterministic backstop for checkpoint 2.1 / 3.2 (correct answer must not be a length giveaway).

    The LLM critic reliably catches egregious length giveaways but can miss a moderate one (observed:
    a 23-word correct option vs an 11-word longest distractor banded green). This mechanical check
    flags only a CLEAR outlier — the single correct option is ≥1.8× the longest distractor AND ≥7
    words longer — so a naturally-fuller answer isn't flagged. Skips True/False, multi-select, and
    option-less types (length parity isn't the bar there)."""
    # Skip option shapes where length is intrinsic to the FORMAT, not a giveaway: statement-combination
    # ("Only Statement I" / "Both Statement I and Statement II…"), and all/none-of-the-above. (True/False
    # and multi-select are already excluded by the option-count / single-correct guards below.) Without
    # this, a legitimate statement-based question with a longer correct combination would be falsely
    # flagged a "length giveaway" and pushed to the gate as red.
    if q.variant_type in ("sb_two", "all", "none") or "statement i" in (q.question_text or "").lower():
        return False, ""
    opts = q.options or {}
    correct = [c.strip() for c in (q.correct_option or "").split(",") if c.strip()]
    if len(opts) < 3 or len(correct) != 1 or correct[0] not in opts:
        return False, ""
    wc = {k: len((v or "").split()) for k, v in opts.items()}
    cw = wc[correct[0]]
    distractors = [w for k, w in wc.items() if k != correct[0]]
    mx = max(distractors) if distractors else 0
    if mx and cw >= 1.8 * mx and (cw - mx) >= 7:
        return True, (f"The correct option is {cw} words while the longest distractor is {mx} — the "
                      "correct answer is noticeably longer/more detailed, which gives it away.")
    return False, ""


# Checkpoint 1.11 forbids meta-references to the source ("according to the reading material", …) in
# BOTH the stem and the explanation. It is a string-level rule handed to an LLM critic, so it is caught
# only intermittently: an audit of 2,334 exported questions found 18 stems carrying the phrase — every
# one a VARIANT, none a base question, because the variant/rewrite prompts used to scope the rule to
# EXPLANATION only. The prompts are fixed, and this is the deterministic backstop, exactly parallel to
# `_option_length_giveaway` for 2.1/3.2: a rule a regex can decide should never depend on a judgement.
_SOURCE_NOUN = r"(?:reading\s+)?(?:material|session|text|passage|content|document|reading|lesson|module)s?"
_META_REFERENCE = re.compile(
    # "according to / as per / based on / referenced in ... the material"
    r"\b(?:according to|as per|based on|referenced in)\s+(?:the\s+|its\s+|this\s+)?" + _SOURCE_NOUN + r"\b"
    # "(as) stated / mentioned / described / shown / explained / listed / covered IN the material"
    r"|\b(?:stated|mentioned|described|shown|explained|listed|covered|given|discussed)\s+"
    r"(?:earlier\s+|above\s+)?in\s+the\s+" + _SOURCE_NOUN + r"\b"
    # bare "per" only when followed by "the" — otherwise it is rate phrasing ("questions per session",
    # "cost per document"), which is legitimate question content and must NOT be flagged.
    r"|\bper\s+the\s+" + _SOURCE_NOUN + r"\b"
    r"|\bin the (?:text|passage|reading|material)\b"
    r"|\bas mentioned above\b"
    r"|\bfrom the reading material\b",
    re.IGNORECASE,
)


# Scope-limiting absolutes. Deliberately a narrow list: "only / always / never / exclusively /
# cannot" are the words that actually showed up in the measured cases. "all", "none", "no" and "must"
# are excluded because they appear in legitimate option text ("all users", "must be closed") and in the
# All/None-of-the-above formats themselves.
_ABSOLUTE = re.compile(
    r"\b(?:only|always|never|exclusively|cannot|can\u2019t|can't|impossible)\b"
    r"|\bin all cases\b|\bunder no circumstances\b",
    re.IGNORECASE,
)
# Formats where absolute-laden options are the format, not a tell: All/None-of-the-above put the
# discriminator in a fixed final phrase, and True/False has nothing to eliminate.
_ABSOLUTES_EXEMPT_TYPES = {"all", "none", "tf_true", "tf_false", "cotf"}


def _absolutes_only_distractors(q: Question) -> tuple[bool, str]:
    """Deterministic backstop for checkpoint 5.3 (no answer-by-elimination).

    Fires when EVERY wrong option carries a scope-limiting absolute and the correct one carries none —
    the classic tell that lets a learner pick the answer without reading the stem. Measured at 16.1%
    (120 of 745) of option-bearing questions in this repo's own output, and the LLM critic catches it
    only intermittently (it missed one of four planted cases under test), which is exactly the
    situation the existing `_option_length_giveaway` / `_meta_reference` backstops exist for.

    Conservative by construction — it needs a single correct option, at least two distractors, and a
    clean split (all distractors absolute, correct one not), so a question where the absolute IS the
    thing being tested is not flagged.
    """
    if (q.variant_type or "") in _ABSOLUTES_EXEMPT_TYPES:
        return False, ""
    opts = q.options or {}
    correct = [c.strip() for c in (q.correct_option or "").split(",") if c.strip()]
    if len(correct) != 1 or len(opts) < 3:
        return False, ""                       # multi-select / True-False shapes: nothing to compare
    values = {k: (v or "").strip() for k, v in opts.items()}
    if {v.lower() for v in values.values()} <= {"true", "false"}:
        return False, ""
    right = values.get(correct[0], "")
    wrong = [v for k, v in values.items() if k != correct[0]]
    if len(wrong) < 2 or _ABSOLUTE.search(right):
        return False, ""                       # correct option is qualified too → no free elimination
    if all(_ABSOLUTE.search(w) for w in wrong):
        hits = sorted({m.group(0).lower() for w in wrong for m in [_ABSOLUTE.search(w)] if m})
        return True, ("Every wrong option is qualified by an absolute "
                      f"({', '.join(repr(h) for h in hits)}) while the correct option is not, so the "
                      "answer can be picked by elimination without reading the stem. Rewrite the "
                      "distractors as specific, plausible mistakes instead.")
    return False, ""


# A stem that presents numbered statements. Matches "Statement I", "Statement 1", "Statements I and II".
_STATEMENT_STEM = re.compile(r"\bstatements?\s*(?:I\b|1\b|one\b)", re.IGNORECASE)
# A line that is itself just a numbered statement, e.g. "**Statement II:** the parameters field …".
_STATEMENT_LINE = re.compile(r"^\W*statement\s*(?:[IVX]+|\d+|one|two|three)\b\s*\W*:", re.IGNORECASE)
# A clause that actually poses a task. Checked ONLY against the stem's tail (see below), because
# interrogative words occur constantly inside declarative statements — "the description field tells
# the LLM WHAT the function does" is not a question, and scanning the whole stem for "what" produced
# exactly that false negative under test.
_ASKS_SOMETHING = re.compile(
    r"\b(?:which|what|how|why|who|whom|when|where)\b"
    r"|\b(?:identify|select|choose|determine|decide|evaluate|pick|state)\b"
    r"|\b(?:is|are)\s+(?:correct|true|false|incorrect)\b",
    re.IGNORECASE,
)


def _statement_without_question(q: Question) -> tuple[bool, str]:
    """Deterministic backstop for checkpoint 1.9 (statement-type questions).

    Fires when a stem numbers statements but never asks anything — the learner is shown two claims and
    four combination options with no question posed. Measured at 143 of 265 statement-based questions
    (54%) in this repo's own exports, and neither the prompt nor the rubric could catch it: prompts
    11/17 specify the statements and the option set and then stop, and 1.9's criterion only policed
    whether each statement was independently verifiable, so a flag-based critic had nothing to flag.

    Conservative by construction, in three ways: a question mark anywhere settles it; the asking
    clause is looked for only in the stem's TAIL (the last non-statement line), since that is where
    the mandated form puts it and since interrogative words appear freely inside the statements
    themselves; and a tail that is still a numbered statement means nothing was asked.
    """
    stem = (q.question_text or "").strip()
    if not _STATEMENT_STEM.search(stem):
        return False, ""                       # not a statement-type stem — nothing to check
    if "?" in stem:
        return False, ""                       # a question mark means something is being asked
    lines = [ln.strip() for ln in stem.splitlines() if ln.strip()]
    tail = lines[-1] if lines else ""
    # A tail that is itself a numbered statement cannot be the question.
    if not _STATEMENT_LINE.match(tail) and _ASKS_SOMETHING.search(tail):
        return False, ""
    return True, ("The stem lists numbered statements but never asks anything, so the learner sees "
                  "two claims and no question. Add an explicit closing question — e.g. "
                  "'Which of the given statements is/are correct?' — keeping the statements as they are.")


def _meta_reference(q: Question) -> tuple[bool, str]:
    """Deterministic backstop for checkpoint 1.11 (no meta-references to the source material).

    Scans the stem, every option and the explanation. Returns (True, reason) naming the offending
    field and the matched phrase so the optimize round (prompts 08 / 12) has something concrete to
    rewrite — that existing loop already knows how to strip the phrase, so nothing new blocks here.
    """
    fields = [("question text", q.question_text or ""), ("explanation", q.explanation or "")]
    fields += [(f"option {k}", v or "") for k, v in sorted((q.options or {}).items())]
    for label, text in fields:
        m = _META_REFERENCE.search(text)
        if m:
            return True, (f"The {label} refers to the source material ({m.group(0)!r}). A learner "
                          "never sees the reading material, so state the fact directly instead.")
    return False, ""


def _score_from_problems(q: Question, problems, run_id) -> dict:
    """Build a question's score dict from the critic's flagged problems (flag-based: anything not
    flagged counts as met). Unknown checkpoint ids are surfaced as a warning, not silently dropped."""
    met = {cid: True for cid in _PER_Q_IDS}
    reasons: Dict[str, str] = {}
    for p in problems:
        if p.checkpoint in met:
            met[p.checkpoint] = False
            reasons[p.checkpoint] = p.reason
        elif p.checkpoint:
            # Fix C: a flag for a non-existent checkpoint means the critic misfired — make it visible.
            emit(run_id, "critic", {"qid": q.qid, "warn": f"unknown checkpoint id '{p.checkpoint}' ignored"},
                 level="warn")
    # The critic sees one checkpoint list for the whole batch, so it can flag a checkpoint that does
    # not apply to THIS question's variant format (e.g. 1.13's stem-length cap on a Match question).
    # Scoring already ignores those, but the reason would still be shown on the gate card as a defect
    # that didn't actually count — drop them here so what the reviewer reads matches what was scored.
    _exempt_here = {c.id for c in CHECKPOINTS
                    if not checkpoint_applies(c, q.question_type, q.variant_type)}
    for cid in _exempt_here & set(reasons):
        reasons.pop(cid, None)
        met[cid] = True     # keep `met` internally consistent with the score that gets computed

    # Deterministic backstop: a clear correct-option length giveaway the critic may have missed.
    # Skipped for the formats where option length is intrinsic (already handled inside the helper).
    if met.get("2.1", False):
        gv, why = _option_length_giveaway(q)
        if gv:
            met["2.1"] = False
            reasons["2.1"] = why
    # Same treatment for 1.11 — a phrase match, not a judgement call.
    if met.get("1.11", False):
        mr, why = _meta_reference(q)
        if mr:
            met["1.11"] = False
            reasons["1.11"] = why
    # ...and for 1.9, where "numbers statements but asks nothing" is a pure text property.
    if met.get("1.9", False):
        sq, why = _statement_without_question(q)
        if sq:
            met["1.9"] = False
            reasons["1.9"] = why
    # ...and for 5.3, where "every distractor is hedged but the answer isn't" is mechanically decidable.
    if met.get("5.3", False):
        ab, why = _absolutes_only_distractors(q)
        if ab:
            met["5.3"] = False
            reasons["5.3"] = why
    # Feature 7: score against the checkpoints applicable to THIS question's type (code questions add
    # the 6.x; a plain text question is unaffected). `variant_type` additionally drops checkpoints that
    # penalise a shape the variant's own format REQUIRES — e.g. 1.13's ~30-word stem cap against a
    # Match-the-following question, whose two labelled columns cannot fit in 30 words. Without this the
    # strict gate reds a question for correctly following its contract, and (now that a red question is
    # held back from the export) would silently delete the format it was asked to produce.
    sc = score_question(met, "per_question", q.question_type, q.variant_type)
    return {
        "qid": q.qid, "scope": "per_question", "met": met, "reasons": reasons,
        "category_points": sc["category_points"], "category_max": sc["category_max"],
        "category_min": sc["category_min"], "points": sc["points"], "max_points": sc["max_points"],
        "band": sc["band"], "passed": sc["pass"],
    }


def _unevaluated_score(q: Question, run_id) -> dict:
    """Fail-SAFE verdict for a question the critic couldn't score: flag answer-validity → red, so it
    goes to the human gate. The opposite (the old default) silently passed the whole batch green."""
    emit(run_id, "critic", {"qid": q.qid, "warn": "critic could not evaluate — flagged for human review"},
         level="warn")
    problems = [_Problem(checkpoint=_UNEVALUATED_CP, reason="Critic could not evaluate this question — flagged for human review.")]
    return _score_from_problems(q, problems, run_id)


def _run_critic_batch(run_id, set_content, ck_block, batch: List[Question], fb: str,
                      *, cacheable: bool = True) -> Dict[str, dict]:
    """Score a batch against the per-question checkpoints. Returns {qid: score-dict}.

    Resilient: the structured-output call is retried once (it can transiently fail to parse). If a
    question is STILL unscored after that, it is failed-safe to red and flagged for human review —
    never silently passed. (Previously a failed batch defaulted every question to all-met = green.)
    """
    # Prompt-cached: set_content + checkpoints + feedback_rules are byte-identical for every batch in
    # a run (and shared with the variant critic, which calls this same function), while the questions
    # differ per batch and sit last in the template. Marking that leading span cacheable turns the
    # repeated ~9k-token prefix into ~0.1x-priced cache reads. Measured baseline before this: 214,376
    # input tokens across 21 batches on one classroom_quiz run — 63% of the run's entire input.
    # `cacheable=False` when no other call will share this prefix: a cache WRITE bills at ~1.25x input,
    # so marking a one-off prefix cacheable is a pure 25% surcharge with no reader to recover it.
    filler = fill_cached if cacheable else (lambda t, _m, **v: [{"type": "text", "text": fill(t, **v)}])
    blocks = filler(
        load_prompt("07_rubric_critic"), "questions",
        set_content=set_content,
        checkpoints=ck_block,
        feedback_rules=fb,
        questions=_render_questions(batch),
    )
    prompt = blocks_text(blocks)      # provenance records the prompt as flat text, unchanged
    msg = as_user_message(blocks)

    raw: Dict[str, Any] = {}
    last_exc: Exception | None = None
    for attempt in range(2):  # one retry — parse failures are often transient
        try:
            result = traced(run_id, "rubric_critic", "07_rubric_critic", prompt,
                            lambda _p, cfg: get_critic_llm().with_structured_output(_CriticBatch).invoke(msg, config=cfg))
            raw = {s.qid: s for s in result.scores}
            break
        except Exception as exc:
            last_exc = exc
            emit(run_id, "critic", {"warn": f"critic attempt {attempt + 1} failed: {exc}"}, level="warn")
    if not raw and last_exc is not None:
        emit(run_id, "critic", {"warn": "critic failed after retry — failing affected questions safe (red)"}, level="warn")

    scores: Dict[str, dict] = {}
    for q in batch:
        s = raw.get(q.qid)
        if s is None:
            # The critic returned nothing for this question (call failed, or it omitted the qid) →
            # fail safe to red + human review rather than assume it passed.
            scores[q.qid] = _unevaluated_score(q, run_id)
        else:
            scores[q.qid] = _score_from_problems(q, s.problems, run_id)
    return scores


def chunked(items: List[Any], size: int) -> List[List[Any]]:
    """Split `items` into consecutive chunks of at most `size` (never empty, never padded)."""
    n = max(1, int(size or 1))
    return [items[i:i + n] for i in range(0, len(items), n)]


def rewrite_output_ok(run_id: str, stage: str, label: str, resp) -> str:
    """Return a rewrite call's text, after checking it is actually usable.

    Both optimizers used to take `.content` on trust. Two failure modes were happening silently and
    cost real money for nothing:
      * **Empty content.** The model spent the entire output budget on reasoning tokens and returned no
        text at all — measured 13 times historically, ~208,000 billed output tokens for zero rewrites.
      * **Truncation.** `finish_reason == "length"` means the cap cut the reply mid-set, so
        `parse_mcq_blocks` silently drops the tail blocks and those rewrites are lost.
    Neither was visible because this path has no `finish_reason` check (unlike the streamed generation
    path, which has `flush_and_check_generation`). Surfacing them makes a wasted call loud instead of
    invisible; batching (`settings.optimize_batch_size`) is what stops them happening.
    """
    text = (getattr(resp, "content", "") or "")
    finish = (getattr(resp, "response_metadata", None) or {}).get("finish_reason") or ""
    if not text.strip():
        emit(run_id, "optimizer", {"set": label, "stage": stage, "finish_reason": finish,
             "error": "the rewrite call returned NO text (the whole output budget went to reasoning "
                      "tokens) — nothing was fixed and the call is billed in full"}, level="error")
        return ""
    if finish == "length":
        emit(run_id, "optimizer", {"set": label, "stage": stage,
             "warn": "the rewrite was TRUNCATED at the output cap — trailing rewrites in this batch were "
                     "lost. Lower `optimize_batch_size` if this recurs."}, level="warn")
    return text


def pmap_prefix_warmed(batches: List[tuple], fn) -> List[Any]:
    """Run ONE batch per distinct cache prefix first, then the rest concurrently.

    The critic's cached prefix is per-label (it embeds that label's set text). `pmap` launched every
    batch of a label simultaneously — measured from provenance, all six same-prefix calls started
    within 2 ms — so every one was a cache WRITE (~1.25x input) and none was a READ (~0.1x). Landing a
    single write per prefix before the wave is what makes the remaining calls reads.

    Costs one call of extra latency per distinct prefix (2 for a classroom run) and is skipped entirely
    when a prefix has only one batch, where caching cannot pay off at all. `batches[i][0]` is the
    prefix-defining content.
    """
    if not batches:
        return []
    per_prefix: Dict[Any, List[int]] = {}
    for i, b in enumerate(batches):
        per_prefix.setdefault(b[0], []).append(i)
    warm = {idxs[0] for idxs in per_prefix.values() if len(idxs) > 1}
    lone = {idxs[0] for idxs in per_prefix.values() if len(idxs) == 1}

    results: List[Any] = [None] * len(batches)
    for i in sorted(warm):                                  # sequential: land the cache write
        try:
            results[i] = fn(batches[i], True)
        except Exception:
            results[i] = None
    rest = [i for i in range(len(batches)) if i not in warm]
    if rest:
        for i, r in zip(rest, pmap(lambda idx: fn(batches[idx], idx not in lone), rest)):
            results[i] = r
    return results


def _run_optimize(run_id, label, set_content, failing: List[Question], scores: Dict[str, dict]) -> List[Question]:
    """Rewrite the failing questions, fixing exactly their not-met checkpoints. Returns parsed blocks."""
    payload = []
    failed_reasons: List[str] = []
    for q in failing:
        sc = scores.get(q.qid, {})
        failed = "\n".join(
            f"  - {cid} ({_CP_NAME.get(cid, '')}): {sc.get('reasons', {}).get(cid, '')}"
            for cid, ok in sc.get("met", {}).items() if not ok
        )
        failed_reasons.extend(
            f"{_CP_NAME.get(cid, cid)}: {sc.get('reasons', {}).get(cid, '')}"
            for cid, ok in sc.get("met", {}).items() if not ok
        )
        opts = "\n".join(f"  {k}: {v}" for k, v in sorted(q.options.items()))
        payload.append(
            f"QUESTION_KEY: {q.question_key}\nQUESTION_TEXT: {q.question_text}\n{render_code_fields(q)}{opts}\n"
            f"CORRECT_OPTION: {q.correct_option}\nEXPLANATION: {q.explanation}\n"
            f"FAILED CHECKPOINTS:\n{failed}"
        )
    # The failures ARE the problem to match feedback against (semantic/hybrid mode).
    prompt = fill(
        load_prompt("08_rubric_optimize"),
        set_content=set_content,
        feedback_rules=_fb_block(query="\n".join(failed_reasons)),
        failing_questions="\n---\n".join(payload),
    )
    try:
        resp = traced(run_id, "rubric_optimize", "08_rubric_optimize", prompt,
                      lambda p, cfg: get_llm().invoke(p, config=cfg))
    except Exception as exc:
        emit(run_id, "optimizer", {"set": label, "warn": f"optimize failed: {exc}"}, level="warn")
        return []
    raw = rewrite_output_ok(run_id, "rubric_optimize", label, resp)
    return parse_mcq_blocks(raw, label) if raw else []


def _run_briefings(run_id, source_excerpt, nongreen: List[Question], scores: Dict[str, dict]) -> Dict[str, dict]:
    """Plain-language reviewer cards for the non-green questions (one batched LLM call)."""
    if not nongreen:
        return {}
    flagged = []
    for q in nongreen:
        sc = scores.get(q.qid, {})
        problems = "\n".join(
            f"  - {_CP_NAME.get(cid, cid)}: {sc.get('reasons', {}).get(cid, '')}"
            for cid, ok in sc.get("met", {}).items() if not ok
        )
        flagged.append(f"qid: {q.qid}\nQUESTION: {q.question_text}\nPROBLEMS:\n{problems}")
    prompt = fill(
        load_prompt("09_gate_briefing"),
        source_excerpt=source_excerpt[:3000],
        flagged="\n---\n".join(flagged),
    )
    try:
        result = traced(run_id, "rubric_briefing", "09_gate_briefing", prompt,
                        lambda p, cfg: get_critic_llm().with_structured_output(_BriefingBatch).invoke(p, config=cfg))
        return {c.qid: {"summary": c.summary, "suggested_fix": c.suggested_fix} for c in result.cards}
    except Exception as exc:
        emit(run_id, "rubric_done", {"warn": f"briefing failed: {exc}"}, level="warn")
        return {}


def _distill_rejection(run_id, category, rejection_text, existing_rules) -> _DistillRule | None:
    prompt = fill(
        load_prompt("10_rubric_feedback_distill"),
        category=category,
        rejection=rejection_text,
        existing_rules="\n".join(f"- {r}" for r in existing_rules) if existing_rules else "(none)",
    )
    try:
        return traced(run_id, "rubric_distill", "10_rubric_feedback_distill", prompt,
                      lambda p, cfg: get_critic_llm().with_structured_output(_DistillRule).invoke(p, config=cfg))
    except Exception as exc:
        emit(run_id, "finalize", {"warn": f"distill failed: {exc}"}, level="warn")
        return None


# ── Category helpers (which rubric category a rejection belongs to) ───────────────

def _primary_failed_category(score: dict) -> str:
    """The category a rejection should teach. If answer-validity actually failed, teach that (key
    safety is paramount); else the tightest-failing category; else (a passing question rejected on
    judgment) the category with the smallest margin.

    NB: under the strict binary rubric `band == "red"` means *any* checkpoint missed — not
    specifically an answer-validity miss — so we must inspect the per-category points, not the band.
    """
    cmin, cpts = score.get("category_min", {}), score.get("category_points", {})
    failed = [cat for cat in cmin if cpts.get(cat, 0) < cmin[cat]]
    if ANSWER_VALIDITY in failed:
        return ANSWER_VALIDITY
    if failed:
        return min(failed, key=lambda c: cpts.get(c, 0) - cmin[c])
    if cmin:
        return min(cmin, key=lambda c: cpts.get(c, 0) - cmin[c])
    return "Question Text Quality"


def _first_not_met_in_category(score: dict, category: str) -> str:
    for cid, ok in score.get("met", {}).items():
        if not ok and _CP_CATEGORY.get(cid) == category:
            return cid
    # Fall back to any checkpoint in the category (for promotion target).
    for cid, cat in _CP_CATEGORY.items():
        if cat == category:
            return cid
    return ""


# ── Nodes ──────────────────────────────────────────────────────────────────────────

def rubric_score(state: Dict[str, Any]) -> Dict[str, Any]:
    """Evaluate ⟲ optimize the accepted questions against the per-question checkpoints."""
    run_id = state["run_id"]
    questions: List[Question] = [
        q if isinstance(q, Question) else Question(**q) for q in state.get("rubric_questions", [])
    ]
    set_plan = state.get("set_plan", {})
    if not questions:
        emit(run_id, "rubric_done", {"scored": 0, "green": 0, "red": 0, "flagged": 0})
        return {"critic_scores": {}, "briefings": {}, "rubric_iteration": 0, "flagged_for_human": []}

    rubric = load_rubric(app_store())
    per_q = [c for c in rubric["checkpoints"] if c.get("scope") == "per_question"]
    ck_block = _render_checkpoints(per_q)
    fb = _fb_block(query=authoring_query([q.learning_outcome for q in questions]))

    labels = present_labels(state)   # ("set_a","set_b") classroom | ("pool",) practice — Feature 8

    def set_text(label: str) -> str:
        return (set_plan.get(label) or {}).get("text", "")

    bs = settings.critic_batch_size

    def _score_questions(qs: List[Question], round_no: int) -> Dict[str, dict]:
        """Score `qs` against the per-question checkpoints, all batches concurrently (one wave)."""
        batches = []
        for label in labels:
            lqs = [q for q in qs if q.set_label == label]
            content = set_text(label)
            for i in range(0, len(lqs), bs):
                batches.append((content, lqs[i:i + bs]))
        results = pmap_prefix_warmed(
            batches, lambda b, cache: _run_critic_batch(run_id, b[0], ck_block, b[1], fb, cacheable=cache))
        out: Dict[str, dict] = {}
        for r in results:
            if r:
                out.update(r)
        for qid, sc in out.items():
            emit(run_id, "critic", {
                "qid": qid, "band": sc["band"], "pass": sc["passed"],
                "points": sc["points"], "max_points": sc["max_points"], "round": round_no,
            })
        return out

    by_qid: Dict[str, Question] = {q.qid: q for q in questions}
    check_stop(run_id)   # cooperative pause/cancel before the (costly) critic scoring
    scores: Dict[str, dict] = _score_questions(list(by_qid.values()), 1)
    round_no = 1
    while round_no < MAX_RUBRIC_ROUNDS:
        check_stop(run_id)   # ...and between evaluate ⟲ optimize rounds
        failing = [by_qid[qid] for qid, sc in scores.items() if not sc["passed"] and qid in by_qid]
        if not failing:
            break
        round_no += 1
        # Optimize the failures (grouped per label so they share the right grounding text), in parallel.
        # Chunked: one call per `optimize_batch_size` failures, not one call for ALL of them. A rewrite
        # is far more output-heavy than a verdict, so an unbatched optimize ran into `llm_max_tokens`.
        groups = [(label, chunk)
                  for label in labels
                  for chunk in chunked([q for q in failing if q.set_label == label],
                                       settings.optimize_batch_size)]
        optimized: List[Question] = []
        for fixed in pmap(lambda grp: _run_optimize(run_id, grp[0], set_text(grp[0]), grp[1], scores), groups):
            for rq in (fixed or []):
                optimized.append(rq)
        # Apply the rewritten questions in place (by question_key).
        by_key = {q.question_key: q for q in failing if q.question_key}
        changed: List[Question] = []
        for rq in optimized:
            base = by_key.get(rq.question_key)
            if base is not None and structural_ok(rq)[0]:
                rq.qid, rq.set_label = base.qid, base.set_label
                rq.covers_concept = base.covers_concept or rq.covers_concept
                by_qid[rq.qid] = rq
                changed.append(rq)
        emit(run_id, "optimizer", {"round": round_no, "fixed": [q.qid for q in changed]})
        # Re-score ONLY the rewritten questions; merge with the round-1 passing scores (cost cut).
        if changed:
            scores.update(_score_questions(changed, round_no))

    questions = list(by_qid.values())
    flagged = [qid for qid, sc in scores.items() if not sc["passed"]]
    nongreen = [q for q in questions if scores.get(q.qid, {}).get("band") != "green"]
    excerpt = "\n".join(set_text(l) for l in labels)
    briefings = _run_briefings(run_id, excerpt, nongreen, scores)

    bands = {"green": 0, "red": 0}
    for sc in scores.values():
        bands[sc["band"]] = bands.get(sc["band"], 0) + 1
    emit(run_id, "rubric_done", {"scored": len(scores), **bands, "flagged": len(flagged), "rounds": round_no})

    return {
        "rubric_questions": questions, "critic_scores": scores, "briefings": briefings,
        "rubric_iteration": round_no, "flagged_for_human": flagged,
    }


def rubric_gate(state: Dict[str, Any]) -> Dict[str, Any]:
    """Show the scored questions for approve/edit/reject. Pauses via interrupt() until resumed.

    All briefing text is already in state (computed in rubric_score), so a resume re-runs this node
    cheaply with no further LLM calls.
    """
    run_id = state["run_id"]
    questions: List[Question] = [
        q if isinstance(q, Question) else Question(**q) for q in state.get("rubric_questions", [])
    ]
    scores = state.get("critic_scores", {})
    briefings = state.get("briefings", {})

    cards = []
    for q in questions:
        sc = scores.get(q.qid, {})
        failed = [
            {"id": cid, "name": _CP_NAME.get(cid, cid), "category": _CP_CATEGORY.get(cid, ""),
             "reason": sc.get("reasons", {}).get(cid, "")}
            for cid, ok in sc.get("met", {}).items() if not ok
        ]
        cards.append({
            "qid": q.qid, "set_label": q.set_label, "question": q.model_dump(),
            "band": sc.get("band", "red"), "pass": sc.get("passed", False),
            "points": sc.get("points", 0),
            # Fall back to the real per-question total rather than a stale literal.
            "max_points": sc.get("max_points", _PER_Q_MAX),
            "category_points": sc.get("category_points", {}), "category_min": sc.get("category_min", {}),
            "failed_checkpoints": failed, "briefing": briefings.get(q.qid, {}),
        })
    cards.sort(key=lambda c: (1 if c["pass"] else 0, c["band"] == "green"))  # flagged first

    flagged = sum(1 for c in cards if not c["pass"])
    # Coverage invariant, stated explicitly rather than relying on the `sc.get("passed", False)` default
    # above: if any question has no score entry at all (its critic batch was lost — `pmap` turns a
    # worker exception into a None slot), the set is NOT all-green and must never auto-continue. Now
    # that a non-passing question is held back from the export, an unnoticed auto-approve here would
    # silently drop it instead of showing it to a reviewer.
    unscored = [q.qid for q in questions if q.qid not in scores]
    if unscored:
        emit(run_id, "rubric", {
            "error": f"{len(unscored)} question(s) were never scored — the rubric gate will not "
                     "auto-continue. They are shown as failing so they get a human decision.",
            "unscored_qids": unscored,
        }, level="error")
    payload = {"gate": "rubric", "cards": cards, "flagged": flagged}
    # Auto-continue when every question passed (nothing flagged): don't ask the reviewer to
    # rubber-stamp an all-green set — approve all and proceed. The gate only pauses when there's a
    # flagged question that genuinely needs a human decision. (Learning is unaffected: an all-pass set
    # has nothing to reject; generation + variants gates still run.)
    if flagged == 0 and not unscored:
        emit(run_id, "rubric_done", {"scored": len(cards), "flagged": 0, "auto_approved": len(cards)})
        return {"rubric_decisions": {}, "status": "running"}
    # Carry the full cards on the SSE event too, so the UI renders the gate without a follow-up
    # fetch (avoids racing the checkpoint commit, same as generation's set_done payload).
    emit(run_id, "awaiting_human", {"gate": "rubric", "cards": cards, "flagged": flagged})
    flush_events()   # persist the gate event before parking, so a server kill can't lose it
    decisions = interrupt(payload)
    decisions = decisions or []
    return {"rubric_decisions": {d["qid"]: d for d in decisions if d.get("qid")}, "status": "running"}


def finalize(state: Dict[str, Any]) -> Dict[str, Any]:
    """Apply approve/edit/reject → carry survivors (in state) to the variants phase → learn from rejections."""
    run_id = state["run_id"]
    questions: List[Question] = [
        q if isinstance(q, Question) else Question(**q) for q in state.get("rubric_questions", [])
    ]
    scores = state.get("critic_scores", {})
    decisions: Dict[str, Any] = state.get("rubric_decisions", {})

    store = app_store()   # for _handle_rejection's feedback writes
    approved, rejected, promoted = [], [], []
    held_back: List[Dict[str, Any]] = []
    edited_count = 0
    edited_qids: List[str] = []
    for q in questions:
        d = decisions.get(q.qid)
        action = (d or {}).get("action")
        if action == "reject":
            rejected.append(q.model_dump())
            cp = _handle_rejection(run_id, store, q, scores.get(q.qid, {}), d)
            if cp:
                promoted.append(cp)
            continue
        final_q = q
        # "improve" (Feature 6): apply the accepted LLM rewrite, then distill the feedback to memory.
        if action == "improve" and (d or {}).get("edited"):
            cand = Question(**{**q.model_dump(), **d["edited"], "qid": q.qid, "set_label": q.set_label})
            if structural_ok(cand)[0]:
                final_q, edited_count = cand, edited_count + 1
                edited_qids.append(q.qid)
            else:
                # The accepted rewrite no longer validates — keep the original rather than ship a
                # broken question, but surface it so the downgrade is never silent (Item 0).
                emit(run_id, "finalize", {"qid": q.qid, "warn":
                     "improved question failed re-validation — keeping the original instead"}, level="warn")
            cp = persist_improve_feedback(run_id, store, final_q, scores.get(q.qid, {}),
                                          (d or {}).get("feedback_text", ""))
            if cp:
                promoted.append(cp)
        # A question that FAILED the rubric is held back unless a human explicitly approved (or
        # improved) it. Previously every question without a `reject` fell through to `approved`, so a
        # red band was purely advisory: headless runs (which submit no decisions at all) exported the
        # whole set regardless of score, and the rubric's own checkpoints — Bloom level, giveaway
        # option length, elimination — never actually gated anything.
        #
        # `sc` missing entirely means the question was never scored (e.g. its critic batch was lost),
        # which is treated as NOT passed for the same fail-safe reason `_unevaluated_score` is red.
        sc = scores.get(q.qid) or {}
        passed = bool(sc.get("passed"))
        if not passed and action not in ("approve", "improve"):
            held_back.append({
                "qid": q.qid, "question_key": q.question_key,
                "band": sc.get("band", "unscored"),
                "failed": sorted((sc.get("reasons") or {}).keys()),
            })
            continue
        # approve (explicit), improve, or a green question with no decision needed; survivors are
        # carried to the variants phase via state (`rubric_approved`), not the store.
        approved.append(final_q.model_dump())

    bands = {"green": 0, "red": 0}
    for sc in scores.values():
        bands[sc.get("band", "red")] = bands.get(sc.get("band", "red"), 0) + 1
    summary = {**bands, "approved": len(approved), "rejected": len(rejected),
               "edited": edited_count, "edited_qids": edited_qids, "held_back": len(held_back)}
    emit(run_id, "finalize", {**summary, "promoted": promoted})
    if held_back:
        # Error level, not warn: a question silently vanishing between the gate and the export is the
        # exact failure mode that made the old advisory-only band hard to notice.
        emit(run_id, "finalize", {
            "error": f"{len(held_back)} question(s) held back — failed the rubric with no explicit "
                     "approval. Approve or improve them at the rubric gate to include them.",
            "held_back_questions": held_back,
        }, level="error")
    return {
        "rubric_approved": approved, "rubric_rejected": rejected, "rubric_summary": summary,
        "rubric_held_back": held_back,
        # Not terminal anymore: the variants phase (Feature 5) continues in the same run.
        "promoted_checkpoints": promoted, "critic_scores": scores, "status": "running",
    }


def _handle_rejection(run_id, store, q: Question, score: dict, d: dict) -> str | None:
    """Distill one rejection into a generic, category-tagged rule; promote the checkpoint on recurrence."""
    reasons = (d or {}).get("rejection_reasons", []) or []
    note = (d or {}).get("feedback_text", "") or ""
    category = _primary_failed_category(score)
    cp_ref = _first_not_met_in_category(score, category)
    existing = top_feedback_rules(store, k=8, category=category)
    rejection_text = (
        f"Reasons: {', '.join(reasons) or '(none)'}\n"
        f"Reviewer note: {note or '(none)'}\n"
        f"Question (for context only): {q.question_text[:200]}"
    )
    res = _distill_rejection(run_id, category, rejection_text, existing)
    if res is None or not res.rule.strip():
        return None
    ref = res.checkpoint_ref or cp_ref
    hits = put_feedback_rule(store, res.rule.strip(), source="rubric_gate", category=category, checkpoint_ref=ref)
    if res.promote and hits >= settings.rubric_promote_threshold:
        return promote_checkpoint_from_feedback(store, ref, res.rule.strip())
    return None
