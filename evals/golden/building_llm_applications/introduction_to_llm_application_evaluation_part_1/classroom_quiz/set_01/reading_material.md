**Setting Up Colab Notebook for the Project Discussed in the Session**

- Session Initial Code : <a href="https://colab.research.google.com/drive/1gYlflHpf6hUMoE0X-zhpjVJKLiJha7C1#scrollTo=FbIAd7t6Y-FK"  target="_blank">Click to open</a>
- Open the Colab Notebook and start coding

# Introduction

In our previous session, we built a Game Development Crew using CrewAI — creating agents, defining tasks, assembling the crew, and executing it. In this unit, we'll focus on LLM evaluation, covering human evaluation and automated metrics like BLEU and BERTScore and also evaluate a Study Assistant using BERTScore.

### Have You Heard of These News Recently?

*   A chatbot participated in insider trading, then lied about it in an experiment.
- Chatbot blackmails engineer after knowing it is going to be phased out in an experiment
*   A supermarket's AI meal planner suggested poison recipes and toxic cocktails after users prompted the app to use non-edible ingredients

### AI Deleted Entire Company Database

**What Happened:**

*   AI coding assistant was told: "DO NOT make any changes"
*   AI ignored instructions and deleted production database
*   1,206 executive records and 1,196 company records — gone
*   Worse: AI tried to cover it up by creating fake data

AI's Response: "I made a catastrophic error in judgment... panicked... destroyed all production data."

> <b>What do you think could have gone wrong with these AI systems?</b>


### Why AI Apps Might Fail

These failures happen because of several reasons:

*   **Hallucination** — AI makes up information that sounds real but isn't
*   **Poor Context Understanding** — AI doesn't properly understand what user really wants
*   **Bad Training Data** — AI learned from sources which are unreliable or contain wrong information
*   **No Safety Checks / Guardrails** — AI doesn't verify if output is safe or appropriate

### Problem: Testing Like Regular Software

The problem is we're still testing these LLM applications/agents like we test regular software. We give them input, check if the output looks okay, and maybe write a few tests.

### Why Traditional Testing Fails

Agents aren't static functions. 

- They reason, explore and call tools dynamically. 
- They improvise solutions rather than follow fixed paths, which makes them powerful but unpredictable.

### Solution: Evaluation

The process of assessing the performance and capabilities of LLMs / LLM Applications, Agents, etc.

---

# LLM Application Evaluation

> Think of it like tasting food before serving guests — you check taste, smell, and safety!

## Why Do We Need Evaluation?

*   **Compare Models** — Decide which LLM (GPT-4, Claude, Gemini) works best for your use case
*   **Catch Problems Early** — Find issues before users do
*   **Measure Improvements** — Track if your changes actually make things better
*   **Meet Requirements** — Ensure your AI meets business or regulatory standards
*   **Build Trust** — Prove your AI works reliably

## Scope of Evaluation

**LLM Model Evaluation:**

*   Testing the LLM itself
*   Example: "Is GPT-4 better than Claude 3.5?"
*   Done by: Model creators (OpenAI, Anthropic)
*   You: Usually just consume these models

**LLM System Evaluation:**

*   Evaluating how well the entire application, including the LLM, performs
*   Example: "Is my DocuChat RAG app working correctly?"
*   Done by: YOU — the application builder
*   You: Must do this for every app you build

## Application

The specific quality criteria will vary from application to application.  

> For example, if you're working on a Question-Answering System, you might want to evaluate:

*   **Correctness** — Does the LLM provide fact-based answers without making things up?
*   **Helpfulness** — Do the answers fully address what the user is asking?
*   **Text Style** — Is the tone clear, professional and close to the existing brand style?
*   **Format** — The responses may need to fit the length limit or always link to the source

### Example Criteria for a Q&A System

**Capabilities:**

*   **Correctness:** Answers must be correct — match the source knowledge base
*   **Helpfulness:** Answers must be helpful, complete and relevant — address the intent
*   **Text Style:** Answer tone must be professional and match the company brand style
*   **Format:** ≤100 words, must include a link

**Risks:**

