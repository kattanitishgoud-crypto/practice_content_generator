# Building College Help Desk Agent | Part 1

In the previous sessions, we explored the **Software Development Life Cycle (SDLC)** and its 7 phases, along with the different **Software Development Models** — Waterfall, Agile, and V-Model. Now, let's put this into practice by building our own **College Help Desk Agent**. In this session, we'll see what we are going to build and walk through the first three phases of the SDLC — **Requirement Gathering & Analysis**, **Planning**, and **Design**.

---

## The Reality Check

Welcome to the real world of software!

- Anyone can learn to write code.
- But companies hire people who can:
  - Understand problems
  - Think of solutions
  - Build useful applications

---

## The Shift — AI in Software Development

AI is transforming how we build software. It:

- Helps us think faster
- Helps us build faster
- Helps us solve problems better

> Developers are not just coders — they are **problem solvers with AI**.

### AI Across Industries

AI is already changing every industry.

| Industry | Example |
|---|---|
| Education | Personalized learning, instant support |
| Finance | Fraud detection, risk analysis |
| Healthcare | Disease prediction, medical diagnosis |
| Fashion | Trend prediction, recommendations |
| E-commerce | Product suggestions, customer support |

Let's see how we can leverage AI in the **Education domain**.

---

## AI in the Education Domain

**Question:** Have you ever visited a college website and struggled to find simple answers like fee structures, admission deadlines, or placement stats?

### The Action Gap

| Action | Problem |
|---|---|
| Browsing College Websites | Information Overload, Hard to Find Specifics |
| Visiting Campus in Person | Time-Consuming, Not Always Possible |
| Asking Friends/Seniors | May Not Have Accurate Info |
| Calling Admissions Office | Limited Hours, Long Wait Times |

### The Solution

Imagine having a smart assistant that answers all questions **instantly, anytime, anywhere**.

- No waiting
- No confusion
- Clear answers

---

## What We Will Build

**College Help Desk Agent** — a full-stack web platform that gives:

- An Agentic RAG Chatbot
- An Informative Website

### Agentic College Chatbot — Functionalities

A smart AI agent available 24/7 that:

- Autonomously searches the knowledge base
- Answers questions about **courses**, **fees**, **admissions**, and **placements**

---

## How It Starts in the Real World

In real life, we don't get the entire project requirement or a Product Requirement Document. We get a **simple project brief**.

> Sample <a href="https://docs.google.com/document/d/1sfEaSV5M5FHcsvBWeAYeDqRn6dgeWBaofob5BzffGM0/edit?tab=t.0#heading=h.ndyamtidiw0p">PRD Document — College Help Desk Agent</a>

### We Don't Code First

First we understand the problem clearly:

- What are we building?
- Who will use it?
- What features are needed?
- How should it behave?

> This is where **SDLC begins**.

We will build the College Help Desk Agent using SDLC, comparing the **Traditional Approach vs the AI-Powered Approach**.

---

## Phase 01 — Requirement Gathering & Analysis

This phase helps us understand **what to build and why** — gathering requirements and sorting them into:

- **Functional requirements** (what the app does)
- **Non-Functional requirements** (how well it performs)

Everything is captured in a **Software Requirements Specification (SRS)** document that guides the entire build.

### Who's Involved

**Key Roles:**

- Business Analysts
- Product Owners

### Traditional Way of Requirements Gathering

- **Step 1:** Understand & Structure Requirements
- **Step 2:** Identify key features
- **Step 3:** Map features to screens/pages
- **Step 4:** Define technical needs

#### Step 1 — Understand & Structure Requirements

A template is used to capture the project details:

| Field | College Help Desk Agent |
|---|---|
| Title | College Help Desk Agent |
| Objective | AI system to answer student queries and handle requests |
| Tech Stack | React, Node.js, RAG |
| Functionality | An Agentic RAG Chatbot |

The Completion Instructions cover guidelines to develop the project, submission instructions, and resources — Design Files, APIs, and Third-party packages.

#### Step 2 — Extract Features

- Chat with AI (Agentic RAG Chatbot)
- View college information (website content)

Examples of extracted features:

- Navigate section
- Ask questions to chatbot
- View chat messages
- Understand user queries
- Retrieve data using RAG
- Generate accurate answers

#### Step 3 — Map Features to Screens/Pages

| Features | Pages |
|---|---|
| View college information | Home Page |
| Navigate sections | Home Page / Navbar |
| Understand user queries | Backend (AI Service) |
| Retrieve data (RAG) | Backend (RAG) |
| Generate answers | Backend (AI Service) |

#### Step 4 — Identify Technical Needs

- UI Screens (Frontend)
- APIs (Communication)
- Backend Logic

> This process takes **significant time and manual effort**.

### AI-Assisted Requirements Gathering & Analysis

Instead of doing it manually, we use AI to assist our thinking by:

- Describing the idea clearly
- Letting an AI ask clarifying questions
- Refining understanding step-by-step

> **Reference **:  <a href="https://docs.google.com/document/d/1sfEaSV5M5FHcsvBWeAYeDqRn6dgeWBaofob5BzffGM0/edit?tab=t.0#heading=h.ndyamtidiw0p">PRD Document — College Help Desk Agent</a>


> **Prompt:**

