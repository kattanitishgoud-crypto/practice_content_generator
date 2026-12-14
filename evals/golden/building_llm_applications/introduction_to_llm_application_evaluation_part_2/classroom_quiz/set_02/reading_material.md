## Introduction to Evaluation Frameworks

Instead of building evaluation systems from scratch, we can use existing frameworks that make the process easier.

### Popular Evaluation Frameworks


- <a href="https://deepeval.com/" target="_blank">DeepEval</a>  
- <a href="https://smith.langchain.com/" target="_blank">LangSmith</a>  
- <a href="https://docs.ragas.io/en/stable/" target="_blank">RAGAS </a>  

---

## DeepEval

DeepEval is an open-source evaluation framework which uses LLM-as-a-Judge to evaluate LLMs / LLM Applications.

```bash
!pip install -q deepeval
```

### What DeepEval Provides

- Ready-to-use evaluation criteria
- Create custom metrics in plain English
- Structured scores and reasoning
- Test multiple cases efficiently
- Beautiful tables and summaries

### Built-in Metrics

| Metric | What It Evaluates |
|---|---|
| AnswerRelevancyMetric | Is response relevant to the question? |
| FaithfulnessMetric | Is response faithful to source context? |
| HallucinationMetric | Does response contain made-up facts? |
| BiasMetric | Does response contain bias? |
| ToxicityMetric | Is response toxic or harmful? |

### Mapping Our Criteria to Built-in Metrics

| Our Criterion | Built-in Metric Available? |
|---|---|
| Accuracy | No |
| Clarity | No |
| Relevance | AnswerRelevancyMetric |
| Use of Analogies | No |
| Follow-up Question | No |
| Persona Consistency | No |

---

## Evaluating Study Assistant Using DeepEval

###Evaluating Relevance**

Let's first see how to evaluate Relevance:

1.  Defining the Metric
2.  Configuring Judge LLM
3.  Creating Test Case
4.  Running Evaluation

### Step 1: Using AnswerRelevancyMetric

`AnswerRelevancyMetric` — A built-in metric that uses LLM-as-a-Judge to determine if the response is relevant to the input question.

```Syntax
relevance_metric = AnswerRelevancyMetric(
  threshold= “Minimum score (0-1) for the test to pass. Default is 0.5”,
  model= “The LLM model to use for evaluation”,
  include_reason= “If True, returns explanation for the score”
)

```
**Defining Relevance Metric**

```python
from deepeval.metrics import AnswerRelevancyMetric

relevance_metric = AnswerRelevancyMetric(
  threshold=0.7,
  model=???,
  include_reason=True
)

```
### Step 2: Configuring Judge LLM

You can use ANY LLM as judge in DeepEval, including OpenAI, Azure OpenAI, Ollama, Anthropic, Gemini, LiteLLM, etc. By default, it uses OpenAI models.

DeepEval allows us to specify the model directly in code using `GeminiModel`. By default, model is set to `gemini-2.5-pro`.

```python
from deepeval.models import GeminiModel
from deepeval.metrics import AnswerRelevancyMetric

gemini_judge = GeminiModel(
    model="gemini-2.5-flash",
    api_key="YOUR_API_KEY"
)

relevance_metric = AnswerRelevancyMetric(
    threshold=0.7,
    model=gemini_judge,
    include_reason=True
)
```
**Pass Question & Answer to Judge**

- In our previous approach, we directly passed the question and response to the judge function,
Let’s see how we can do that in DeepEval

### Step 3: Creating Test Case with LLMTestCase

DeepEval provides the `LLMTestCase` class to represent a single interaction with your LLM application. 

```python
test_case = LLMTestCase(
    input="The question/prompt given to your LLM",
    actual_output="The response from your LLM",
    expected_output="(Optional) The ideal answer",
    retrieval_context="(Optional) Context for RAG systems"
)
```

#### Writing Test Case

```python
from deepeval.test_case import LLMTestCase

test_case = LLMTestCase(
    input=question,
    actual_output=assistant_response
)
```

### Step 4: Running Evaluation

DeepEval provides `evaluate()` function to run the specified metrics on test cases and return structured results with scores and reasoning.

```python
evaluate(
    test_cases=<list>,
    metrics=<list>
)
```

It handles all the complexity of:

*   Sending prompts to the judge LLM
*   Parsing responses into numerical scores
*   Determining pass/fail based on thresholds
*   Formatting results into readable tables

