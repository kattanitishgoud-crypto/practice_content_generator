# Building College Help Desk Agent | Part 4

In the previous sessions, we built the **College Help Desk Agent** the *traditional way* — writing every line of code ourselves. In this session, we build the **same** application again, but this time using a **Coding Agent** (Cursor) to plan, generate, edit, and verify the code for us. We then learn the **Clean Code Guidelines** that separate code that merely *works* from code that is genuinely *good*.

---

## Recap — Where We Are

### The Traditional Way of Development

- Manual coding
- Manual debugging
- Limited automation
- Slower development cycles

### What We Have Already Built

Across Parts 1–3, using the **Traditional Approach**, we:

1. Connected the **frontend to the backend**
2. Built a **RAG system** with **MongoDB Atlas Vector Search**
3. Generated real **AI responses** using Gemini

> The app works end-to-end. Now let's see a faster, smarter way to build it.

---

## Why Look Beyond the Traditional Way

### Challenges of Building Manually

- Creating files and folders manually
- Debugging across many files
- Spending more time on setup
- Managing large projects becomes difficult

### A Better Approach — Smarter Development Support

What if a tool could help us:

- **Understand** the project
- **Generate** code
- **Edit** files
- **Run** commands
- **Fix** errors

### From Suggesting Code to Completing Tasks

AI tools have moved from **suggesting code** to **helping complete development tasks**. AI is now part of *how* software is built, helping developers:

- Write faster
- Debug smarter
- Build more with less effort

---

## From Assistance to Action — Coding Agents

When AI tools go beyond suggesting code and start to:

- **Understand** the project
- **Edit** files
- **Run** commands
- **Fix** errors

…they become far more powerful. These advanced tools are called **Coding Agents**.

### Traditional AI vs Coding Agent

| Traditional AI Coding Tools | Coding Agents |
| --- | --- |
| Suggest code | Plan the task |
| We still write it ourselves | Write code across files |
| We still run it ourselves | Execute it, fix errors, and repeat until done |

---

## The Coding Agent Landscape

Coding agents live in three main places:

### 1. IDE-Native Agents

Work directly **inside the code editor**. They edit files, navigate code, understand the project, run commands, and refine solutions — all within the IDE.

**Examples:** Cursor, Google Antigravity, GitHub Copilot, Windsurf

### 2. CLI-First Agents

Operate through the **terminal**. They read code, run commands, modify files, and execute tests.

**Examples:** Claude Code, Gemini CLI, Codex CLI, Copilot CLI

### 3. Autonomous Agents

Work **independently on complete tasks**. They take an assignment and execute it autonomously — reading requirements, implementing features, running tests, and submitting code.

---

## Let's Build Practically with AI

So far we discussed how coding agents work and where they can be used. Now let's build our **College Help Desk Agent** using a coding agent — instead of writing every line by hand.

### What We Are Going to Build

The **College Help Desk Agent**:

- An **Agentic RAG Chatbot**
- An **Informative Website**

> We'll build this same agent — but this time using a coding agent, not by writing every line manually.

### What We Already Have

We don't start from scratch. From the earlier sessions we already have:

| Asset | What it is |
| --- | --- |
| **An SRS** | What the system should do |
| **An Implementation Plan** | The folder structure, components, APIs, and backend logic |
| **UI Designs** | The screens generated from Stitch |

We give **all of this** to the coding agent, and it generates the application for us.

---

## Building with Cursor (IDE-Native Agent)

For this build we use **Cursor**.

### Cursor Capabilities

- Understand your code
- Plan and build features
- Find and fix bugs
- Review changes
- Connect your workflow
- Customize Cursor

### Operating Modes in Cursor

| Mode | What it does |
| --- | --- |
| **Ask** | Chat and generate code |
| **Plan** | Break down features |
| **Debug** | Fix errors fast |
| **Agent** | Build autonomously |
| **Multitask** | Run and coordinate multiple tasks in parallel |

### Advanced Cursor Features

- Automations in the Agents window
- Multi-repo development workflows
- Integrated browser support
- and many more

### How We'll Build

We give Cursor our **plan** and **designs**, and use it to build the College Help Desk Agent **step by step**:

**Give plan and design → Cursor understands → Build step by step → Test and refine → Agent is ready**

> For this build, choose **Agent Mode** in Cursor so it can create files, run commands, and work across the project autonomously.

---

## Steps for Building the Application

The build proceeds in four steps:

1. **Setting up the Project Structure** (provide the Implementation Plan)
2. **Building the Backend and AI Logic**
3. **Building the Frontend from Designs**
4. **Connecting and Verifying the Full Flow**

---

### Step 1 — Setting Up the Project Structure

Before implementing any features, it is important to establish a **well-organized project structure**.

Open Cursor, start a new **Agent** session, and provide the implementation plan. Ask the agent to set up **only** the structure first — not the full code.

```text
I am building a College Help Desk Agent.
Use the provided Implementation Plan and UI Designs as reference.

Set up only the project structure. Create the required frontend and backend
folders and base files.

- Explain what each main folder is used for.
- Do not start coding the features until you have asked me clarifying
  questions and are 98% confident about what to build.
- Pause for review before moving to the next step.

[PASTE THE IMPLEMENTATION PLAN]
```

> Making the agent ask clarifying questions and pause for review keeps you in control and prevents it from building the wrong thing.

---

### Step 2 — Building the Backend and AI Logic

