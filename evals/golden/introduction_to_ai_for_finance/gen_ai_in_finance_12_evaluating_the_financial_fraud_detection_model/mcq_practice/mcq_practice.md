TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Understanding Classification Outcomes
CONCEPT: understanding_classification_outcomes
QUESTION_ID: 400badd2-0b2a-483b-a989-a4b803aa28bb
QUESTION_KEY: q01_v2
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A fraud detection model predicts HIGH risk for a transaction, but the transaction is actually legitimate. Which classification outcome does this represent?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_classification_outcomes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 89c27e5c-a9df-4ab5-af5f-0698b23b4784
OPTION_1: True Positive
OPTION_2_ID: c9e7b344-bed7-4cde-ad96-5dd3d7d4446c
OPTION_2: False Positive
OPTION_3_ID: 11dcdf16-5542-4b63-9d5b-2efb1cc017da
OPTION_3: True Negative
OPTION_4_ID: 444f5524-142d-4971-bd4b-68ecbd3ae459
OPTION_4: False Negative
CORRECT_OPTION: OPTION_2
EXPLANATION: A False Positive occurs when the model predicts HIGH (positive) but the transaction is not actually fraud, meaning the model got it wrong — a false alarm on a safe transaction.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Loading Models
CONCEPT: loading_finetuned_model
QUESTION_ID: bd3bf93a-76d2-45f6-b379-d50c600947cc
QUESTION_KEY: q06_cerr
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: The following code attempts to load a fine-tuned fraud detection model from HuggingFace Hub. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: loading_finetuned_model
CODE: from transformers import pipeline
repo_name = "YOUR_USERNAME/fraud-detector"
finetuned_model = pipeline("text-classification", model=repo_name, device="cuda")
print("Fine-tuned model loaded!")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: b0d7fd73-2b8b-4653-af94-5aa3e8c937ae
OPTION_1: The `device` argument should be `"gpu"` instead of `"cuda"`
OPTION_2_ID: 32baee06-308b-404f-9ff5-8d74e2d1b6fe
OPTION_2: The pipeline task should be `"text-generation"` instead of `"text-classification"`
OPTION_3_ID: 415505c6-6d04-43f5-9791-263b361f1a16
OPTION_3: The `repo_name` variable must be passed as a keyword argument using `model_name=repo_name`
OPTION_4_ID: c5855517-1995-4940-8824-76867c75c8aa
OPTION_4: `pipeline` must be imported from `peft` instead of `transformers`
CORRECT_OPTION: OPTION_2
EXPLANATION: The fine-tuned fraud detector is a text-generation model that produces HIGH or LOW labels as generated text, so the pipeline task must be `"text-generation"`, not `"text-classification"`.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Loading Models for Comparison
CONCEPT: loading_base_model
QUESTION_ID: 8c770cca-9049-4149-9b56-574f2f4f8402
QUESTION_KEY: q07_sb_two
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Review the two model-loading code blocks below. Which of the following statements about them is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_base_and_finetuned_loading
CODE: # Block A
finetuned_model = pipeline("text-generation", model="YOUR_USERNAME/fraud-detector", device="cuda")
# Block B
base_model = pipeline(
    "text-generation",
    model="Qwen/Qwen2.5-1.5B-Instruct",
    device="cuda"
)
CODE_LANGUAGE: python
OPTION_1_ID: 2cc185cd-1229-4bb6-903f-9d078a71b2bc
OPTION_1: Block A loads the fine-tuned model from a HuggingFace Hub repository containing the trained LoRA adapter, while Block B loads the original Qwen model without any adapter configuration.
OPTION_2_ID: fb16de44-f62b-4296-9e67-562eff34810a
OPTION_2: Block A loads the base Qwen model, and Block B loads the fine-tuned model — the model identifier in Block B points to the LoRA adapter stored on HuggingFace Hub.
OPTION_3_ID: 3b82cac0-746a-445a-8d9f-8f8699aa0a00
OPTION_3: Both blocks load the same underlying Qwen model; the difference is only in the device assignment, not in which weights are used.
OPTION_4_ID: 4fc5b5aa-8b2a-44c0-8b75-f212a492dac8
OPTION_4: Block A requires an additional `peft_config` argument to apply the LoRA adapter, because the HuggingFace Hub repository stores only raw adapter weights that cannot be loaded via `pipeline` alone.
CORRECT_OPTION: OPTION_1
EXPLANATION: Block A uses a user-specific HuggingFace Hub repository (`"YOUR_USERNAME/fraud-detector"`) that stores the LoRA adapter pushed after fine-tuning, so it loads the fraud-trained model. Block B uses `"Qwen/Qwen2.5-1.5B-Instruct"`, which is the original Qwen model identifier with no adapter attached — it loads the untrained base model directly. No extra `peft_config` argument is needed in Block A because the `pipeline` function resolves the adapter automatically from the Hub repository.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Loading and Preparing Test Data
CONCEPT: formatting_transaction_prompts
QUESTION_ID: fb04be72-f937-46d3-a01c-da8b386aa24f
QUESTION_KEY: q09_tf_false
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: The `create_prompt` function can use any arbitrary text format when wrapping transaction data, because the model will adapt its interpretation regardless of how the input is structured.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: formatting_transaction_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 489d6544-3455-4c87-9622-31fedf6a7a32
OPTION_1: True
OPTION_2_ID: 595b9bf4-2db9-419f-b9fc-2678732f7561
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: The prompt format used during evaluation must exactly match the format used during training — using a different format would confuse the model, since it was fine-tuned to expect that specific structure.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Running Predictions
CONCEPT: extracting_model_predictions
QUESTION_ID: d81675e8-7700-4d71-9553-8dc88b3f1a35
QUESTION_KEY: q10_clogic
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What does the conditional logic inside the following function accomplish?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: extracting_model_predictions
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
OPTION_1_ID: 70f9d86e-47aa-4529-9ff5-286878d143bd
OPTION_1: It scores the model's confidence level and returns HIGH only when confidence exceeds a threshold
OPTION_2_ID: 22d33c43-cf46-4330-a052-6e1e4954ecfe
OPTION_2: It searches the uppercased response text for the label HIGH or LOW and defaults to LOW when neither is found
OPTION_3_ID: 399345db-2735-4881-bc68-79e498b58c56
OPTION_3: It compares the raw model output against a predefined list of fraud keywords and returns the best match
OPTION_4_ID: d62edc17-e4fd-4583-af10-1dc2671f75f7
OPTION_4: It tokenizes the response and selects the highest-probability token as the final prediction label
CORRECT_OPTION: OPTION_2
EXPLANATION: The conditional checks whether the string "HIGH" or "LOW" appears in the uppercased generated text, returning the matched label or defaulting to "LOW" when the response is unclear.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Calculating and Interpreting Metrics
CONCEPT: using_scikit_learn_metrics
QUESTION_ID: 7a3c35d5-4124-40df-ae0c-7e576383f0cd
QUESTION_KEY: q11_cfix
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: The following code attempts to calculate precision for the fine-tuned model but produces an incorrect result. What is the minimal fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: using_scikit_learn_metrics
CODE: from sklearn.metrics import precision_score
ft_precision = precision_score(actual_labels, finetuned_predictions)
print(ft_precision)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: a12c6f54-19de-4f9b-80da-23afc1db0d7a
OPTION_1: Replace `precision_score` with `accuracy_score` since accuracy does not require a positive label
OPTION_2_ID: 78294201-5a88-41a2-9b01-4b3f5e734eb9
OPTION_2: Add `pos_label="HIGH"` as an argument to `precision_score`
OPTION_3_ID: d1d8b12f-5519-42aa-a47d-43d82c488d25
OPTION_3: Swap the order of arguments so `finetuned_predictions` is passed before `actual_labels`
OPTION_4_ID: cf7cc9d9-11ec-4cea-bbdd-b5a48ee3e9f3
OPTION_4: Import `precision_score` from `sklearn.model_selection` instead of `sklearn.metrics`
CORRECT_OPTION: OPTION_2
EXPLANATION: `precision_score` requires `pos_label="HIGH"` to identify which label is the positive class so it can correctly compute TP and FP for the fraud detection task.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Calculating and Interpreting Metrics
CONCEPT: comparing_model_performance
QUESTION_ID: 25b9da29-f987-45a3-832e-c9b8a837c67f
QUESTION_KEY: q12_multi
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which of the following statements correctly describe the purpose of running both the fine-tuned model and the base model on the same 100 test transactions?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: comparing_model_performance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f26c5973-a7ca-419d-a843-27a43a116781
OPTION_1: It allows direct comparison of accuracy, precision, recall, and F1 scores to determine whether fine-tuning improved performance
OPTION_2_ID: 8e16681d-40c4-4dce-8d45-2fa11a3979aa
OPTION_2: It causes the base model's weights to update incrementally during evaluation so its outputs gradually align with the fine-tuned model
OPTION_3_ID: 19c778c8-3363-4f83-8f17-188a25fcc377
OPTION_3: It provides a baseline showing how the original Qwen model performs on fraud detection without any task-specific training
OPTION_4_ID: 92b27d29-416a-456a-854b-10b77eba77e9
OPTION_4: It confirms that higher metrics on the fine-tuned model are attributable to the fine-tuning process rather than the model architecture alone
CORRECT_OPTION: OPTION_1, OPTION_3, OPTION_4
EXPLANATION: Running both models on the same test set enables metric comparison (OPTION_1), establishes an untrained baseline (OPTION_3), and isolates the effect of fine-tuning (OPTION_4); the base model's weights are never updated during evaluation — both models are used in inference mode only.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Classification Outcomes
CONCEPT: understanding_true_positives
QUESTION_ID: f06f0950-3cc6-4ecc-a933-5a8871afa549
QUESTION_KEY: q13_match
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Match each prediction scenario in **Column A** with the correct classification outcome in **Column B**.
| Column A | Column B |
|---|---|
| A. Model predicts HIGH and the transaction is genuine fraud | 1. False Negative |
| B. Model predicts LOW and the transaction is genuine fraud | 2. True Negative |
| C. Model predicts LOW and the transaction is legitimate | 3. True Positive |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_classification_outcome_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f4de741c-f007-4cf1-b340-2f7d0971a27e
OPTION_1: A → True Positive, B → False Negative, C → True Negative
OPTION_2_ID: 693788ef-f7b8-4fc6-aa8d-6e80002a074f
OPTION_2: A → False Negative, B → True Positive, C → True Negative
OPTION_3_ID: ddd455ce-ed35-4807-8603-75a578ef2de6
OPTION_3: A → True Positive, B → True Negative, C → False Negative
OPTION_4_ID: 1a4ef16e-555c-4376-bde1-bcbe5df0eb35
OPTION_4: A → True Negative, B → False Negative, C → True Positive
CORRECT_OPTION: OPTION_1
EXPLANATION: A True Positive is a correct HIGH prediction on real fraud; a False Negative is a missed fraud predicted as LOW; and a True Negative is a correct LOW prediction on a legitimate transaction — making Option 1 the correct mapping.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Understanding Classification Outcomes
CONCEPT: understanding_false_positives
QUESTION_ID: 29f7e296-14b6-4c0f-a964-868f4703f2f7
QUESTION_KEY: q14_cotf
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: The following code counts False Positives from a set of fraud detection predictions — cases where the model predicted HIGH risk but the actual label is LOW. The statement "this code correctly counts False Positives and prints 2" is True.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_false_positives
CODE: actual_labels = ["HIGH", "LOW", "HIGH", "LOW", "LOW"]
finetuned_predictions = ["HIGH", "HIGH", "LOW", "LOW", "HIGH"]
false_positives = sum(
    1 for actual, pred in zip(actual_labels, finetuned_predictions)
    if pred == "HIGH" and actual == "LOW"
)
print(false_positives)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: e344307f-7ea2-476b-8021-8e7e10c4b509
OPTION_1: True
OPTION_2_ID: f8b9b4f3-80c1-482b-9412-6a289d17ad55
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: A False Positive occurs when the model predicts HIGH (fraud) but the actual label is LOW (legitimate). Stepping through each pair — (HIGH, HIGH): pred is HIGH but actual is HIGH, not a FP; (LOW, HIGH): pred is HIGH and actual is LOW, FP count = 1; (HIGH, LOW): pred is LOW, skipped; (LOW, LOW): pred is LOW, skipped; (LOW, HIGH): pred is HIGH and actual is LOW, FP count = 2. The condition `pred == "HIGH" and actual == "LOW"` correctly captures both cases, so the code prints 2 and the statement is True.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Choosing the Right Evaluation Framework
CONCEPT: understanding_evaluation_frameworks
QUESTION_ID: 86a91a30-39af-4001-ad91-16a9b11b66a6
QUESTION_KEY: q15_none
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which evaluation tool is most appropriate for computing accuracy, precision, recall, and F1 on a fraud detection model that outputs binary `HIGH` or `LOW` labels?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: select_appropriate_classification_evaluation_tool
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f68b6cdc-cbff-4ebf-92ac-54c8db509b60
OPTION_1: BLEU score, because it measures prediction accuracy against reference outputs
OPTION_2_ID: b21f42ee-72f4-474f-b4e7-fe43a7a92345
OPTION_2: scikit-learn, because it provides classification metrics for binary label outputs
OPTION_3_ID: 88165a62-12a1-48ca-8cf7-47a8c79d861a
OPTION_3: RAGAS, because it evaluates the quality of model responses end-to-end
OPTION_4_ID: dcac6033-4a8f-4177-9dd0-eb949d28ea8a
OPTION_4: DeepEval with an LLM judge, because it can assess whether HIGH or LOW is correct
CORRECT_OPTION: OPTION_2
EXPLANATION: scikit-learn is the standard library for classification metrics — its `accuracy_score`, `precision_score`, `recall_score`, and `f1_score` functions directly accept binary label lists like `HIGH`/`LOW`, making it the correct tool for this task. BLEU and BERTScore target text generation, RAGAS is built for RAG pipelines, and DeepEval uses an LLM judge for open-ended outputs.
BLOOM_LEVEL: UNDERSTAND
-END-
