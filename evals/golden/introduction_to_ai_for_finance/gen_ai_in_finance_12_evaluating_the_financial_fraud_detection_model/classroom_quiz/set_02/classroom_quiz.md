TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading Models
CONCEPT: loading_base_model_pipeline
QUESTION_ID: 58166baa-c261-4a1b-82ea-804066e06c30
QUESTION_KEY: fdet_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A developer loads the base Qwen model using `pipeline("text-generation", model="Qwen/Qwen2.5-1.5B-Instruct", device="cuda")` alongside the fine-tuned fraud detector. What role does the base model serve in this evaluation setup?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: loading_base_model_pipeline
CODE: ```python
base_model = pipeline(
    "text-generation",
    model="Qwen/Qwen2.5-1.5B-Instruct",
    device="cuda"
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: eb021fbe-5906-4c38-99a6-1ef536db233b
OPTION_1: It acts as a fallback when the fine-tuned model fails to generate a prediction
OPTION_2_ID: 81321559-2b6f-450e-b7b5-1a93b3116a0e
OPTION_2: It provides a performance baseline to confirm that fine-tuning actually improved fraud detection
OPTION_3_ID: 34043920-3e9b-4615-9d1e-dae6f8feea0a
OPTION_3: It handles legitimate transactions while the fine-tuned model handles fraud transactions
OPTION_4_ID: 59fe6eef-32cd-4993-9fb2-cb0d676c006c
OPTION_4: It generates training prompts that are fed into the fine-tuned model during evaluation
CORRECT_OPTION: OPTION_2
EXPLANATION: The base model — the original Qwen with no fraud training — is loaded specifically to serve as a comparison baseline so that any performance gain observed in the fine-tuned model can be attributed to fine-tuning rather than the underlying architecture.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Model Evaluation
SUB_TOPIC: Comparing Fine-Tuned and Base Models
CONCEPT: purpose_of_comparing_models
QUESTION_ID: 1ae9972c-8743-4b72-b409-bfba0becd55c
QUESTION_KEY: fdet_002
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: In this project, why is the base model loaded and evaluated alongside the fine-tuned model?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: purpose_of_model_comparison
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4fc0592d-e731-4721-9c3c-1cab7fdde508
OPTION_1: To reduce GPU memory usage by sharing weights between both models
OPTION_2_ID: 36993dd1-743d-494a-8282-8c4c60403169
OPTION_2: To confirm that fine-tuning actually improved fraud detection performance
OPTION_3_ID: 32671002-353d-4e0d-9fd0-686197e9690f
OPTION_3: To provide a second set of predictions that are averaged with the fine-tuned model
OPTION_4_ID: 3b40062f-137c-48a2-bad1-b3e7a0b7eda7
OPTION_4: To verify that both models produce identical outputs on the same transactions
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 is correct because the material explicitly states that both models are loaded "to compare and confirm that fine-tuning actually improved performance" — the base model serves as the untrained baseline against which the fine-tuned model's gains are measured.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading and Preparing Test Data
CONCEPT: using_seeds_for_data_splits
QUESTION_ID: f0ab2091-5582-4bdf-9b80-69b2be9312cb
QUESTION_KEY: fdet_003
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: The training data was sampled with `seed=42` and the test data is sampled with `seed=99`. Why is using a different seed for the test split essential to a valid evaluation?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: using_seeds_for_data_splits
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: dcf804de-9811-4f8d-9ad1-ee9b959c2038
OPTION_1: Different seeds compress the dataset differently, reducing memory usage during evaluation
OPTION_2_ID: 36cae51d-ef63-41d1-8491-5095dd19b7bb
OPTION_2: A different seed produces a different shuffle order, ensuring the test rows were never seen during training
OPTION_3_ID: 5918f44b-b8ba-4dd3-b800-76b31991a967
OPTION_3: Seeds control the random weight initialization of the model, so mismatched seeds prevent overfitting
OPTION_4_ID: dc51d869-ff05-45be-997d-a942f7f8359d
OPTION_4: Using seed=99 increases the proportion of fraud transactions selected, improving metric sensitivity
CORRECT_OPTION: OPTION_2
EXPLANATION: A seed acts as a recipe for shuffling; using `seed=42` during training always selects the same rows, so switching to `seed=99` for testing produces a completely different set of rows — transactions the model has never seen — which is required to measure genuine generalisation.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Creating the Balanced Test Sample
CONCEPT: creating_balanced_test_sample
QUESTION_ID: ce0c2618-e244-4cf8-b43c-5c4c8f7f81c9
QUESTION_KEY: fdet_004
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: The test set is constructed with exactly 50 fraud transactions and 50 legitimate transactions rather than sampling 100 transactions at random from the full dataset. Why does this deliberate 50-50 split matter for the evaluation?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_balanced_test_sample
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 93b9b9da-7cb1-443f-abb7-aa9ee8a59f51
OPTION_1: It ensures the test set is small enough to process within the GPU memory limit of a T4
OPTION_2_ID: 7daa91fc-926e-4a3e-ae46-b29a7cad39ac
OPTION_2: It prevents metrics such as precision and recall from being skewed toward whichever class dominates the sample
OPTION_3_ID: 283bd5d6-b274-441e-a34a-a0c84b51a93c
OPTION_3: It matches the exact class ratio present in the Cifer dataset so results generalise to production
OPTION_4_ID: 3dacc786-3fff-492e-8156-1c275b319699
OPTION_4: It allows `concatenate_datasets` to merge the two subsets without requiring a final shuffle
CORRECT_OPTION: OPTION_2
EXPLANATION: A 50-50 mix of fraud and legitimate transactions is used so that classification metrics are not biased toward either class — an imbalanced sample would inflate accuracy for the majority class and distort precision and recall for the minority class.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Calculating and Interpreting Metrics
CONCEPT: choosing_evaluation_framework
QUESTION_ID: 1df89e31-b905-4d1b-b6a9-59e30124e193
QUESTION_KEY: fdet_007
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A team considers using DeepEval to score their fraud detector's HIGH/LOW predictions against the correct labels. Why is DeepEval a poor fit for this task?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: choosing_evaluation_framework
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f4080e72-0ffb-4dc2-aeb8-9aff52e89496
OPTION_1: DeepEval cannot be installed in Google Colab and therefore cannot run alongside the HuggingFace pipeline
OPTION_2_ID: 9ca3a4a0-1e99-4a6e-a793-b05957f0e805
OPTION_2: DeepEval is designed for LLM-as-judge evaluation of open-ended, subjective outputs — not binary classification labels
OPTION_3_ID: 64e0bcd6-9974-400e-ada8-615d5e8d77b1
OPTION_3: DeepEval only supports BLEU and BERTScore metrics, which are incompatible with single-word labels
OPTION_4_ID: 97242f6e-dce1-498a-beca-8741f4e18c73
OPTION_4: DeepEval requires a retrieval step in the pipeline, which the fraud detector does not have
CORRECT_OPTION: OPTION_2
EXPLANATION: DeepEval is built for LLM-as-judge evaluation of open-ended, subjective outputs; HIGH/LOW binary labels require no LLM judge and are better assessed with deterministic classification metrics, making DeepEval the wrong tool for this task.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading Models for Comparison
CONCEPT: Purpose of loading both fine-tuned and base models
QUESTION_ID: 15cf46dc-e79d-415b-98fe-a13036d53c99
QUESTION_KEY: fdet_001_co
BASE_QUESTION_KEYS: fdet_001
QUESTION_TEXT: A student loads the base Qwen model with `device="cuda"` and the fine-tuned fraud detector from HuggingFace Hub. Both are then run on the same 100 test transactions. What does this setup allow the evaluation to determine?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain why both the fine-tuned and base models are loaded and evaluated on the same test data
CODE: from transformers import pipeline
finetuned_model = pipeline("text-generation", model="YOUR_USERNAME/fraud-detector", device="cuda")
base_model = pipeline("text-generation", model="Qwen/Qwen2.5-1.5B-Instruct", device="cuda")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 1c470184-2999-4500-8d61-bdbdfdb41857
OPTION_1: Whether fine-tuning produced a measurable improvement over the untrained model
OPTION_2_ID: 0a5d06cf-4770-4901-973d-f2e006b00d36
OPTION_2: Whether the GPU has enough memory to run two pipelines simultaneously
OPTION_3_ID: 99d99b66-c577-4b93-9563-187b64ae0956
OPTION_3: Whether the HuggingFace Hub repo name is formatted correctly
OPTION_4_ID: 5ae33148-e906-4c8d-b95b-e739e1737791
OPTION_4: Whether the Cifer dataset format matches the model's tokenizer vocabulary
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct. Loading both models and running them on identical test transactions allows the evaluation to compare their outputs and confirm whether fine-tuning actually improved fraud detection performance. The base model serves as the untrained reference point; without it, there is no baseline to measure improvement against.
BLOOM_LEVEL: UNDERSTANDING
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading Models
CONCEPT: loading_base_model_pipeline
QUESTION_ID: 31e70817-6c4f-42bc-a914-628e397e8f02
QUESTION_KEY: fdet_001_cotf
BASE_QUESTION_KEYS: fdet_001
QUESTION_TEXT: The given code loads the base Qwen model onto the CPU rather than the GPU. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: loading_base_model_pipeline
CODE: from transformers import pipeline
base_model = pipeline(
    "text-generation",
    model="Qwen/Qwen2.5-1.5B-Instruct",
    device="cuda"
)
print("Base model loaded!")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 2f612085-3cf6-4fc1-9ed2-e1720441f0dd
OPTION_1: True
OPTION_2_ID: 9f7ddeb8-46c2-4e94-b11d-a36116122e7c
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: The `device="cuda"` argument explicitly places the model on the GPU, not the CPU. To load onto the CPU, `device="cpu"` would need to be specified instead.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading Models for Comparison
CONCEPT: Correct configuration for loading the base model onto GPU
QUESTION_ID: 6ed1a740-a0d9-4578-9e59-1e7d4ae2f5b1
QUESTION_KEY: fdet_001_cerr
BASE_QUESTION_KEYS: fdet_001
QUESTION_TEXT: The given code contains one error that prevents the base model from being loaded correctly for GPU-based evaluation. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: Identify configuration errors when loading models for GPU-based evaluation
CODE: from transformers import pipeline
base_model = pipeline(
    "text-generation",
    model="Qwen/Qwen2.5-1.5B-Instruct",
    device="cpu"
)
print("Base model loaded!")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 0ccfa39d-9cf9-4d0d-97dc-d4174aec1e20
OPTION_1: The pipeline task should be "text-classification" instead of "text-generation"
OPTION_2_ID: ee961cad-2c18-4d44-9d46-557e1e5dc2fe
OPTION_2: The device is set to "cpu" instead of "cuda", so the model will not run on the GPU
OPTION_3_ID: e0d67f8a-137e-45a2-9d2e-34be13f1eedf
OPTION_3: The `print` statement must appear before the pipeline call to confirm loading
OPTION_4_ID: 15d62b28-1676-4028-bc51-af3d70ee5195
OPTION_4: The `model` argument requires a local file path rather than a HuggingFace model ID
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 is correct. The evaluation setup requires both models to run on the GPU, so `device="cuda"` must be passed to the pipeline. Setting `device="cpu"` places the model on the CPU instead, which contradicts the intended hardware configuration and will cause inconsistent inference conditions compared to the fine-tuned model.
BLOOM_LEVEL: ANALYSIS
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading Models
CONCEPT: loading_base_model_pipeline
QUESTION_ID: 8267fe47-e0f7-42cc-9c80-2062ea627b9f
QUESTION_KEY: fdet_001_cfix
BASE_QUESTION_KEYS: fdet_001
QUESTION_TEXT: The given code has one error that prevents the base model from loading onto the GPU. Which change is the minimal correct fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: loading_base_model_pipeline
CODE: from transformers import pipeline
base_model = pipeline(
    "text-generation",
    model="Qwen/Qwen2.5-1.5B-Instruct",
    device="cpu"
)
print("Base model loaded!")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 55813aca-589a-452e-80aa-c2121e7b43f2
OPTION_1: Replace `device="cpu"` with `device="cuda"`
OPTION_2_ID: fcbed4ab-c061-47e1-aff9-91d69ae58c16
OPTION_2: Replace `"text-generation"` with `"text-classification"`
OPTION_3_ID: a9c2e215-065e-4ac6-b403-acd97956ba96
OPTION_3: Replace `"Qwen/Qwen2.5-1.5B-Instruct"` with the fine-tuned repo name
OPTION_4_ID: 3433675a-4278-43ac-aa00-945fcf79850c
OPTION_4: Add `return_full_text=False` as an additional argument to the pipeline call
CORRECT_OPTION: OPTION_1
EXPLANATION: The only error is that `device="cpu"` should be `device="cuda"`. The reading material shows the base model loaded with `device="cuda"` so it runs on the GPU. Changing this single argument is the minimal fix required; everything else in the snippet is correct.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading Models
CONCEPT: loading_base_model_pipeline
QUESTION_ID: 9a9b6681-2d65-4578-af9e-c07855b35514
QUESTION_KEY: fdet_001_cfun
BASE_QUESTION_KEYS: fdet_001
QUESTION_TEXT: What does the given code accomplish as a whole?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: loading_base_model_pipeline
CODE: from transformers import pipeline
base_model = pipeline(
    "text-generation",
    model="Qwen/Qwen2.5-1.5B-Instruct",
    device="cuda"
)
print("Base model loaded!")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 6da56d7a-d70a-4739-b037-c724b5b57334
OPTION_1: It fine-tunes the Qwen model on fraud detection data and saves it to HuggingFace Hub
OPTION_2_ID: 53874328-f76f-48f0-8f62-dbbaf206edd3
OPTION_2: It loads the original Qwen model with no fraud training onto the GPU to serve as a performance baseline for comparison
OPTION_3_ID: e42b5c6c-ae8a-4346-ae1a-828d6018f805
OPTION_3: It downloads the Qwen model weights to local storage and prepares them for CPU inference
OPTION_4_ID: e98b75b6-cbe7-4ac6-9b0b-0c19673c8778
OPTION_4: It creates a text-classification pipeline that assigns fraud probability scores to transactions
CORRECT_OPTION: OPTION_2
EXPLANATION: The code constructs a `text-generation` pipeline using the unmodified `Qwen/Qwen2.5-1.5B-Instruct` model and places it on the GPU with `device="cuda"`. This base model has received no fraud-detection training and is loaded specifically to act as a comparison baseline against the fine-tuned model.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading Models
CONCEPT: loading_base_model_pipeline
QUESTION_ID: cef8f174-6a78-4d22-8359-20c27ffc3e5f
QUESTION_KEY: fdet_001_clogic
BASE_QUESTION_KEYS: fdet_001
QUESTION_TEXT: In the given code, what does the conditional inside `get_prediction` do when neither "HIGH" nor "LOW" appears in the model's response?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: loading_base_model_pipeline
CODE: def get_prediction(model, prompt):
    messages = [{"role": "user", "content": prompt}]
    output = model(messages, max_new_tokens=10, return_full_text=False)[0]
    response = output["generated_text"].upper()
    if "HIGH" in response:
        return "HIGH"
    elif "LOW" in response:
        return "LOW"
    else:
        return "LOW"
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 04e81cbb-f89c-46eb-a324-0691c91cf7df
OPTION_1: It raises an exception to signal that the model produced an unrecognised response
OPTION_2_ID: 77c35458-c110-47f7-9002-e52c7a8336b1
OPTION_2: It re-runs the model with a higher token limit to obtain a clearer prediction
OPTION_3_ID: 2f4af12e-555b-446e-ae28-26e1ea3220b1
OPTION_3: It returns "LOW" as a default so every transaction still receives a prediction even when the response is unclear
OPTION_4_ID: 67e429d7-dcd9-45e7-87a7-702ea5cce115
OPTION_4: It returns "HIGH" as a conservative default to avoid missing any potential fraud case
CORRECT_OPTION: OPTION_3
EXPLANATION: The `else` branch executes only when the response contains neither "HIGH" nor "LOW". In that case the function returns `"LOW"` as a safe default, ensuring the prediction loop always receives a valid label rather than crashing or producing a missing value.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading and Preparing Test Data
CONCEPT: Purpose of formatting prompts to match training format
QUESTION_ID: 9fbcadf7-ac3d-4686-9334-d40c9ba36e7f
QUESTION_KEY: fdet_001_ctxt
BASE_QUESTION_KEYS: fdet_001
QUESTION_TEXT: The `create_prompt` function formats each test transaction using the exact same structure used during training. What would happen if a different prompt format were used during evaluation?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_TEXTUAL
LEARNING_OUTCOME: Explain why test prompts must match the format used during model training
CODE: def create_prompt(row):
    prompt = f"""Analyze this transaction for fraud risk:
- Type: {row['type']}
- Amount: ${row['amount']:,.2f}
- Sender Balance Before: ${row['oldbalanceOrg']:,.2f}
- Sender Balance After: ${row['newbalanceOrig']:,.2f}
- Recipient Balance Before: ${row['oldbalanceDest']:,.2f}
- Recipient Balance After: ${row['newbalanceDest']:,.2f}"""
    return prompt
CODE_LANGUAGE: PYTHON
INPUT: NA
OUTPUT: The model would receive inputs in an unfamiliar structure, causing it to produce unreliable or incorrect predictions because it was trained to respond to a specific prompt layout.
EXPLANATION: The model was fine-tuned on prompts with this exact structure. Presenting inputs in a different format during evaluation means the model encounters a pattern it was not trained on, which degrades its ability to correctly classify transactions as HIGH or LOW risk. Consistent formatting between training and evaluation is essential for valid results.
BLOOM_LEVEL: UNDERSTANDING
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading and Preparing Test Data
CONCEPT: Role of the seed parameter in separating training and test data
QUESTION_ID: 2e9974c1-bc73-4bbd-8e97-712aac48d7be
QUESTION_KEY: fdet_001_cfib
BASE_QUESTION_KEYS: fdet_001
QUESTION_TEXT: The blank controls which rows are selected for the test set. What type of value should fill the blank, and why does it matter for evaluation validity?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: FIB_CODING
LEARNING_OUTCOME: Explain how the seed parameter ensures the test set contains rows not seen during training
CODE: from datasets import concatenate_datasets
fraud_test = dataset.filter(lambda x: x['isFraud'] == 1)
fraud_test = fraud_test.shuffle(seed=<InlineBlank>any integer different from 42</InlineBlank>).select(range(50))
non_fraud_test = dataset.filter(lambda x: x['isFraud'] == 0)
non_fraud_test = non_fraud_test.shuffle(seed=99).select(range(50))
test_data = concatenate_datasets([fraud_test, non_fraud_test])
test_data = test_data.shuffle(seed=99)
CODE_LANGUAGE: PYTHON
INPUT_1: NA
OUTPUT_1: Test set: 100 transactions
EXPLANATION: The blank must be filled with any integer that differs from 42 — the seed used during training. The seed determines the shuffle order, which in turn determines which rows are selected by `.select(range(50))`. Using a different seed produces a completely different ordering, so the 50 rows chosen here will not overlap with the rows chosen during training. This guarantees the model is evaluated on transactions it has never seen, making the evaluation valid.
BLOOM_LEVEL: UNDERSTANDING
-END-
TOPIC: Model Evaluation
SUB_TOPIC: Comparing Fine-Tuned and Base Models
CONCEPT: purpose_of_comparing_models
QUESTION_ID: 5ad48a66-c8c7-435c-9886-d3609d4b8414
QUESTION_KEY: fdet_002_v2
BASE_QUESTION_KEYS: fdet_002
QUESTION_TEXT: What role does the base Qwen model play in this evaluation pipeline?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: purpose_of_model_comparison
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9c60e22a-f98e-477f-8533-26d490df8d76
OPTION_1: It acts as an untrained baseline to measure the gains from fine-tuning
OPTION_2_ID: c60ad45f-ca16-4f28-af72-c111280878f2
OPTION_2: It generates training labels used to supervise the fine-tuned model
OPTION_3_ID: 5e75b06a-6e9e-4d08-931f-264fcb9d43ff
OPTION_3: It handles transactions the fine-tuned model fails to classify
OPTION_4_ID: 2edd38c9-91a1-4ca5-85eb-55daf08fc034
OPTION_4: It provides embeddings that the fine-tuned model reuses during inference
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because the base model is the original Qwen with no fraud training, loaded specifically so its metrics can be compared against the fine-tuned model's metrics to confirm that fine-tuning actually improved fraud detection performance.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading Models for Comparison
CONCEPT: Purpose of loading both fine-tuned and base models
QUESTION_ID: b6b898d8-134f-48c2-8e9a-c03ea472f10c
QUESTION_KEY: fdet_002_fill
BASE_QUESTION_KEYS: fdet_002
QUESTION_TEXT: A team skips loading the base model and evaluates only the fine-tuned fraud detector on the test set, obtaining 91% accuracy. What critical information is missing from this evaluation?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain why a baseline model is necessary to confirm that fine-tuning improved performance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b38f42ef-b320-4da9-ab6a-479ef351c26d
OPTION_1: There is no reference point to determine whether fine-tuning caused the accuracy or whether the base model would score similarly
OPTION_2_ID: f9055715-375f-4214-b88f-4bb043e8a8d5
OPTION_2: The evaluation cannot proceed without loading both models onto the same GPU simultaneously
OPTION_3_ID: 99bb7d56-4e76-47de-8c51-f44added8346
OPTION_3: The 91% accuracy figure is invalid unless it is recalculated using the base model's tokenizer
OPTION_4_ID: 10ea7144-79c3-4299-ae08-ba2a8e1114e9
OPTION_4: scikit-learn metrics require predictions from two models to compute precision and recall
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct. Without evaluating the base model on the same test set, there is no untrained reference point. If the base model also achieves 91% accuracy, fine-tuning provided no benefit. The comparison between both models is what confirms whether fine-tuning actually improved fraud detection performance.
BLOOM_LEVEL: ANALYSIS
-END-
TOPIC: Model Evaluation
SUB_TOPIC: Comparing Fine-Tuned and Base Models
CONCEPT: purpose_of_comparing_models
QUESTION_ID: d27c0da9-0f9c-4631-a2ad-97eb13da4543
QUESTION_KEY: fdet_002_tf_true
BASE_QUESTION_KEYS: fdet_002
QUESTION_TEXT: The base model is evaluated alongside the fine-tuned model to confirm that fine-tuning actually improved fraud detection performance.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: purpose_of_model_comparison
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4bb244c0-913f-4a6d-8c4b-721203b45b1f
OPTION_1: True
OPTION_2_ID: 0d5d1992-5f58-4943-811c-3fa9d8b140f7
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 (True) is correct because the material explicitly states both models are loaded "to compare and confirm that fine-tuning actually improved performance," making the base model a necessary untrained reference point.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Model Evaluation
SUB_TOPIC: Comparing Fine-Tuned and Base Models
CONCEPT: purpose_of_comparing_models
QUESTION_ID: 81af3961-074a-48ba-b994-ee24ea22f810
QUESTION_KEY: fdet_002_tf_false
BASE_QUESTION_KEYS: fdet_002
QUESTION_TEXT: The base model is loaded so that its predictions can be averaged with the fine-tuned model's predictions to produce a final fraud classification.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: purpose_of_model_comparison
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e7f504b7-8a8f-44e5-81d4-d73dc9ec2c39
OPTION_1: True
OPTION_2_ID: 8994fe89-34bb-4500-9c42-11bf56d244e2
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 (False) is correct because the base model is not used to average predictions with the fine-tuned model; it is loaded as an untrained baseline so that its metrics can be compared separately against the fine-tuned model's metrics to confirm improvement.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading Models for Comparison
CONCEPT: Distinct roles of the base model and fine-tuned model in evaluation
QUESTION_ID: d9753f5c-b64a-4fe7-9fc6-b38fbbd37723
QUESTION_KEY: fdet_002_sb_two
BASE_QUESTION_KEYS: fdet_002
QUESTION_TEXT: Statement I: The base model has not been trained for fraud detection and serves as the untrained reference in the comparison.\n\nStatement II: scikit-learn is used instead of BLEU or DeepEval because the fraud detector produces binary HIGH/LOW labels rather than open-ended generated text.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain the roles of the base model and the evaluation library in the fraud detection pipeline
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f882e720-f143-4a49-b657-c35f32b1a516
OPTION_1: Only Statement I
OPTION_2_ID: 50435338-12f8-4d64-9f71-4df6572b75b5
OPTION_2: Only Statement II
OPTION_3_ID: bd0fc6f7-56ef-403c-b5b8-42dfc17ef2db
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: f3d75570-f015-494e-a069-24e687c5b498
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Option 3 is correct. Statement I is accurate — the base model is described as the original Qwen with no fraud training, making it the untrained baseline. Statement II is also accurate and independently verifiable — scikit-learn is chosen because BLEU and BERTScore are designed for text generation tasks, and DeepEval is for open-ended LLM-as-judge evaluation, neither of which suits binary classification labels.
BLOOM_LEVEL: UNDERSTANDING
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading Models for Comparison
CONCEPT: Reasons for evaluating both models on the same test set
QUESTION_ID: 14b97b10-7e0d-4b55-876d-c874488dded8
QUESTION_KEY: fdet_002_multi
BASE_QUESTION_KEYS: fdet_002
QUESTION_TEXT: Which of the following statements correctly describe why both the fine-tuned model and the base model are evaluated in this project? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: Identify the distinct roles of the base and fine-tuned models in the evaluation pipeline
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3ad6b44c-7823-41d4-8b85-c9f0c5629bc8
OPTION_1: The base model provides an untrained reference point for comparison
OPTION_2_ID: 0d146a3e-2996-45f3-bd27-2a4937cf75c5
OPTION_2: Comparing both models on the same test set confirms whether fine-tuning improved performance
OPTION_3_ID: 8bc0f9e4-a0d7-4048-b356-c4ad3e92273a
OPTION_3: The base model is evaluated to verify that it scores lower, which would then be used to retrain the fine-tuned model
OPTION_4_ID: 748504fe-9069-437c-9ae0-ba3f5db020f2
OPTION_4: The base model replaces scikit-learn as the evaluation tool when the fine-tuned model is unavailable
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: Options 1 and 2 are correct. The base model is the original Qwen with no fraud training, making it the untrained reference point. Running both models on the same 100 test transactions and comparing their metrics is precisely how the evaluation confirms whether fine-tuning produced a measurable improvement. Options 3 and 4 describe processes that do not exist in this pipeline.
BLOOM_LEVEL: UNDERSTANDING
-END-
TOPIC: Model Evaluation
SUB_TOPIC: Comparing Fine-Tuned and Base Models
CONCEPT: purpose_of_comparing_models
QUESTION_ID: d2d43159-3a56-4634-9994-c2d027c46a00
QUESTION_KEY: fdet_002_all
BASE_QUESTION_KEYS: fdet_002
QUESTION_TEXT: Which of the following accurately describe the base model's role in this evaluation?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: purpose_of_model_comparison
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7b132911-511f-4ccc-8946-f79f6cbe7b95
OPTION_1: It is the original Qwen model with no fraud detection training
OPTION_2_ID: df65b1e1-2ea5-45f2-99f0-bff7e120face
OPTION_2: It is evaluated on the same test transactions as the fine-tuned model
OPTION_3_ID: 16dbee98-7b09-48ac-abe8-a6b7a6ccbb99
OPTION_3: Its metrics are compared against the fine-tuned model to confirm improvement
OPTION_4_ID: ba8b4715-0817-48a7-a970-6ea623b89958
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: Option 4 (All of the given options) is correct. The material identifies the base model as "original Qwen (no fraud training)," both models are run on the same 100 test transactions, and the explicit purpose is to compare their metrics to confirm that fine-tuning improved performance.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading Models for Comparison
CONCEPT: Purpose of the base model in the evaluation pipeline
QUESTION_ID: 4f7a8f4d-a736-416a-adfd-2e63a3568bd0
QUESTION_KEY: fdet_002_none
BASE_QUESTION_KEYS: fdet_002
QUESTION_TEXT: Which of the following correctly states why the base model is loaded alongside the fine-tuned model?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain the role of the base model as an untrained baseline in confirming fine-tuning effectiveness
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bba206ba-9d5e-46a8-bb2d-0ac9355ec6c5
OPTION_1: To ensemble its outputs with the fine-tuned model and produce a combined fraud score
OPTION_2_ID: 4dfd51f2-6be0-49bc-8ea1-4becaefdb5a8
OPTION_2: To provide training labels for transactions the fine-tuned model has not yet classified
OPTION_3_ID: 5052f9ce-6639-4155-8f0e-f45050610e2a
OPTION_3: To serve as a fallback model when the fine-tuned model exceeds GPU memory limits
OPTION_4_ID: ece82a33-b182-457c-a7dc-2b56b57bbcd7
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: Option 4 (None of the given options) is correct. The base model is loaded to serve as an untrained baseline, allowing the evaluation to confirm whether fine-tuning actually improved fraud detection performance. None of the other options — ensembling outputs, providing training labels, or acting as a GPU fallback — reflect the stated purpose.
BLOOM_LEVEL: UNDERSTANDING
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading Models for Comparison
CONCEPT: Roles of the fine-tuned model, base model, and scikit-learn in the evaluation pipeline
QUESTION_ID: f12dd17f-5451-4a98-af86-4049634cfd7e
QUESTION_KEY: fdet_002_match
BASE_QUESTION_KEYS: fdet_002
QUESTION_TEXT: Match each item in **Column A** with its correct description in **Column B**.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Distinguish the roles of the fine-tuned model, base model, and scikit-learn metrics in the evaluation pipeline
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7a461c94-630a-40f0-b757-37d2f176faf2
OPTION_1: Fine-tuned model → trained fraud detector loaded from HuggingFace Hub; Base model → original Qwen with no fraud training used as untrained baseline; scikit-learn → library that computes accuracy, precision, recall, and F1 for classification
OPTION_2_ID: 4a0593a4-a254-4476-bea7-49a8a702da0b
OPTION_2: Fine-tuned model → original Qwen with no fraud training used as untrained baseline; Base model → trained fraud detector loaded from HuggingFace Hub; scikit-learn → library that computes accuracy, precision, recall, and F1 for classification
OPTION_3_ID: 215efe54-ca53-446f-92f8-1d9b53432967
OPTION_3: Fine-tuned model → trained fraud detector loaded from HuggingFace Hub; Base model → library that computes accuracy, precision, recall, and F1 for classification; scikit-learn → original Qwen with no fraud training used as untrained baseline
OPTION_4_ID: 4d585161-4ff9-432e-8c22-36258bfe87fb
OPTION_4: Fine-tuned model → library that computes accuracy, precision, recall, and F1 for classification; Base model → original Qwen with no fraud training used as untrained baseline; scikit-learn → trained fraud detector loaded from HuggingFace Hub
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct. The fine-tuned model is the trained fraud detector stored on HuggingFace Hub. The base model is the original Qwen with no fraud detection training, serving as the untrained baseline for comparison. scikit-learn provides the classification metrics — accuracy, precision, recall, and F1 — used to quantify the difference between the two models.
BLOOM_LEVEL: UNDERSTANDING
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading and Preparing Test Data
CONCEPT: using_seeds_for_data_splits
QUESTION_ID: c21bce06-4d85-412d-ac56-dcd223e4f283
QUESTION_KEY: fdet_003_co
BASE_QUESTION_KEYS: fdet_003
QUESTION_TEXT: What does the given code print?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: using_seeds_for_data_splits
CODE: seeds_used = {"training": 42, "testing": 99}
train_seed = seeds_used["training"]
test_seed  = seeds_used["testing"]
same = train_seed == test_seed
print(same)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 8b0da9c2-e344-44f1-8889-ee6953e735e9
OPTION_1: True
OPTION_2_ID: 85be63b0-cd24-4667-aeaa-493ef76d9218
OPTION_2: False
OPTION_3_ID: c0cee45e-653e-43b4-92dc-6c7a902ddef2
OPTION_3: 42
OPTION_4_ID: e4bc48b7-ffb1-41df-a891-64573872e3fd
OPTION_4: 99
CORRECT_OPTION: OPTION_2
EXPLANATION: `train_seed` is 42 and `test_seed` is 99. The expression `42 == 99` evaluates to `False`, so `print(same)` outputs `False`.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading and Preparing Test Data
CONCEPT: using_seeds_for_data_splits
QUESTION_ID: 8aac07d4-2b10-4388-9907-25cb69845ff5
QUESTION_KEY: fdet_003_cotf
BASE_QUESTION_KEYS: fdet_003
QUESTION_TEXT: The given code prints `Different rows selected` to the console. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: using_seeds_for_data_splits
CODE: train_seed = 42
test_seed  = 99
if train_seed != test_seed:
    print("Different rows selected")
else:
    print("Same rows selected")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: f845a527-a230-4224-8a1d-3b7e1c6054b4
OPTION_1: True
OPTION_2_ID: 15dba2ab-b6b2-4744-97ce-83a8acb5c827
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: `train_seed` is 42 and `test_seed` is 99. Because `42 != 99` is `True`, the `if` branch executes and prints `Different rows selected`.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading and Preparing Test Data
CONCEPT: using_seeds_for_data_splits
QUESTION_ID: d0f50e3a-2182-4815-8e11-a48a8d507f3c
QUESTION_KEY: fdet_003_cerr
BASE_QUESTION_KEYS: fdet_003
QUESTION_TEXT: The given code is intended to create a test sample that contains rows the model has never seen during training. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: using_seeds_for_data_splits
CODE: from datasets import concatenate_datasets
# Training data was sampled with seed=42
# Test split
fraud_test     = dataset.filter(lambda x: x['isFraud'] == 1)
fraud_test     = fraud_test.shuffle(seed=42).select(range(50))
non_fraud_test = dataset.filter(lambda x: x['isFraud'] == 0)
non_fraud_test = non_fraud_test.shuffle(seed=42).select(range(50))
test_data = concatenate_datasets([fraud_test, non_fraud_test])
test_data = test_data.shuffle(seed=42)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: f8841d73-1ea2-442c-a0b4-701980f90af2
OPTION_1: `concatenate_datasets` should not be used; the fraud and legitimate sets must be evaluated separately
OPTION_2_ID: eec1ea32-0990-48d8-96ac-2d5d61512cd2
OPTION_2: The same seed (`42`) is used for both training and test shuffles, so the test rows overlap with the training rows
OPTION_3_ID: c20f75b0-8ee8-4c4d-bce3-fabdd84ed0c1
OPTION_3: `select(range(50))` selects too few transactions to produce reliable metrics
OPTION_4_ID: fe6eca11-bf42-4088-9e8b-319d69c88316
OPTION_4: Filtering by `isFraud == 1` and `isFraud == 0` creates an imbalanced test set
CORRECT_OPTION: OPTION_2
EXPLANATION: Using `seed=42` for the test shuffle produces the same shuffle order that was used during training, meaning the model has already seen these rows. A different seed — such as `99` — is required to guarantee the test rows were never encountered during training.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading and Preparing Test Data
CONCEPT: using_seeds_for_data_splits
QUESTION_ID: 55812f29-c002-492e-9b81-b88f32b38ae4
QUESTION_KEY: fdet_003_cfix
BASE_QUESTION_KEYS: fdet_003
QUESTION_TEXT: The given code incorrectly reuses the training seed when building the test split, meaning the model may have already seen the selected rows. What is the minimal fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: using_seeds_for_data_splits
CODE: # Training used seed=42
fraud_test     = dataset.filter(lambda x: x['isFraud'] == 1)
fraud_test     = fraud_test.shuffle(seed=42).select(range(50))
non_fraud_test = dataset.filter(lambda x: x['isFraud'] == 0)
non_fraud_test = non_fraud_test.shuffle(seed=42).select(range(50))
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 48b5e059-da5d-42b3-a921-18726fadfcc0
OPTION_1: Replace `seed=42` with `seed=99` in every `.shuffle()` call in the test split
OPTION_2_ID: e8ac7ba7-aa28-4492-8689-3a2f9c290406
OPTION_2: Remove all `.shuffle()` calls so the dataset order is preserved
OPTION_3_ID: 8f513df1-e686-4987-86e4-31416ec392f2
OPTION_3: Change `.select(range(50))` to `.select(range(100))` to avoid row overlap
OPTION_4_ID: 68ef8e71-301c-417f-8dc0-429f5d5d6af2
OPTION_4: Add a second `.shuffle(seed=42)` call after `.select()` to re-randomise the selection
CORRECT_OPTION: OPTION_1
EXPLANATION: The only change needed is to replace `seed=42` with a different seed — such as `seed=99` — in every `.shuffle()` call for the test split. A different seed produces a different shuffle order, ensuring the selected rows are distinct from those chosen during training.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading and Preparing Test Data
CONCEPT: using_seeds_for_data_splits
QUESTION_ID: 309cf2b0-06f2-4775-8333-4ee2286d0c9f
QUESTION_KEY: fdet_003_cfun
BASE_QUESTION_KEYS: fdet_003
QUESTION_TEXT: What does the given code accomplish as a whole?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: using_seeds_for_data_splits
CODE: from datasets import concatenate_datasets
fraud_test     = dataset.filter(lambda x: x['isFraud'] == 1)
fraud_test     = fraud_test.shuffle(seed=99).select(range(50))
non_fraud_test = dataset.filter(lambda x: x['isFraud'] == 0)
non_fraud_test = non_fraud_test.shuffle(seed=99).select(range(50))
test_data = concatenate_datasets([fraud_test, non_fraud_test])
test_data = test_data.shuffle(seed=99)
print(f"Test set: {len(test_data)} transactions")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: b632f23f-7798-45c8-b275-2c7788275ae4
OPTION_1: It creates a balanced 100-transaction test set using a seed different from training, ensuring the model evaluates on rows it has never seen
OPTION_2_ID: 2995444b-61e5-4c1a-ab23-7f58a46dad5e
OPTION_2: It creates a training set of 100 transactions by selecting the highest-confidence fraud and legitimate examples
OPTION_3_ID: 798c61cf-0c2c-4f41-9b64-5b7030920e26
OPTION_3: It filters the dataset down to only fraud transactions and shuffles them for model fine-tuning
OPTION_4_ID: b739bcd5-77e5-4d59-8b8d-9ff9f0d7ea97
OPTION_4: It splits the dataset into training and validation portions using two different random seeds
CORRECT_OPTION: OPTION_1
EXPLANATION: The code filters 50 fraud and 50 legitimate transactions, shuffles both with `seed=99` (different from the training seed of `42`), combines them, and performs a final shuffle — producing a balanced 100-transaction test set whose rows were not selected during training.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading and Preparing Test Data
CONCEPT: using_seeds_for_data_splits
QUESTION_ID: 4b963a7c-3407-4543-9be6-f1a9c3ec46dc
QUESTION_KEY: fdet_003_clogic
BASE_QUESTION_KEYS: fdet_003
QUESTION_TEXT: What does the conditional inside the given code determine?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: using_seeds_for_data_splits
CODE: train_seed = 42
test_seed  = 99
if train_seed == test_seed:
    print("WARNING: Test data may overlap with training data.")
else:
    print("Seeds differ — test rows are independent of training rows.")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 99ad4f67-52fe-4bb8-bea3-051bebb7452f
OPTION_1: Whether the dataset has enough transactions to support both splits
OPTION_2_ID: 0ce1b288-f8ce-4baf-a478-9e763dc62b44
OPTION_2: Whether the training and test seeds are identical, which would mean the same rows could be selected for both splits
OPTION_3_ID: f946e79e-daf1-4eda-a488-54fb110908da
OPTION_3: Whether the model's weights were initialised with the same random state as the data shuffle
OPTION_4_ID: 2334c6ba-c50f-4054-9192-c30c3b9df2db
OPTION_4: Whether the test set contains a balanced mix of fraud and legitimate transactions
CORRECT_OPTION: OPTION_2
EXPLANATION: The condition `train_seed == test_seed` checks whether both splits use the same seed. If they do, the shuffle order is identical and the same rows would be selected, meaning the model could have already seen the test data during training. Different seeds guarantee independent row selections.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading and Preparing Test Data
CONCEPT: using_seeds_for_data_splits
QUESTION_ID: a9c0d10b-98a5-44ac-800b-62c6036df519
QUESTION_KEY: fdet_003_ctxt
BASE_QUESTION_KEYS: fdet_003
QUESTION_TEXT: What is the output of the given code snippet?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_TEXTUAL
LEARNING_OUTCOME: using_seeds_for_data_splits
CODE: train_seed = 42
test_seed  = 99
if train_seed == test_seed:
    result = "overlap"
else:
    result = "no overlap"
print(result)
CODE_LANGUAGE: PYTHON
INPUT: 
OUTPUT: no overlap
EXPLANATION: `train_seed` is 42 and `test_seed` is 99. The condition `42 == 99` is `False`, so the `else` branch assigns `"no overlap"` to `result`, which is then printed.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading and Preparing Test Data
CONCEPT: Why different seeds produce non-overlapping training and test splits
QUESTION_ID: 10d412cd-0ba4-4ddf-8c6d-fdc2cec5cfae
QUESTION_KEY: fdet_003_cfib
BASE_QUESTION_KEYS: fdet_003
QUESTION_TEXT: The blank controls the shuffle order for the fraud test subset. What property must the value in the blank satisfy, and what consequence does it have for the evaluation?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: FIB_CODING
LEARNING_OUTCOME: Explain how using a different seed from training ensures the test set contains unseen transactions
CODE: from datasets import concatenate_datasets
fraud_test = dataset.filter(lambda x: x['isFraud'] == 1)
fraud_test = fraud_test.shuffle(seed=<InlineBlank>any integer ≠ 42</InlineBlank>).select(range(50))
non_fraud_test = dataset.filter(lambda x: x['isFraud'] == 0)
non_fraud_test = non_fraud_test.shuffle(seed=99).select(range(50))
test_data = concatenate_datasets([fraud_test, non_fraud_test])
test_data = test_data.shuffle(seed=99)
print(f"Test set: {len(test_data)} transactions")
CODE_LANGUAGE: PYTHON
INPUT_1: NA
OUTPUT_1: Test set: 100 transactions
EXPLANATION: The value must be any integer that differs from 42 — the seed used during training. The seed acts as a recipe for shuffling: the same seed always produces the same ordering, so the same rows end up selected. Using a different seed produces a completely different ordering, ensuring the 50 fraud rows selected here do not overlap with those used during training. This makes the evaluation valid because the model is tested on transactions it has genuinely never seen.
BLOOM_LEVEL: UNDERSTANDING
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Creating the Balanced Test Sample
CONCEPT: creating_balanced_test_sample
QUESTION_ID: f12d53f4-0027-4d93-a322-785636ce8e1a
QUESTION_KEY: fdet_004_v2
BASE_QUESTION_KEYS: fdet_004
QUESTION_TEXT: When building the test set, the code filters fraud and legitimate transactions separately and selects 50 from each group. What problem would arise if 100 transactions were drawn at random from the full Cifer dataset instead?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_balanced_test_sample
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4f059951-f22f-4cd5-867d-de21b1ac4866
OPTION_1: The GPU would run out of memory because random sampling loads the entire dataset
OPTION_2_ID: db456aaa-f201-4712-bd99-e99406bf1a58
OPTION_2: The test set would likely be dominated by legitimate transactions, skewing metrics
OPTION_3_ID: 3b80dd38-f809-408a-a8aa-7e135798d169
OPTION_3: The `shuffle` function cannot operate on an unfiltered dataset of this size
OPTION_4_ID: 439de3b4-0cb3-433e-baec-39e22a5e3188
OPTION_4: The `concatenate_datasets` function requires pre-filtered inputs to work correctly
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct because the Cifer dataset contains 21 million transactions and fraud cases are a small minority. A random 100-transaction sample would be dominated by legitimate transactions, causing accuracy to appear artificially high while precision and recall for fraud would be unreliable.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading and Preparing Test Data
CONCEPT: Why a balanced test set is necessary for unbiased metrics
QUESTION_ID: 52e4398b-92e5-41fc-81be-c5c023deb5bd
QUESTION_KEY: fdet_004_fill
BASE_QUESTION_KEYS: fdet_004
QUESTION_TEXT: A fraud detection test set contains 95 legitimate transactions and only 5 fraud transactions. A model that always predicts "LOW" would achieve 95% accuracy. What does this illustrate about using an imbalanced test set?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain why a balanced test set is required to produce unbiased classification metrics
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7a829040-f924-4be9-a771-ab1876aa41f2
OPTION_1: Accuracy alone becomes misleading because it reflects class distribution rather than true detection ability
OPTION_2_ID: b10b5285-eeaa-4981-9342-c078a6a602db
OPTION_2: The model must be retrained with more fraud examples before any evaluation can proceed
OPTION_3_ID: a85745c3-6c94-4206-a5b1-f44b510ac67c
OPTION_3: Precision and recall should be replaced with BLEU score when classes are imbalanced
OPTION_4_ID: ec8bca31-d0be-411c-9c43-b5f71f947832
OPTION_4: The GPU will allocate more memory to the majority class, skewing inference speed
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct. When the test set is heavily skewed toward one class, a model can achieve high accuracy simply by always predicting the majority class — without detecting any fraud at all. A 50-50 balanced split ensures that accuracy, precision, and recall all reflect genuine detection performance rather than the class distribution in the sample.
BLOOM_LEVEL: ANALYSIS
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Creating the Balanced Test Sample
CONCEPT: creating_balanced_test_sample
QUESTION_ID: af926858-4ef7-4eef-8f1b-f6fbdf19a66c
QUESTION_KEY: fdet_004_tf_true
BASE_QUESTION_KEYS: fdet_004
QUESTION_TEXT: Using a balanced 50-50 test set prevents classification metrics such as precision and recall from being skewed toward the class that appears more frequently in the sample.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_balanced_test_sample
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3f1ac048-f6b9-4933-b71d-3b2a5f9e4c4d
OPTION_1: True
OPTION_2_ID: 4e16f09c-d6f3-4daa-93e8-941053db69ac
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. A balanced test set ensures that neither the fraud nor the legitimate class dominates the sample, which prevents metrics like precision and recall from being artificially inflated or suppressed for the minority class.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Creating the Balanced Test Sample
CONCEPT: creating_balanced_test_sample
QUESTION_ID: 5d3e0f84-56cb-4d9d-8b4c-9190ed81f9c4
QUESTION_KEY: fdet_004_tf_false
BASE_QUESTION_KEYS: fdet_004
QUESTION_TEXT: The 50-50 split in the test set is used because it matches the natural class ratio found in the Cifer dataset, ensuring results generalise directly to production traffic.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_balanced_test_sample
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e5b8ec77-a8ca-4cf4-8042-049c042510ab
OPTION_1: True
OPTION_2_ID: 636624bd-ca5a-403e-8b67-6f92e0ba75af
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. The 50-50 split does not reflect the natural class ratio in the Cifer dataset. It is a deliberate choice to prevent evaluation metrics from being biased toward whichever class dominates a random sample, not to mirror production distribution.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Creating the Balanced Test Sample
CONCEPT: creating_balanced_test_sample
QUESTION_ID: a5532f5b-acf0-4201-b7d8-af3cd798183b
QUESTION_KEY: fdet_004_sb_two
BASE_QUESTION_KEYS: fdet_004
QUESTION_TEXT: **Statement I:** Selecting 50 fraud and 50 legitimate transactions ensures that precision and recall are not distorted by class imbalance in the test set.
**Statement II:** The seed value `99` is used for the test set shuffle because it is the only seed that guarantees different rows from the training seed `42`.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_balanced_test_sample
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d4fe577b-93d5-49ce-b47b-d530b44c6e52
OPTION_1: Only Statement I
OPTION_2_ID: 822db79a-d1fc-448a-b5fe-2c1c01f979be
OPTION_2: Only Statement II
OPTION_3_ID: 3fc1bb0a-218a-457d-b222-4b52bd32f141
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: a99a5384-42b6-4271-8790-28b706081ab0
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I accurately reflects the purpose of the 50-50 split — balancing classes prevents metric distortion. Statement II is false because any seed value different from `42` would produce different rows; `99` is simply one valid choice, not the only one that works.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Creating the Balanced Test Sample
CONCEPT: creating_balanced_test_sample
QUESTION_ID: 1f9f5807-226a-4854-b54f-c3e592da8f62
QUESTION_KEY: fdet_004_multi
BASE_QUESTION_KEYS: fdet_004
QUESTION_TEXT: Which of the following are true about the construction of the balanced test sample? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_balanced_test_sample
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c951aea3-4379-4dc0-bd42-1ef8f146a81b
OPTION_1: Fraud and legitimate transactions are filtered separately before selecting 50 of each
OPTION_2_ID: 75a1a1da-1194-40b1-aaf3-c2342dfca9d7
OPTION_2: A different seed from training is used to ensure the test rows were not seen during training
OPTION_3_ID: 94e305f0-b098-480e-ae6f-44ca3c80988d
OPTION_3: The final test set is shuffled so fraud and legitimate transactions are intermixed
OPTION_4_ID: edd1c16f-dfbd-47d9-be78-6cf98158cd2f
OPTION_4: The 50-50 split mirrors the exact fraud-to-legitimate ratio in the full Cifer dataset
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are correct. The code filters fraud and legitimate transactions separately, uses seed `99` (different from training seed `42`) to select unseen rows, and applies a final shuffle to intermix both classes. OPTION_4 is false — the Cifer dataset is not 50-50; the balanced split is a deliberate evaluation choice, not a reflection of the dataset's natural distribution.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading and Preparing Test Data
CONCEPT: Why seed=99 produces a valid unseen test set
QUESTION_ID: 5269f663-3279-4f76-a5e1-798f595a7dc3
QUESTION_KEY: fdet_004_all
BASE_QUESTION_KEYS: fdet_004
QUESTION_TEXT: Which of the following statements correctly explain why using `seed=99` for the test set produces a valid evaluation on unseen data?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain how a seed different from the training seed guarantees the test set contains rows not seen during training
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bd08e0db-7312-4162-9365-42fb81f25eda
OPTION_1: `seed=99` produces a different shuffle order from `seed=42`, so different rows reach the top of the list and are selected
OPTION_2_ID: 56e28044-96ee-43e5-a889-8f0d171143ef
OPTION_2: Any seed value other than the training seed achieves the same goal — `99` is one valid choice, not the only one
OPTION_3_ID: 466a0820-3a72-4e24-95e6-b603e17fc32a
OPTION_3: Using `seed=99` guarantees the model is tested on transactions it was never exposed to during training
OPTION_4_ID: 7f53acb9-5f23-4675-b523-da4db8d77d86
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: Option 4 (All of the given options) is correct. Each statement is independently accurate. Option 1 explains the mechanism: a different seed changes the shuffle order, which changes which rows are selected. Option 2 reflects the reading material's explicit note that any seed different from the training seed works. Option 3 states the consequence: the model encounters genuinely unseen transactions, making the evaluation valid.
BLOOM_LEVEL: UNDERSTANDING
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Creating the Balanced Test Sample
CONCEPT: creating_balanced_test_sample
QUESTION_ID: a22e71a4-e68d-449a-a2c7-5363a1ff5145
QUESTION_KEY: fdet_004_none
BASE_QUESTION_KEYS: fdet_004
QUESTION_TEXT: Which of the following is a stated reason for using a 50-50 balanced test set in this evaluation?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_balanced_test_sample
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 676ed652-191a-4d4a-be48-e0a245cb2453
OPTION_1: It reduces the total number of API calls made to the HuggingFace Hub
OPTION_2_ID: 3246eb01-ee95-4a8d-af2a-05f2eeb8e493
OPTION_2: It ensures the test set fits within the 100-token context limit of the model
OPTION_3_ID: 7ebf6464-9149-4e8d-88b8-cca169f160cc
OPTION_3: It matches the class distribution used during the fine-tuning training run
OPTION_4_ID: 60665b96-b4a3-4ea9-87bf-a45e21bc43f6
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct. The stated reason for the 50-50 split is to prevent classification metrics from being biased toward the dominant class. None of the other options — reducing API calls, fitting a token limit, or matching training distribution — are mentioned as reasons in the material.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Loading and Preparing Test Data
CONCEPT: Purpose of each data preparation operation in building the test set
QUESTION_ID: c8ae1771-d8c7-4eb2-a387-48f9412279ab
QUESTION_KEY: fdet_004_match
BASE_QUESTION_KEYS: fdet_004
QUESTION_TEXT: Match each code operation in **Column A** with its purpose in **Column B**.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Identify the role of each data preparation step when constructing a balanced, unseen test set
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 06324092-75f1-4b77-a076-ec562fc142b0
OPTION_1: dataset.filter(lambda x: x['isFraud'] == 1) → isolates only fraudulent transactions; .shuffle(seed=99) → reorders rows using a seed different from training; .select(range(50)) → picks the first 50 rows from the reordered list; concatenate_datasets([fraud_test, non_fraud_test]) → merges the fraud and legitimate subsets into one dataset
OPTION_2_ID: 6a22c4c3-4829-4094-8cab-ae801dfca608
OPTION_2: dataset.filter(lambda x: x['isFraud'] == 1) → reorders rows using a seed different from training; .shuffle(seed=99) → isolates only fraudulent transactions; .select(range(50)) → merges the fraud and legitimate subsets into one dataset; concatenate_datasets([fraud_test, non_fraud_test]) → picks the first 50 rows from the reordered list
OPTION_3_ID: 7b55a1a3-b729-4704-be0a-3d6a0983a183
OPTION_3: dataset.filter(lambda x: x['isFraud'] == 1) → picks the first 50 rows from the reordered list; .shuffle(seed=99) → merges the fraud and legitimate subsets into one dataset; .select(range(50)) → isolates only fraudulent transactions; concatenate_datasets([fraud_test, non_fraud_test]) → reorders rows using a seed different from training
OPTION_4_ID: 542a4cdf-bd18-4916-b278-532f92018143
OPTION_4: dataset.filter(lambda x: x['isFraud'] == 1) → isolates only fraudulent transactions; .shuffle(seed=99) → picks the first 50 rows from the reordered list; .select(range(50)) → reorders rows using a seed different from training; concatenate_datasets([fraud_test, non_fraud_test]) → merges the fraud and legitimate subsets into one dataset
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct. `filter` isolates transactions labelled as fraudulent. `.shuffle(seed=99)` reorders them using a seed different from the training seed, ensuring different rows surface. `.select(range(50))` picks the first 50 from that reordered list. `concatenate_datasets` then merges the fraud and legitimate subsets into a single balanced dataset of 100 transactions.
BLOOM_LEVEL: UNDERSTANDING
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Calculating and Interpreting Metrics
CONCEPT: choosing_evaluation_framework
QUESTION_ID: c3514a91-f254-4a5f-853a-f96462a8eeda
QUESTION_KEY: fdet_007_v2
BASE_QUESTION_KEYS: fdet_007
QUESTION_TEXT: A developer wants to measure accuracy, precision, recall, and F1 for a fraud detector that outputs HIGH or LOW labels. Which library is the correct choice for this task?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: choosing_evaluation_framework
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 70123c71-538c-42b8-bd14-3126c751280f
OPTION_1: scikit-learn, which provides standard classification metrics
OPTION_2_ID: d7cc1fcc-43c3-4f85-8d36-8089188aa87d
OPTION_2: RAGAS, which evaluates retrieval and generation quality
OPTION_3_ID: ef5de861-7702-4264-a5c1-ba62a289756e
OPTION_3: DeepEval, which uses an LLM judge for open-ended outputs
OPTION_4_ID: 130edc27-918a-49f2-8ee1-9387dfe69378
OPTION_4: BERTScore, which scores generated text against reference sentences
CORRECT_OPTION: OPTION_1
EXPLANATION: scikit-learn is the correct choice because it provides deterministic classification metrics — accuracy, precision, recall, and F1 — designed specifically for binary label outputs like HIGH/LOW. RAGAS targets RAG pipelines, DeepEval targets subjective LLM outputs, and BERTScore targets text generation quality.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Calculating and Interpreting Metrics
CONCEPT: choosing_evaluation_framework
QUESTION_ID: 19161f92-ffe6-48dc-a738-0ae4c2598834
QUESTION_KEY: fdet_007_fill
BASE_QUESTION_KEYS: fdet_007
QUESTION_TEXT: DeepEval is designed for \_\_\_\_\_\_\_ evaluation of open-ended outputs, which makes it a poor fit for scoring binary HIGH/LOW fraud labels.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: choosing_evaluation_framework
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1df79966-f80d-4007-b810-dbbc3386f835
OPTION_1: LLM-as-judge
OPTION_2_ID: 08ca436e-88c3-4e86-b43f-c34d67c0de5d
OPTION_2: retrieval quality
OPTION_3_ID: f648e2ee-3017-4c45-9039-72bee5823417
OPTION_3: text similarity
OPTION_4_ID: 6bf94ee1-16a8-4b6b-a4c9-6e2c2b13a542
OPTION_4: classification accuracy
CORRECT_OPTION: OPTION_1
EXPLANATION: DeepEval is designed for LLM-as-judge evaluation, where a language model scores subjective, open-ended outputs. Binary HIGH/LOW labels require no LLM judge, so DeepEval is the wrong tool for this task.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Calculating and Interpreting Metrics
CONCEPT: choosing_evaluation_framework
QUESTION_ID: 15b0c2d8-e6ed-497a-becc-2f13675a675c
QUESTION_KEY: fdet_007_tf_true
BASE_QUESTION_KEYS: fdet_007
QUESTION_TEXT: scikit-learn is appropriate for evaluating a fraud detector that produces binary HIGH/LOW labels because it provides deterministic classification metrics such as precision, recall, and F1.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: choosing_evaluation_framework
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 872528cb-f5a3-40de-9943-81b795938026
OPTION_1: True
OPTION_2_ID: ca946b86-db1e-4452-9ec3-627d930bdfbc
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true. scikit-learn provides accuracy, precision, recall, and F1 score functions that work directly with binary labels like HIGH and LOW, making it the standard and correct library for this classification evaluation task.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Calculating and Interpreting Metrics
CONCEPT: choosing_evaluation_framework
QUESTION_ID: afc0f992-72a1-45ac-8b4e-f8fa8a7e8b41
QUESTION_KEY: fdet_007_tf_false
BASE_QUESTION_KEYS: fdet_007
QUESTION_TEXT: RAGAS is a suitable evaluation framework for the fraud detector pipeline because it can score binary classification labels like HIGH and LOW.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: choosing_evaluation_framework
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a22820b4-5a73-405b-8cd9-c2ffb1889643
OPTION_1: True
OPTION_2_ID: bf91da1e-606e-4f6e-aa3b-53c07f0446af
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. RAGAS is built for evaluating RAG pipelines that include a retrieval step. The fraud detector has no retrieval step, and RAGAS does not score binary classification labels — scikit-learn is the appropriate tool for that purpose.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Calculating and Interpreting Metrics
CONCEPT: choosing_evaluation_framework
QUESTION_ID: 2415bcfc-d500-45e9-b800-69b5c122e0cc
QUESTION_KEY: fdet_007_sb_two
BASE_QUESTION_KEYS: fdet_007
QUESTION_TEXT: **Statement I:** BLEU and BERTScore are unsuitable for evaluating HIGH/LOW fraud labels because they are designed to score generated text against reference sentences, not binary classification outputs.\n\n**Statement II:** LangSmith is unsuitable as an offline classification metrics library because it is a production observability and tracing platform, not a metrics computation tool.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: choosing_evaluation_framework
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 66f72b9a-22bf-4844-83d1-a1f7a3c3317b
OPTION_1: Only Statement I
OPTION_2_ID: e8968534-b100-4fee-99e6-6a5b21879771
OPTION_2: Only Statement II
OPTION_3_ID: 60ac9fa5-5d61-49c9-a957-3fd5af8dc28d
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: b01180b7-7921-46b5-bd8d-584c954ac6af
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct. BLEU and BERTScore score text generation quality against reference sentences and cannot evaluate binary labels. LangSmith is a production observability platform for tracing agent runs, not a library for computing offline classification metrics like precision or recall.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Calculating and Interpreting Metrics
CONCEPT: choosing_evaluation_framework
QUESTION_ID: 75a3ba3b-2490-4d0a-8c20-ab48a8c963b0
QUESTION_KEY: fdet_007_multi
BASE_QUESTION_KEYS: fdet_007
QUESTION_TEXT: Which of the following frameworks are explicitly identified as poor fits for evaluating a fraud detector that outputs binary HIGH/LOW labels? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: choosing_evaluation_framework
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9dc6398e-d314-4a6f-a227-b5cfa5b37f2d
OPTION_1: RAGAS, because it evaluates retrieval and generation quality in RAG pipelines
OPTION_2_ID: 4762943f-45cd-4be2-9e06-5ad0e72e8b37
OPTION_2: DeepEval, because it uses LLM-as-judge for open-ended subjective outputs
OPTION_3_ID: 7e74b682-73cc-4ec7-9dc6-ada6e5a27064
OPTION_3: scikit-learn, because it only supports text similarity metrics
OPTION_4_ID: 15c9088e-5272-4379-9b10-bd050017ad2f
OPTION_4: BLEU, because it scores generated text against reference sentences
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: RAGAS, DeepEval, and BLEU are all identified as poor fits. RAGAS requires a retrieval step that the fraud detector lacks. DeepEval is built for LLM-as-judge evaluation of subjective outputs, not binary labels. BLEU scores text generation against reference sentences, not classification outputs. scikit-learn is the correct tool and is not a poor fit.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Calculating and Interpreting Metrics
CONCEPT: choosing_evaluation_framework
QUESTION_ID: a288e147-2715-4a72-bfb8-1556ed7c08c3
QUESTION_KEY: fdet_007_all
BASE_QUESTION_KEYS: fdet_007
QUESTION_TEXT: Which of the following statements correctly describe why scikit-learn is the right evaluation library for a fraud detector that outputs HIGH/LOW binary labels?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: choosing_evaluation_framework
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8cde8cc7-bcb5-4c63-86ed-f01f79e01083
OPTION_1: It provides accuracy, precision, recall, and F1 for classification tasks
OPTION_2_ID: 0302141e-7c92-4a5a-a5c0-df17b80b9eb0
OPTION_2: It uses deterministic metrics that do not require an LLM judge
OPTION_3_ID: 70b280ea-af7b-425d-b37f-b513afd0874a
OPTION_3: It is used in production fraud systems at companies like Stripe and PayPal
OPTION_4_ID: 87923f39-a5ab-4062-be5e-cc46d7c9713c
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct. scikit-learn provides accuracy, precision, recall, and F1 for classification tasks; its metrics are deterministic and require no LLM judge; and it is used in production fraud and classification systems at companies including Stripe, PayPal, AWS SageMaker, and Google Cloud ML.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Calculating and Interpreting Metrics
CONCEPT: choosing_evaluation_framework
QUESTION_ID: ca708213-127e-4437-a3eb-6a97fe8b0c18
QUESTION_KEY: fdet_007_none
BASE_QUESTION_KEYS: fdet_007
QUESTION_TEXT: Which of the following correctly describes why scikit-learn is unsuitable for evaluating a fraud detector that outputs HIGH/LOW binary labels?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: choosing_evaluation_framework
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 098829e0-7f80-461b-b12e-23b5874178a4
OPTION_1: scikit-learn requires a retrieval step that the fraud pipeline does not have
OPTION_2_ID: 35f6f412-9f4b-41ec-bd33-638e93b184fa
OPTION_2: scikit-learn uses LLM-as-judge scoring, which is overkill for binary labels
OPTION_3_ID: a488f27a-0142-4ea7-80ef-ee8404638c37
OPTION_3: scikit-learn only supports BLEU and BERTScore, not classification metrics
OPTION_4_ID: 36a065f9-d482-4f35-8fac-5fe447208265
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options correctly describes a reason scikit-learn is unsuitable — because scikit-learn is in fact the correct and recommended library for this task. It provides standard classification metrics (accuracy, precision, recall, F1) for binary labels and requires no retrieval step or LLM judge.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Fraud Detection Model Evaluation
SUB_TOPIC: Calculating and Interpreting Metrics
CONCEPT: Why alternative evaluation frameworks are unsuitable for binary fraud classification
QUESTION_ID: e7faab9a-4424-4531-95bb-9aafc35f7020
QUESTION_KEY: fdet_007_match
BASE_QUESTION_KEYS: fdet_007
QUESTION_TEXT: Match each evaluation framework in **Column A** with the reason it is unsuitable for scoring binary HIGH/LOW fraud labels in **Column B**.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain why BLEU/BERTScore, DeepEval, and RAGAS are each unsuitable for evaluating binary fraud classification labels
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 56ed1384-873b-4951-9e50-eedb19056756
OPTION_1: BLEU / BERTScore → designed to score generated text against reference sentences, not binary labels; DeepEval → built for LLM-as-judge scoring of open-ended, subjective outputs; RAGAS → evaluates RAG pipelines and requires a retrieval step absent from the fraud pipeline
OPTION_2_ID: ca6d9ce4-07d6-4a90-9668-f91b434481ac
OPTION_2: BLEU / BERTScore → built for LLM-as-judge scoring of open-ended, subjective outputs; DeepEval → evaluates RAG pipelines and requires a retrieval step absent from the fraud pipeline; RAGAS → designed to score generated text against reference sentences, not binary labels
OPTION_3_ID: f8de930a-452a-4ed1-ab79-4d8f12e438c4
OPTION_3: BLEU / BERTScore → evaluates RAG pipelines and requires a retrieval step absent from the fraud pipeline; DeepEval → designed to score generated text against reference sentences, not binary labels; RAGAS → built for LLM-as-judge scoring of open-ended, subjective outputs
OPTION_4_ID: 9e25a002-8a2b-4243-beda-690209afec3d
OPTION_4: BLEU / BERTScore → designed to score generated text against reference sentences, not binary labels; DeepEval → evaluates RAG pipelines and requires a retrieval step absent from the fraud pipeline; RAGAS → built for LLM-as-judge scoring of open-ended, subjective outputs
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct. BLEU and BERTScore compare generated text against reference sentences — a mismatch for binary HIGH/LOW labels. DeepEval uses an LLM as a judge for open-ended, subjective outputs, which is unnecessary when the output is a fixed label. RAGAS is built for retrieval-augmented generation pipelines and requires a retrieval step that the fraud detector does not include.
BLOOM_LEVEL: ANALYSIS
-END-
