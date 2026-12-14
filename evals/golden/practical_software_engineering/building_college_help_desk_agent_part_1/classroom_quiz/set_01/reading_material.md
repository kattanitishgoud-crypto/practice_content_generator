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

