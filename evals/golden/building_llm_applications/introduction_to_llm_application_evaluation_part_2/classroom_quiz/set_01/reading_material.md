**Setting Up Colab Notebook for the Project Discussed in the Session**

- Session Initial Code : <a href="https://colab.research.google.com/drive/1hTQQ6qXufQtwG3zF9fWctvQzxR3e-qt9#scrollTo=FAfsI2u7umdk"  target="_blank">Click to open</a>
- Open the Colab Notebook and start coding

# Introduction

In our previous session, we learned about Introduction to LLM Evaluation, Human Evaluation, Evaluation Using Automated Metrics, Automated Metrics (BLEU, BERTScore), and Evaluating Study Assistant using BERTScore.

Now in this unit, we will learn about:

*   **Evaluating LLM Applications** — Why traditional metrics fall short
*   **LLM-as-a-Judge** — Using LLMs to evaluate LLM outputs
*   **Introduction to Evaluation Frameworks** — DeepEval
*   **Evaluating Study Assistant using DeepEval**

## The Problem: LLM Answers Are Not Static

LLMs don't just generate answers. They generate:

*   **Open-ended responses** — No single correct answer exists
*   **Diverse** — Same input produces different valid outputs
*   **Creative** — Generates novel responses, not templates
*   **Context-dependent** — Correctness varies by situation
*   **Tone-sensitive** — Validity depends on style and audience

---

#Evaluating LLM Applications

### Evaluation Questions

*   Was it factually correct?
*   Was it helpful to the user?
*   Did it follow instructions accurately?
*   Did it strike the right tone?
*   Did it behave safely and avoid bias or toxicity?

### Difficult to Score

These criteria are hard to score with traditional metrics (BLEU, BERTScore).

## LLM-as-a-Judge

**LLM-as-a-Judge** is the process of using LLMs to evaluate LLM (system) outputs.

Think of it like this:

1.  Your AI application generates a response
2.  A separate "judge" LLM reviews that response
3.  The judge gives a score and explains why

### Why Does This Work?

Modern LLMs like GPT-4, Claude, and Gemini have remarkable abilities to:

*   Understand context and nuance
*   Assess quality, helpfulness, and accuracy
*   Provide detailed reasoning for their judgments
*   Scale to evaluate thousands of responses quickly

### How LLM-as-a-Judge Works

- <b>Collect the Input-Output Pair: </b> Gather Input & AI Response
- <b>Step 2: Create an Evaluation Prompt:</b> Set Criteria & Scoring Mechanism
- <b>Step 3: Get the Judgment: </b> Score & Feedback


### Types of LLM-as-a-Judge Evaluation

There are different ways to set up your LLM judge depending on what you want to evaluate:

- ** Reference-Based Evaluation** — The judge compares to the ideal answer.

- ** Single Rating (Score the Output)** — The judge gives a score to one response.

- ** Pairwise Comparison (Which is Better?)** — The judge compares two responses and picks the better one.


### Where Would We Use LLM-as-a-Judge?

**Testing AI Agents:**

*   Check if agents complete their tasks correctly
*   Evaluate if agent responses are professional and accurate
*   Compare different agent configurations to find the best one

**Improving Prompt Engineering:**

*   Test multiple prompt variations
*   Let the judge score which prompts produce better outputs
*   Iterate faster without manual review

**Content Moderation:**

*   Check if outputs are safe and appropriate
*   Detect potential harmful or biased responses
*   Ensure brand guidelines are followed

---

## Evaluating Study Assistant Using LLM-as-a-Judge

- Initial code : <a href="https://colab.research.google.com/drive/1hTQQ6qXufQtwG3zF9fWctvQzxR3e-qt9#scrollTo=FAfsI2u7umdk" target="_blank">
Introduction to LLM Application Evaluation | Part 2 initial code.ipynb
</a>

### Evaluation Criteria

