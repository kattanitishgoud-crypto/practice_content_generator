# Building AI Guardrails — Part 1

In this session, we move from principles and checklists to actual code — building guardrails that protect an AI email assistant in real time.

## Introduction

### Imagine the Scenario

A bank builds an AI assistant to read customer emails and draft replies. One morning, a customer's email contains their full credit card number. The AI assistant passes the entire message — card number and all — to the model on an external server.

The problem: The bank just leaked sensitive financial data.

### What We Already Knew

- **Ethics** said: Don't leak customer data.
- **Responsible AI** said: Plan for privacy protection.

### The Gap

Conversations and plans can't stop data in motion. Only code can.

That code is called a **guardrail**.

## What Are Guardrails?

Guardrails help us build safe and compliant AI applications by validating and filtering content at key points in our agent's execution. They can detect sensitive information, enforce content policies, validate outputs, and prevent unsafe behaviors — before they cause problems.

### Understanding With an Analogy

Think of airport security:

- Passengers do not walk straight to the plane.
- They pass through checkpoints — boarding pass, security scan, document check.
- Each checkpoint does one job: let safe people through, stop the rest.

A guardrail works the same way — one checkpoint, one job, sitting between the user and the AI.

### Why Guardrails Matter

AI agents act directly on user input. Bad input can cause real harm:

- A bank's AI assistant may leak a customer's card number to the model.
- A user's "ignore previous instructions" line can trick the assistant into doing the wrong thing.
- Some agent actions — like sending an email or blocking a transaction — cannot be undone.

Guardrails are how we stop these things from happening, while the agent is running.

## Ethics vs. Responsible AI vs. Guardrails

| Layer | What It Is | Lives In | Produces |
|---|---|---|---|
| **Ethics** | The conversation about what is right and wrong. Asks "Should this be built?" | Policy and discussion | Principles |
| **Responsible AI** | Turns principles into team practice. Checklists, model cards, reviews before launch. | Processes and teams | Documents |
| **Guardrails** | Code. Runs inside the application, in real time. What actually stops a bad request. | The application | Real-time stops |

## Types of Guardrails

### Deterministic Guardrails — The "Rule Book" Approach

Imagine a bouncer with a checklist — if your name isn't on the list, you're not getting in.

- Checks for specific words or patterns in a message
- Fast, affordable, and always works the same way every time
- **Downside:** Can miss problems it was never told to look for

### Model-Based Guardrails — The "Smart Judge" Approach

Imagine a human reviewer who reads the full message and uses common sense to decide if something is wrong.

- Uses AI to read and understand the full meaning of a message
- Can spot harmful content even when no bad words are used
- **Downside:** Takes more time and costs more to run

### Frameworks for Building Guardrails

Several frameworks exist for building guardrails: **LangChain**, **NVIDIA NeMo Guardrails**, **Guardrails AI**, **AWS Bedrock Guardrails**, **OpenAI Moderation API**, and **Lakera Guard**.

### Why LangChain Guardrails?

- Comes with ready-made guardrails
- Custom guardrails can be added easily
- Handles rule-based and AI-powered checks
- Covers common safety requirements

