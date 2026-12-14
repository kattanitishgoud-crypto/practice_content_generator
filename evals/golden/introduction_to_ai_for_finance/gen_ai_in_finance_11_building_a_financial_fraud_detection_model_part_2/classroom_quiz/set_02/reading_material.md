## Step 3: Training with SFTTrainer

### The Supervised Fine-Tuning Trainer

The model and LoRA adapter are ready — but Qwen has never seen a single fraud example. We now feed it our 1,000 training conversations to learn the patterns.

This is where **SFTTrainer** comes in — the Supervised Fine-Tuning Trainer from the `trl` library. Think of it as a study supervisor:

- It shows the model one example at a time
- It checks how far the response is from what we want
- It updates the LoRA adapter to reduce that gap
- Thousands of small steps later, the model produces fraud-aware responses on its own

### Installing Required Packages

```python
!pip install -q datasets trl
```

- `datasets` — for loading and using the training data
- `trl` — provides `SFTTrainer`

<MultiLineNote>The runtime restart cleared `train_dataset` from memory. To bring it back, re-run the data-prep cells from Part 1 (Steps 2 and 3) in this notebook before continuing.</MultiLineNote>

### Configuring the Training Arguments

**Syntax:**

```python
SFTConfig(
    output_dir=...,
    num_train_epochs=...,
    per_device_train_batch_size=...,
    gradient_accumulation_steps=...,
    learning_rate=...,
    logging_steps=...,
    save_strategy=...,
    max_length=...
)
```

| Parameter | What It Does |
|---|---|
| `output_dir` | Folder where the trained model is saved |
| `num_train_epochs` | Number of full passes through the dataset. Too many → the model memorizes instead of learns |
| `per_device_train_batch_size` | How many examples the GPU processes together. Bigger = more stable, but more memory |
| `gradient_accumulation_steps` | Combines a few batches before updating the model. Effect of a bigger batch without using more memory |
| `learning_rate` | Size of each weight adjustment. Too small → slow learning; too large → unstable training |
| `logging_steps` | How often to print the loss while training |
| `save_strategy` | When to save the model. `"epoch"` saves after each full pass |
| `max_length` | Max tokens per example; longer ones get cut off |

```python
from trl import SFTConfig

training_args = SFTConfig(
    output_dir="./fraud-detector",
    num_train_epochs=3,
    per_device_train_batch_size=4,
    gradient_accumulation_steps=2,
    learning_rate=2e-4,
    logging_steps=10,
    save_strategy="epoch",
    max_length=512
)
```

<MultiLineNote>These parameters directly control how Qwen trains — adjust them based on your dataset size and available GPU memory.</MultiLineNote>

### Creating the Trainer

Now we hand the supervisor everything it needs — all wrapped into one `SFTTrainer`.

**Syntax:**

```python
SFTTrainer(
    model=...,
    train_dataset=...,
    peft_config=...,
    processing_class=...,
    args=...
)
```

| Argument | What It Provides |
|---|---|
| `model` | Our quantized Qwen model |
| `train_dataset` | The 1,000 fraud conversations |
| `peft_config` | Our `LoraConfig` — the trainer attaches LoRA adapters automatically |
| `processing_class` | The tokenizer (newer name for the `tokenizer=` argument) |
| `args` | The `SFTConfig` above |

```python
from trl import SFTTrainer

trainer = SFTTrainer(
    model=model,
    train_dataset=train_dataset,
    peft_config=lora_config,
    processing_class=tokenizer,
    args=training_args
)
```

When the dataset has a `messages` column, `SFTTrainer` automatically applies Qwen's chat template — no manual formatting needed.

### Run Training

```python
trainer.train()
```

Training takes about 10–15 minutes on a T4. Watch the printed loss every 10 steps — it should generally go down. That means the model is learning fraud patterns from our examples.

---

## Step 4: Uploading to HuggingFace Hub

### Saving the Trained Adapter

Training is done — but the adapter lives only in this Colab session. Once the runtime stops, it's gone. We need to save it somewhere permanent.