**What the backend should do:**

- Receive user questions
- Search the college knowledge base
- Generate AI-based answers
- Return the answer to the app

Ask Cursor to build the backend using the implementation plan as the source of truth.

```text
Build the backend and AI logic for the College Help Desk Agent.
Use the provided implementation plan as the source of truth.
...
- Pause for review before moving to the next step.
```

---

### Step 3 — Building the Frontend from Designs

Before wiring up the backend, we first build the **user interface**. Building the UI early helps us:

- Visualize the application
- Test navigation and layouts
- Improve the user experience early

**Recap — the UI designs:** In the earlier session we generated the UI designs for the College Help Desk Agent using **Stitch**. Now we use those existing designs as reference inside Cursor. These design references help Cursor:

- Understand the intended layout
- Match the UI structure
- Generate frontend components more accurately

**How to give Stitch designs to Cursor:**

| What Stitch gives you | How you give it to Cursor | What Cursor does |
| --- | --- | --- |
| Screenshots only | Attach images directly in the Cursor chat | Reads the visual and builds UI to match |
| Screenshots + Code | Attach both — image for reference, code as base | Uses the exported code and refines it |
| Shareable link | Paste the link in the prompt | Fetches and reads the design |

**Best choice: Download Screenshot + Code.**

- The **screenshot** shows Cursor exactly what the UI should look like.
- The **exported code** means Cursor doesn't guess the structure — it uses the actual components Stitch generated.
- Together: the screenshot is the visual reference, and the code is the foundation.

```text
Build only the frontend screens for the College Help Desk Agent.
Use the provided UI Designs as the main visual reference.
...
- Pause for review before moving to the next step.
```

---

### Step 4 — Connecting and Verifying the Full Flow

Now connect the frontend to the backend and verify the flow end-to-end. Check that:

1. The chat UI **sends** the question
2. The backend **receives** it
3. The AI **generates** the answer
4. The answer **appears** in the UI

```text
Connect and verify the full flow of the College Help Desk Agent.
.....
- Fix any connection errors.
- Explain the final request-response flow.
```

> At this point the College Help Desk Agent is working end-to-end — built with a coding agent instead of manual coding.

---

## The App Is Built — What Comes Next?

The College Help Desk Agent works end-to-end. **But** a working app is not the same as a well-built app. This is why **Clean Code Guidelines** matter.

---

## Clean Code Guidelines

> "Writing code that works is not the same as writing good code."

### The Problem — The "Messy Code" Trap

Messy code is:

- Hard to read
- Impossible to update
- Slower to develop over time
- Full of hidden bugs

As a project grows from **10 files to 100 files**, and from one developer to a team, this mess becomes **exponentially harder** to manage.

> "Even bad code can function. But if code isn't clean, it can bring a development organization to its knees." — **Robert C. Martin**, author of *Clean Code*

### The Long-Term Benefits of Clean Code

| Benefit | Why it matters |
| --- | --- |
| **Easy to Modify** | Quickly fix bugs or tweak features without breaking the entire system |
| **Easy to Extend** | Adding new features becomes smooth rather than a nightmare |
| **Easy to Maintain** | Reduces "technical debt" and keeps the team productive |

---

### Guideline 1 — Meaningful Naming

A good name is **descriptive**, **pronounceable**, and **consistent**. It tells you what it does, is easy to discuss in meetings, and follows project-wide rules. A good name eliminates the need for comments.

**Consistent conventions:**

| Element | Convention | Examples |
| --- | --- | --- |
| **Variables** | camelCase | `studentMessage`, `botResponse`, `knowledgeBaseQuery` |
| **Functions** | camelCase with a clear action | `fetchStudentQuestions()`, `generateBotResponse()` |
| **Components** | PascalCase | `ChatDrawer`, `FloatingChatButton` |
| **Constants** | UPPERCASE_WITH_UNDERSCORES | `API_KEY`, `MAX_MESSAGE_LENGTH` |

---

### Guideline 2 — Reusability

**Reuse code — don't repeat logic or components.** Extract common code into functions or components so it is easy to maintain.

---

### Guideline 3 — Smart Commenting

The rule of thumb: **"Comment *why*, not *what*."**

- **Avoid obvious comments** — don't write things like `i++ // increment i`.
- **Use for complexity** — only comment when the logic is deep and hard to understand at a glance.
- **No dead code** — never leave commented-out blocks of old code. Delete it.

---

### Guideline 4 — Folder Structure

*"Stay organized."* A consistent structure is the roadmap for the project.

```text
src/
├── components/    (UI components)
├── services/      (API, RAG logic)
├── utils/         (helper functions)
├── controllers/   (backend logic)
└── config/        (settings, constants)
```

- Group related files together (for example, a component and its CSS)
- Use feature-based organization
- Keep the root directory clean

---

### Clean Code Checklist

Before submitting your code, confirm:

- No commented-out code
- No unused imports or dependencies
- No `console.log` statements
- Consistent naming across the project
- No duplicate logic
- Clear folder structure
- Comments only for non-obvious logic

---

## Clean Code Evaluation

Let's evaluate how well the generated College Help Desk Agent follows Clean Code principles by asking the agent to review (not rewrite) it.

```prompt
Review the complete College Help Desk Agent project and evaluate the
code quality based on Clean Code principles.
...
- Do not rewrite the entire project.
- Focus on review and improvement suggestions only.
```

---