```
You are a software expert.
I will provide you a PRD (Product Requirements Document).
Your job is to create an SRS (Software Requirements Specification) based on it
. . . . .
Once everything is clear, generate the complete SRS.

PASTE THE PRD DOCUMENT or ADD THE FILE
```

> **NOTE — Working with Free AI Tools:** Using free AI accounts, you might hit sudden usage limits. If this happens, simply switch to another alternative model to continue your work.

### Output

The final output of this phase:

- Clear SRS document
- Defined features
- Clear scope

> **Sample Output: ** <a href="https://docs.google.com/document/d/1Lk3djaz4CQcwfnTh7pXHvVJdklMFalN_42tPE4zZ-WE/edit?tab=t.0#heading=h.6cfsbeglda83">SRS Document — College Help Desk Agent</a>

---

## Phase 02 — Planning

This is where the project gets its direction, defining **scope**, **timeline**, **budget**, **team**, and **identifying risks** — before a single line of code is written.

Planning converts requirements into:

- Pages of the application
- Reusable components
- API structure
- Folder organization
- State management design

### Who's Involved

**Key Roles:**

- Project Managers
- Senior Engineers
- Stakeholders

### Traditional Way of Planning

Developers would manually identify:

- Routes
- Components
- State

#### Define Routes

| Page | Purpose | Route |
|---|---|---|
| Home | College info | / |

#### Components

| Page | Purpose |
|---|---|
| Navbar | Header navigation with logo and links |
| HeroSection | Hero banner with intro & call-to-action |
| HiringStatsSection | Placement & hiring statistics |
| Footer | Footer with links & info |

**Home Page components:**

- FloatingChatButton
- ChatDrawer
- AboutSection
- AchievementsSection
- CourseSection
- QuestsSection
- MentorsSection
- StudentLifeSection
- EventsGallery

#### State

| Component | State |
|---|---|
| FloatingChatButton | chatOpen |
| ChatDrawer | messages, input, sending |

> This gives us a **blueprint of the application**, but it requires deep thinking and manual effort.

### AI-Assisted Planning

Instead of designing everything manually:

- Provide the SRS document ( Sample <a href="https://docs.google.com/document/d/1Lk3djaz4CQcwfnTh7pXHvVJdklMFalN_42tPE4zZ-WE/edit?tab=t.0#heading=h.6cfsbeglda83">SRS Document — College Help Desk Agent</a>
)
- Ask for structured system design output

> **Prompt:**

```
Based on this SRS, create a complete project structure and implementation plan.
Do not make any changes until you have 98% confidence in what you need to build —
ask me follow up questions until you reach that confidence.

PASTE THE SRS DOCUMENT or ADD THE FILE
```

> **Sample Output: **  <a href="https://docs.google.com/document/d/1aOoLW21ognatoWBXq_C3BGUnWXX21fXNkIFFtoRpvQc/edit?tab=t.0#heading=h.1pyp5lggoz4k">Planning Document — College Help Desk Agent</a>

---

## Phase 03 — Design

Design is the phase where we convert planning into **visual structure**. This is the stage where requirements are transformed into technical **blueprints**, **prototypes**, and **system architectures** — before coding begins.

### Who's Involved

**Key Roles:**

| Role | Responsibility |
|---|---|
| UI/UX Designers | Create wireframes, layouts, user flow |
| System Architects | Define technical structure and scalability |

### Traditional Way of Design

- Open Figma or Canva
- Manually draw every screen
- Iterate based on feedback
- Export assets and share with developers

**Challenges:**

- Takes a lot of time
- Many iterations
- Small changes require redesign
- Must convert design to code manually

> This could take **days to weeks**.

### AI-Assisted Design

Use AI tools to generate UI:

- Faster
- Iterative
- Beginner-friendly

> This makes early design faster without losing structure.

#### Tools

| Tool | Use |
|---|---|
| Stitch | Prompt → UI + code generation |
| Canva | Simple mockups and visuals |
| Uizard | Text → UI generation |
| Figma | Professional UI design + collaboration |

We will use **Stitch**.

**Stitch — Features:**

- Fast UI generation from prompts
- Beginner-friendly output
- Produces usable frontend structure
- Helps bridge the design → development gap

Sample Input: <a href="https://docs.google.com/document/d/1aOoLW21ognatoWBXq_C3BGUnWXX21fXNkIFFtoRpvQc/edit?tab=t.0#heading=h.1pyp5lggoz4k">Planning Document — College Help Desk Agent</a>

> **Prompt:**

```
I have a detailed Project Planning Document for College Help Desk Agent Application.
Based on this, create a complete UI/UX design for the application.
. . . . . . . .
Responsive design considerations. Once everything is clear,
generate the complete UI/UX design.

PASTE THE PROJECT PLAN or ADD THE FILE
```

> **Tip:** AI is iterative — design is not one-shot. Use follow-up prompts to get better results.

**Example follow-up prompt:**

```
Improve this design by making it more user-friendly for first-time college students.
Simplify navigation and reduce cognitive load.
```

> **Sample Output: ** <a href="https://nkb-backend-ccbp-media-static.s3-ap-south-1.amazonaws.com/ccbp_beta/media/content_loading/uploads/3aa091e4-274f-4014-a74a-1c7544e89cb4_stitch_college_help_desk_agent_.zip">Design Document — College Help Desk Agent</a>

> Our designs grow stronger with each iteration and refinement. **Better input = Better design output.**