**HuggingFace Hub** — the same registry we pulled Qwen from. It offers:

- Free hosting with fast global downloads
- Git-based version control — track every update to your model
- One-line loading — anyone can pull your model with `from_pretrained()`
- Public or private repos — control who can access

We already use HuggingFace for loading models, so uploading back keeps everything in one place.

### Log In to HuggingFace

`notebook_login()` opens a login form inside Colab where you paste your access token:

```python
from huggingface_hub import notebook_login

notebook_login()
```

### Pushing the Model to Hub

`push_to_hub()` uploads only the LoRA adapter — about 50 MB. The base model already lives on Hub, so users who load our repo get the base model pulled alongside automatically.

**Syntax:**

```python
trainer.push_to_hub(repo_name)
```

- `repo_name` — `"USERNAME/REPO_NAME"` format. Created on first push if it doesn't exist

```python
repo_name = "YOUR_USERNAME/fraud-detector-qwen"  # Replace YOUR_USERNAME with your HuggingFace username

trainer.push_to_hub(repo_name)

print(f"Uploaded to: https://huggingface.co/{repo_name}")
```

---

## Step 5: Testing the Fine-Tuned Model from Hub

### Upgrade torchao

Colab ships with an outdated `torchao` version that causes errors when loading PEFT adapters. Upgrade it first:

```python
!pip install -q --upgrade torchao
```

<MultiLineNote>After this cell runs, go to **Runtime → Restart runtime** before continuing.</MultiLineNote>

### Load with Pipeline

The `pipeline()` function handles everything — it reads your adapter config, pulls the base model, attaches the adapter, and sets up the tokenizer. All in one line.

**Syntax:**

```python
from transformers import pipeline

generator = pipeline("text-generation", model=repo_name, device="cuda")
```

- `"text-generation"` — the task type (generate text given a prompt)
- `model=repo_name` — your uploaded repo (e.g., `"YOUR_USERNAME/fraud-detector-qwen"`)
- `device="cuda"` — run on GPU

### Test on a Transaction

```python
question = """Analyze this transaction for fraud risk:
- Type: TRANSFER
- Amount: $85,000.00
- Sender Balance Before: $85,000.00
- Sender Balance After: $0.00
- Recipient Balance Before: $0.00
- Recipient Balance After: $0.00"""

output = generator([{"role": "user", "content": question}], max_new_tokens=150, return_full_text=False)[0]
print(output["generated_text"])
```

```python
question = """Analyze this transaction for fraud risk:
- Type: PAYMENT
- Amount: $150.00
- Sender Balance Before: $5,000.00
- Sender Balance After: $4,850.00
- Recipient Balance Before: $1,000.00
- Recipient Balance After: $1,150.00"""

output = generator([{"role": "user", "content": question}], max_new_tokens=150, return_full_text=False)[0]
print(output["generated_text"])
```

---

## Try It Yourself

1. **Test on a legitimate transaction** — give the model a normal salary deposit (e.g., `Type: PAYMENT, Amount: $2,500, Sender Balance: stable`). Does it correctly say `LOW`? If it always says `HIGH`, the training data leaned too heavy on fraud.
2. **Increase rank** — bump `r=16` to `r=32` in the LoRA config (and `lora_alpha=64`). Compare adapter file size on Hub and final loss.
3. **Try a different base model** — swap `Qwen/Qwen2.5-1.5B-Instruct` for `meta-llama/Llama-3.2-1B-Instruct` (you'll need access). What changes? (Hint: nothing — that's the point of the auto classes.)

---

# References

- HuggingFace PEFT Docs — <a href="https://huggingface.co/docs/peft/" target="_blank">huggingface.co/docs/peft</a>
- Qwen 2.5-1.5B-Instruct Model Card — <a href="https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct" target="_blank">huggingface.co/Qwen/Qwen2.5-1.5B-Instruct</a>
- HuggingFace Hub Docs — <a href="https://huggingface.co/docs/hub/" target="_blank">huggingface.co/docs/hub</a>
