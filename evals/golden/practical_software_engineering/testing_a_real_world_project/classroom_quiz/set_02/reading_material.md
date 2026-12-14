## Moving From Theory to Practice

There are two broad approaches to testing in the real world:

- **Traditional Approach**
- **AI-Enhanced Approach**

---

## Traditional Testing

Traditional testing comes in two forms:

- **Manual Testing** — a human checks the app
- **Automation Testing** — scripts check the app

### Manual Testing

In manual testing, a tester:

1. **Opens** the application
2. **Uses** it like an end user
3. **Checks** expected vs actual result
4. **Finds** bugs
5. **Reports** issues

**Tools:** TestRail, Jira, Bugzilla, Postman, Chrome DevTools

#### Manual Test — EduReach College Help Desk Agent

1. Open the EduReach Bot
2. Type: *"What is the admission process?"*
3. Click **Send**
4. Check the bot response
5. Write the actual result
6. Mark **Pass** or **Fail**

**Test case format:**

| Field | Value |
| --- | --- |
| Test Case ID | TC_001 |
| Scenario | Student asks admission question |
| Steps | Open bot → Type question → Click Send |
| Expected Result | Bot gives a relevant answer |
| Actual Result | Write what happened |
| Status | Pass / Fail |

**Bug report format (report the issue clearly):**

| Field | Example |
| --- | --- |
| Bug Title | EduReach ChatBot gives an unrelated answer |
| Steps | Open chat → Ask admission question → Click Send |
| Expected Result | Bot explains the admission process |
| Actual Result | Bot gives an unrelated answer |
| Severity | Medium |
| Screenshot | Attach if possible |

### Automation Testing

In **automation testing**, tests are written as **scripts** and run automatically by a tool instead of being checked manually:

- Write test cases as a script
- The tool runs the tests automatically
- It compares actual vs expected results
- It gives instant pass/fail reports — re-run anytime

**Tools:** Selenium, Playwright, Cypress, JUnit, pytest, Vitest

#### Playwright — Modern Browser Automation

**Playwright** is an **open-source automation framework by Microsoft**. It helps us test **web apps** by **automating browsers** — Google Chrome, Microsoft Edge, Mozilla Firefox, and Safari.

**Playwright Codegen — EduReach automation test:**

Codegen records your actions in the browser and generates the test script for you.

```bash
npm install playwright
```

```bash
npx playwright codegen http://localhost:5173 --output=playwright-script.js
```

Then:
1. The EduReach College ChatBot opens in the browser
2. Type a question
3. Click **Send**
4. Check the response appears
5. Copy the generated test code

---

## AI-Assisted Testing

Instead of writing every test by hand, we can let AI do the heavy lifting:

**We give a prompt → AI understands the project → AI finds the edge cases → AI creates test cases → AI runs the tests → AI gives a report.**

### How Does AI Enhance Software Testing?

- **Boosts efficiency**
- **Enhances test accuracy**
- **Reduces testing costs**
- **Expands test coverage**
- **Detects bugs early**

**Tools:** Testim, TestSprite, Functionize, Mabl, Applitools

---

## AI-Assisted Testing Inside Cursor — TestSprite

We are already using **Cursor** to develop the EduReach College Help Desk Agent. Now let's experience **AI-assisted testing inside the Cursor environment** using **TestSprite**.

### Why TestSprite?

**TestSprite MCP** is designed to work from the **IDE** using **natural-language prompts**. It can be used with:

- **Cursor**
- **Claude Code**
- **VS Code**
- Other MCP-supported IDEs

### TestSprite MCP — an AI Testing Agent Inside Cursor

TestSprite's MCP **reads the intent**, **runs tests** on the code, and **reports exactly what needs fixing**:

- **Reads intent**
- **Runs tests**
- **Finds fixes**

### What We're Going to Do

1. **Open** the EduReach chatbot in Cursor
2. **Install** TestSprite MCP in Cursor
3. **Give a prompt** to TestSprite (using Agent mode)
4. **Let it create and run** the tests
5. **Review** the report

**Connecting TestSprite MCP to Cursor:**
1. **Create an API key** on TestSprite
2. **Add the API key** and **install the MCP** in Cursor
3. Start with a prompt in **Agent mode** — e.g. ask TestSprite to test the **frontend**, then review the end report
4. **Try it yourself:** ask TestSprite to test the **backend** and review that report

---

## What We've Seen So Far

Three ways to test, building on each other:

- **Manual Testing** — a human checks the app
- **Automation Testing** — scripts check the app
- **AI-Assisted Testing** — AI creates, runs, and reports on tests (e.g. TestSprite)

> **But AI output is not the final answer.** We must still review it — AI assists testing; it doesn't replace our judgement.

---

## Testing Helps Us Trust What We Built

> The **EduReach Bot is not ready just because it is built.** It becomes ready when we **check it, find issues, fix them, and verify again.**

---
