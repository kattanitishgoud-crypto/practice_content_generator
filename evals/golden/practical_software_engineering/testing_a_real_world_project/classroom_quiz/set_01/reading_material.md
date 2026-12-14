# Testing a Real-World Project

In the previous session, we built the **EduReach College Help Desk Agent** and even ran it on a **local model** using **Ollama + Claude Code**.

In this session, we are going to learn how to make sure it actually works — through **software testing**. We'll move from the fundamentals (the **Software Testing Life Cycle**, testing **methods**, and testing **types**) to the **traditional approach** (manual and automation testing with Playwright), and finally to **AI-assisted testing** with **TestSprite** inside Cursor.

---

## The Question

Building the app is only half the job. Now comes the most important question every builder must ask:

> **How do you know it actually works?**

A built app is not a *finished* app. We need a way to check it — and that's what **software testing** gives us.

---

## The Solution — Software Testing

In the **Software Development Life Cycle (SDLC)**, testing is a dedicated stage:

**Requirement Gathering & Analysis → Design → Planning → Development → Software Testing → Deployment → Maintenance**

### What Is Software Testing?

> **Software testing** is the process of checking whether an application **works as expected**, **meets the required needs**, and **finding the bugs before they reach users**.

### Who's Involved

Testing in the real world involves several **key roles**:

- **Software Testers**
- **Test Engineers**
- **Project Developers**
- **Project Lead**
- …and many more

---

## Why Testing Matters

> **The cost of *not* testing is almost always higher than the cost of testing.**

| Without Testing | With Testing |
| --- | --- |
| Bugs reach real users | Problems are caught early |
| Fixing bugs later costs more | Code changes become safer |
| Users lose trust | App stays reliable over time |

### Real Impact — When Software Isn't Tested Well

| Year | What happened | Cause |
| --- | --- | --- |
| **1985** | Therac-25 radiation machine malfunctioned — patients killed | Software bug |
| **1996** | A US bank credited $920M to 823 wrong customers overnight | Software error |
| **1999** | $1.2B military satellite lost on launch day | Software bug |
| **2012** | Knight Capital lost $440M in about 30–45 minutes | Trading software bug |
| **2015** | Bloomberg terminal crashed — 300,000 traders shut out | Software defect |
| **2015** | Starbucks POS failed — 60% of US & Canada outlets closed | Software failure |

> **Takeaway:** Bugs aren't just code problems — they can cost **lives, money, missions, and trust**. One defect can cause loss, failure, or shutdown.

---

## Software Testing Life Cycle (STLC)

Testing isn't something we just "start doing" — it follows a **structured process**. Just as the **SDLC** gives us a structure for *building* software, the **STLC** gives us a structure for *testing* it.

| # | Phase | What happens |
| --- | --- | --- |
| **01** | **Requirement Analysis** | Requirements are studied and analyzed to identify what needs to be tested |
| **02** | **Test Planning** | The scope, approach, tools, timeline, roles, risks, and resources are planned |
| **03** | **Test Case Development** | Test cases are created with steps, test data, and expected results |
| **04** | **Test Environment Setup** | The required setup is prepared — tools, browsers, databases, and access |
| **05** | **Test Execution** | Test cases are run, results are checked, and defects are reported if found |
| **06** | **Test Cycle Closure** | The team prepares reports, reviews defects, checks completion, and notes learnings |

### SDLC vs STLC

- **SDLC** = how we **build** software
- **STLC** = how we **test** it
- The **STLC is a focused part of the SDLC**

---

## Different Checks for Different Risks

Software testing is **not one single activity**. Different tests check different parts of an application:

- Some tests check **features** — do things work as expected?
- Some tests check **speed and safety** — is it fast and secure?
- Some tests check the **full user journey**
- Some tests check **small code parts**

This leads to two big questions: **how** do we look at the software (testing *methods*), and **what** do we check (testing *types*).

---

## Types of Testing Methods — How Do We Look at the Software?

There are three methods, based on how much of the internal code the tester can see:

| Method | Tester's view of the code |
| --- | --- |
| **Black Box Testing** | No view of internal code |
| **White Box Testing** | Full view of internal code |
| **Gray Box Testing** | Partial view of internal code |

### 1. Black Box Testing

**Black Box Testing** checks the software **without knowing its internal code or structure**. The focus is only on **inputs** and **expected outputs** — the tester interacts with the software exactly like a user would.

**EduReach example:**
- Type *"What is the B.Tech fee?"* and check that an AI answer appears — **don't look at the code**.
- **Pass** if the bot replies from the knowledge base.
- **Fail** if it gives a wrong answer or an error.

### 2. White Box Testing

**White Box Testing** tests the **internal structure, code, and logic** of the application. The tester must have **programming knowledge** and focuses on logic, loops, and conditions. It is usually performed by developers/testers.

**EduReach example:** The validation logic is visible in the code (*"if the message is empty, reject it"*), so we test it directly.
- Send an empty message (`""`).
- **Pass** if the server returns status **400** with *"Message is required."*
- **Fail** if the empty message is accepted.

### 3. Gray Box Testing

**Gray Box Testing** combines **Black Box** and **White Box** testing — the tester has **partial knowledge** of the internal system (e.g. some idea of the database structure but not full code access).

**EduReach example:** We know the bot only answers from the knowledge base file via **RAG retrieval** (`getRAGResponse → similaritySearch`), so we test something *outside* that knowledge.
- Ask: *"What is the capital of Japan?"*
- **Expected:** *"I don't have that information, please contact the college office."*
- **Wrong:** *"The capital of Japan is Tokyo."* (answering outside the knowledge base)

---

## Types of Software Testing — What Do We Check?

### 1. Functional Testing

**Functional Testing** tests **what the system does** — whether features work as per requirements.

**For the EduReach Bot:** Can a student send a message? Does the bot give a relevant answer?

| Sub-Type | Description |
| --- | --- |
| **Unit Testing** | Tests individual components or modules |
| **Integration Testing** | Tests interaction between different modules |
| **System Testing** | Tests the complete application as a whole |
| **Regression Testing** | Re-tests the system after bug fixes or changes |

### 2. Non-Functional Testing

**Non-Functional Testing** tests **how well the system performs**.

**For the EduReach Bot:** Is it fast enough? Is it easy to use? Can it handle many users?

| Sub-Type | Description |
| --- | --- |
| **Performance Testing** | Checks speed, load, and system stability |
| **Usability Testing** | Evaluates user-friendliness and ease of use |
| **Security Testing** | Identifies vulnerabilities and protects data |
| **Compatibility Testing** | Tests across browsers, devices, and OS |

---