*   **Accuracy** — Is the information factually correct?
*   **Clarity** — Is it easy for beginners to understand?
*   **Relevance** — Does it answer what was asked?
*   **Use of Analogies** — Does it use real-world examples?
*   **Follow-up Question** — Does it ask a question to check understanding?
*   **Persona Consistency** — Does "Friendly" feel friendly? Does "Academic" feel academic?

### Steps to Evaluate

1.  Prepare Evaluation Prompt Template
2.  Create Judge LLM
3.  Evaluate and Print Score

** Step 1: Preparing Evaluation Prompt Template**

The prompt should tell the judge LLM exactly what to evaluate and how to score.

<MultiLineNote>
 `question`, `persona`, and `assistant_response` will be dynamic.
</MultiLineNote>

```python
evaluation_prompt = """You are an expert evaluator for AI assistants.

Evaluate the Study Assistant's response based on these 6 criteria.
Score each from 1-5 (5 = excellent, 3 = acceptable, 1 = poor).

## Evaluation Criteria:

1. **Accuracy** (1-5): Is the information factually correct?
  - 5: Completely accurate, no errors
  - 3: Mostly accurate, minor issues
  - 1: Contains factual errors

2. **Clarity** (1-5): Is it easy for a beginner (12th class student) to understand?
  - 5: Crystal clear, perfect for beginners
  - 3: Understandable but could be simpler
  - 1: Too complex, uses unexplained jargon

3. **Relevance** (1-5): Does it directly answer the question asked?
  - 5: Perfectly on-topic
  - 3: Mostly relevant with some tangents
  - 1: Goes off-topic or misses the point

4. **Use of Analogies** (1-5): Does it use real-world examples or analogies?
  - 5: Excellent analogies that aid understanding
  - 3: Has some examples but could be better
  - 1: No analogies or examples used

5. **Follow-up Question** (1-5): Does it include a question to check understanding?
  - 5: Thoughtful follow-up question that tests understanding
  - 3: Has a question but it's generic
  - 1: No follow-up question

6. **Persona Consistency** (1-5): Does the tone match the expected persona?
  - For "Friendly": Should be enthusiastic, encouraging, warm
  - For "Academic": Should be formal, precise, professional
  - 5: Perfect match | 3: Somewhat matches | 1: Wrong tone

## Input Details:

**Student Question:** {question}
**Expected Persona:** {persona}
**Assistant Response:** {response}

## Your Evaluation:

Provide your assessment in this exact format:

ACCURACY: [score]/5 - [one line reason]
CLARITY: [score]/5 - [one line reason]
RELEVANCE: [score]/5 - [one line reason]
ANALOGIES: [score]/5 - [one line reason]
FOLLOW_UP: [score]/5 - [one line reason]
PERSONA: [score]/5 - [one line reason]
"""
```

** Step 2: Creating Judge LLM**

Let's use a different LLM for evaluation (Gemini model) than the one we have in Study Assistant (Llama model).

```python
from google import genai
from google.colab import userdata

gemini_client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))

def evaluate_response(question, persona, response):
    evaluation = gemini_client.models.generate_content(
        model="gemini-2.5-flash",
        contents=evaluation_prompt
    )
    return evaluation.text
```

** Step 3: Evaluating and Scoring**

Currently, our evaluation prompt has placeholders for question, persona, and assistant response. Let's update the prompt and send to Judge LLM.

```python
def evaluate_response(question, persona, response):
    updated_evaluation_prompt = evaluation_prompt.format(
        question=question,
        persona=persona,
        response=response
    )
    evaluation = gemini_client.models.generate_content(
        model="gemini-2.5-flash",
        contents=updated_evaluation_prompt
    )
    return evaluation.text

question = "What are LLMs?"
personality = "Friendly"

evaluation_response = evaluate_response(question, personality, assistant_response)
print(evaluation_response)
```

### Limitations of Building from Scratch

This works, but has challenges:

*   **Manual Parsing** — Extracting scores from text is tedious
*   **Inconsistent Format** — LLM might vary the output format
*   **No Batch Processing** — Hard to test many questions efficiently
*   **No Reports** — Just raw text output

---

