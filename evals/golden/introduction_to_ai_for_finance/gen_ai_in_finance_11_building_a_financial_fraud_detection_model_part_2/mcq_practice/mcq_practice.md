TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Model Quantization
CONCEPT: understanding_quantization_purpose
QUESTION_ID: 290db260-68a2-4063-840d-918f3633e437
QUESTION_KEY: q01_v2
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A free T4 GPU has 15 GB of memory. Training demands far more memory than loading alone. Why is quantization applied before training begins?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_quantization_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 02e019a5-0c85-4080-9271-5e46da85424d
OPTION_1: It increases trainable parameters so the model learns faster on limited hardware
OPTION_2_ID: 82f5d449-fd82-4a6a-81fb-0fd8472e6a1a
OPTION_2: It compresses each weight from 16 bits to 4 bits, shrinking Qwen from ~3 GB to ~0.75 GB
OPTION_3_ID: 32bd9a08-acc7-4676-8281-00a0e4272ce9
OPTION_3: It replaces floating-point operations with integers, removing the need for a compute dtype
OPTION_4_ID: 4510693e-2afb-4124-a793-b9c3060f1435
OPTION_4: It removes the attention layers so only LoRA adapter weights occupy GPU memory
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct because quantization compresses each weight from 16 bits to 4 bits, reducing Qwen from ~3 GB to ~0.75 GB so the full training process — which requires storing many extra numbers beyond the model weights — fits within the T4's 15 GB memory budget.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Loading the Tokenizer and Model
CONCEPT: loading_tokenizer_and_model
QUESTION_ID: e2acffb6-525a-465d-8bfc-077bd445eea7
QUESTION_KEY: q03_cerr
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: The code below loads the tokenizer and quantized model for Qwen 2.5-1.5B-Instruct. It contains one error that violates the correct loading procedure. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_loading_order_error
CODE: from transformers import AutoModelForCausalLM, AutoTokenizer
from transformers import BitsAndBytesConfig
import torch
model_id = "Qwen/Qwen2.5-1.5B-Instruct"
bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_compute_dtype=torch.bfloat16
)
model = AutoModelForCausalLM.from_pretrained(
    model_id,
    quantization_config=bnb_config,
    device_map="auto"
)
tokenizer = AutoTokenizer.from_pretrained(model_id)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: f0b50650-5adf-4ab6-9958-5e7d29612bcb
OPTION_1: The model is loaded before the tokenizer; the correct order is tokenizer first, then model
OPTION_2_ID: a0bcd18f-2f4b-4d50-8ec3-79e9490dff54
OPTION_2: `device_map="auto"` is invalid; the correct value is `device_map="cuda"`
OPTION_3_ID: 07034288-feab-4a8f-a5fe-4eeb3ad0b8dd
OPTION_3: `quantization_config` must be passed to `AutoTokenizer`, not `AutoModelForCausalLM`
OPTION_4_ID: b96601c0-947a-4234-8745-2dbb41d4890c
OPTION_4: `BitsAndBytesConfig` must be imported from `bitsandbytes`, not from `transformers`
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because every model has its own tokenizer trained alongside it, and the correct procedure is always to load the matching tokenizer first and then the model — the code reverses this order by loading the model before the tokenizer.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning LLMs for Fraud Detection
SUB_TOPIC: PEFT and LoRA
CONCEPT: understanding_peft_concept
QUESTION_ID: 3b466223-3ce8-43c1-8fda-fee55ef59908
QUESTION_KEY: q04_tf_true
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: PEFT (Parameter-Efficient Fine-Tuning) keeps the original model weights frozen and trains only a small set of newly added weights, reducing the memory and compute required for fine-tuning.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_peft_concept
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f369f9b1-7c9d-4983-a535-9565b04f56e1
OPTION_1: True
OPTION_2_ID: 333cff8b-43c0-48e0-8e6e-eced17337912
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: PEFT freezes all original model weights and adds a small set of new trainable weights on top, which means the GPU only needs to update those new weights rather than all 1.5 billion parameters — dramatically reducing training memory and compute.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning LLMs for Fraud Detection
SUB_TOPIC: LoRA Adapters
CONCEPT: explaining_lora_adapters
QUESTION_ID: c805c934-1665-485c-b94c-b069f77e1594
QUESTION_KEY: q05_sb_two
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Read the two statements below about how LoRA adapters behave during training and inference. Choose the option that correctly identifies which statement(s) are true.
**Statement I:** During training, LoRA freezes all original model weights and updates only the small adapter matrices added alongside them.
**Statement II:** During inference, the LoRA adapter replaces the frozen base model weights entirely, so the base model is no longer used.
Which of the following is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explaining_lora_adapters
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 241b71c9-3a75-4bef-89fa-cc787d4941f3
OPTION_1: Only Statement I is correct
OPTION_2_ID: 7a4e84d8-64bd-4148-a692-b07ebc2ad8e9
OPTION_2: Only Statement II is correct
OPTION_3_ID: 7007a6fa-18d6-4ae5-b1ba-a7744b4ee817
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: d9067dbf-f6b5-4b3d-9389-7b368a18293e
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_1
EXPLANATION: Statement I is correct — LoRA keeps all original model weights frozen during training and only updates the small adapter matrices added alongside them. Statement II is incorrect — during inference, the adapter does not replace the base model; instead, the adapter's output is added on top of the frozen base model weights, meaning both work together.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Configuring LoRA Adapters
CONCEPT: configuring_loraconfig_parameters
QUESTION_ID: 76492e52-8213-4b8b-9c91-6ee9dc4f4fd8
QUESTION_KEY: q06_match
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Match each `LoraConfig` parameter with its correct purpose.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: match_lora_parameters_purposes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d982a226-5558-4fcd-9b94-9856996c6117
OPTION_1: `r` → adapter size; `lora_dropout` → prevents memorization; `lora_alpha` → output influence strength; `task_type` → model architecture type
OPTION_2_ID: 7d336615-c285-4fff-a410-584e98a35083
OPTION_2: `r` → output influence strength; `lora_dropout` → model architecture type; `lora_alpha` → adapter size; `task_type` → prevents memorization
OPTION_3_ID: 790887c9-bc85-40a2-a791-747a95a4800e
OPTION_3: `r` → adapter size; `lora_dropout` → output influence strength; `lora_alpha` → prevents memorization; `task_type` → model architecture type
OPTION_4_ID: 432595e4-7635-4c37-8a55-a206c23f2449
OPTION_4: `r` → prevents memorization; `lora_dropout` → adapter size; `lora_alpha` → model architecture type; `task_type` → output influence strength
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because `r` sets the adapter size (number of new weights), `lora_dropout` randomly disables adapter weights during training to prevent memorization, `lora_alpha` controls how strongly the adapter influences the model's output, and `task_type` identifies the model architecture being fine-tuned.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning LLMs for Fraud Detection
SUB_TOPIC: Training with SFTTrainer
CONCEPT: understanding_sfttrainer_role
QUESTION_ID: 18c5a4ae-8b47-42bb-90bf-6720349f1476
QUESTION_KEY: q07_cfun
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What does the following code accomplish as a whole?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_sfttrainer_role
CODE: from trl import SFTTrainer
trainer = SFTTrainer(
    model=model,
    train_dataset=train_dataset,
    peft_config=lora_config,
    processing_class=tokenizer,
    args=training_args
)
trainer.train()
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 36e57233-6dcc-43d1-a47b-946cdad11423
OPTION_1: It downloads the base Qwen model from HuggingFace Hub, then applies LoRA adapter weights that were saved from a previous training run to restore an earlier checkpoint
OPTION_2_ID: 00cfc492-1d26-4d94-9df7-a9a5a73e8ed6
OPTION_2: It assembles a supervised fine-tuning loop that feeds each training conversation to the quantized model, measures how far its responses are from the targets, and updates only the LoRA adapter weights to reduce that gap
OPTION_3_ID: abc8981e-47bb-4e92-98a3-c5b11077a960
OPTION_3: It evaluates the pre-trained Qwen model on the fraud dataset, computes accuracy and loss metrics for each conversation, and logs the results without modifying any model weights
OPTION_4_ID: f1c327ce-31b4-4fa8-808d-ed09266e929d
OPTION_4: It merges the LoRA adapter weights permanently into the frozen base model weights, then saves the fully merged model to the output directory specified in training_args
CORRECT_OPTION: OPTION_2
EXPLANATION: SFTTrainer acts as a study supervisor — it iterates over the training conversations, computes the loss between the model's output and the desired response, and updates only the LoRA adapter weights to reduce that loss over thousands of steps. The base model weights remain frozen throughout; only the small adapter matrices change.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning LLMs for Fraud Detection
SUB_TOPIC: Configuring Training Arguments
CONCEPT: setting_training_arguments
QUESTION_ID: ab632d9e-542b-480c-ac23-579b6e77f91f
QUESTION_KEY: q08_fill
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: In SFTConfig, the `gradient_accumulation_steps` parameter allows the trainer to combine several batches before updating the model, producing the effect of a larger batch size \_\_\_\_\_\_\_.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: setting_training_arguments
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ad058f4a-2eac-48be-9e7c-240728f829ca
OPTION_1: but requiring proportionally more GPU memory per step
OPTION_2_ID: 7db651a1-730a-465b-b7c7-21e211c8f420
OPTION_2: without requiring additional GPU memory
OPTION_3_ID: b69906d2-e0a8-459c-b286-4b86236fa2a2
OPTION_3: by increasing the learning rate automatically to compensate
OPTION_4_ID: 06b2cb4d-3fa7-4bc4-9b12-c1d5734264b2
OPTION_4: but reducing the total number of training epochs needed
CORRECT_OPTION: OPTION_2
EXPLANATION: `gradient_accumulation_steps` accumulates gradients across multiple small batches before performing a single weight update, simulating a larger effective batch size without allocating the extra GPU memory that a genuinely larger batch would require.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Training with SFTTrainer
CONCEPT: creating_sfttrainer_instance
QUESTION_ID: 0f5c9f8c-ea4a-423f-9940-b33d1539535e
QUESTION_KEY: q09_cfix
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: The code below creates an `SFTTrainer` instance but contains one error. Which change fixes it with the minimal modification?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_sfttrainer_argument_error
CODE: from trl import SFTTrainer
trainer = SFTTrainer(
    model=model,
    train_dataset=train_dataset,
    peft_config=lora_config,
    tokenizer=tokenizer,
    args=training_args
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: f5755925-aba6-45c2-a699-ca6e8f13f921
OPTION_1: Replace `tokenizer=tokenizer` with `processing_class=tokenizer`
OPTION_2_ID: 84710829-2503-4c61-83fa-c9a0c91a3fd5
OPTION_2: Replace `peft_config=lora_config` with `lora_config=lora_config`
OPTION_3_ID: fdfa675f-85a2-4b95-a83b-218256709ead
OPTION_3: Replace `train_dataset=train_dataset` with `dataset=train_dataset`
OPTION_4_ID: 1c19d7c3-d8d8-45f3-839f-d1c161c0e32f
OPTION_4: Replace `args=training_args` with `config=training_args`
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because the current `SFTTrainer` API uses `processing_class` as the argument name for the tokenizer — the material explicitly identifies this as the correct parameter name, describing `tokenizer=` as the older name that has been replaced.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Uploading to HuggingFace Hub
CONCEPT: pushing_model_to_hub
QUESTION_ID: 0bdb925c-afb0-4c07-9643-eab011fb0e63
QUESTION_KEY: q10_multi
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: After training completes, `trainer.push_to_hub(repo_name)` is called. Which of the following statements correctly describes what this call does?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: describe_push_to_hub_behavior
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7dfbe7bc-ec98-4581-8be8-1e69cc616ba2
OPTION_1: It uploads only the LoRA adapter (~50 MB); the full base model is never uploaded
OPTION_2_ID: 737e38d3-bae9-42b1-a51b-cbb3a670df75
OPTION_2: It merges the adapter into the base model and uploads the combined ~3 GB file
OPTION_3_ID: 60253027-3786-4241-a405-808f325e35dd
OPTION_3: It uploads the full base model weights alongside the adapter to ensure portability
OPTION_4_ID: 88f1c7a1-0ebd-43c4-b998-fbf2c85614ba
OPTION_4: It saves the adapter locally to `output_dir` but does not create a Hub repository
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because `push_to_hub` uploads only the LoRA adapter at approximately 50 MB — the base model already lives on Hub, so users who load the repo get the base model pulled automatically without the full merged model ever being uploaded.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning Language Models
SUB_TOPIC: Testing the Fine-Tuned Model from Hub
CONCEPT: loading_model_with_pipeline
QUESTION_ID: 228028d3-91d9-48ed-9187-62ae544f8378
QUESTION_KEY: q11_pipeline
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: After uploading the fine-tuned adapter to the Hub, you load it back for inference with `generator = pipeline("text-generation", model=repo_name, device="cuda")`. What does this single `pipeline()` call handle automatically?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: loading_model_with_pipeline
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ad5239dc-de86-490f-a747-9666c45d79ee
OPTION_1: It reads the adapter config, pulls the matching base model, attaches the adapter, and sets up the tokenizer — all in one call
OPTION_2_ID: 15945b16-eb1c-4722-9924-c14bae55fbc1
OPTION_2: It downloads only the adapter weights, leaving you to load the base model and tokenizer in separate steps
OPTION_3_ID: ea4053ee-f2c9-40e1-8b2d-80d348264e27
OPTION_3: It merges the adapter into the base model and re-uploads the combined model to the Hub before running
OPTION_4_ID: b3483ae5-72e0-4740-8f68-85268f490e62
OPTION_4: It retrains the adapter for a few steps to confirm it converged before generating any text
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because `pipeline("text-generation", model=repo_name, device="cuda")` handles everything in one line — it reads the uploaded adapter's config, pulls the matching base model from the Hub, attaches the adapter on top, and sets up the tokenizer, so the model is ready to analyze transactions immediately. The base model and tokenizer are fetched automatically; nothing is re-uploaded, and no additional training happens at load time.
BLOOM_LEVEL: UNDERSTAND
-END-
