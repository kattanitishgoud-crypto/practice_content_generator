# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Two codebases in one repo

- **`agentic-mcq-generation-workflow/`** — the active, spec-driven LangGraph + Flask + React rebuild. **This is where essentially all current work happens.** Treat its directory as the working root (its `.env`, `.venv`, `requirements.txt`, and `.claude/` are self-contained and separate from the parent).
- **Root `utils/` + `prompts/`** — the legacy, pre-agentic pipeline: standalone `python utils/generate_*.py` scripts driven by an in-file `CONFIG` block, plus an older `utils/agents/` LangGraph package. This is the "parent" app the rebuild replaces. Don't extend it for new features unless explicitly asked; the agentic workflow exports into the parent's structured quiz format for compatibility.

(There is also **`introduction-to-genai-revamping/`** — a content/data directory, no code, for revamping the "Introduction to Gen AI" course: the revamp curriculum (`GenAI course content.xlsx`), the legacy export (`introduction_to_gen_ai_course.json`), pre-revamp decks, and session-wise reading materials. See its own `CLAUDE.md`.)

Cost rule for this project: **never default to Claude Opus.** Use Sonnet or smaller everywhere (the agent runs on `claude-haiku-4-5`, the critic on `claude-sonnet-4.5`).

## Commands (run from `agentic-mcq-generation-workflow/`)

```bash
# Setup
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # then fill in Postgres DSN + OpenRouter/embedding keys

# One-time: ingest reading material into LangGraph memory (PostgresStore)
. .venv/bin/activate && export PYTHONPATH=.
python -m backend.ingestion.cli --tree reading_materials/ \
    --curriculum docs/Gen-AI-Course-Curriculum.xlsx   # add --dry-run to preview

# Run the web app (two terminals)
python -m backend.api.app                 # Flask API on :5001
cd frontend && npm install && npm run dev  # Vite React on :5173 (proxies /api → backend)

# Headless generation run (auto-accepts every gate) — useful for end-to-end testing
python -m backend.agent.run --course <course> --session <session>

# Frontend build / preview
cd frontend && npm run build && npm run preview
```

There is **no automated test suite** and no linter configured. Verify changes by running a headless `python -m backend.agent.run` or driving the web app.

## Architecture (agentic workflow)

A single LangGraph `StateGraph` (`backend/agent/graph.py`) drives every product workflow; the entry node `assemble` forks on `state["workflow"]`:

- `classroom_quiz` (default) — 2-way set split → generate → 3 human gates (generation → rubric → variants) → export
- `mcq_practice` — single question pool, exports after the rubric gate (no variants)
- `module_quiz` — merges several sessions into one body, then the shared rubric+variants tail
- `mock_interview` (Feature 11) — harvests + verifies **real** interview questions from legitimate sources; never LLM-generated. See `backend/agent/mock_interview.py` and the evidence rules in `.claude/skills/verifying-interview-evidence/`.

Key structural facts to know before editing:

- **State** lives in `backend/domain/state.py::QuizState` (a `TypedDict`). Nodes return **delta-only** dicts. Parallel set branches write disjoint keys via commutative reducers (`merge_questions_by_qid`, `merge_dict`, `merge_iteration`); everything else is last-writer-wins.
- **Human gates** are LangGraph `interrupt`s on `thread_id == run_id`. Each gate is a separate interrupt/resume cycle persisted by a long-lived `PostgresSaver` (the checkpointer pool is opened once and retained so Neon doesn't GC-close it).
- **Run lifecycle** (`backend/agent/run.py`): each run is one daemon thread that `graph.stream()`s until it parks at a gate or finishes. `_ACTIVE` tracks live drivers; a run whose status is `running` but isn't in `_ACTIVE` is *stalled* and recoverable from the checkpointer (`recover_run`). Reviewer pause/cancel signals via `_STOP` and breaks at the next node boundary (the last super-step is always committed). Don't add per-run global state outside these module-level dicts — the design assumes single-process Flask.
- **Parallelism**: independent LLM calls inside a node fan out on a bounded thread pool (`backend/agent/concurrency.py::pmap`, `llm_max_concurrency`), **not** per-question `Send`. The only graph-level fan-out is the 2-way set split.
- **Memory** (`backend/memory.py`) is a thin wrapper over LangGraph `PostgresStore` (pgvector). Namespaces: `("content", course, session)`, `("outcomes", …)`, `("rubric_checkpoints",)`, `("rubric_config",)`, plus feedback rules. The store auto-manages tables (`store.setup()`) and embeds the indexed field on `put` — no hand-rolled DDL/embedding.
- **Self-evolving rubric**: the critic scores against checkpoints seeded from `backend/domain/rubric_seed.py`. Reviewer rejections distill into feedback rules (`backend/agent/feedback.py`); when a rule's hit count crosses `rubric_promote_threshold` the referenced checkpoint is auto-refined in memory. Feedback retrieval mode (`frequency`/`semantic`/`hybrid`) is configurable in settings.
- **LLM access** is centralized in `backend/agent/llm.py`: `get_llm()` (plain text, temp 0.4, for generation/refine which emit `-END-` MD blocks parsed by `mcq_parser.py`) and `structured(Schema)` / critic model (temp 0.0). All via OpenRouter's OpenAI-compatible endpoint. Prompts are templates in `backend/agent/prompts/*.md`.
- **Cost/observability**: exact $ per run from OpenRouter usage diffs (`backend/agent/cost.py`), with a token-price estimate fallback, converted to ₹ via live FX. LangSmith auto-tracing is opt-in via settings. Token capture/provenance in `backend/agent/provenance.py`.

### API + frontend

Flask blueprints in `backend/api/`: `agent` (run/resume/stream/recover/pause/cancel/cost/download), `content` (courses/sessions/upload), `rubric`, `feedback`. Progress streams to the browser over **SSE** (`/api/agent/stream/<run_id>`) backed by an in-memory `RunBus` with a durable batch-writer (`backend/agent/events.py`). The React app (Vite, `frontend/src/`) has pages ContentLibrary / Generate / History / RubricView / FeedbackRulesView, a `Workspace` context, and a `useAgentRun` hook consuming the SSE stream.

### Settings & config

All tunables are typed in `backend/settings.py` (pydantic-settings, reads the workflow folder's own `.env`). Notable: separate DSNs for store / agent-ops / checkpointer all default to one Neon DB; `mock_interview` source allowlists and GitHub repo lists; embedding/dedup cosine thresholds calibrated for `text-embedding-3-small`.

### mock_interview gotcha

Harvest stalls/orphans against GitHub's 60-req/hr unauthenticated limit. Set `GITHUB_TOKEN` (lifts to 5000/hr) or run with `INTERVIEW_SRC_GITHUB_ENABLED=false`.

## Project docs & skills

- **`agentic-mcq-generation-workflow/.claude/specs/`** — the authoritative spec set (`00`–`10`), built and maintained as **"as-built"** docs. `01-architecture.md` and `02-data-model.md` are the fastest way to get the full picture. `docs/dev-history/` holds per-feature implementation notes.
- **Project skills** (`.claude/skills/`): `checking-correctness` (verify code against latest library docs), `reconciling-specs` (sync specs to implementation), `optimizing-code` (dead-code/refactor sweep), `verifying-interview-evidence` (the mock_interview evidence rubric), `switch-llm-provider` (flip generation between OpenRouter and the OpenAI-compatible proxy/LiteLLM `gpt-4o` when OpenRouter credits run out — additive and reversible). Prefer these for their respective tasks.

When adding a feature, follow the existing convention: a new branch off `assemble` keyed by `workflow`, new `QuizState` fields with appropriate reducers, nodes in `backend/agent/`, and keep specs in `.claude/specs/` aligned with what you build.
