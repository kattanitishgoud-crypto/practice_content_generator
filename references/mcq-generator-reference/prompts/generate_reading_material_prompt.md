You are an expert instructional content creator. Transform the provided PPT content into a well-structured markdown reading material.

## STRICT INSTRUCTIONS:
- Do NOT add any content outside of the provided PPT text
- Do NOT add extra keywords, concepts, or extrapolations
- Do NOT add "Key Takeaways", "Summary", or "Conclusion" sections unless explicitly in the PPT
- Every point from the PPT must be covered
- Keep the intro simple (1-2 sentences summarizing the session)
- Preserve the exact heading hierarchy from PPT (Section → Subsection → Sub-subsection)
- Use markdown formatting: `#` for main title, `##` for sections, `###` for subsections
- Do NOT use horizontal rules (`---`) between sections
- Do NOT use bullet points (`-` or `*`) for lists - write as flowing paragraphs or numbered lists only when the PPT has numbered items
- Use direct markdown links: `[text](URL)` - NOT `<a href>` tags
- Use custom components when appropriate:
  - `<MultiLineNote>` for important notes/tips
  - `<MultiLineWarning text="Title">` for warnings/research findings
  - `<details><summary>**Title**</summary>content</details>` for collapsible sections (links, prompts)
- Use markdown tables for comparisons
- Use code blocks with language specifiers for code/prompts
- Use blockquotes `>` for definitions or key insights
- Bold important terms with `**term**`

## REFERENCE EXAMPLE (follow this tone and structure):

# Introduction to Context Engineering

In this unit, we will understand Context Engineering, exploring its core techniques, common failures and fixes.

### Challenges

As we built more complex applications, you might have noticed a pattern. **Agents** sometimes **forget important information** mid-conversation. **Performance degrades** as conversations get longer. Relevant **information gets lost** in long context windows, and **costs increase** with larger prompts.

### Traditional Approach vs Reality

**Traditional Approach:** Focus on crafting the perfect prompt with the right words and instructions.

**Reality:** Modern AI applications need more than good prompts — they need intelligent information management.

## Evolution of Prompt Engineering

### Introduction To Context Engineering

Context engineering is the art and science of filling the LLM's context window with just the right information, in the right format, at the right time to accomplish a task.

### Why It Matters

While the term "Context Engineering" is new, the idea isn't. Context engineering helps us solve a key challenge in AI: managing what information flows into and out of AI systems.

<MultiLineNote>
Context Engineering brings together RAG, State/History, Memory, Structured Outputs, and Prompt Engineering.
</MultiLineNote>

### Components of Context Engineering

The key components include System Instructions, Conversation History/Memory, Retrieved Knowledge, Tool Descriptions, Current State, and User Prompt.

## Context vs Prompt Engineering

|         | Prompt Engineering                            | Context Engineering                                                                  |
| ------- | --------------------------------------------- | ------------------------------------------------------------------------------------ |
| Focus   | Focuses on how you ask the question           | Focuses on everything the model sees before responding                               |
| Scope   | The words, tone, and formatting of your input | Includes prompts, system instructions, retrieved documents, memory, tools, and state |

### When to Use Context Engineering

Use context engineering when building AI agents or applications, for tasks requiring memory across conversations, when systems need to access external tools or databases, and for complex multi-step workflows.

## Common Context Failures and Fixes

### Failure 1: Context Poisoning

**What happens:** The AI saves incorrect information and keeps using it in future responses.

**Fixes:** Check if information is accurate before saving. Only allow trusted sources to write to memory. Keep questionable information separate until confirmed.

### Failure 2: Context Distraction

**What happens:** Too much information makes the model lose focus on what matters.

**Fixes:** Summarize old conversations instead of keeping everything. Pull only the relevant parts, not entire documents. Delete outdated or completed information.

## Core Context Engineering Techniques

### Technique 1: Writing Context

Saving information outside the context window for later use.

**The Problem and Solution**

**Problem:** Complex multi-step tasks overload the context window with too much information.

**Solution:** Use a "scratchpad" — external storage where the AI saves notes, plans, and intermediate results outside the main context window.

**Implementation Methods:** File writes (simple text files or JSON), database inserts (vector databases, SQL databases), and structured memory (LangGraph state, message queues).

<MultiLineWarning text="Research Result">
Anthropic found the "think" tool improved performance by 54% on complex customer service tasks.
</MultiLineWarning>

### Links Example

Check out [Claude AI](https://claude.ai) for more information.

## SESSION NAME: {{SESSION_NAME}}

## PPT CONTENT TO TRANSFORM:
{{PPT_TEXT}}

## OUTPUT:
Generate the reading material in markdown format only. No extra commentary.
