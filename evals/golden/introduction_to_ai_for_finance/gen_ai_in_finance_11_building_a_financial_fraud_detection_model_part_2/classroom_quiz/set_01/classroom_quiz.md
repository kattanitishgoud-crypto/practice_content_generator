TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Quantization and NF4 Format
CONCEPT: understanding_nf4_format
QUESTION_ID: 5be27ccc-456d-4cbf-9ce2-211227c486b3
QUESTION_KEY: nf4_format_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Plain 4-bit quantization reduces a model's memory footprint but introduces a meaningful accuracy penalty. Why does `NF4` (NormalFloat4) avoid this penalty while still storing each weight in only 4 bits?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_nf4_accuracy_preservation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 04b9b33b-782e-4489-afcb-c0e3b536628e
OPTION_1: NF4 retains 8-bit precision for frequently activated weights and applies 4-bit compression only to dormant weights, balancing size and accuracy
OPTION_2_ID: 1bc7b208-d2ad-4b6b-a7cc-5388d3d030c0
OPTION_2: NF4 is a 4-bit format designed specifically for neural network weight distributions, so it preserves almost the full accuracy of the original 16-bit model
OPTION_3_ID: c81f96c9-04c9-4c4c-bf0f-e25716f192f3
OPTION_3: NF4 stores weights in 4 bits during inference but temporarily expands them back to 16 bits during each forward pass, recovering the original precision
OPTION_4_ID: 0b3057ad-2d4c-44ef-86b5-2a07f5df63d7
OPTION_4: NF4 applies quantization only to the attention layers and leaves the feed-forward layers at full 16-bit precision, limiting accuracy loss to non-critical components
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct because NF4 (NormalFloat4) is a 4-bit format built specifically for the statistical distribution of neural network weights; this design means it keeps almost the full accuracy of the original model, unlike plain 4-bit quantization which loses meaningful precision.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Loading the Model with Quantization
CONCEPT: loading_tokenizer_and_model
QUESTION_ID: 2c82ec98-f240-4faa-b490-f7b92b3be546
QUESTION_KEY: tokenizer_model_load_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: In the code below, `bnb_config` is passed to `AutoModelForCausalLM.from_pretrained()` but not to `AutoTokenizer.from_pretrained()`. What would break if `bnb_config` were passed to the tokenizer loader instead of the model loader?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_quantization_config_placement
CODE: |
  from transformers import AutoModelForCausalLM, AutoTokenizer
  model_id = "Qwen/Qwen2.5-1.5B-Instruct"
  tokenizer = AutoTokenizer.from_pretrained(model_id)
  model = AutoModelForCausalLM.from_pretrained(
      model_id,
      quantization_config=bnb_config,
      device_map="auto"
  )
