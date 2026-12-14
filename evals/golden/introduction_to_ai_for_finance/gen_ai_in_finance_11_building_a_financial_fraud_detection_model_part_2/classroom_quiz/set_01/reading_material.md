# Building a Financial Fraud Detection Model | Part 2

In the previous unit, we prepared the fraud training dataset — 1,000 balanced user → assistant conversations stored in `train_dataset`. In this unit, we fine-tune **Qwen 2.5-1.5B-Instruct** on that data and upload the trained model to HuggingFace Hub.

---

## Part 1 — Recap

| Step | What We Did | Output |
|---|---|---|
| Setup | Colab with T4 GPU | GPU runtime ready |
| Load | Downloaded Cifer dataset (21M rows), took 1M | 1M transactions |
| Balance | Filtered fraud/non-fraud, sampled 500 each | 1,000 balanced rows |
| Convert | Wrapped each row in user → assistant messages | `train_dataset` (1,000 conversations) |

---

## What We're Building

```
Load Model  →  Configure  →  Train  →  Upload  →  Test
  Step 1         Step 2      Step 3    Step 4     Step 5
```

---

## Steps to Build

1. Loading the Model with Quantization
2. Configuring LoRA Adapters
3. Training with SFTTrainer
4. Uploading to HuggingFace Hub
5. Testing the Fine-Tuned Model from Hub

---

## Step 1: Loading the Model with Quantization

### Our Model: Qwen 2.5-1.5B-Instruct

For this fraud detector, we fine-tune **Qwen 2.5-1.5B-Instruct** — a chat model by Alibaba's Qwen team. It is open-weight: the trained weights are public and free to download. Instead of paying per API call, we run it directly on our own GPU.

| Property | What It Means |
|---|---|
| Open-Weight | Anyone can download and use its weights for free |
| No Per-Call Cost | We run it on our own GPU instead of paying a provider |
| Local Inference | Full control, no API fees |

### What Does "1.5B-Instruct" Mean?

- **1.5B** — the model has 1.5 billion parameters (internal numbers it uses to make decisions)
- **Instruct** — already trained to handle user → assistant conversations. We only teach it fraud on top

### Where Can We Find These Models?

Open-weight models are hosted on several platforms:

- HuggingFace Hub
- Ollama
- Replicate
- ModelScope

We use **HuggingFace Hub** — Qwen 2.5-1.5B-Instruct is available there for free, alongside thousands of other open-weight models (Llama, Mistral, Gemma, and more).

### Fitting the Model in Memory

Loading Qwen takes about 3 GB. But training needs much more memory than just loading — while the model learns, the GPU also has to keep many extra numbers in memory at once. On a free T4 GPU with only 15 GB, we run out of space quickly.

- Loading Qwen needs ~3 GB of memory
- Training needs much more — the GPU has to store extra numbers while the model learns
- A free T4 GPU only has 15 GB — we run out of space quickly

So we need to shrink the model first. This is called **quantization**.

### The Fix: Quantization

Think of a photo on your phone:

- A high-quality version is around 5 MB
- Saved as a compressed JPG, it drops to under 1 MB
- Same picture, much smaller, almost no visible quality loss

Quantization does the same thing to a model:

- Each weight is normally stored using **16 bits** of memory
- We compress each weight down to just **4 bits** — about ¼ the size
- Qwen's 3 GB shrinks to about **0.75 GB**, easily fitting on the T4

### Will the Model Lose Accuracy at 4-Bit?

A small amount of precision is lost in exchange for the smaller size. Plain 4-bit would lose some accuracy. To avoid that, we use a special 4-bit format called **NF4 (NormalFloat4)** — built specifically for AI models, so it keeps almost the full accuracy of the original.

We just set `nf4` in the config — the library handles the rest.

### Configure 4-bit Quantization

To do 4-bit quantization, we need two libraries:

| Library | What It Does |
|---|---|
| `bitsandbytes` | Actually shrinks the weights to 4 bits |
| `transformers` | HuggingFace's library for loading models. Works with `bitsandbytes` to apply the 4-bit setting while loading |

```python
!pip install -q transformers bitsandbytes
```

To set up quantization, we use the `BitsAndBytesConfig` class from `transformers`. It acts as the quantization recipe — it tells the loader how to shrink each weight when the model arrives.

**Syntax:**

```python
BitsAndBytesConfig(
    load_in_4bit=...,
    bnb_4bit_quant_type=...,
    bnb_4bit_compute_dtype=...
)
```

| Parameter | What It Does |
|---|---|
| `load_in_4bit=True` | Shrink model weights to 4-bit when loading |
| `bnb_4bit_quant_type="nf4"` | Use NF4 (NormalFloat4) — a 4-bit format designed for neural networks; better quality than plain 4-bit |
| `bnb_4bit_compute_dtype=torch.bfloat16` | Number format the GPU uses for math during training. `bfloat16` keeps calculations stable |

```python
from transformers import BitsAndBytesConfig
import torch

bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_compute_dtype=torch.bfloat16
)
```

