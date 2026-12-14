# Building a Financial Fraud Detection Model | Part 1

In the previous unit, we integrated LangSmith with our trading agent to trace and debug every decision it made.

In this unit, we apply fine-tuning to a real-world problem: building a **fraud detection model** that learns suspicious transaction patterns directly from bank data.

---

## Scenario: Bank Fraud Detection Team

You've probably received a message like this from your bank:

> _"Was this you? $4,500 charged at an electronics store. Reply YES or NO."_

That alert didn't come from a person reading every transaction. It came from a fraud-detection model running silently behind every swipe — flagging anything that doesn't look right.

Over this and the next session, we step into the team that builds and runs exactly that kind of model.

---

## The Daily Struggle

Every day, banks process millions of transactions. The bank's existing rule-checker — a list of hand-written `if-this-then-flag` rules — generates thousands of alerts, but the outcome is rarely clean:

- Most flagged transactions turn out to be **false alarms** (legitimate purchases wrongly flagged as fraud)
- Real fraud still slips through unnoticed
- Analysts waste hours reviewing transactions that were never suspicious
- Customers get interrupted at checkout for purchases they actually made

Sources: <a href="https://www.flagright.com/post/understanding-false-positives-in-transaction-monitoring" target="_blank">Flagright</a> · <a href="https://www.thestack.technology/transaction-monitoring-banking/" target="_blank">The Stack — 95% of bank alerts are false positives (McKinsey)</a>

This is the limit of rule-based systems and human-only review. These methods look at one transaction at a time and miss the bigger picture.

Industry research from IBM and Feedzai shows that real fraud signals hide in **subtle combinations** — transaction type, amount, balance changes, timing — and that this kind of pattern recognition lives across millions of historical transactions, not in any document or rule list a team could write down by hand.

Sources: <a href="https://www.ibm.com/think/topics/ai-fraud-detection-in-banking" target="_blank">IBM — AI Fraud Detection in Banking</a> · <a href="https://www.feedzai.com/blog/what-is-fraud-detection-for-machine-learning/" target="_blank">Feedzai — Fraud Detection for ML</a>

---

## What We're Building

A fraud detector that, given any single transaction:

1. Reads the transaction's details (type, amount, balance changes)
2. Outputs a structured risk verdict — **HIGH** or **LOW**

### Why This Helps the Bank

- One trained model replaces a long list of hand-written rules — no rules to maintain
- Adapts to new fraud patterns by retraining, not by rewriting if-statements
- Reasoning is human-readable, so analysts can audit each call

---

## How We'll Teach the Model Fraud Patterns

Three ways exist to teach an LLM something new:

| Approach | How it works | Why it doesn't fit here |
|---|---|---|
| **Prompt Engineering** | Paste examples in the prompt | The prompt would run out of room long before covering even a small slice of millions of fraud patterns |
| **RAG** | Look up documents when the model is asked a question | We don't have *documents* describing fraud — only *patterns* across 21M table rows. Patterns must be learned, not looked up |
| **Fine-Tuning** | Train the patterns directly into the model itself | Right fit ✓ |

### When to Use What? — Recap

| Need | Solution |
|---|---|
| Better formatting, tone, or style | Prompt Engineering |
| Access to documents | RAG |
| Consistent behavior, domain expertise, or learned patterns | Fine-Tuning |
| All of the above requirements | Combine all three |

### Fine-Tuning — Recap

Fine-tuning is the process of taking a pre-trained language model and further training it on a smaller, specialized dataset to adapt its behavior, style, or knowledge for specific tasks or domains.

It transforms a general-purpose model into a specialized expert using:

- Your data
- Your style
- Your rules
- Task-specific examples

### Solution: Fine-Tuning for Fraud Detection

We go with **task-specific fine-tuning** — start with a general-purpose LLM and train it on fraud examples until it learns to spot fraud on its own.

1. Start with a general-purpose LLM
2. Train on fraud examples (labeled transactions)
3. Task-specific fine-tuning process
4. Fraud-aware LLM (fine-tuned)
5. Detects fraud on its own

---

## The Process

```
Setup           → Load            → Balance              → Convert           → Ready
Colab + T4 GPU     21M → 1M rows     500 fraud + 500 legit   Chat format         1000 conversations
Step 1             Step 2             Step 3                  Step 4
```

### Prerequisites

- Google Colab with T4 GPU access (free tier works)

---

## The Dataset

To teach the model what fraud looks like, we need **labeled examples** — pairs of transactions and the risk decision for each.

### Where Do Datasets Come From?

Labeled data lives in many places:

- Kaggle datasets
- Public / government data portals
- Company's internal data warehouse
- **HuggingFace Hub**

We pick **HuggingFace** for this project — the dataset is cleaned, tracked by version, and downloadable in a single line of Python.

<a href="https://huggingface.co/datasets/CiferAI/Cifer-Fraud-Detection-Dataset-AF" target="_blank">HuggingFace: Cifer Fraud Detection Dataset</a>

Synthetic financial transactions based on the PaySim simulator — **21 million transactions** labeled as fraud or legitimate.

### Key Columns

| Column | Description | Example |
|---|---|---|
| `type` | Transaction type | TRANSFER, CASH_OUT |
| `amount` | Transaction value | 8500.00 |
| `oldbalanceOrg` | Sender balance before | 10000.00 |
| `newbalanceOrig` | Sender balance after | 1500.00 |
| `isFraud` | Label (0 = legitimate, 1 = fraud) | 1 |

---

