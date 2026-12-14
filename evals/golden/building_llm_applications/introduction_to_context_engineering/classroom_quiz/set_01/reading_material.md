# Introduction

In the previous unit, we focused on RAG Agent and Adding agent capabilities to the Docuchat and we built powerful AI applications using function calling, agents, and RAG systems. Now in this unit, we will understand Context Engineering, exploring its core techniques, common failures and fixes, and how it differs from Prompt Engineering.


### Challenges

As we built more complex applications, you might have noticed a pattern:


*   **Agents** sometimes **forget important information** mid-conversation
*   **Performance degrades** as conversations get longer
*   Relevant **information gets** "**lost**" in long context windows
*   **Costs increase** with larger prompts

### Traditional Approach vs Reality

**Traditional Approach:** Focus on crafting the perfect prompt with the right words and instructions.

**Reality:** Modern AI applications need more than good prompts — they need intelligent information management.

##Evolution of Prompt Engineering (Context Engineering)

### Introduction To Context Engineering

Context engineering is the art and science of filling the LLM's context window with just the right information, in the right format, at the right time to accomplish a task.

### Why It Matters

While the term "Context Engineering" is new, the idea isn't. Context engineering helps us solve a key challenge in AI: managing what information flows into and out of AI systems.

### Analogy

Just like a computer needs the right data loaded in RAM to run programs well, your AI needs the right context to perform tasks effectively.

*   CPU → LLM
*   RAM (Limited) → Context Window (Limited)
*   OS -> Context Engineering

### The Shift In Approach

Instead of writing perfect prompts, we build systems that automatically gather and organize information for the model. The system arranges everything so the AI can use it effectively:

*   Past conversations
*   User details
*   Data Sources (RAG)
*   Available tools

### Components of Context Engineering

*   System Instructions
*   Conversation History/Memory
*   Retrieved Knowledge
*   Tool Descriptions
*   Current State
*   User Prompt

<MultiLineNote>
Context Engineering brings together RAG, State/History, Memory, Structured Outputs, and Prompt Engineering.
</MultiLineNote>
### Set Up Context: Claude Projects/Custom GPT
<a href="https://claude.ai" target="_blank">Claude</a>
*   Upload your semester timetable and exam schedule
*   Add your current course materials and lecture notes
*   Include previous assignment grades and feedback
*   Upload syllabus and weightage details for each course

### Enhanced System Instructions

**System Instructions:**

```
You are an academic study assistant for engineering students. You have access to: - Student's current semester subjects and exam schedule - Current course materials - Grades and assignment feedback - Syllabus with weightage
```

**Files**
<a href="https://nkb-backend-ccbp-media-static.s3-ap-south-1.amazonaws.com/ccbp_prod/media/content_loading/uploads/cc1bad21-242a-48fa-942f-3d29c9460361_Academic%20Files.zip" target="_blank">Academic Files</a>

<br>

**Student question:** 

```
What should I focus on for my upcoming mid-semester exams?
```

The system provides an enhanced response based on all the uploaded context.

## Context vs Prompt Engineering

| | Prompt Engineering | Context Engineering |
|---|---|---|
| Focus | Focuses on how you ask the question | Focuses on everything the model sees before responding |
| Scope | The words, tone, and formatting of your input | Includes prompts, system instructions, retrieved documents, memory, tools, and state |
| Example | "Summarize this in 3 bullet points" | Required for complex, multi-step applications and AI agents |

### When to Use Context Engineering

*   Building AI agents or applications
*   Tasks requiring memory across conversations
*   Systems that need to access external tools or databases
*   Complex, multi-step workflows
*   Production applications

### When to Use Prompt Engineering

*   Simple chatbot conversations
*   One-shot Q&A tasks
*   Text summarization or translation
*   Quick factual queries

---