We import `torch` (PyTorch) just to refer to its `bfloat16` format inside the config.

### Load the Tokenizer and Model

Models don't read text directly — they read **tokens** (numbers where each one stands for a word, a piece of a word, or a symbol). The **tokenizer** converts text into tokens and back. Every model has its own tokenizer trained alongside it, so we always load the matching pair: tokenizer first, then the model.

To place the model layers on the GPU automatically, we need one more library:

```python
!pip install -q accelerate
```

`AutoTokenizer.from_pretrained()` downloads the tokenizer. `AutoModelForCausalLM.from_pretrained()` downloads the model's weights and architecture. We pass our `bnb_config` so the weights arrive already shrunk to 4-bit, using ~0.75 GB instead of the full ~3 GB.

**Syntax:**

```python
AutoTokenizer.from_pretrained(model_id)

AutoModelForCausalLM.from_pretrained(
    model_id,
    quantization_config=...,
    device_map=...
)
```

| Parameter | What It Does |
|---|---|
| `model_id` | The model's repo on HuggingFace Hub |
| `quantization_config` | Applies our 4-bit settings during loading |
| `device_map="auto"` | Places the model layers on the GPU automatically |

```python
from transformers import AutoModelForCausalLM, AutoTokenizer

model_id = "Qwen/Qwen2.5-1.5B-Instruct"

tokenizer = AutoTokenizer.from_pretrained(model_id)
model = AutoModelForCausalLM.from_pretrained(
    model_id,
    quantization_config=bnb_config,
    device_map="auto"
)

print(f"Model loaded: {model_id}")
```

---

## Step 2: Configuring LoRA Adapters

### The Problem With Training All 1.5B Weights

The model is loaded — but it has 1.5 billion weights, all of them trainable. Adjusting every single weight on every training step is:

- Too slow on a free T4
- Too heavy on GPU memory
- Unnecessary — those weights already know language and conversation. We only need to teach the model about fraud

### The Fix: PEFT

Instead, we use a method called **PEFT (Parameter-Efficient Fine-Tuning)**:

- Keep the original model frozen — don't change its weights
- Add a small set of new weights on top, and train only those
- Result: same model, much less training work

### LoRA and QLoRA

The most popular PEFT method is **LoRA (Low-Rank Adaptation)**. When LoRA is paired with the 4-bit quantization from Step 1, the combination is called **QLoRA**.

**How LoRA works:**

1. Freeze all the original model weights (keep them unchanged)
2. Add small trainable matrices (called adapters) alongside the frozen weights
3. Train only these small adapter matrices

### How LoRA Works

Think of the base model like a code editor:

- It already handles writing, saving, and syntax highlighting
- To add support for a new programming language, we don't rewrite the editor
- We install a small plugin that adds the new behavior on top

LoRA does the same with a model:

- The base model is the editor
- LoRA adapters are the plugin — less than 1% of the model's total weights
- During training, only the plugin gets adjusted
- When the model runs, the plugin's output is added on top of the frozen model

### Installing peft

The `peft` library provides `LoraConfig` and the wiring that attaches LoRA adapters to a model:

```python
!pip install -q peft
```

### LoraConfig Parameters

`LoraConfig` collects all the settings for the LoRA adapter.

**Syntax:**

```python
LoraConfig(
    r=...,
    lora_alpha=...,
    target_modules=[...],
    lora_dropout=...,
    bias=...,
    task_type=...
)
```

| Parameter | What It Does |
|---|---|
| `r` | Size of the adapter (how many new weights it adds). Bigger = more learning power, but slower training |
| `lora_alpha` | Strength of the adapter (how much it changes the model's output) |
| `target_modules` | Which parts of the model the adapter attaches to. The four attention layers (`q_proj`, `k_proj`, `v_proj`, `o_proj`) decide what the model focuses on while reading |
| `lora_dropout` | Randomly turns off some of the adapter during training so the model learns patterns instead of memorizing examples |
| `bias` | Whether to also train extra small adjustments called bias terms |
| `task_type` | The kind of model we're tuning (e.g., next-word predictors like Qwen, GPT, Llama) |

### Configuring LoRA

```python
from peft import LoraConfig

lora_config = LoraConfig(
    r=16,
    lora_alpha=32,
    target_modules=["q_proj", "v_proj", "k_proj", "o_proj"],
    lora_dropout=0.05,
    bias="none",
    task_type="CAUSAL_LM"
)
```

- `r=16` — the standard middle choice (typical range is 8–32)
- `lora_alpha=32` — using the common rule `lora_alpha = 2 × r`
- `target_modules` — attaching to all four attention layers, the standard LoRA setup for transformer models
- `lora_dropout=0.05` — a small, standard 5% to prevent the model from memorizing examples
- `bias="none"` — LoRA usually skips bias to keep the adapter minimal
- `task_type="CAUSAL_LM"` — for next-word-predicting models like Qwen, GPT, Llama

---

