# Evaluating the Financial Fraud Detection Model

In the previous two units, we built and fine-tuned a fraud detection model. We tested it on one or two transactions — it seemed to work. But can we trust those results?

---

## Part 1 and Part 2 — Recap

**Part 1 — Data Preparation**

| Step | What We Did | Output |
|---|---|---|
| Setup | Colab with T4 GPU | GPU runtime ready |
| Load | Downloaded Cifer dataset, took 1M rows | 1M transactions |
| Balance | Filtered fraud/non-fraud, sampled 500 each | 1,000 balanced rows |
| Convert | Wrapped each row in user → assistant messages | `train_dataset` (1,000 conversations) |

**Part 2 — Fine-Tuning**

| Step | What We Did |
|---|---|
| Load Model | Loaded Qwen 2.5-1.5B-Instruct with 4-bit quantization |
| Configure | Set up LoRA adapters with `LoraConfig` |
| Train | Ran `trainer.train()` with `SFTTrainer` |
| Upload | Pushed the trained adapter to HuggingFace Hub |
| Test | Ran two manual transactions — outputs looked correct |

---

## Small Samples Aren't Enough

We fine-tuned Qwen on fraud data and uploaded it to HuggingFace Hub. We tested it on one or two transactions — it worked. But can we trust those results?

**What We Did:**
- Tested 1–2 transactions manually
- Saw reasonable outputs (HIGH for fraud, LOW for legitimate)
- Assumed the model works correctly

**The Problem:**

| Approach | Risk |
|---|---|
| Testing only 1–2 examples | Model might fail on hundreds of other transaction patterns |
| Both examples looked correct | We might have accidentally picked "easy" cases |
| Stopped testing early | Model could miss 50% of actual frauds in real-world data |

---

## The Solution

Test the model on many transactions and measure how many predictions are correct.

```
Many Transactions → Model → Predictions → Compare against correct answers → Accuracy
```

---

## Choosing the Right Evaluation Method

Different model types produce different outputs — and the evaluation method must match.

| Task Type | Model Output | How to Measure |
|---|---|---|
| Chatbot / Q&A | Paragraphs of text | Compare word similarity or meaning |
| RAG System | Retrieved + generated answer | Check answer accuracy and source relevance |
| **Fraud Detector** | **Single label: HIGH or LOW** | **Count correct predictions** |

### Understanding Classification

Our fraud detector:

- Outputs one of two labels (HIGH or LOW)
- We know the correct answer for each transaction
- We can directly compare: "Did the model predict HIGH when fraud was actually present?"

This is called **classification** — predicting categories rather than generating text.

---

## Understanding Classification Outcomes

Every prediction falls into one of four categories:

| Model Prediction | Reality | Result Type | What It Means |
|---|---|---|---|
| HIGH | Fraud | True Positive (TP) | Correctly caught fraud |
| HIGH | Not fraud | False Positive (FP) | False alarm — flagged a safe transaction |
| LOW | Not fraud | True Negative (TN) | Correctly approved safe transaction |
| LOW | Fraud | False Negative (FN) | Missed fraud |

### Key Definitions

- **True** = Model got it right
- **False** = Model got it wrong
- **Positive** = Model predicted HIGH risk
- **Negative** = Model predicted LOW risk

---

## Classification Metrics

Consider we tested our fraud detection model on 100 transactions:

- 50 actual frauds
- 50 legitimate transactions

Model's predictions:
- Flagged 45 as HIGH risk
- Approved 55 as LOW risk

### Breaking Down the Results

| Prediction | Reality | Count | Classification Term |
|---|---|---|---|
| HIGH | Fraud | 40 | True Positive (TP) |
| HIGH | Safe | 5 | False Positive (FP) |
| LOW | Safe | 45 | True Negative (TN) |
| LOW | Fraud | 10 | False Negative (FN) |

With these four counts in hand, we can calculate metrics that tell us how well our model actually performs.

We've used precision, recall, and F1 before for text comparison. Here, they work the same way but use these four counts (TP, FP, TN, FN) instead. Same metrics, simpler math.

---

## The Four Key Metrics

### Accuracy

What percentage of all predictions were correct?

**Formula:** `(TP + TN) / (TP + TN + FP + FN)`

**Example:**
- Correctly identified: 40 frauds + 45 safe = 85 correct
- Total: 100 transactions
- Accuracy = **85%**

<MultiLineNote>In imbalanced datasets, a model could achieve high accuracy while missing most frauds. A model that always predicts LOW would score 50% accuracy — technically passing, but useless for catching fraud.</MultiLineNote>

### Precision

When we raise an alarm, how often is it real fraud?

**Formula:** `TP / (TP + FP)`

**Example:**
- Flagged 45 as HIGH risk
- 40 were actual fraud, 5 were false alarms
- Precision = 40/45 = **89%**

**Why it matters:** Low precision = wasted investigator time checking false alarms.

### Recall

Out of all real frauds, how many did we catch?

**Formula:** `TP / (TP + FN)`

**Example:**
- 50 total frauds existed
- Caught 40, missed 10
- Recall = 40/50 = **80%**

**Why it matters:** Low recall means genuine fraud cases go undetected, leading to financial losses.

### F1 Score

What is the balance between precision and recall?

**Formula:** `2 × (Precision × Recall) / (Precision + Recall)`

**Example:**
- Precision = 89%, Recall = 80%
- F1 Score = 2 × (0.89 × 0.80) / (0.89 + 0.80) = **84%**

**Why it matters:** In fraud detection, accuracy alone isn't enough. F1 gives one number that balances both catching frauds and avoiding false alarms.

---

## What We'll Build

Now we know:

- Our fraud detector is a classification task (outputs HIGH or LOW)
- We need classification metrics (accuracy, precision, recall, F1)
- We'll compare the base model vs the fine-tuned model to see if training helped

**Goal:** Run both models on 100 transactions and measure their performance.

```
                    100 Transactions
                         │
          ┌──────────────┴──────────────┐
          ▼                             ▼
   Fine-Tuned Model               Base Model
   100 Predictions               100 Predictions
   TP / TN / FP / FN             TP / TN / FP / FN
   Accuracy/Precision/           Accuracy/Precision/
   Recall/F1                     Recall/F1
```

Better metrics on the fine-tuned model = training helped.

---