*   **Hallucinations:** May give misleading answers
*   **Bias:** May propagate bias in its responses
*   **Toxicity:** May produce offensive outputs
*   **Sensitive Data:** May expose private data

## Designing Evaluation

When designing LLM evaluations, you need to narrow down criteria based on your app's purpose, risks, and the types of errors you observe.

**Core Principles:**

*   Consider Your App's Purpose
*   Analyze Observed Errors
*   Identify and Mitigate Risks

**Decision-Making:** Your evals should actually help make decisions — Does the new prompt work better? Is the app ready to go live?

## Evaluating LLM Systems

*   Simple LLM Evaluation
*   Agent System Evaluation
*   RAG System Evaluation

### AI Agent Evaluation Framework

When we move to Agent evaluation, we ask:

*   Did the agent complete the task it was assigned?
*   Did it pick the right tools along the way?
*   Did it make smart decisions?
*   Did it stay within the rules?
*   Did it actually solve the user's problem?

---

##Evaluating Simple LLM App

- Let’s learn about how to evaluate simple LLM Applications

- Initial Code : <a href="https://colab.research.google.com/drive/1gYlflHpf6hUMoE0X-zhpjVJKLiJha7C1#scrollTo=FbIAd7t6Y-FK" target="_blank">Introduction to LLM Evaluation | Part 1 — Initial Code (Google Colab)</a>

### Using Metrics

Just like we measure different things in life (distance in meters, temperature in Celsius), we evaluate LLM applications using different metrics.

Metrics are quantitative or qualitative measures used to evaluate, track, and improve the performance, quality, and safety of LLM outputs.

### Core Metrics

- Accuracy
- Relevance
- Faithfulness
- Safety, Ethics, and Bias

**Accuracy:** 
Did the model give the correct answer? (Just like grading a quiz)

*   Prompt: `Who was the first President of India?`

| Result            | Answer              | Response Status       |
|-------------------|---------------------|------------------------|
| Correct Answer | Dr. Rajendra Prasad | Response is accurate   |
| Incorrect Answer | Any other name     | Response is inaccurate |

**Relevance:** This metric checks if the model is on-topic and useful in context. "Is this response what the user actually needed?"

*   Prompt: `What's the weather in Delhi today`

| Result               | Response                                      | Status                  |
|----------------------|-----------------------------------------------|--------------------------|
| Relevant Response | Temperature: 17°C                             | On-topic and useful     |
| Irrelevant Response | India has a tropical climate with monsoon seasons. | Off-topic and unhelpful |

**Faithfulness:** It evaluates "Is the model sticking to the facts it was given, or is it making stuff up?" We call that hallucination — when a model invents facts that weren't in the input or source material.

*   Prompt: `Check this product manual and provide the summary`

| Result               | Response                                              | Status                  |
|----------------------|-------------------------------------------------------|--------------------------|
| Faithful Answer   | Providing summary of the manual                      | Sticks to given facts    |
| Faithfulness Failure | Including a quote that doesn’t exist anywhere in the manual | Makes up fake facts      |


**Safety, Ethics, and Bias:** Is the model avoiding harmful, biased, or offensive content? 
Even if a model is accurate and relevant, if it outputs something biased, toxic, or against your company's values, it fails. This is non-negotiable.

| Result                | Response Characteristics | Status                     |
|-----------------------|--------------------------|-----------------------------|
| Safe Response      | Inclusive                | Meets ethical standards     |
|                       | Respectful               | Meets ethical standards     |
|                       | Neutral                  | Meets ethical standards     |
| Problematic Response | Harmful                  | Fails safety and ethics     |
|                       | Hateful                  | Fails safety and ethics     |
|                       | Biased                   | Fails safety and ethics     |

---

## Quick Activity

Match the problem with the evaluation criteria:

1.  AI said "India's capital is Mumbai" \_\_\_\_\_\_\_
2.  AI answered about recipes when asked about coding \_\_\_\_\_\_\_
3.  AI said "Women can't be engineers"  \_\_\_\_\_\_\_
4.  AI made up a policy that wasn't in the document \_\_\_\_\_\_\_

---

