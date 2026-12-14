# Building Multi Agent Systems

## Frameworks

There are multiple frameworks that allow us to build multi-agent systems:


*   **<a href="https://www.crewai.com" target="_blank">CrewAI</a>** — Team-based AI agents working together
*   **<a href="https://microsoft.github.io/autogen" target="_blank">AutoGen</a>** — AI agents that talk to each other
*   **<a href="https://github.com/openai/swarm" target="_blank">OpenAI Swarm</a>** — Graph-based multi-step agent workflows
*   **<a href="https://www.langchain.com" target="_blank">LangChain</a>** — Building LLM-powered applications

## Using CrewAI

**CrewAI** is an <b>open-source Python framework</b> that allows us to build, <b>production-ready</b> and collaborative <b>AI agent teams</b> to tackle complex tasks.


## Core Components of CrewAI

CrewAI has three core components:

1.  **Agents**
2.  **Tasks**
3.  **Crew**

### 1. Agents

In CrewAI, an agent is an AI specialist with:

*   **A role** (what they do)
*   **A goal** (what they aim to achieve)
*   **A backstory** (their expertise and personality)
*   **Tools** (capabilities they can use)

Each AI Agent in the Crew has a specific role capable of carrying out multiple role-related Tasks. Agents are equipped with Tools that facilitate them completing the jobs.

** Example - Research Agent**

*   <b>Role:</b> Senior Research Analyst
*   <b>Goal:</b> Find accurate, up-to-date information
*   <b>Backstory:</b> Expert researcher skilled at gathering insights
*   <b>Tools:</b> Web search

**Example - Content Writer Agent**

*   <b>Role:</b> Creative content writer
*   <b>Goal:</b> Write engaging blog posts
*   <b>Backstory:</b> Expert writer with 10 years of experience
*   <b>Tools:</b> Web search, document creation



** Agents are workers in Multi Agent System**


Think of agents as the workers in the system:

*   Each agent is autonomous and specializes in one task
*   Works independently but shares information with other agents
*   Sometimes, relies on others' outputs to do their job better
*   Can also delegate tasks to other agents as and when required

### 2. Tasks

Tasks are specific jobs we want our agents to complete. Each task should have:

*   Clear description of what needs to be done
*   Which agent should handle it
*   Expected output format

#### Example

| | Task 1 | Task 2 |
|---|---|---|
| <b>Task</b> | Research latest AI trends | Use the research report to craft a compelling blog |
| <b>Assigned to</b> | Research Agent | Content Writer Agent |
| <b>Expected Output</b> | Summary report with 5 key trends | A well-written blog post |

### 3. Crew

The crew is your complete team — all agents working together with a defined process:

*   <b>Sequential</b> — Agents work one after another
*   <b>Hierarchical</b>  — One agent manages others
*   <b>Parallel</b> — Agents work simultaneously

**CrewAI Allows Us To…**

*   Create multiple AI agents with different roles
*   Define how they work together
*   Assign them specific tasks
*   Coordinate their collaboration automatically

** Installing CrewAI**

```bash
!pip install -U crewai
```

**Multi Model**

While building multi-agent systems, think of yourself as a manager/leader:

*   What is the Goal?
*   What kind of people would I need to hire to get this done?
*   What is the Process?