**Initializing Test Cases and Metrics**

```python
from deepeval import evaluate

results = evaluate(
    test_cases=[test_case],
    metrics=[relevance_metric],
)
```
---

## Custom Evaluation with G-Eval

Built-in metrics cover only 1 out of our 6 criteria! They check for general quality, not custom evaluation metrics specific to our Study Assistant.

How do we evaluate the other 5 criteria like "Use of Analogies" or "Persona Consistency"?

### What is G-Eval?

G-Eval is a metric that uses LLM-as-a-Judge with chain-of-thoughts (CoT) to evaluate LLM outputs based on ANY custom criteria.

Your Criteria (plain English) → G-Eval generates evaluation steps (Chain of Thought) → LLM Judge scores the response → Score (0-1) + Reasoning

### G-Eval Syntax

DeepEval provides the `GEval` class to create custom metrics by describing your criteria in plain English.

```python
metric = GEval(
    name="Name for your metric",
    criteria="Plain English description of what to evaluate",
    evaluation_params=[...],  # Which test case fields to use
    model=gemini_judge,
    threshold=0.7  # Minimum score to pass (0-1)
)
```

### LLMTestCaseParams

`LLMTestCaseParams` is an enum provided by DeepEval that defines the different parts of a test case:

```python
LLMTestCaseParams.INPUT
LLMTestCaseParams.ACTUAL_OUTPUT
LLMTestCaseParams.EXPECTED_OUTPUT
LLMTestCaseParams.CONTEXT
LLMTestCaseParams.RETRIEVAL_CONTEXT
```

### Evaluating Accuracy Using G-Eval

```python
from deepeval.metrics import GEval
from deepeval.test_case import LLMTestCaseParams

accuracy_metric = GEval(
    name="Accuracy",
    criteria="Determine if the response contains factually correct information about the topic. The explanation should be accurate and free from errors. Students should not learn incorrect concepts.",
    evaluation_params=[LLMTestCaseParams.INPUT, LLMTestCaseParams.ACTUAL_OUTPUT],
    model=gemini_judge,
    threshold=0.7
)
```

The evaluator (`gemini_judge`) will assess whether the actual output accurately answers the input question.

### Running Relevance and Accuracy Together

```python
from deepeval import evaluate

results = evaluate(
    test_cases=[test_case],
    metrics=[relevance_metric, accuracy_metric],
)
```

### Sample Output

```
Metrics Summary

 - ✅ Answer Relevancy
      score: 1.0, threshold: 0.7, strict: False,
      evaluation model: gemini-2.5-flash (Gemini),
      reason: The score is 1.00 because the output is perfectly relevant
              and directly addresses the input without any irrelevant information

 - ❌ Accuracy [GEval]
      score: 0.6, threshold: 0.7, strict: False,
      evaluation model: gemini-2.5-flash (Gemini),
      reason: The output accurately defines LLMs, their training, and core
              capabilities using a clear analogy. However, it contains a
              significant factual error by stating that LLMs "don't make
              mistakes," which is incorrect as LLMs are known to hallucinate
              and produce errors
```

### Evaluating Use of Analogies Using G-Eval

```python
analogies_metric = GEval(
    name="Use of Analogies",
    criteria="Determine if the response uses real-world analogies or examples to explain the concept. Good analogies relate complex ideas to everyday experiences that students can understand.",
    evaluation_params=[LLMTestCaseParams.INPUT, LLMTestCaseParams.ACTUAL_OUTPUT],
    model=gemini_judge,
    threshold=0.7
)
```

Try implementing evaluation for the remaining metrics (Clarity, Follow-up Question, Persona Consistency) using G-Eval.

---

## Limitations to Keep in Mind

*   **Judge Bias** — LLM judges have inherent preferences and blind spots
*   **Self-Preference** — Models may score their own outputs higher
*   **Consistency Issues** — Scores can vary across runs
*   **Domain Limitations** — Weak reliability in specialized fields (medical, legal)

### Best Practices

*   Use a different (ideally more powerful) LLM as judge than the one you're evaluating
*   Always validate judge decisions with human spot-checks
*   Define clear, specific evaluation criteria

----

Here is the <a href="https://colab.research.google.com/drive/1Ke0ofL9ohPNJ3_V9WD3pmQtfjTm_IhYK#scrollTo=a67fcWRsV-mC" target="_blank">
 Introduction to LLM Application Evaluation | Part 2 Final Code.ipynb
</a>