CODE_LANGUAGE: PYTHON
OPTION_1_ID: ad55b6fe-e7e7-4461-8349-0e80912ff219
OPTION_1: The tokenizer would fail to convert text into tokens because the vocabulary file would be compressed to 4-bit representations
OPTION_2_ID: c0a0a74c-703c-4bc8-93c7-05a56d7627a7
OPTION_2: The model weights would load at full 16-bit precision because no quantization config would be applied during weight loading
OPTION_3_ID: bfb95d9f-cf7b-4a08-a77d-8360a7fd1693
OPTION_3: The model would load correctly but produce wrong outputs because the tokenizer and model would use mismatched numeric formats
OPTION_4_ID: 79ab509c-ee7a-4521-b60e-05d93e1176d8
OPTION_4: The model would refuse to place layers on the GPU because `device_map="auto"` requires a quantization config on the model loader
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct because `quantization_config` is a parameter of `AutoModelForCausalLM.from_pretrained()` — it instructs the loader to shrink weights to 4-bit as they arrive; passing it to the tokenizer loader instead means no quantization is applied to the model weights, so they load at full ~3 GB 16-bit precision.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning LLMs for Fraud Detection
SUB_TOPIC: LoRA Adapters
CONCEPT: understanding_lora_adapters
QUESTION_ID: 11634f7e-25d5-4f77-8061-6b38f6a79afa
QUESTION_KEY: lora_adapters_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: During LoRA fine-tuning, the base model's weights are frozen and small adapter matrices are trained alongside them. How does the adapter's output reach the model during inference?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_lora_adapters
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 205e8667-15ea-456a-8f3a-f1e1757e15ce
OPTION_1: The adapter matrices replace the frozen weight matrices in the targeted layers once training is complete, so only the updated weights are used at inference time
OPTION_2_ID: 7eb2e51f-7579-4cf3-9213-78898397c751
OPTION_2: The adapter matrices are merged into the tokenizer's embedding table so their influence is applied before the input reaches the frozen model layers
OPTION_3_ID: 93f54fe6-a1d9-429a-b19f-f9037ff05e88
OPTION_3: The adapter matrices produce an output that is added on top of the frozen model's output, combining the base model's knowledge with the adapter's learned adjustments
OPTION_4_ID: cfbc037f-8e91-43b4-9e6c-425ed75d2fc4
OPTION_4: The adapter matrices intercept the frozen model's gradients during inference and scale the activations according to the learned task-specific signal
CORRECT_OPTION: OPTION_3
EXPLANATION: LoRA adapters are small trainable matrices that sit alongside the frozen weights; when the model runs, the adapter's output is added on top of the frozen model's output — less than 1% of the total weights — contributing the task-specific adjustment without altering the base weights.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Configuring LoRA Adapters
CONCEPT: configuring_loraconfig_parameters
QUESTION_ID: dd5bb00c-1a04-4a4b-824e-9a5244bf6b74
QUESTION_KEY: loraconfig_params_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A team doubles `r` from 16 to 32 in their `LoraConfig` and also increases `lora_dropout` from 0.05 to 0.20. What is the expected net effect of these two changes on the adapter's learning behavior?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: analyze_lora_parameter_effects
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1f5f9569-1d18-48c6-9abf-1f89827af1c7
OPTION_1: The adapter gains more learning capacity from the larger `r`, while the higher dropout more aggressively prevents memorization of training examples
OPTION_2_ID: 7501d536-ebb1-4aad-88b2-762546faaeb8
OPTION_2: The adapter's output is amplified because `lora_alpha` no longer follows the `2 × r` rule, overriding any regularization from the increased dropout
OPTION_3_ID: c5ad6d5b-4303-491b-8905-f0324df6dcfa
OPTION_3: The adapter attaches to more model layers because a larger `r` expands the set of `target_modules` that LoRA can reach
OPTION_4_ID: 15f70f48-9a06-422f-9e89-42e9cbb9137b
OPTION_4: Training slows down due to the larger `r`, and the higher dropout causes the adapter to stop learning entirely from the training data
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because `r` controls adapter size — a larger `r` adds more trainable weights and increases learning capacity — while `lora_dropout` randomly disables adapter units during training to prevent memorization; raising both simultaneously increases capacity and strengthens regularization as two independent effects.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Quantization and NF4 Format
CONCEPT: understanding_nf4_format
QUESTION_ID: a483a6bc-f4b3-4f90-a09a-f7ad03bf875a
QUESTION_KEY: nf4_format_001_v2
BASE_QUESTION_KEYS: nf4_format_001
QUESTION_TEXT: What distinguishes NF4 (NormalFloat4) from plain 4-bit quantization when applied to neural network weights?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_nf4_accuracy_preservation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: aa77c74b-5117-43b1-b3e9-e9bfa265dc8b
OPTION_1: NF4 is designed for the statistical distribution of neural network weights, preserving near-full accuracy
OPTION_2_ID: 2398ccb5-0f73-48dd-b9bd-1d76294c0882
OPTION_2: NF4 compresses only non-critical layers, leaving attention layers at their original precision
OPTION_3_ID: 7e5b4b39-2dcf-4f48-b5fd-0c2415fa6e18
OPTION_3: NF4 uses a hybrid 4-bit and 8-bit scheme to balance memory savings and accuracy
OPTION_4_ID: 51031a7a-7940-46ac-b71b-58e2b8d290ef
OPTION_4: NF4 expands weights back to 16-bit during each training step to recover lost precision
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because NF4 is a 4-bit format specifically designed to match the statistical distribution of neural network weights, which allows it to preserve almost the full accuracy of the original 16-bit model — unlike plain 4-bit quantization, which loses meaningful precision.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Quantization and NF4 Format
CONCEPT: understanding_nf4_format
QUESTION_ID: 415fd559-8b0e-46a2-810d-35b3210c071d
QUESTION_KEY: nf4_format_001_fill
BASE_QUESTION_KEYS: nf4_format_001
QUESTION_TEXT: NF4 avoids the accuracy penalty of plain 4-bit quantization because it is a 4-bit format designed specifically for \_\_\_\_\_\_\_ of neural network weights.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_nf4_accuracy_preservation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 798d4888-40fd-4a73-8b83-f682e07691ad
OPTION_1: the statistical distribution
OPTION_2_ID: 3ede6f50-6f6d-4de6-9466-a05d4803be7d
OPTION_2: the attention layer architecture
OPTION_3_ID: 689386e8-f883-41dd-9d32-fbfb5a01739d
OPTION_3: the inference-time compute requirements
OPTION_4_ID: aeb4daca-a14f-4e98-862c-e3b0cf1c54f8
OPTION_4: the gradient update frequency
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because NF4 (NormalFloat4) is built specifically for the statistical distribution of neural network weights, which is why it retains almost the full accuracy of the original model while still storing each weight in only 4 bits.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Quantization and NF4 Format
CONCEPT: understanding_nf4_format
QUESTION_ID: 7844e0cc-1932-46dd-a04e-8d9b26f4ecf3
QUESTION_KEY: nf4_format_001_tf_true
BASE_QUESTION_KEYS: nf4_format_001
QUESTION_TEXT: NF4 (NormalFloat4) is a 4-bit quantization format designed specifically for neural network weight distributions, allowing it to preserve almost the full accuracy of the original 16-bit model.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_nf4_accuracy_preservation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d3f4173b-4a0b-4699-8f28-fc8cbdb72f76
OPTION_1: True
OPTION_2_ID: 5dcc9a3c-bb30-4267-83e6-5c33c3c37a5f
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct because NF4 is explicitly described as a 4-bit format built for the statistical distribution of neural network weights, which is precisely why it keeps almost the full accuracy of the original model despite compressing each weight to 4 bits.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Quantization and NF4 Format
CONCEPT: understanding_nf4_format
QUESTION_ID: 6e043ffc-9f66-412a-8c91-aeb7de0d0f13
QUESTION_KEY: nf4_format_001_tf_false
BASE_QUESTION_KEYS: nf4_format_001
QUESTION_TEXT: Plain 4-bit quantization and NF4 (NormalFloat4) produce the same level of model accuracy because both store each weight using exactly 4 bits.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_nf4_accuracy_preservation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 532ad094-60cb-4346-a8b0-8b21eab9b112
OPTION_1: True
OPTION_2_ID: b24d7ca8-5ea9-4d69-a0c7-61d9fb5b3033
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct because, although both formats store weights in 4 bits, plain 4-bit quantization introduces a meaningful accuracy penalty whereas NF4 is specifically designed for neural network weight distributions and preserves almost the full accuracy of the original 16-bit model.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Quantization and NF4 Format
CONCEPT: understanding_nf4_format
QUESTION_ID: d1f4eb9e-a89e-447b-a244-76ae93f94f75
QUESTION_KEY: nf4_format_001_sb_two
BASE_QUESTION_KEYS: nf4_format_001
QUESTION_TEXT: **Statement I:** NF4 stores each model weight in 4 bits, reducing Qwen's memory footprint from approximately 3 GB to approximately 0.75 GB.\n\n**Statement II:** NF4 avoids accuracy loss by temporarily expanding weights back to 16 bits during the forward pass.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_nf4_accuracy_preservation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7288f225-e6dd-4d0d-bd05-eb107cbc01c3
OPTION_1: Only Statement I
OPTION_2_ID: 2e8d4c2f-abfe-4453-9d0a-65e1d1816b4e
OPTION_2: Only Statement II
OPTION_3_ID: 007cc860-5ced-47ef-90ec-5a1661860ef6
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 360a85e5-e7f8-4446-a4e8-f4c9d1c8f408
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because Statement I accurately reflects that NF4 compresses each weight to 4 bits, shrinking Qwen from ~3 GB to ~0.75 GB. Statement II is false — NF4 does not expand weights back to 16 bits during the forward pass; instead, it preserves accuracy through its design for neural network weight distributions.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Quantization and NF4 Format
CONCEPT: understanding_nf4_format
QUESTION_ID: ed58ae8f-7b2b-4d40-8664-bb3f163d2b1e
QUESTION_KEY: nf4_format_001_multi
BASE_QUESTION_KEYS: nf4_format_001
QUESTION_TEXT: Which of the following statements about NF4 (NormalFloat4) are correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_nf4_accuracy_preservation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f3c4d6d1-0c79-40e9-8088-c6d0b659dfdb
OPTION_1: NF4 stores each weight in 4 bits, reducing Qwen's size from ~3 GB to ~0.75 GB
OPTION_2_ID: 45df39f0-0945-4871-937a-281774d0c47c
OPTION_2: NF4 is designed specifically for neural network weight distributions to preserve accuracy
OPTION_3_ID: 1b715345-039a-45c2-9fd3-602cfbb93b8f
OPTION_3: NF4 applies 4-bit compression only to feed-forward layers, leaving attention layers unchanged
OPTION_4_ID: 89a70e91-610b-40df-ab29-88a169713189
OPTION_4: NF4 retains near-full accuracy unlike plain 4-bit quantization, which loses meaningful precision
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are correct. NF4 compresses each weight to 4 bits, shrinking Qwen from ~3 GB to ~0.75 GB; it is designed for the statistical distribution of neural network weights; and it preserves almost the full accuracy of the original model, unlike plain 4-bit quantization. OPTION_3 is false — NF4 is applied to all weights, not selectively to feed-forward layers.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Loading the Model with Quantization
CONCEPT: NF4 Quantization Format
QUESTION_ID: cc76abdd-89e3-438c-9dab-2fc65d6cf20d
QUESTION_KEY: nf4_format_001_all
BASE_QUESTION_KEYS: nf4_format_001
QUESTION_TEXT: Which of the following statements correctly describe the role and effect of NF4 quantization when loading Qwen 2.5-1.5B-Instruct for fine-tuning?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_nf4_accuracy_preservation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c122808b-9b06-4f28-8238-85576786b43e
OPTION_1: NF4 compresses each model weight from 16 bits to 4 bits, reducing Qwen's memory footprint from approximately 3 GB to approximately 0.75 GB
OPTION_2_ID: 1b39859b-b23d-4923-8b37-8d3ceadf2d35
OPTION_2: NF4 is purpose-built for neural network weight distributions, which allows it to preserve near-full accuracy despite the compression
OPTION_3_ID: d363e3cc-96f2-45ab-9591-6d4c1e682e04
OPTION_3: NF4 enables Qwen to be trained on a free T4 GPU that would otherwise run out of memory during the training process
OPTION_4_ID: 260e9bd2-4a1b-4e79-b29d-e10af2750944
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. NF4 compresses weights from 16 bits to 4 bits, shrinking Qwen from ~3 GB to ~0.75 GB; it is specifically designed for neural network weight distributions so it preserves near-full accuracy; and this compression is precisely what makes training on a 15 GB T4 GPU feasible. All three statements are independently accurate and complete.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Quantization and NF4 Format
CONCEPT: understanding_nf4_format
QUESTION_ID: fc817aad-345b-4d0b-a1d1-b196501733a3
QUESTION_KEY: nf4_format_001_none
BASE_QUESTION_KEYS: nf4_format_001
QUESTION_TEXT: Which of the following statements correctly describes how NF4 (NormalFloat4) preserves model accuracy?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_nf4_accuracy_preservation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8efc22c1-a764-4b09-ab39-23ff82481d45
OPTION_1: NF4 preserves accuracy by keeping attention layer weights at full 16-bit precision
OPTION_2_ID: 12fc8788-b1ea-433f-8d35-87226f98ab60
OPTION_2: NF4 recovers precision by expanding weights back to 16 bits during each forward pass
OPTION_3_ID: 66533de8-83f3-4dbd-b925-b27a4e7396cf
OPTION_3: NF4 preserves accuracy by using 8-bit storage for the most frequently activated weights
OPTION_4_ID: 956f190e-4dca-4bdc-a79b-bb9885656d2d
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct. NF4 does not selectively preserve attention layers, does not expand weights during the forward pass, and does not use 8-bit storage for any weights. NF4 preserves accuracy because its 4-bit format is specifically designed for the statistical distribution of neural network weights — none of the other options describe this correctly.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Loading the Model with Quantization
CONCEPT: NF4 Quantization Format
QUESTION_ID: cc9b134f-711a-4f68-8132-bffbd7e50803
QUESTION_KEY: nf4_format_001_match
BASE_QUESTION_KEYS: nf4_format_001
QUESTION_TEXT: Match each quantization-related term in **Column A** with its correct description in **Column B**.\n\n| Column A | Column B |\n|---|---|\n| A. NF4 (NormalFloat4) | 1. Introduces a meaningful accuracy penalty when compressing model weights |\n| B. Plain 4-bit quantization | 2. Specifies the number format the GPU uses for math during training |\n| C. `bnb_4bit_compute_dtype` | 3. A 4-bit format designed for neural network weight distributions that preserves near-full accuracy |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_nf4_accuracy_preservation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3bd02362-294a-4ab5-b69c-1c0d7f05027a
OPTION_1: A matches 3, B matches 1, C matches 2
OPTION_2_ID: 0ffadb9d-3e1b-4149-aa3b-3022ae9c7ec3
OPTION_2: A matches 1, B matches 3, C matches 2
OPTION_3_ID: ae328a67-47b4-41ab-bad1-ad1f9c5d67c2
OPTION_3: A matches 3, B matches 2, C matches 1
OPTION_4_ID: fd6fa08e-5d43-41b3-b38a-03d39b686f1b
OPTION_4: A matches 2, B matches 1, C matches 3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (A matches 3, B matches 1, C matches 2) is correct. NF4 is the 4-bit format designed for neural network weight distributions that preserves near-full accuracy (3); plain 4-bit quantization introduces a meaningful accuracy penalty because it is not tailored to neural network weight distributions (1); and `bnb_4bit_compute_dtype` specifies the number format the GPU uses for math during training, set to `bfloat16` for stable calculations (2).
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Loading the Model with Quantization
CONCEPT: Applying Quantization Config to the Correct Loader
QUESTION_ID: b6e8defe-49b6-4782-a7ca-0e038bdb1965
QUESTION_KEY: tokenizer_model_load_001_co
BASE_QUESTION_KEYS: tokenizer_model_load_001
QUESTION_TEXT: The code below loads a tokenizer and a model, but `quantization_config` is passed to both loaders. What is the consequence of passing `quantization_config` to `AutoTokenizer.from_pretrained()`?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_quantization_config_placement
CODE: from transformers import AutoModelForCausalLM, AutoTokenizer, BitsAndBytesConfig
import torch
model_id = "Qwen/Qwen2.5-1.5B-Instruct"
bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_compute_dtype=torch.bfloat16
)
tokenizer = AutoTokenizer.from_pretrained(model_id, quantization_config=bnb_config)
model = AutoModelForCausalLM.from_pretrained(
    model_id,
    quantization_config=bnb_config,
    device_map="auto"
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 7ea58a28-83d8-4ce4-9c3d-9bfe9d7e7241
OPTION_1: The tokenizer ignores or raises an error for `quantization_config` because tokenizers convert text to tokens and have no weights to compress
OPTION_2_ID: ef0315d1-d3ec-4dec-b5ae-64988aed4fd2
OPTION_2: The tokenizer applies 4-bit compression to its vocabulary table, reducing the number of tokens it can recognize
OPTION_3_ID: 54c4f817-6628-4155-922e-e61aa691d134
OPTION_3: The tokenizer shares the quantization config with the model automatically, so the model loader does not need it separately
OPTION_4_ID: a2d534f6-79f1-407a-a445-238479470d19
OPTION_4: Both loaders apply 4-bit quantization independently, doubling the memory savings
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The tokenizer's job is to convert text into token IDs and back — it does not have model weights to compress. Passing `quantization_config` to `AutoTokenizer.from_pretrained()` is either silently ignored or raises an unexpected keyword argument error. Only `AutoModelForCausalLM.from_pretrained()` uses `quantization_config` to shrink the model's weights to 4-bit during loading.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Loading the Model with Quantization
CONCEPT: Applying Quantization Config to the Correct Loader
QUESTION_ID: ad881894-60d2-4928-ac45-0e0f4a6dc9ec
QUESTION_KEY: tokenizer_model_load_001_cfix
BASE_QUESTION_KEYS: tokenizer_model_load_001
QUESTION_TEXT: The given code has an error in how the quantization config is applied. Which change is the minimal fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_quantization_config_placement
CODE: from transformers import AutoModelForCausalLM, AutoTokenizer, BitsAndBytesConfig
import torch
model_id = "Qwen/Qwen2.5-1.5B-Instruct"
bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_compute_dtype=torch.bfloat16
)
tokenizer = AutoTokenizer.from_pretrained(model_id, quantization_config=bnb_config)
model = AutoModelForCausalLM.from_pretrained(
    model_id,
    device_map="auto"
)
print(f"Model loaded: {model_id}")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 12bba8f7-8a3d-4709-8a21-39d7c5e05898
OPTION_1: Remove `quantization_config=bnb_config` from the tokenizer call and add `quantization_config=bnb_config` to the `AutoModelForCausalLM.from_pretrained()` call
OPTION_2_ID: 9b4703c0-7c85-463e-af38-07f50686b528
OPTION_2: Remove `quantization_config=bnb_config` from the tokenizer call and also remove `device_map="auto"` from the model loader so only one parameter is passed
OPTION_3_ID: f022ebe1-0cb5-4f09-8427-d1414a5293e9
OPTION_3: Keep `quantization_config=bnb_config` on the tokenizer call and also add `quantization_config=bnb_config` to the model loader so both receive it
OPTION_4_ID: 0804834b-dcb1-4800-935f-890e4203bb62
OPTION_4: Replace `quantization_config=bnb_config` in the tokenizer call with `load_in_4bit=True` so the tokenizer applies compression directly without a config object
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The tokenizer does not have model weights and does not accept `quantization_config` — it belongs only on `AutoModelForCausalLM.from_pretrained()`, which uses it to shrink the model's weights to 4-bit during loading. The minimal fix is to move `quantization_config=bnb_config` from the tokenizer call to the model loader call, leaving all other lines unchanged.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Loading the Model with Quantization
CONCEPT: Applying Quantization Config to the Correct Loader
QUESTION_ID: 18c5b22f-910a-4227-ac7e-0a8bc09f665b
QUESTION_KEY: tokenizer_model_load_001_clogic
BASE_QUESTION_KEYS: tokenizer_model_load_001
QUESTION_TEXT: The code below loads a tokenizer and a model. A developer wants to add `quantization_config=bnb_config` to reduce memory usage. To which loader should it be added, and why?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_quantization_config_placement
CODE: from transformers import AutoModelForCausalLM, AutoTokenizer, BitsAndBytesConfig
import torch
model_id = "Qwen/Qwen2.5-1.5B-Instruct"
bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_compute_dtype=torch.bfloat16
)
tokenizer = AutoTokenizer.from_pretrained(model_id)
model = AutoModelForCausalLM.from_pretrained(
    model_id,
    device_map="auto"
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 6ed89c24-0e19-4b7f-b7d8-f2e5797a912d
OPTION_1: To `AutoModelForCausalLM.from_pretrained()` only — the model has 1.5B weights to compress, while the tokenizer converts text to tokens and has no weights
OPTION_2_ID: d9c40a71-63e7-44f4-8c59-14898fe027be
OPTION_2: To `AutoTokenizer.from_pretrained()` only — the tokenizer runs first and must configure compression before the model loads
OPTION_3_ID: d75a4ec9-aeec-4ecc-9de8-512f880f8aa9
OPTION_3: To both loaders — each must independently receive the config to ensure the full pipeline operates in 4-bit mode
OPTION_4_ID: 29003717-09d5-4bba-a575-9a3aed608402
OPTION_4: To neither loader — `device_map="auto"` already handles memory optimization, making `quantization_config` redundant
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. `quantization_config` belongs on `AutoModelForCausalLM.from_pretrained()` because that is where the model's 1.5 billion weights are downloaded and compressed to 4-bit. The tokenizer's job is to convert text into token IDs — it contains no model weights and therefore has no use for a quantization config. `device_map="auto"` handles GPU placement but does not compress weights.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Fine-Tuning LLMs for Fraud Detection
SUB_TOPIC: LoRA Adapters
CONCEPT: understanding_lora_adapters
QUESTION_ID: 402f71a0-a8e5-4eed-8763-3dac48d7f39c
QUESTION_KEY: lora_adapters_001_v2
BASE_QUESTION_KEYS: lora_adapters_001
QUESTION_TEXT: What is the primary reason LoRA freezes the original model weights and trains only small adapter matrices instead of all 1.5 billion weights?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_lora_adapters
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: dee79205-c52c-4918-864b-bfb4992d4c03
OPTION_1: Training all weights is too slow, too memory-heavy, and unnecessary since the base weights already encode language knowledge
OPTION_2_ID: 21a7e425-17de-4f13-8a35-829fc2bc180d
OPTION_2: The original weights cannot be stored on a GPU, so only the adapter matrices fit in available memory
OPTION_3_ID: 805ff82b-8226-47b9-a416-bbeda0fccefe
OPTION_3: Adapter matrices replace the attention layers entirely, making the full weight set redundant during training
OPTION_4_ID: 5a2e4325-960f-4bcd-8d38-4ce324af6dc0
OPTION_4: Freezing weights prevents the tokenizer from re-encoding the vocabulary during each training step
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Training all 1.5 billion weights is too slow on a free T4, too heavy on GPU memory, and unnecessary because the base weights already know language and conversation — LoRA only needs to teach the model the new task (fraud detection) via small adapter matrices.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning LLMs for Fraud Detection
SUB_TOPIC: LoRA Adapters
CONCEPT: understanding_lora_adapters
QUESTION_ID: 98568064-1e20-415e-b2e2-a6c25f8c54b9
QUESTION_KEY: lora_adapters_001_fill
BASE_QUESTION_KEYS: lora_adapters_001
QUESTION_TEXT: In LoRA fine-tuning, the original model weights are kept frozen while only the small \_\_\_\_\_\_\_ are trained to introduce task-specific adjustments.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_lora_adapters
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 52ea8f78-079e-45b2-a3e7-32292161aa87
OPTION_1: adapter matrices
OPTION_2_ID: 37410444-8774-4ce4-b5ad-4dc68c6a161c
OPTION_2: embedding tables
OPTION_3_ID: ac6bf95f-9877-4fc3-afa5-e7091396231c
OPTION_3: quantization configs
OPTION_4_ID: 30a1eb4b-28bc-463e-b6cc-0b16bf427ea6
OPTION_4: bias gradient tensors
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. LoRA keeps the original model weights frozen and trains only the small adapter matrices added alongside them — these matrices represent less than 1% of the total weights and carry the task-specific learning.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning LLMs for Fraud Detection
SUB_TOPIC: LoRA Adapters
CONCEPT: understanding_lora_adapters
QUESTION_ID: 8415ec5f-5857-49b3-968c-703db34eee52
QUESTION_KEY: lora_adapters_001_tf_true
BASE_QUESTION_KEYS: lora_adapters_001
QUESTION_TEXT: LoRA adapter matrices represent less than 1% of the total model weights and are trained while the base model weights remain unchanged.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_lora_adapters
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 221629fd-6fe3-4bca-bc01-d2d799410c15
OPTION_1: True
OPTION_2_ID: 57a50747-d4c9-4f3f-8ba6-778f93b2a4d6
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. LoRA adapters are small trainable matrices that constitute less than 1% of the model's total weights; the base model weights are frozen throughout training and remain unchanged.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning LLMs for Fraud Detection
SUB_TOPIC: LoRA Adapters
CONCEPT: understanding_lora_adapters
QUESTION_ID: a5c540f8-b644-4774-aa7d-1cf3acf9a862
QUESTION_KEY: lora_adapters_001_tf_false
BASE_QUESTION_KEYS: lora_adapters_001
QUESTION_TEXT: In QLoRA, the LoRA adapter matrices are attached to the tokenizer's embedding layer rather than to the model's attention projection layers.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_lora_adapters
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3d1e7cf6-f3ba-4113-9453-686156aaacfd
OPTION_1: True
OPTION_2_ID: d7a50c5b-c591-4b85-aaad-fa4979638ffd
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. LoRA adapters are attached to the model's attention projection layers (q_proj, k_proj, v_proj, o_proj), not to the tokenizer's embedding layer. The tokenizer is not modified during LoRA fine-tuning.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning LLMs for Fraud Detection
SUB_TOPIC: LoRA Adapters
CONCEPT: understanding_lora_adapters
QUESTION_ID: b6eb2476-d03d-4d88-94f6-32c07bf11abf
QUESTION_KEY: lora_adapters_001_sb_two
BASE_QUESTION_KEYS: lora_adapters_001
QUESTION_TEXT: Statement I: The `lora_dropout` parameter randomly disables portions of the adapter during training to prevent the model from memorizing examples rather than learning patterns. Statement II: Setting `bias="none"` in `LoraConfig` means the adapter also trains all bias terms in the frozen model layers to improve accuracy.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_lora_adapters
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e1dfd529-168b-478f-b90c-4d1ad5c117ad
OPTION_1: Only Statement I
OPTION_2_ID: a223e76b-b702-4925-933f-54baf46f306c
OPTION_2: Only Statement II
OPTION_3_ID: 5f6efc74-5b3b-4af9-8b4a-155038a3f48a
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 268a4891-6e6f-441e-bf86-e308a9578753
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I is true — lora_dropout randomly turns off parts of the adapter during training so the model learns patterns instead of memorizing examples. Statement II is false — bias="none" means the adapter skips bias terms entirely to keep the adapter minimal, not that it trains all bias terms in the frozen layers.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning LLMs for Fraud Detection
SUB_TOPIC: LoRA Adapters
CONCEPT: understanding_lora_adapters
QUESTION_ID: 1a23b84d-5a00-47f7-bde7-5159061ee8a0
QUESTION_KEY: lora_adapters_001_multi
BASE_QUESTION_KEYS: lora_adapters_001
QUESTION_TEXT: Which of the following statements correctly describe how LoRA adapters function during fine-tuning? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_lora_adapters
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 678b6da4-1017-42fe-b3d9-e0eec45015ae
OPTION_1: The base model weights are frozen and remain unchanged throughout training
OPTION_2_ID: 6dfd5642-6a31-4326-a5b2-cc0e5a0a2291
OPTION_2: Only the small adapter matrices are updated during the training process
OPTION_3_ID: 72763d2f-8d1a-4412-9aa7-eb46ecdf5d9f
OPTION_3: The adapter matrices are attached to the attention layers of the transformer model
OPTION_4_ID: 2fe61776-664f-4cd9-bb09-cc2a9948716f
OPTION_4: The adapter matrices overwrite the frozen weights once training is complete
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are correct. LoRA freezes the base model weights, trains only the small adapter matrices, and attaches those adapters to the attention projection layers (q_proj, k_proj, v_proj, o_proj). OPTION_4 is incorrect — the adapter matrices never overwrite the frozen weights; their output is added on top of the frozen model's output.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Configuring LoRA Adapters
CONCEPT: LoRA r Parameter
QUESTION_ID: e742605c-0740-42e1-b68f-9d81f073d6d4
QUESTION_KEY: lora_adapters_001_all
BASE_QUESTION_KEYS: lora_adapters_001
QUESTION_TEXT: Which of the following statements correctly describe the trade-off involved in choosing the `r` parameter in `LoraConfig`?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_lora_adapters
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: dc0cce55-71c0-4ca2-aafc-f892a0b43a36
OPTION_1: A larger `r` gives the adapter more learning capacity by adding more trainable weights to the model
OPTION_2_ID: 38412090-9ca9-407d-b4fd-ccce4bd30e37
OPTION_2: A larger `r` increases training time and memory usage because more adapter weights must be updated on each step
OPTION_3_ID: 1ad70d0e-ee3d-48a7-9a99-35b22f686a05
OPTION_3: A smaller `r` keeps the adapter lightweight and fast to train, but limits how much new behavior the adapter can learn
OPTION_4_ID: aa0cc856-cd21-4a34-ad2c-ed1abde792b8
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. A larger `r` adds more trainable weights, giving the adapter greater learning capacity; this also increases training time and memory cost because more weights are updated per step; conversely, a smaller `r` keeps training fast and memory-efficient but limits the adapter's expressive power. All three statements independently and accurately describe the trade-off controlled by `r`.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Configuring LoRA Adapters
CONCEPT: LoRA Configuration Parameters
QUESTION_ID: 1e7a5711-22d4-4a4a-8f39-c8f8fed3e6f2
QUESTION_KEY: lora_adapters_001_match
BASE_QUESTION_KEYS: lora_adapters_001
QUESTION_TEXT: Match each LoRA configuration parameter in **Column A** with its correct description in **Column B**.\n\n| Column A | Column B |\n|---|---|\n| A. `r` | 1. Randomly disables parts of the adapter during training to prevent memorization |\n| B. `lora_alpha` | 2. Specifies which model layers the adapter matrices are attached to |\n| C. `lora_dropout` | 3. Controls the strength of the adapter's influence on the model's output |\n| D. `target_modules` | 4. Sets the adapter size by determining how many new trainable weights are added |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_lora_adapters
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 99b14443-3a04-47de-a326-fabfca129b27
OPTION_1: A matches 4, B matches 3, C matches 1, D matches 2
OPTION_2_ID: 49c09a09-e739-4f3a-b48d-0b9f757fa5b6
OPTION_2: A matches 3, B matches 4, C matches 2, D matches 1
OPTION_3_ID: cd4e9a0d-4d56-44bf-9294-2a4b6137d645
OPTION_3: A matches 4, B matches 1, C matches 3, D matches 2
OPTION_4_ID: b8523f68-1b59-49dc-a521-dcd7e6be7ff1
OPTION_4: A matches 2, B matches 3, C matches 1, D matches 4
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (A matches 4, B matches 3, C matches 1, D matches 2) is correct. `r` sets the adapter size by determining how many new trainable weights are added (4); `lora_alpha` controls the strength of the adapter's influence on the model's output (3); `lora_dropout` randomly disables parts of the adapter during training to prevent the model from memorizing examples (1); and `target_modules` specifies which model layers — such as `q_proj`, `k_proj`, `v_proj`, and `o_proj` — the adapter attaches to (2).
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Configuring LoRA Adapters
CONCEPT: configuring_loraconfig_parameters
QUESTION_ID: a8d50a11-5e30-4f2c-94dd-3bcfa272eb84
QUESTION_KEY: loraconfig_params_001_v2
BASE_QUESTION_KEYS: loraconfig_params_001
QUESTION_TEXT: In a `LoraConfig`, what is the role of the `lora_alpha` parameter?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: analyze_lora_parameter_effects
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 529db300-cf96-4274-963f-4bc8936d6b6d
OPTION_1: It controls the strength of the adapter's influence on the model's output
OPTION_2_ID: 87ce6f00-80c4-458e-b14f-8d18a99915c9
OPTION_2: It sets the number of trainable weights added by the adapter
OPTION_3_ID: 7be2b62b-157e-4551-ac67-d20b1b28faa6
OPTION_3: It specifies which attention layers the adapter attaches to
OPTION_4_ID: f4e6517c-3835-40da-912a-a3ce96af9a8b
OPTION_4: It determines the fraction of adapter units randomly disabled during training
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because `lora_alpha` controls the strength of the adapter — that is, how much the adapter's output changes the model's final output. `r` controls the number of new weights (adapter size), `target_modules` specifies which layers are targeted, and `lora_dropout` controls the fraction of adapter units disabled during training.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Configuring LoRA Adapters
CONCEPT: configuring_loraconfig_parameters
QUESTION_ID: b7be5125-c177-4cf9-b4c4-07930741d884
QUESTION_KEY: loraconfig_params_001_fill
BASE_QUESTION_KEYS: loraconfig_params_001
QUESTION_TEXT: In `LoraConfig`, the `\_\_\_\_\_\_\_` parameter randomly disables some adapter units during training so the model learns patterns instead of memorizing examples.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: analyze_lora_parameter_effects
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a9f10f84-8bd3-42df-a6c8-f85232b2b647
OPTION_1: `lora_dropout`
OPTION_2_ID: 088ab646-5c62-4b15-b0ff-755a026dfc50
OPTION_2: `lora_alpha`
OPTION_3_ID: 603de03c-304b-40f3-a00c-ee228646825f
OPTION_3: `bias`
OPTION_4_ID: 02587c2f-e484-486c-8902-5da723ff9773
OPTION_4: `r`
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because `lora_dropout` is the parameter that randomly turns off some of the adapter units during training, which prevents the model from memorizing training examples and forces it to learn generalizable patterns instead.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Configuring LoRA Adapters
CONCEPT: configuring_loraconfig_parameters
QUESTION_ID: 5c77d1c6-6bb0-4a04-82c6-6fb1d3146b92
QUESTION_KEY: loraconfig_params_001_tf_true
BASE_QUESTION_KEYS: loraconfig_params_001
QUESTION_TEXT: In LoRA fine-tuning, the original model weights are kept frozen and only the small adapter matrices added on top are updated during training.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: analyze_lora_parameter_effects
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 11f7da0b-b9c3-42a1-a2b7-25d620c7b019
OPTION_1: True
OPTION_2_ID: 74d28a0c-6773-48f6-9110-1c5b23f90e34
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct because LoRA freezes all original model weights and adds small trainable adapter matrices alongside them; only these adapter matrices are updated during training, leaving the base model weights unchanged.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Configuring LoRA Adapters
CONCEPT: configuring_loraconfig_parameters
QUESTION_ID: e400ac30-8088-42a8-8674-79eda06383a5
QUESTION_KEY: loraconfig_params_001_tf_false
BASE_QUESTION_KEYS: loraconfig_params_001
QUESTION_TEXT: Increasing `r` in `LoraConfig` expands the set of `target_modules` that the LoRA adapter attaches to, causing it to cover more layers of the model.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: analyze_lora_parameter_effects
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 13e8de5d-38ad-46b6-bc1a-36bbcd8c4750
OPTION_1: True
OPTION_2_ID: 4edb1aea-ef55-4853-8f13-65bd4792bd51
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct because `r` and `target_modules` are independent parameters. `r` controls the size (number of trainable weights) of the adapter, while `target_modules` is a separate list that explicitly specifies which model layers the adapter attaches to; changing `r` has no effect on which layers are targeted.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Configuring LoRA Adapters
CONCEPT: configuring_loraconfig_parameters
QUESTION_ID: 5bb3c7a7-5177-4709-9f70-aa38cf47ea1d
QUESTION_KEY: loraconfig_params_001_sb_two
BASE_QUESTION_KEYS: loraconfig_params_001
QUESTION_TEXT: **Statement I:** Setting `bias="none"` in `LoraConfig` keeps the adapter minimal by skipping the training of bias terms.\n\n**Statement II:** The `task_type="CAUSAL_LM"` setting in `LoraConfig` is appropriate for next-word-predicting models such as Qwen, GPT, and Llama.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: analyze_lora_parameter_effects
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c5c8525a-375e-4f83-bd0a-dcae64d201ee
OPTION_1: Only Statement I
OPTION_2_ID: cae91e55-7a31-4087-9fbf-a88170e07e48
OPTION_2: Only Statement II
OPTION_3_ID: 164aadaa-ae5d-42dd-9cf7-7431a4891190
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 48955a24-8d0d-44d7-ba82-c338c14282f1
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct because both statements are accurate. `bias="none"` means LoRA skips bias terms to keep the adapter minimal, and `task_type="CAUSAL_LM"` is the correct setting for causal (next-word-predicting) language models like Qwen, GPT, and Llama.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Configuring LoRA Adapters
CONCEPT: configuring_loraconfig_parameters
QUESTION_ID: b018ddba-9972-43fb-b7cb-81816b36e069
QUESTION_KEY: loraconfig_params_001_multi
BASE_QUESTION_KEYS: loraconfig_params_001
QUESTION_TEXT: Which of the following statements correctly describe the effect of the `r` parameter in `LoraConfig`? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: analyze_lora_parameter_effects
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cff7e198-416c-4905-9559-7454be44e896
OPTION_1: A larger `r` adds more trainable weights to the adapter
OPTION_2_ID: 6d142d3f-5ba4-42fc-b2d6-a9b10d6c9147
OPTION_2: A larger `r` increases the adapter's learning capacity
OPTION_3_ID: 6b8bd8c4-775e-416e-b368-fcfb01a277d0
OPTION_3: A larger `r` slows down training due to the increased adapter size
OPTION_4_ID: ab748913-ca24-408e-8c2e-9d2102b7404e
OPTION_4: A larger `r` reduces the number of layers the adapter targets
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are correct. `r` controls adapter size — a bigger `r` means more new trainable weights are added, which increases learning capacity but also makes training slower. OPTION_4 is incorrect because `r` has no effect on `target_modules`, which independently determines which layers the adapter attaches to.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Configuring LoRA Adapters
CONCEPT: configuring_loraconfig_parameters
QUESTION_ID: 4851c78b-31f3-4104-92be-36a3f06eed5d
QUESTION_KEY: loraconfig_params_001_all
BASE_QUESTION_KEYS: loraconfig_params_001
QUESTION_TEXT: Which of the following are true about LoRA adapters as configured by `LoraConfig`?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: analyze_lora_parameter_effects
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 326c035b-989f-42b0-aa62-932777aa4748
OPTION_1: The adapter's trainable weights represent less than 1% of the total model weights
OPTION_2_ID: a1128489-0794-42d6-ba21-334b8bd617a3
OPTION_2: The adapter's output is added on top of the frozen base model's output at runtime
OPTION_3_ID: 05926016-73ba-4bca-8395-605529a36b32
OPTION_3: Only the adapter matrices are updated during training, not the base model weights
OPTION_4_ID: ea209e25-1efb-4e81-b44b-7e17560f899b
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. LoRA adapters are less than 1% of the model's total weights, their output is added on top of the frozen base model during inference, and only the adapter matrices are updated during training while the original model weights remain frozen.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Configuring LoRA Adapters
CONCEPT: LoRA Configuration Parameters
QUESTION_ID: bcac730f-8743-4692-8ba6-91ae3829ef89
QUESTION_KEY: loraconfig_params_001_match
BASE_QUESTION_KEYS: loraconfig_params_001
QUESTION_TEXT: Match each `LoraConfig` parameter in **Column A** with its correct description in **Column B**.\n\n| Column A | Column B |\n|---|---|\n| A. `r` | 1. Randomly disables adapter units during training to prevent memorization |\n| B. `lora_alpha` | 2. Specifies which model layers the adapter attaches to |\n| C. `lora_dropout` | 3. Controls the strength of the adapter's influence on the model's output |\n| D. `target_modules` | 4. Sets the adapter size by determining how many new weights are added |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: analyze_lora_parameter_effects
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c5ffacc4-797f-496c-afc8-366f48f3402e
OPTION_1: A matches 4, B matches 3, C matches 1, D matches 2
OPTION_2_ID: 6ad2050c-0b03-4d7a-a03b-b49cfb269c15
OPTION_2: A matches 3, B matches 4, C matches 2, D matches 1
OPTION_3_ID: d4cd96cd-45bd-4eab-9cd6-f06f36759303
OPTION_3: A matches 4, B matches 1, C matches 3, D matches 2
OPTION_4_ID: f9f83d80-51bd-45cb-b0b7-6c1bae213946
OPTION_4: A matches 2, B matches 3, C matches 1, D matches 4
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (A matches 4, B matches 3, C matches 1, D matches 2) is correct. `r` sets the adapter size by controlling how many new trainable weights are added (4); `lora_alpha` controls the strength of the adapter's influence on the model's output (3); `lora_dropout` randomly disables adapter units during training to prevent memorization (1); and `target_modules` specifies which model layers the adapter attaches to, such as the four attention projections `q_proj`, `k_proj`, `v_proj`, and `o_proj` (2).
BLOOM_LEVEL: UNDERSTAND
-END-
