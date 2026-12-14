## Common Context Failures and Fixes

### Failure 1: Context Poisoning

**What happens:** The AI saves incorrect information and keeps using it in future responses.

**Example:** One piece of bad data spreads and affects all future decisions.

**Fixes:**

*   Check if information is accurate before saving
*   Only allow trusted sources to write to memory
*   Keep questionable information separate until confirmed

### Failure 2: Context Distraction

**What happens:** Too much information makes the model lose focus on what matters.

**Fixes:**

*   Summarize old conversations instead of keeping everything
*   Pull only the relevant parts, not entire documents
*   Delete outdated or completed information
*   Keep only what's needed for the current task

### Failure 3: Context Confusion

**What happens:** The AI gets confused when it receives too many tools or unclear instructions about what to do.

**Fixes:**

*   Write clear, specific tool descriptions (not vague ones)
*   Show examples of when to use each tool
*   Set clear rules for which tool handles what
*   Use structured formats so the model knows what to expect

### Failure 4: Context Clash

**What happens:** Contradictory information from different sources creates inconsistent behavior.

**Fixes:**

*   Set priority order (which source to trust)
*   Add rules for handling conflicts automatically
*   Remove old information that contradicts new facts
*   Keep one single source of truth for each type of data

---

## Core Context Engineering Techniques

### Technique 1: Writing Context

Saving information outside the context window for later use.

**The Problem and Solution**

<b>Problem:</b>Complex multi-step tasks overload the context window with too much information.

<b>Solution:</b>Use a "scratchpad" — external storage where the AI saves notes, plans, and intermediate results outside the main context window.

** Implementation Methods**

*   File writes (simple text files or JSON)
*   Database inserts (vector databases, SQL databases)
*   Structured memory (LangGraph state, message queues)
*   Long-term memory systems (LangGraph state)

** Benefits**

1.  <b>Prevents overload</b> — Stays within token limits
2.  <b>Remembers across sessions</b> — Information persists between conversations
3.  <b>Keeps AI focused</b> — Main context stays clean and relevant

** Example: Claude Code's Scratchpad**

When working on a large codebase, Claude Code uses a "think" tool as a scratchpad:

```json
{
  "name": "think",
  "thought": "User wants to refactor the login module. Let me consider the current structure, identify pain points, and plan the approach before making changes..."
}
```

Notes are saved outside the main conversation, preventing it from being lost as the context fills up with code.

<MultiLineWarning text="Research Result">

Anthropic found the "think" tool improved performance by 54% on complex customer service tasks.

</MultiLineWarning>

### Technique 2: Selecting Context

Retrieving exactly the right information when needed. Rather than giving the model everything, pull in information dynamically based on the current task.

**Methods**

<b>Retrieval Augmented Generation (RAG):</b>

*   Use semantic search to find relevant documents
*   Hybrid search combining keyword + semantic matching
*   Return only relevant sections, not entire documents

<b>Tool-Based Selection:</b>

*   Model calls specific tools to fetch needed data
*   Tools return structured, filtered information
*   Example: Instead of loading entire database, query for specific records

<b>Contextual Retrieval:</b>

*   Fetch information based on current state/task
*   Use conversation context to refine what's retrieved
*   Prioritize recent and relevant info over comprehensive

### Technique 3: Compressing Context

Reducing context size while preserving important information. Reliable on longer tasks, but hard to get right.

**The Problem and Solution**

<b>Problem:</b>

*   Beyond large number of tokens, models start repeating old actions instead of thinking fresh
*   They may "forget" instructions from the beginning
*   Costs increase dramatically

<b>Solution:</b>Periodically summarize older content, keeping recent messages intact.

- Summarization
- Filtering
- Abstraction


### Technique 4: Isolating Context

Splitting work across specialized agents with focused context. Instead of one agent juggling everything, distribute work, if possible.

**Methods**

- Multi-Agent Decomposition
- Focused Context Per Agent
- Context Passing

---

## The Quality Over Quantity Principle

<b>More context ≠ Better performance.</b><br>


**Context rot:** As input context grows, LLM performance drops in unpredictable ways.

*   Longer context = higher cost AND often lower quality
*   Performance drop depends on model and task — there is no single safe limit for number of tokens
*   A focused 300-token context can outperform an unfocused 100,000+ token context

<a href="https://research.trychroma.com/context-rot" target="_blank">https://research.trychroma.com/context-rot</a>

## The Key Insight

> "Context engineering is effectively the #1 job of engineers building AI agents"
> — Cognition (Devin AI)