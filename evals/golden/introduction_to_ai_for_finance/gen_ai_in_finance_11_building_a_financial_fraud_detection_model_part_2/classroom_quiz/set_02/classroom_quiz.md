TOPIC: Supervised Fine-Tuning with SFTTrainer
SUB_TOPIC: The Supervised Fine-Tuning Trainer
CONCEPT: understanding_sfttrainer_purpose
QUESTION_ID: b2a9eb10-a08b-40f8-a2ef-b776c76529c8
QUESTION_KEY: sft_q1_purpose
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A quantized Qwen model has been loaded with a LoRA adapter attached, but the model has not yet been exposed to any fraud transaction examples. Which role does SFTTrainer play at this stage of the fine-tuning pipeline?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_sfttrainer_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 178674ac-e175-4454-b6b3-9992a7fbf79f
OPTION_1: Quantizes the base model weights to reduce memory usage before any training examples are processed
OPTION_2_ID: 63a585a5-b7f8-4821-85d7-bdd72d65d75d
OPTION_2: Shows training examples, measures the response gap, and updates the LoRA adapter to close it
OPTION_3_ID: 17a9f92a-0e14-455e-9796-c6e67301c8d9
OPTION_3: Generates synthetic fraud conversations to augment the dataset before weight updates begin
OPTION_4_ID: b47a7953-4e46-416a-a5c0-47d8da050d02
OPTION_4: Permanently merges the LoRA adapter weights into the base model before training starts
CORRECT_OPTION: OPTION_2
EXPLANATION: SFTTrainer acts as a study supervisor — it shows the model one example at a time, checks how far the response is from the target, and updates the LoRA adapter to reduce that gap over thousands of small steps.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Supervised Fine-Tuning with SFTTrainer
SUB_TOPIC: Configuring the Training Arguments
CONCEPT: configuring_sftconfig_parameters
QUESTION_ID: 9201eb65-6e0f-4d40-b89f-9413a550dd32
QUESTION_KEY: sft_q2_sftconfig
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A training run on a small GPU keeps running out of memory when `per_device_train_batch_size=8`, but reducing it to 2 makes the gradient updates noisy and unstable. Which `SFTConfig` parameter allows the effective batch size to be increased without consuming additional GPU memory?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: configuring_sftconfig_parameters
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d2eb273f-a96c-4654-8d98-f9170b3fc1cb
OPTION_1: `num_train_epochs`, to repeat the full dataset more times during training
OPTION_2_ID: e2720720-5753-4185-9eca-a45e0622055f
OPTION_2: `gradient_accumulation_steps`, to combine several small batches before each model update
OPTION_3_ID: ed829b21-ea3f-45ed-baa0-efa442e0f0f0
OPTION_3: `learning_rate`, to reduce the size of each individual weight adjustment
OPTION_4_ID: d695ccf8-3cdf-44f2-9da7-e20e68df1a9a
OPTION_4: `max_length`, to truncate longer examples and shrink per-example token usage
CORRECT_OPTION: OPTION_2
EXPLANATION: `gradient_accumulation_steps` combines gradients from multiple small batches before performing a weight update, producing the effect of a larger batch size without requiring additional GPU memory.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Supervised Fine-Tuning with SFTTrainer
SUB_TOPIC: Creating the Trainer
CONCEPT: creating_sfttrainer_instance
QUESTION_ID: 4fb623ca-38d5-4ce6-b000-760adc01ee7a
QUESTION_KEY: sft_q3_create_trainer
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: When constructing an `SFTTrainer` instance, the `peft_config` argument is supplied with a `LoraConfig` object. What does `SFTTrainer` do with this argument automatically, without requiring any additional manual steps?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_sfttrainer_instance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 16fed655-67bb-48a3-a1b8-b31da17061f4
OPTION_1: Saves the LoRA adapter weights to `output_dir` before training begins
OPTION_2_ID: 9a6a3976-b34f-4ec1-835e-74f8606885f2
OPTION_2: Attaches the LoRA adapters to the model so only adapter parameters are trained
OPTION_3_ID: 69d66a4b-f163-4159-80fe-d53c166ced41
OPTION_3: Converts the LoRA adapter into full fine-tuned weights merged with the base model
OPTION_4_ID: 565ec758-b3b1-4d5d-a986-d6790944c8c1
OPTION_4: Validates that the adapter rank matches the number of training examples in `train_dataset`
CORRECT_OPTION: OPTION_2
EXPLANATION: Passing `peft_config` to `SFTTrainer` causes the trainer to attach the LoRA adapters to the model automatically — no separate adapter-attachment step is needed.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Supervised Fine-Tuning with SFTTrainer
SUB_TOPIC: Run Training
CONCEPT: running_model_training
QUESTION_ID: 2378d34a-9bc8-4aa4-802e-1b9bbfce2c6c
QUESTION_KEY: sft_q4_run_training
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: While `trainer.train()` is running, the printed loss values are observed every 10 steps. What does a generally decreasing loss over those steps indicate about the training process?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: running_model_training
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8d90b415-83fd-4a2c-8c7b-430e98f2992e
OPTION_1: The LoRA adapter rank is too low and needs to be increased to capture more fraud patterns
OPTION_2_ID: 76533ed5-cec8-4a16-a63d-d770a81f4c2a
OPTION_2: The model is overfitting because it has already memorized the training examples
OPTION_3_ID: 6522bd26-47de-449f-9ba2-c9ce3ec5c085
OPTION_3: The model is successfully learning fraud patterns from the training examples
OPTION_4_ID: 6287a207-6159-4322-b305-19a8b035d166
OPTION_4: The learning rate is too large and the weight updates are becoming unstable
CORRECT_OPTION: OPTION_3
EXPLANATION: A generally decreasing loss during `trainer.train()` means the model's responses are getting closer to the target outputs, indicating that the model is learning fraud patterns from the training examples.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Testing the Fine-Tuned Model from Hub
SUB_TOPIC: Load with Pipeline
CONCEPT: loading_model_with_pipeline
QUESTION_ID: 1eef70e6-7058-4c8a-ad42-b8efcc33a8b2
QUESTION_KEY: sft_q8_load_pipeline
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A developer uses the following code to load a fine-tuned fraud-detection model. What does the `pipeline()` function handle automatically from a single call, without requiring separate manual steps?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: loading_model_with_pipeline
CODE: ```python
from transformers import pipeline
generator = pipeline("text-generation", model="alice/fraud-detector-qwen", device="cuda")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 89940bea-6859-42e2-9bf8-6fb64576a2f6
OPTION_1: Reading the adapter config, pulling the base model, attaching the adapter, and setting up the tokenizer
OPTION_2_ID: a64c7bf1-031c-462e-9ee1-2c1ddfa52fb0
OPTION_2: Quantizing the base model to 4-bit precision and merging the adapter weights into the quantized layers
OPTION_3_ID: af31e9e0-dbfd-4538-b9c4-cf103c7122f1
OPTION_3: Downloading only the adapter weights and prompting the user to supply the base model path separately
OPTION_4_ID: 9a84aa66-6bda-4a16-a9ef-9c84ec5d448c
OPTION_4: Running a validation pass over the training dataset to confirm the adapter loaded correctly
CORRECT_OPTION: OPTION_1
EXPLANATION: The `pipeline()` function handles everything in one call — it reads the adapter config, pulls the base model, attaches the adapter, and sets up the tokenizer, requiring no separate manual steps.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Supervised Fine-Tuning with SFTTrainer
SUB_TOPIC: The Supervised Fine-Tuning Trainer
CONCEPT: understanding_sfttrainer_purpose
QUESTION_ID: b738d322-3222-45c2-84bd-21ca641f44bf
QUESTION_KEY: sft_q1_purpose_v2
BASE_QUESTION_KEYS: sft_q1_purpose
QUESTION_TEXT: After thousands of small update steps, what is the end result of SFTTrainer's iterative process on the fine-tuning pipeline?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_sfttrainer_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d486e58c-d0b1-4bd8-8a52-fdf4cf3def85
OPTION_1: The base model weights are permanently replaced by the fraud-pattern weights
OPTION_2_ID: 8d2feeb6-8032-4c59-9641-774fb4e9de69
OPTION_2: The LoRA adapter is discarded and a new adapter is initialized from scratch
OPTION_3_ID: a8b5b765-3499-4e3f-9f40-f28207023581
OPTION_3: The model produces fraud-aware responses on its own without further updates
OPTION_4_ID: 56445dbc-a078-4ece-aca5-57cc2296cb17
OPTION_4: The tokenizer is retrained to recognize fraud-specific vocabulary
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct. SFTTrainer iteratively shows examples, measures the response gap, and updates the LoRA adapter; after thousands of such steps the model produces fraud-aware responses on its own — the stated end result of the process.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Supervised Fine-Tuning with SFTTrainer
SUB_TOPIC: The Supervised Fine-Tuning Trainer
CONCEPT: understanding_sfttrainer_purpose
QUESTION_ID: 0c243290-509d-4c04-bf8c-d1d038e97126
QUESTION_KEY: sft_q1_purpose_fill
BASE_QUESTION_KEYS: sft_q1_purpose
QUESTION_TEXT: SFTTrainer checks how far the model's response is from the target and updates the \_\_\_\_\_\_\_ to reduce that gap during supervised fine-tuning.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_sfttrainer_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0cc394d5-228a-4ca6-a9da-8656fc64eccb
OPTION_1: LoRA adapter
OPTION_2_ID: 21ec647d-fefc-4781-a451-bf38a09f80d7
OPTION_2: base model quantization config
OPTION_3_ID: ca566df1-a69a-4943-b0dd-816c7956570e
OPTION_3: tokenizer vocabulary
OPTION_4_ID: b54ad65f-0b2b-4019-a4fb-630dbc551465
OPTION_4: training dataset labels
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. SFTTrainer updates the LoRA adapter — not the base model weights, the tokenizer, or the dataset — to close the gap between the model's output and the desired response.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Supervised Fine-Tuning with SFTTrainer
SUB_TOPIC: The Supervised Fine-Tuning Trainer
CONCEPT: understanding_sfttrainer_purpose
QUESTION_ID: 4c3421b8-9de2-42ec-9377-077a40e8b5ec
QUESTION_KEY: sft_q1_purpose_tf_true
BASE_QUESTION_KEYS: sft_q1_purpose
QUESTION_TEXT: SFTTrainer processes training examples one at a time, measures the gap between the model's response and the desired output, and uses that gap to update the LoRA adapter.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_sfttrainer_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 13ca0c82-785e-4bf4-a511-03b755e1630e
OPTION_1: True
OPTION_2_ID: 477aed0c-4770-4da1-b7e4-f743d6b36bab
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. SFTTrainer shows the model one example at a time, checks how far the response is from the target, and updates the LoRA adapter to reduce that gap — exactly the three-step cycle described for the trainer.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Supervised Fine-Tuning with SFTTrainer
SUB_TOPIC: The Supervised Fine-Tuning Trainer
CONCEPT: understanding_sfttrainer_purpose
QUESTION_ID: 5f7a7dba-bbbf-4f13-9b6e-cfd857847cf8
QUESTION_KEY: sft_q1_purpose_tf_false
BASE_QUESTION_KEYS: sft_q1_purpose
QUESTION_TEXT: SFTTrainer directly modifies the quantized base model weights during each update step to incorporate fraud patterns.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_sfttrainer_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f2438ea1-9058-400f-af6c-761bc91b9a5e
OPTION_1: True
OPTION_2_ID: 2da8f422-ccbf-45bf-bf60-2229ccd9c065
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. SFTTrainer updates the LoRA adapter, not the base model weights. The base model remains frozen; only the lightweight adapter is adjusted during training.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Supervised Fine-Tuning with SFTTrainer
SUB_TOPIC: The Supervised Fine-Tuning Trainer
CONCEPT: understanding_sfttrainer_purpose
QUESTION_ID: e1f2501f-c9c9-40e8-8d65-63ff61219366
QUESTION_KEY: sft_q1_purpose_sb_two
BASE_QUESTION_KEYS: sft_q1_purpose
QUESTION_TEXT: **Statement I:** SFTTrainer updates the LoRA adapter — not the frozen base model weights — during each training step.\n\n**Statement II:** SFTTrainer generates new synthetic fraud examples to expand the training dataset before weight updates begin.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_sfttrainer_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f7e9c6f9-bf40-42ce-8f37-95343379936e
OPTION_1: Only Statement I
OPTION_2_ID: 111dcecf-b784-4f07-b5ba-ab3be4f2d55b
OPTION_2: Only Statement II
OPTION_3_ID: 86ca6375-ba95-4cd2-a331-15ec3ce39ed2
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 969b40e2-aa5c-4691-a147-a4522c5e505b
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I accurately describes SFTTrainer's role — it updates the LoRA adapter to reduce the response gap while the base model stays frozen. Statement II is false; SFTTrainer does not generate synthetic data; it trains on the existing 1,000 fraud conversations provided.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Supervised Fine-Tuning with SFTTrainer
SUB_TOPIC: The Supervised Fine-Tuning Trainer
CONCEPT: understanding_sfttrainer_purpose
QUESTION_ID: 4acec47c-c749-44dd-8b1e-f623442381ff
QUESTION_KEY: sft_q1_purpose_multi
BASE_QUESTION_KEYS: sft_q1_purpose
QUESTION_TEXT: Which of the following accurately describe actions that SFTTrainer performs during the fine-tuning process? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_sfttrainer_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5dcb57d8-37a4-4d12-b386-40615e1b2d64
OPTION_1: Shows the model one training example at a time
OPTION_2_ID: 75a940aa-084a-479b-a50e-473a8f687e22
OPTION_2: Measures how far the model's response is from the desired output
OPTION_3_ID: 5fab68de-2ecf-46d0-96e3-1d8f9dab4066
OPTION_3: Updates the LoRA adapter to reduce the measured response gap
OPTION_4_ID: c5c86c07-c1c1-4b4d-89fd-eeeaca877ae8
OPTION_4: Merges the adapter into the base model after every training step
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are correct. SFTTrainer shows examples one at a time, checks the gap between the model's response and the target, and updates the LoRA adapter to close that gap. OPTION_4 is incorrect — adapter merging does not happen after every step; the base model weights remain frozen throughout training.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Supervised Fine-Tuning with SFTTrainer
SUB_TOPIC: The Supervised Fine-Tuning Trainer
CONCEPT: understanding_sfttrainer_purpose
QUESTION_ID: bd837b34-9850-4a7e-9d79-6112a65fb4cc
QUESTION_KEY: sft_q1_purpose_all
BASE_QUESTION_KEYS: sft_q1_purpose
QUESTION_TEXT: Which of the following are true about what SFTTrainer receives or uses to carry out supervised fine-tuning?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_sfttrainer_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7af21147-e1be-4e3b-bb19-0df9e6ca7dbb
OPTION_1: It uses the training dataset of fraud conversations as its examples
OPTION_2_ID: f2874632-953e-4a82-924d-08240532638d
OPTION_2: It uses the LoRA config to attach and update the adapter during training
OPTION_3_ID: cc6755cc-9e2d-4db7-810a-947c2bdb77d4
OPTION_3: It uses the tokenizer to process input examples for the model
OPTION_4_ID: 1908f592-03e3-4ecc-be47-133d6dd33350
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. SFTTrainer takes the training dataset (`train_dataset`), the LoRA config (`peft_config`) to attach the adapter, and the tokenizer (`processing_class`) to process inputs — all three are explicit arguments passed to `SFTTrainer`.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning LLMs
SUB_TOPIC: SFTTrainer Configuration
CONCEPT: SFTTrainer argument purposes
QUESTION_ID: 8937ab52-e5e8-4d9a-8014-fb8b75a22458
QUESTION_KEY: sft_q1_purpose_match
BASE_QUESTION_KEYS: sft_q1_purpose
QUESTION_TEXT: An SFTTrainer is constructed with five arguments. Match each argument in **Column A** with the role it plays during training in **Column B**.\n\n| Column A | Column B |\n|---|---|\n| `model` | Provides the 1,000 fraud conversations the trainer learns from |\n| `train_dataset` | Supplies the LoRA configuration so adapters are attached automatically |\n| `peft_config` | Gives the trainer the quantized Qwen model to be fine-tuned |\n| `processing_class` | Handles tokenization of each input example before it reaches the model |\n\nWhich row in Column A is **incorrectly** paired with its Column B description above?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_sfttrainer_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 93eead7e-efa2-49e3-83a2-fc64303cd637
OPTION_1: `peft_config` — it gives the trainer the quantized Qwen model, not the LoRA configuration
OPTION_2_ID: 7b7299ce-5f57-407b-b9a0-36a7287ccab3
OPTION_2: `model` — it provides the fraud conversations, not the quantized Qwen model
OPTION_3_ID: 455e628c-6e03-4c36-9828-5d35c4708dd4
OPTION_3: `processing_class` — it supplies the LoRA configuration, not the tokenizer
OPTION_4_ID: a06c7b62-b4c2-45ef-b3aa-322792b7f071
OPTION_4: No row is incorrectly paired; all four descriptions are correct
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. Every pairing in the table is accurate: `model` is the quantized Qwen model to be fine-tuned; `train_dataset` is the 1,000 fraud conversations; `peft_config` is the LoRA configuration that causes the trainer to attach adapters automatically; and `processing_class` is the tokenizer that processes each input example. None of the rows contain an error.
BLOOM_LEVEL: UNDERSTANDING
-END-
TOPIC: Fine-Tuning LLMs
SUB_TOPIC: SFTTrainer Configuration
CONCEPT: Role of peft_config in SFTTrainer
QUESTION_ID: 79651b09-9d42-4d82-bcc3-6eacdc149d7f
QUESTION_KEY: sft_q3_create_trainer_cotf
BASE_QUESTION_KEYS: sft_q3_create_trainer
QUESTION_TEXT: When `peft_config` is passed to the SFTTrainer constructor, the trainer automatically attaches the LoRA adapters to the model without any additional manual steps. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_sfttrainer_instance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9a133a9e-776f-4853-84a7-89198f90754a
OPTION_1: True
OPTION_2_ID: 73ee5462-3dd3-4a68-a589-562f9588d78c
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Supplying `peft_config=lora_config` to the SFTTrainer constructor is all that is needed — the trainer reads the LoraConfig and attaches the LoRA adapters to the model automatically, with no separate adapter-attachment call required from the user.
BLOOM_LEVEL: UNDERSTANDING
-END-
TOPIC: Fine-Tuning LLMs
SUB_TOPIC: SFTTrainer Configuration
CONCEPT: Required arguments for SFTTrainer
QUESTION_ID: e74a51bb-73bd-4e52-ae67-5e72a6ad8345
QUESTION_KEY: sft_q3_create_trainer_cerr
BASE_QUESTION_KEYS: sft_q3_create_trainer
QUESTION_TEXT: The given code contains one error related to constructing an SFTTrainer. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_sfttrainer_instance
CODE: from trl import SFTTrainer
trainer = SFTTrainer(
    model=model,
    train_dataset=train_dataset,
    processing_class=tokenizer,
    args=training_args
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: d04f88e5-b126-43c1-a1c3-47becfa38c18
OPTION_1: `peft_config` is absent, so no LoRA adapters will be attached to the model automatically
OPTION_2_ID: 170117aa-96eb-44de-9179-6f686acdaec2
OPTION_2: `processing_class` should be named `tokenizer` to match the standard API argument name
OPTION_3_ID: a93d0c10-972f-4339-af45-fd9693f7157c
OPTION_3: `train_dataset` must be wrapped in a list before being passed to the constructor
OPTION_4_ID: 181497ee-449b-4010-8d74-5aca10b9a25e
OPTION_4: `args` must be the first positional argument rather than a keyword argument
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The SFTTrainer requires `peft_config` to be supplied with a LoraConfig object so it can automatically attach the LoRA adapters to the model. Without it, the trainer has no adapter configuration and no LoRA layers are added. The other options are incorrect: `processing_class` is the current argument name replacing the older `tokenizer=` form; `train_dataset` is passed as a dataset object, not a list; and keyword argument order does not affect Python function calls.
BLOOM_LEVEL: ANALYSIS
-END-
TOPIC: Fine-Tuning LLMs
SUB_TOPIC: SFTTrainer Configuration
CONCEPT: Required arguments for SFTTrainer
QUESTION_ID: f69a5b3f-2d2e-4d0e-9488-89281cf06d08
QUESTION_KEY: sft_q3_create_trainer_cfix
BASE_QUESTION_KEYS: sft_q3_create_trainer
QUESTION_TEXT: The given code fails to configure SFTTrainer so that LoRA adapters are attached automatically. Which change is the minimal fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_sfttrainer_instance
CODE: from trl import SFTTrainer
trainer = SFTTrainer(
    model=model,
    train_dataset=train_dataset,
    processing_class=tokenizer,
    args=training_args
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 22636c8e-8fde-4854-a97d-e8ac226c7cde
OPTION_1: Add `peft_config=lora_config` inside the SFTTrainer constructor call
OPTION_2_ID: 5d443ba6-411a-4d3c-b42c-8bcb16099ca6
OPTION_2: Call `model.add_adapter(lora_config)` on a separate line after the constructor
OPTION_3_ID: 2cf83e1d-68f7-423a-b664-b7cab3e5557e
OPTION_3: Pass `lora_config` as the value of the `args` parameter instead of `training_args`
OPTION_4_ID: 569fb0ea-0ee0-42e4-b490-c3dc36155f97
OPTION_4: Move `processing_class=tokenizer` to be the first argument in the constructor
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The SFTTrainer constructor accepts a `peft_config` argument that, when supplied with a LoraConfig object, causes it to automatically attach the LoRA adapters to the model. Adding `peft_config=lora_config` is the only change needed — no separate adapter call, no restructuring of other arguments. The other options either use a non-existent method, replace the wrong argument, or reorder arguments in a way that has no effect on adapter attachment.
BLOOM_LEVEL: APPLICATION
-END-
TOPIC: Supervised Fine-Tuning with SFTTrainer
SUB_TOPIC: Run Training
CONCEPT: running_model_training
QUESTION_ID: 602cf439-bbaf-42d7-970a-2e4ce9e60794
QUESTION_KEY: sft_q4_run_training_v2
BASE_QUESTION_KEYS: sft_q4_run_training
QUESTION_TEXT: After calling `trainer.train()`, training completes in approximately 10–15 minutes on a T4 GPU. What is the purpose of the `logging_steps=10` setting in `SFTConfig` during this process?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: running_model_training
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5cd2b586-34e0-4ae7-98cb-607bbe3fb54a
OPTION_1: It controls how frequently the loss value is printed during training
OPTION_2_ID: ab85c0b1-2790-404a-873f-15483a1ef9dc
OPTION_2: It sets the number of examples processed per gradient update step
OPTION_3_ID: 84182ae0-14ca-42e7-a89c-6a974e622e51
OPTION_3: It determines how often the model weights are saved to disk
OPTION_4_ID: 3e32244b-f568-4ea5-a470-cfefb0c5886d
OPTION_4: It specifies the number of training epochs before evaluation runs
CORRECT_OPTION: OPTION_1
EXPLANATION: `logging_steps=10` controls how often the loss is printed while training runs. Every 10 steps, the current loss value is displayed so you can monitor whether the model is learning.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Supervised Fine-Tuning with SFTTrainer
SUB_TOPIC: Run Training
CONCEPT: running_model_training
QUESTION_ID: 66731d16-6330-4e01-ac77-11906dbf90ff
QUESTION_KEY: sft_q4_run_training_fill
BASE_QUESTION_KEYS: sft_q4_run_training
QUESTION_TEXT: During `trainer.train()`, the loss is printed every 10 steps. A generally decreasing loss indicates that the model is \_\_\_\_\_\_\_ from the training examples.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: running_model_training
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 30d5782f-aeb3-4525-b4a0-9dba9ea8c058
OPTION_1: successfully learning fraud patterns
OPTION_2_ID: c3c5b3ae-2831-4d43-8996-295604dc2818
OPTION_2: memorizing the dataset through overfitting
OPTION_3_ID: 07c2db4f-970b-4b2c-9fa5-f0be9fa46bbf
OPTION_3: diverging due to an unstable learning rate
OPTION_4_ID: 8204fd81-05ba-41d0-b4c7-d23d9203997a
OPTION_4: stalling because the LoRA rank is insufficient
CORRECT_OPTION: OPTION_1
EXPLANATION: A generally decreasing loss means the model's responses are getting closer to the target outputs, which indicates it is successfully learning fraud patterns from the training examples.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning LLMs
SUB_TOPIC: Running Training
CONCEPT: Interpreting training loss behaviour
QUESTION_ID: 28899208-087b-470a-a105-e902dd9e2cfb
QUESTION_KEY: sft_q4_run_training_tf_true
BASE_QUESTION_KEYS: sft_q4_run_training
QUESTION_TEXT: A generally decreasing loss during `trainer.train()` means the model is memorizing the training examples rather than learning generalizable fraud patterns. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: running_model_training
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6297d5cd-2838-4aa3-a02c-40f6909b1995
OPTION_1: True
OPTION_2_ID: 620eac4c-8342-4924-bef9-d8a09f728c65
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct. A generally decreasing loss indicates that the model is successfully learning fraud patterns from the training examples — the gap between its responses and the desired outputs is narrowing with each update. Memorization is a concern when loss drops to near zero over many epochs, but a steady downward trend during normal training is a positive sign of learning, not memorization.
BLOOM_LEVEL: UNDERSTANDING
-END-
TOPIC: Supervised Fine-Tuning with SFTTrainer
SUB_TOPIC: Run Training
CONCEPT: running_model_training
QUESTION_ID: b04706cb-6a85-4a2e-9456-41366a2cda28
QUESTION_KEY: sft_q4_run_training_tf_false
BASE_QUESTION_KEYS: sft_q4_run_training
QUESTION_TEXT: A loss that remains flat or increases during `trainer.train()` confirms that the model is successfully learning fraud patterns from the training examples.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: running_model_training
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b4d1114e-dae0-410c-bd22-f34ac913adf1
OPTION_1: True
OPTION_2_ID: 1bde8cef-e9ae-46b8-84f3-b9281f1cf711
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. A generally *decreasing* loss indicates the model is learning fraud patterns. A flat or increasing loss would suggest the model is not improving, not that it is learning successfully.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Supervised Fine-Tuning with SFTTrainer
SUB_TOPIC: Run Training
CONCEPT: running_model_training
QUESTION_ID: 3792fcac-4c11-42ba-a4db-ab76cd0974ad
QUESTION_KEY: sft_q4_run_training_sb_two
BASE_QUESTION_KEYS: sft_q4_run_training
QUESTION_TEXT: **Statement I:** The `logging_steps` parameter in `SFTConfig` controls how often the loss is printed while `trainer.train()` is running.\n\n**Statement II:** A generally decreasing loss during training means the LoRA adapter rank is too low and must be increased.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: running_model_training
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c556ffab-590c-4c6c-9912-e85a2eeb476a
OPTION_1: Only Statement I
OPTION_2_ID: b5ef0531-04d5-4e6a-852f-0864da2aa887
OPTION_2: Only Statement II
OPTION_3_ID: d4ea96a3-b9e7-40de-9071-9d7f3be9cd0d
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: fc78ca8c-0529-411a-8c06-6b3040ac3c0f
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct. `logging_steps` determines how frequently the loss is printed during training. Statement II is false — a decreasing loss indicates the model is learning fraud patterns, not that the LoRA rank is insufficient.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Supervised Fine-Tuning with SFTTrainer
SUB_TOPIC: Run Training
CONCEPT: running_model_training
QUESTION_ID: 83810d4d-7bdf-4933-80b4-60dfb09778f0
QUESTION_KEY: sft_q4_run_training_multi
BASE_QUESTION_KEYS: sft_q4_run_training
QUESTION_TEXT: Which of the following statements about `trainer.train()` are correct according to the training setup described?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: running_model_training
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: aedaa0dd-161d-4240-b55a-90f0a65c3843
OPTION_1: The loss is printed every 10 steps as controlled by `logging_steps=10`
OPTION_2_ID: 5a1ed74a-cd57-4c37-ad66-f1b814c08d47
OPTION_2: A generally decreasing loss indicates the model is learning fraud patterns
OPTION_3_ID: f5050626-f0a7-4cee-a20f-21252343d507
OPTION_3: Training on a T4 GPU takes approximately 10–15 minutes to complete
OPTION_4_ID: f5d4c62b-1c65-4373-8d68-a6e2a3cc9983
OPTION_4: The model saves a checkpoint after every 10 logged steps
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Options 1, 2, and 3 are all correct. `logging_steps=10` prints the loss every 10 steps; a decreasing loss confirms the model is learning fraud patterns; and training takes about 10–15 minutes on a T4. Option 4 is incorrect — `save_strategy="epoch"` saves after each full epoch, not every 10 steps.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Supervised Fine-Tuning with SFTTrainer
SUB_TOPIC: Run Training
CONCEPT: running_model_training
QUESTION_ID: c407e79d-8ad8-4f55-a60b-d2a9291e0727
QUESTION_KEY: sft_q4_run_training_all
BASE_QUESTION_KEYS: sft_q4_run_training
QUESTION_TEXT: Which of the following are true about what happens when `trainer.train()` is called?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: running_model_training
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ab88b9b4-ddb2-4175-827b-89abcdd4ab62
OPTION_1: The loss is printed at intervals defined by `logging_steps`
OPTION_2_ID: 23f4933b-a0c3-4b06-80b7-ff643fc1dc6f
OPTION_2: A decreasing loss indicates the model is learning from training examples
OPTION_3_ID: 297e188a-4f20-4ba6-bd62-b1e5442c0ce0
OPTION_3: Training on a T4 GPU takes approximately 10–15 minutes
OPTION_4_ID: 3e4f2367-eacc-4aff-9b51-00c14e3dce49
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct. `logging_steps` controls how often the loss is printed; a decreasing loss confirms the model is learning fraud patterns; and training takes about 10–15 minutes on a T4 GPU.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning LLMs
SUB_TOPIC: Running Training
CONCEPT: Interpreting training loss behaviour
QUESTION_ID: 5ff6edca-1667-4b6d-aea9-132dcca42269
QUESTION_KEY: sft_q4_run_training_none
BASE_QUESTION_KEYS: sft_q4_run_training
QUESTION_TEXT: Which of the following correctly describes what a generally decreasing loss during `trainer.train()` indicates?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: running_model_training
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: afdc01eb-35f5-48af-8cf1-d74fbb3c064c
OPTION_1: The model's responses are getting closer to the desired outputs with each weight update
OPTION_2_ID: 0d208b5b-eb44-4b21-a7ac-599490e85b0e
OPTION_2: The LoRA adapter rank is too low and the model has insufficient capacity to learn
OPTION_3_ID: 99567810-bf82-4782-a823-e5ff25dbe4db
OPTION_3: The learning rate is too large and the model is oscillating rather than converging
OPTION_4_ID: 557e4a93-fda0-43b4-a964-44d3334bef12
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. A generally decreasing loss means the gap between the model's current responses and the desired outputs is shrinking — the LoRA adapter weights are being updated in the right direction and the model is learning fraud patterns from the training examples. A low adapter rank or an excessively large learning rate would typically cause loss to plateau or become unstable, not decrease steadily.
BLOOM_LEVEL: UNDERSTANDING
-END-
TOPIC: Fine-Tuning LLMs
SUB_TOPIC: SFTTrainer Configuration
CONCEPT: SFTConfig parameter effects on training
QUESTION_ID: 2566fe60-76b0-4597-a329-97e24831e93f
QUESTION_KEY: sft_q4_run_training_match
BASE_QUESTION_KEYS: sft_q4_run_training
QUESTION_TEXT: Three `SFTConfig` parameters are listed in **Column A**. Match each one to the training behaviour it controls in **Column B**.\n\n| Column A | Column B |\n|---|---|\n| `logging_steps` | Determines how many complete passes through the dataset are made |\n| `save_strategy` | Controls how frequently the loss value is printed during training |\n| `num_train_epochs` | Specifies the condition under which the trained model is saved to disk |\n\nWhich row in Column A is **incorrectly** paired with its Column B description above?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: running_model_training
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7986934c-1024-4e11-90c9-8cacd5895ccb
OPTION_1: `logging_steps` — it controls print frequency, not the number of dataset passes
OPTION_2_ID: e2cfd778-ae8f-42ed-85fa-2da7d9a9f6d7
OPTION_2: `save_strategy` — it specifies the save condition, not print frequency
OPTION_3_ID: 11c8891e-58d8-4842-854d-d13e7f879b81
OPTION_3: `num_train_epochs` — it sets the number of dataset passes, not the save condition
OPTION_4_ID: 29222e94-b4a8-45d0-aa89-5ea1370afd15
OPTION_4: No row is incorrectly paired; all three descriptions are correct
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. Every pairing in the table is accurate: `logging_steps` controls how often the loss is printed; `save_strategy` specifies when the model is saved (for example, `"epoch"` saves after each full pass); and `num_train_epochs` determines how many complete passes through the dataset are made. None of the rows contain an error, so the distractors in Options 1–3 each incorrectly identify a row as wrong.
BLOOM_LEVEL: UNDERSTANDING
-END-
TOPIC: Fine-Tuning LLMs
SUB_TOPIC: Testing the Fine-Tuned Model
CONCEPT: Loading a fine-tuned model with pipeline()
QUESTION_ID: a3d12ded-738c-44d7-8a90-268b2d9c1772
QUESTION_KEY: sft_q8_load_pipeline_co
BASE_QUESTION_KEYS: sft_q8_load_pipeline
QUESTION_TEXT: What does the given code print to the console?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: loading_model_with_pipeline
CODE: repo_name = "myuser/fraud-detector-qwen"
task = "text-generation"
device = "cuda"
print(f"Loading '{task}' pipeline from '{repo_name}' on device '{device}'")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: a5649a5f-e2f7-4c94-a5bf-4b081c7f2743
OPTION_1: Loading 'text-generation' pipeline from 'myuser/fraud-detector-qwen' on device 'cuda'
OPTION_2_ID: d1231449-2d5c-40bf-a55b-626a44e4a81a
OPTION_2: Loading 'text-classification' pipeline from 'myuser/fraud-detector-qwen' on device 'cuda'
OPTION_3_ID: 315d121d-fcac-4f3b-92cd-ddf6baa3a2b9
OPTION_3: Loading 'text-generation' pipeline from 'myuser/fraud-detector-qwen' on device 'cpu'
OPTION_4_ID: 1ef9b625-7c72-4e6e-b22a-59e952b09468
OPTION_4: Loading 'text-generation' pipeline from 'YOUR_USERNAME/fraud-detector-qwen' on device 'cuda'
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The f-string embeds the three variable values exactly as assigned: `task` is `"text-generation"`, `repo_name` is `"myuser/fraud-detector-qwen"`, and `device` is `"cuda"`. These match the correct pipeline configuration described in the reading material — `"text-generation"` is the task type for a generative fraud-detection model, the repo name identifies the uploaded fine-tuned adapter, and `"cuda"` directs execution to the GPU.
BLOOM_LEVEL: APPLICATION
-END-
TOPIC: Fine-Tuning LLMs
SUB_TOPIC: Testing the Fine-Tuned Model
CONCEPT: Correct task type for pipeline()
QUESTION_ID: 9ef49798-1d08-4da3-92a4-03603df3b957
QUESTION_KEY: sft_q8_load_pipeline_cerr
BASE_QUESTION_KEYS: sft_q8_load_pipeline
QUESTION_TEXT: The given code contains one error related to loading a fine-tuned model with `pipeline()`. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: loading_model_with_pipeline
CODE: from transformers import pipeline
repo_name = "myuser/fraud-detector-qwen"
generator = pipeline("text-classification", model=repo_name, device="cuda")
question = "Analyze this transaction for fraud risk: Type: TRANSFER, Amount: $85000"
output = generator([{"role": "user", "content": question}], max_new_tokens=150, return_full_text=False)[0]
print(output["generated_text"])
CODE_LANGUAGE: PYTHON
OPTION_1_ID: bc5618e2-a278-4df9-ba06-aa2553ac4ac8
OPTION_1: The task is `"text-classification"` instead of `"text-generation"`, the wrong type for a generative model
OPTION_2_ID: a914759b-da69-4e35-b663-7f8611254aef
OPTION_2: `device="cuda"` should be `device="cpu"` when loading an adapter from the Hub
OPTION_3_ID: eae87f73-b298-48fe-9d13-0a7a98e706ad
OPTION_3: `model=repo_name` should point to the base model path, not the fine-tuned repo
OPTION_4_ID: 9d3becec-dcf5-49b6-8e39-482dd7cbeb19
OPTION_4: `return_full_text=False` is invalid for this pipeline and must be removed
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The reading material specifies `"text-generation"` as the task type when calling `pipeline()` for this fine-tuned generative model. Using `"text-classification"` loads a pipeline designed for label prediction, which does not support `max_new_tokens` or produce a `"generated_text"` key in its output, causing the code to fail. The other options contradict correct usage: `device="cuda"` is the recommended setting; `model=repo_name` correctly points to the fine-tuned adapter repo; and `return_full_text` is a valid text-generation parameter.
BLOOM_LEVEL: ANALYSIS
-END-
TOPIC: Fine-Tuning LLMs
SUB_TOPIC: Testing the Fine-Tuned Model
CONCEPT: Correct task type for pipeline()
QUESTION_ID: 077fcb96-1996-4d81-a6a9-3647446e3199
QUESTION_KEY: sft_q8_load_pipeline_cfix
BASE_QUESTION_KEYS: sft_q8_load_pipeline
QUESTION_TEXT: The given code uses the wrong task type when loading the fine-tuned model with `pipeline()`. Which change is the minimal fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: loading_model_with_pipeline
CODE: from transformers import pipeline
repo_name = "myuser/fraud-detector-qwen"
generator = pipeline("text-classification", model=repo_name, device="cuda")
question = "Analyze this transaction for fraud risk: Type: PAYMENT, Amount: $150"
output = generator([{"role": "user", "content": question}], max_new_tokens=150, return_full_text=False)[0]
print(output["generated_text"])
CODE_LANGUAGE: PYTHON
OPTION_1_ID: bb9f9d95-aa91-4edd-880a-8cef371b0046
OPTION_1: Replace `"text-classification"` with `"text-generation"` in the `pipeline()` call
OPTION_2_ID: 06d43778-0194-4ab9-a40a-10abf24a11b9
OPTION_2: Replace `model=repo_name` with `model="Qwen/Qwen2.5-1.5B-Instruct"` in the call
OPTION_3_ID: 56c3985b-ea8d-442f-8e1c-56a7ff97ed00
OPTION_3: Change `max_new_tokens=150` to `max_length=150` inside the generator call
OPTION_4_ID: 53268630-ba05-4db2-839b-2fd3980c3026
OPTION_4: Add `return_full_text=True` alongside the existing `return_full_text=False` argument
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The reading material specifies `"text-generation"` as the correct task type for loading this fine-tuned generative model. Replacing `"text-classification"` with `"text-generation"` is the only change needed — it loads the right pipeline type that supports `max_new_tokens`, accepts chat-formatted input, and returns a `"generated_text"` key. The other options either incorrectly replace the fine-tuned repo with the base model, change an unrelated generation parameter, or introduce a contradictory duplicate argument.
BLOOM_LEVEL: APPLICATION
-END-
TOPIC: Fine-Tuning LLMs
SUB_TOPIC: Testing the Fine-Tuned Model
CONCEPT: Effect of return_full_text=False in pipeline output
QUESTION_ID: 9c9bfcc4-bedc-44b5-b01f-332b70b6c3a4
QUESTION_KEY: sft_q8_load_pipeline_clogic
BASE_QUESTION_KEYS: sft_q8_load_pipeline
QUESTION_TEXT: In the given code, a developer changes `return_full_text=False` to `return_full_text=True`. How would the content of `output["generated_text"]` differ as a result?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: loading_model_with_pipeline
CODE: from transformers import pipeline
repo_name = "myuser/fraud-detector-qwen"
generator = pipeline("text-generation", model=repo_name, device="cuda")
question = "Analyze this transaction for fraud risk: Type: TRANSFER, Amount: $85000"
output = generator([{"role": "user", "content": question}], max_new_tokens=150, return_full_text=False)[0]
print(output["generated_text"])
CODE_LANGUAGE: PYTHON
OPTION_1_ID: c2238d80-d8ed-46f8-8e44-db4de2b26093
OPTION_1: It would contain the original input prompt followed by the model's response, rather than the response alone
OPTION_2_ID: c692182b-8cd5-4f7a-a9e1-70bed5b04b46
OPTION_2: It would contain only the input prompt and omit the model's generated response entirely
OPTION_3_ID: ef849612-1aa9-4a36-9222-a4577aa07a14
OPTION_3: It would save the generated text to disk instead of returning it in the output dictionary
OPTION_4_ID: 480b1e50-e5d1-4a1a-b4b5-6f65a4d72d8a
OPTION_4: It would cause the pipeline to generate twice as many tokens as specified by `max_new_tokens`
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. With `return_full_text=False`, the pipeline returns only the newly generated tokens — the model's fraud-analysis response — in `output["generated_text"]`. Changing to `return_full_text=True` causes the pipeline to prepend the original input prompt to the generated response, so `output["generated_text"]` would contain the full concatenation of prompt plus response. The other options describe behaviours unrelated to this parameter.
BLOOM_LEVEL: ANALYSIS
-END-
