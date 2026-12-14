TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Understanding Classification
CONCEPT: understanding_classification_task
QUESTION_ID: a30421a8-d602-4bb4-b5d7-dc1b6850788c
QUESTION_KEY: fraud_eval_q1
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A fraud detection model outputs either HIGH or LOW for each transaction, and the correct label for every transaction is already known. Why is this task evaluated by counting correct predictions rather than by measuring word similarity or answer relevance?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_classification_task
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d5ffb975-385d-481e-8161-b748b408a26d
OPTION_1: The model generates a ranked list of risk scores that must be compared against a threshold
OPTION_2_ID: 0bcfc153-4046-47fa-8602-86d66471132b
OPTION_2: The model predicts a fixed category from a known set of labels, so predictions can be directly compared against ground-truth labels
OPTION_3_ID: 63fb30c7-4629-4e85-89f7-d81b6f85b891
OPTION_3: The model retrieves relevant transaction records before generating its output, requiring source-relevance checks
OPTION_4_ID: e4a7c9a3-c614-4dac-9726-46f5113ffe62
OPTION_4: The model produces free-form text explanations whose meaning must be assessed semantically
CORRECT_OPTION: OPTION_2
EXPLANATION: Classification tasks output a discrete label from a predefined set, and because the correct label is known for each transaction, every prediction can be directly compared to the ground truth — making a simple count of correct predictions the appropriate evaluation method.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Understanding Classification Outcomes
CONCEPT: identifying_classification_outcomes
QUESTION_ID: bfb12a96-281c-4f12-a6fd-f850c2b23856
QUESTION_KEY: fraud_eval_q2
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A fraud detection model predicts LOW risk for a transaction that turns out to be genuine fraud. Which outcome category does this prediction fall into, and what is the practical consequence?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_classification_outcomes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b9b23b67-e22a-4571-9341-4f993ebf4a81
OPTION_1: True Negative — the model correctly approved a safe transaction, so no action is needed
OPTION_2_ID: 404a5f82-385a-4f00-942b-95a1f68c0cde
OPTION_2: False Positive — the model raised an unnecessary alarm, wasting investigator time
OPTION_3_ID: 2a3476bf-f2c6-42d1-9f24-a968a5875b9b
OPTION_3: False Negative — the model missed real fraud, allowing a fraudulent transaction to go undetected
OPTION_4_ID: 3bb188d5-be1a-4236-9d12-908a1a39ac96
OPTION_4: True Positive — the model correctly identified a high-risk transaction for review
CORRECT_OPTION: OPTION_3
EXPLANATION: A False Negative occurs when the model predicts LOW (Negative) but the transaction is actually fraud, meaning the model got it wrong — and the practical consequence is that genuine fraud cases go undetected, leading to financial losses.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Key Definitions — True/False Positive/Negative
CONCEPT: defining_true_false_positive_negative
QUESTION_ID: a0524103-d098-4a01-b3ef-6d92af5db514
QUESTION_KEY: fraud_eval_q3
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: In the classification framework used for fraud detection, the terms "True/False" and "Positive/Negative" each carry a specific meaning. Which pairing correctly captures what both components indicate?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_true_false_positive_negative
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b2ab3ca4-c111-4bf2-9653-7a9dd5af6a40
OPTION_1: True/False indicates the severity of the fraud; Positive/Negative indicates whether the transaction was investigated
OPTION_2_ID: d0b9e0a2-054d-4d08-9628-f334c56b27a0
OPTION_2: True/False indicates whether the model's prediction was correct; Positive/Negative indicates whether the model predicted HIGH or LOW risk
OPTION_3_ID: 378b9f73-568a-49c9-95d9-8a3073699fc9
OPTION_3: True/False indicates the actual label of the transaction; Positive/Negative indicates whether the model agreed with the investigator
OPTION_4_ID: aed3c5a1-3a62-4130-9f1a-7d9d8cfc3621
OPTION_4: True/False indicates whether the transaction was real or synthetic; Positive/Negative indicates the confidence level of the prediction
CORRECT_OPTION: OPTION_2
EXPLANATION: "True" means the model got the prediction right and "False" means it got it wrong, while "Positive" means the model predicted HIGH risk and "Negative" means it predicted LOW risk — these two dimensions combine to define all four outcome categories.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Model Evaluation
SUB_TOPIC: Classification Metrics
CONCEPT: calculating_f1_score
QUESTION_ID: e2826813-2f47-491e-a40e-ad92fc83a36f
QUESTION_KEY: fraud_eval_q7
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A fraud detection model achieves a `precision` of 0.75 and a `recall` of 0.60. What is its `F1 Score`, and why is this metric more informative than accuracy alone?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: calculate_and_interpret_f1_score
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8dfdab89-ba7d-4ef9-ae7c-855ec2d10e29
OPTION_1: 0.667 — balances catching frauds and avoiding false alarms in one number, which accuracy alone cannot capture
OPTION_2_ID: 02dbdd95-e6c8-4cf6-be40-6fd84e193e78
OPTION_2: 0.675 — arithmetically averages precision and recall, giving equal weight to false alarms and missed frauds
OPTION_3_ID: fbff0583-91e6-404c-98b4-ae94bf63683f
OPTION_3: 0.667 — measures the percentage of all predictions that were correct across both HIGH and LOW risk categories
OPTION_4_ID: b53104d4-ab38-487c-8e71-0e346bff67d9
OPTION_4: 0.675 — penalises models that perform well on safe transactions but poorly on fraudulent ones specifically
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct: F1 Score = 2 × (0.75 × 0.60) / (0.75 + 0.60) = 0.90 / 1.35 ≈ 0.667; the F1 formula is a harmonic mean, not an arithmetic average, so 0.675 is wrong; F1 specifically balances precision and recall in a single number, capturing what accuracy misses when both false alarms and missed frauds carry real costs.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Base Model vs Fine-Tuned Model Comparison
CONCEPT: comparing_base_vs_finetuned
QUESTION_ID: ff52c9d4-ba7e-4edc-8829-7df6ea4ca5c6
QUESTION_KEY: fraud_eval_q8
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Both the base Qwen model and the fine-tuned model are run on the same 100 transactions, and their accuracy, precision, recall, and F1 scores are compared. What conclusion can be drawn if the fine-tuned model consistently outperforms the base model across all four metrics?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: comparing_base_vs_finetuned
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ef36fbc1-4bf5-4965-9aaf-c5c4bc582561
OPTION_1: The base model is undertrained and should be replaced with a larger architecture before any further evaluation
OPTION_2_ID: ffac8294-fcd0-4c1b-8d60-05a02f24ce57
OPTION_2: The fine-tuning process on the fraud dataset improved the model's ability to classify transactions correctly
OPTION_3_ID: c0b103b2-d15c-480c-a0db-5ffdca533aac
OPTION_3: The 100-transaction test set is too small to draw any meaningful conclusion about either model's performance
OPTION_4_ID: dc3b48bd-af91-49ee-b0db-65372369cbb4
OPTION_4: The LoRA adapters have overwritten the base model's general language capabilities, making it unsuitable for other tasks
CORRECT_OPTION: OPTION_2
EXPLANATION: Running both models on the same 100 transactions and comparing their TP/TN/FP/FN-derived metrics is the defined method for determining whether training helped; consistently better metrics on the fine-tuned model confirm that the fine-tuning process improved the model's fraud classification performance.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Understanding Classification
CONCEPT: understanding_classification_task
QUESTION_ID: e2206e8a-a7f5-44d2-9490-ecb404b256b4
QUESTION_KEY: fraud_eval_q1_v2
BASE_QUESTION_KEYS: fraud_eval_q1
QUESTION_TEXT: What makes fraud detection a classification task rather than a text-generation task?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_classification_task
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9441245c-3aa8-4615-bc50-84d6a9f3f012
OPTION_1: The model selects one label from a fixed set of categories for each transaction
OPTION_2_ID: d148ebde-b0e5-498e-a9b9-b514b6a7eefe
OPTION_2: The model generates a detailed narrative explanation for each transaction
OPTION_3_ID: 83f9d9bd-03fb-44cb-8b04-50b87f98090d
OPTION_3: The model retrieves similar past transactions before producing its output
OPTION_4_ID: fa5d18b6-49bb-4d44-af40-61215362210c
OPTION_4: The model ranks all transactions by risk score on a continuous scale
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because classification means predicting a discrete category from a predefined set — in this case HIGH or LOW — rather than generating free-form text, retrieving records, or producing continuous scores.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Classification Task Definition
CONCEPT: Understanding Classification in Fraud Detection
QUESTION_ID: 031ec175-e8b4-4a12-a05c-3284be8f03ef
QUESTION_KEY: fraud_eval_q1_fill
BASE_QUESTION_KEYS: fraud_eval_q1
QUESTION_TEXT: A fraud detection model outputs HIGH or LOW for each transaction, and the correct label for every transaction is already known. Which property of this setup makes it possible to evaluate the model simply by counting correct predictions?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain why fraud detection is treated as a classification task and how that determines the evaluation method
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f12fb59d-f181-4ae4-9c8a-ded53c3a0ae3
OPTION_1: Each prediction is a fixed label that can be directly compared to a known ground-truth label
OPTION_2_ID: 03656c0e-e86d-42f4-9146-808d70bb724b
OPTION_2: The model generates a confidence score that must be compared against a decision threshold
OPTION_3_ID: 2353af1c-b9be-4f7f-abf4-77751e472523
OPTION_3: The output is a ranked list of transactions ordered by estimated risk level
OPTION_4_ID: 4a05412c-cfa7-449d-8684-8a777ceb3266
OPTION_4: The model produces a text explanation whose meaning must be assessed for correctness
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Because the model outputs one of two fixed labels (HIGH or LOW) and the correct label is already known for every transaction, each prediction can be directly matched against its ground truth — making evaluation as straightforward as counting how many predictions were right. The other options describe ranking, scoring, or text-generation setups that require different evaluation methods.
BLOOM_LEVEL: Understanding
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Understanding Classification
CONCEPT: understanding_classification_task
QUESTION_ID: 94697c92-2942-4c90-8432-b2fa46cdb808
QUESTION_KEY: fraud_eval_q1_tf_true
BASE_QUESTION_KEYS: fraud_eval_q1
QUESTION_TEXT: A fraud detection model that outputs only HIGH or LOW can be evaluated by directly comparing each prediction to the known correct label for that transaction.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_classification_task
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b7587327-43a8-44b9-9baa-3ba6eb64f7f7
OPTION_1: True
OPTION_2_ID: ede2c7e7-4248-4f34-adc6-c4434ce985c6
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. Because the model outputs a fixed label (HIGH or LOW) and the correct label is known for every transaction, each prediction can be directly compared to the ground truth, making direct comparison the appropriate evaluation method.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Understanding Classification
CONCEPT: understanding_classification_task
QUESTION_ID: 76191561-e08c-49f1-89e3-31a7f64112ab
QUESTION_KEY: fraud_eval_q1_tf_false
BASE_QUESTION_KEYS: fraud_eval_q1
QUESTION_TEXT: A fraud detection model that outputs HIGH or LOW should be evaluated using word-similarity measures, just like a chatbot or Q&A system.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_classification_task
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d8cd7f0d-eb68-407b-8141-a8efa02f1cc2
OPTION_1: True
OPTION_2_ID: b6728a55-c7fa-4c7e-b9fd-1e2d224e61b1
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. Word-similarity measures are appropriate for chatbots and Q&A systems that produce paragraphs of text. A fraud detector outputs a fixed label (HIGH or LOW), so the correct evaluation method is counting correct predictions against known ground-truth labels.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Understanding Classification
CONCEPT: understanding_classification_task
QUESTION_ID: c382e8eb-d263-4e45-9714-43bea91e514e
QUESTION_KEY: fraud_eval_q1_sb_two
BASE_QUESTION_KEYS: fraud_eval_q1
QUESTION_TEXT: **Statement I:** In a classification task, the model predicts a category from a predefined set of labels, allowing predictions to be compared directly against known correct answers.\n\n**Statement II:** A RAG system that retrieves transaction records and generates an answer is evaluated the same way as a fraud detector that outputs HIGH or LOW.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_classification_task
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 261acd55-a174-4971-b653-f27fc7f5c6e0
OPTION_1: Only Statement I
OPTION_2_ID: da1c9376-8329-48c3-b9a9-a7373c27d8b3
OPTION_2: Only Statement II
OPTION_3_ID: 8731ab2b-fdeb-4ce0-ad2b-d164eaf41746
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 97bad346-2a99-4655-8d6d-07d24eb5d9a2
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I accurately describes classification — predicting a discrete label from a known set and comparing against ground truth. Statement II is false because a RAG system requires checking answer accuracy and source relevance, which is a different evaluation method from simply counting correct label predictions.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Classification Task Definition
CONCEPT: Understanding Classification in Fraud Detection
QUESTION_ID: 6aded38b-192a-4ace-9b1d-d5300286be67
QUESTION_KEY: fraud_eval_q1_multi
BASE_QUESTION_KEYS: fraud_eval_q1
QUESTION_TEXT: A new team member asks why the fraud detector is evaluated by counting correct predictions rather than by semantic scoring or source-relevance checks. Which of the following statements correctly explain this choice? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain why fraud detection is treated as a classification task and how that determines the evaluation method
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 408cc88c-1390-4bf3-9fe7-ec97c7743e6a
OPTION_1: The model outputs one of two fixed labels — HIGH or LOW — for every transaction
OPTION_2_ID: 99cc7db3-c72f-4f3f-bc7d-c8248f1dd98f
OPTION_2: The correct label for each transaction is already known before evaluation begins
OPTION_3_ID: 3d19315c-f730-4892-bb44-fa9f745dfa7d
OPTION_3: Counting correct label matches is sufficient because no free-form text is generated
OPTION_4_ID: b646ebf3-bd72-45fa-a96e-7e56fc8f083f
OPTION_4: Semantic scoring is needed whenever a model produces any kind of numeric output
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are correct. The fraud detector outputs a discrete label from a fixed set (HIGH or LOW), the ground-truth label is pre-known for every transaction, and because no free-form text is generated, evaluation reduces to counting how many predicted labels match the correct ones. OPTION_4 is incorrect — semantic scoring applies to text outputs, not to numeric or label outputs, and the fraud detector does not produce free-form text.
BLOOM_LEVEL: Understanding
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Understanding Classification
CONCEPT: understanding_classification_task
QUESTION_ID: 36618b5f-38f4-44af-ac40-c9925f0a39ab
QUESTION_KEY: fraud_eval_q1_all
BASE_QUESTION_KEYS: fraud_eval_q1
QUESTION_TEXT: Which of the following are true of the fraud detection model's classification approach?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_classification_task
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bc03d073-0700-4293-830f-0d7e65867a2c
OPTION_1: The model predicts a discrete label (HIGH or LOW) from a fixed set of categories
OPTION_2_ID: 00e5c9b1-feaa-452e-a7a4-f970bd999354
OPTION_2: The correct label is known for every transaction, enabling direct comparison
OPTION_3_ID: 9fd42f16-4cda-4e9e-a06c-e4753aa7b540
OPTION_3: Evaluation counts how many predictions match the known ground-truth labels
OPTION_4_ID: a618ef1d-f43d-44d4-b548-f7086f5757f7
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. The fraud detector predicts a discrete label from a fixed set, the correct label is known for every transaction, and evaluation is performed by counting correct predictions against ground-truth labels — all three statements are accurate.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Classification Task Definition
CONCEPT: Understanding Classification in Fraud Detection
QUESTION_ID: df09707b-480c-40b1-b003-74f74b9f717c
QUESTION_KEY: fraud_eval_q1_none
BASE_QUESTION_KEYS: fraud_eval_q1
QUESTION_TEXT: A fraud detection model flags transaction T as HIGH risk, but T is actually a legitimate purchase. A colleague says this outcome still counts as a "correct prediction" because the model produced a definite label. Which of the following correctly identifies the flaw in that reasoning?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain why fraud detection is treated as a classification task and how that determines the evaluation method
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 01bd70e0-4c46-4190-aaa5-f4f5da944d50
OPTION_1: Producing a definite label does not make a prediction correct — correctness requires the label to match the known ground truth
OPTION_2_ID: d7bbb704-d104-44fe-a102-b0d20364e4e3
OPTION_2: HIGH-risk predictions are always treated as correct because they trigger a safety review
OPTION_3_ID: 49e28b8c-4cf9-4f60-9fd8-c7f506202563
OPTION_3: The prediction can only be evaluated after semantic analysis of the transaction description
OPTION_4_ID: 689c59a7-9ccc-4b1e-a597-5a568bc6f5d5
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. In classification, a prediction is correct only when the predicted label matches the known ground-truth label. Flagging a legitimate transaction as HIGH is a False Positive — the model produced a definite label but got it wrong. OPTION_2 is incorrect because triggering a review does not determine correctness. OPTION_3 is incorrect because the fraud detector outputs a fixed label, not free-form text requiring semantic analysis.
BLOOM_LEVEL: Application
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Classification Task Definition
CONCEPT: Matching Task Types to Evaluation Methods
QUESTION_ID: d69545b9-8278-4af6-80d7-14af78221111
QUESTION_KEY: fraud_eval_q1_match
BASE_QUESTION_KEYS: fraud_eval_q1
QUESTION_TEXT: Three AI systems are described below. For each system, a data scientist must choose the right evaluation approach. Which assignment of evaluation approach to system is correct?\n\n**System P:** A fraud detector that outputs HIGH or LOW for each transaction, with correct labels already known\n**System Q:** A customer-service chatbot that writes multi-sentence replies to user questions\n**System R:** A document assistant that retrieves source passages and generates answers from them\n\nWhich option correctly pairs each system with its evaluation approach?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain why fraud detection is treated as a classification task and how that determines the evaluation method
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: befac187-d5b2-47e6-b138-1b13bf65036d
OPTION_1: P → count correct label predictions; Q → compare word similarity or meaning; R → check answer accuracy and source relevance
OPTION_2_ID: 0987749f-0b11-474e-8baa-9ec34ce1d7b2
OPTION_2: P → check answer accuracy and source relevance; Q → count correct label predictions; R → compare word similarity or meaning
OPTION_3_ID: 29429005-47d0-4adf-b7d4-00de293e23ee
OPTION_3: P → compare word similarity or meaning; Q → check answer accuracy and source relevance; R → count correct label predictions
OPTION_4_ID: a466d084-1a67-4395-8fc3-2d50add1fdac
OPTION_4: P → count correct label predictions; Q → check answer accuracy and source relevance; R → compare word similarity or meaning
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. System P outputs a fixed label and has known ground truth, so evaluation is done by counting correct predictions. System Q generates free-form text replies, so evaluation compares word similarity or meaning. System R retrieves source documents and generates answers, so evaluation checks both answer accuracy and source relevance. OPTION_4 swaps Q and R, and OPTION_2 and OPTION_3 misassign P entirely.
BLOOM_LEVEL: Application
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Understanding Classification Outcomes
CONCEPT: identifying_classification_outcomes
QUESTION_ID: afe91872-3526-431c-8f8c-27ff84db2b27
QUESTION_KEY: fraud_eval_q2_v2
BASE_QUESTION_KEYS: fraud_eval_q2
QUESTION_TEXT: A fraud detection model predicts HIGH risk for a transaction that is actually legitimate. Which outcome category does this prediction fall into?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_classification_outcomes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d940c452-3119-462d-95e3-675d2517954a
OPTION_1: True Positive — the model correctly identified a fraudulent transaction
OPTION_2_ID: 0463e31a-1c55-4b44-9adc-6f84625d10f0
OPTION_2: False Negative — the model missed a real fraud and approved it
OPTION_3_ID: 2fe836c9-d2d3-4b7c-9d66-06f79732496f
OPTION_3: False Positive — the model flagged a safe transaction as high risk
OPTION_4_ID: c58c65c0-0bd3-42a8-8513-9d51b16ccdd0
OPTION_4: True Negative — the model correctly approved a legitimate transaction
CORRECT_OPTION: OPTION_3
EXPLANATION: False Positive occurs when the model predicts HIGH (Positive) but the transaction is actually legitimate, meaning the model got it wrong by raising an unnecessary alarm on a safe transaction.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Understanding Classification Outcomes
CONCEPT: identifying_classification_outcomes
QUESTION_ID: 1bed7dd3-47ee-4e2f-990d-0fbe6c210c39
QUESTION_KEY: fraud_eval_q2_fill
BASE_QUESTION_KEYS: fraud_eval_q2
QUESTION_TEXT: When a fraud detection model predicts LOW risk for a transaction that is actually fraudulent, this outcome is classified as a \_\_\_\_\_\_\_, meaning genuine fraud goes undetected.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_classification_outcomes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 09a1982a-d8e8-472a-812d-992a206593b0
OPTION_1: False Negative
OPTION_2_ID: 7e0854f7-6c33-44be-9695-bc8674a140bf
OPTION_2: True Negative
OPTION_3_ID: 11bc04e6-8c0e-4262-8253-16faf28b69cb
OPTION_3: False Positive
OPTION_4_ID: 20f7b021-1731-4eda-b80b-77dc95bf48de
OPTION_4: True Positive
CORRECT_OPTION: OPTION_1
EXPLANATION: False Negative is the correct term — the model predicted LOW (Negative) but was wrong (False), because the transaction was actually fraud. This means real fraud cases go undetected.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Understanding Classification Outcomes
CONCEPT: identifying_classification_outcomes
QUESTION_ID: e1ced970-0b62-405b-8214-67671656be05
QUESTION_KEY: fraud_eval_q2_tf_true
BASE_QUESTION_KEYS: fraud_eval_q2
QUESTION_TEXT: A True Negative occurs when a fraud detection model predicts LOW risk and the transaction is genuinely legitimate, meaning the model correctly approved a safe transaction.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_classification_outcomes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9f23bb38-4ed6-4faa-8aea-b6686ff68bb5
OPTION_1: True
OPTION_2_ID: d5baa4dc-89cd-4ec0-b6aa-e78b9d884d30
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true. A True Negative is defined as the model predicting LOW (Negative) and being correct (True) — the transaction is not fraud, so the model correctly approved a safe transaction.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Understanding Classification Outcomes
CONCEPT: identifying_classification_outcomes
QUESTION_ID: c982b7e7-d295-4813-8980-76351b71e89f
QUESTION_KEY: fraud_eval_q2_tf_false
BASE_QUESTION_KEYS: fraud_eval_q2
QUESTION_TEXT: A False Positive in fraud detection means the model predicted LOW risk for a transaction that turned out to be genuine fraud.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_classification_outcomes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b26bce3f-525b-4df9-a4d0-b6880065b77b
OPTION_1: True
OPTION_2_ID: 4774e046-123e-4d0f-907a-1a98b9096dd1
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. A False Positive occurs when the model predicts HIGH (Positive) but the transaction is actually legitimate — not fraud. The scenario described (predicting LOW for actual fraud) is a False Negative, not a False Positive.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Understanding Classification Outcomes
CONCEPT: identifying_classification_outcomes
QUESTION_ID: d81cb90e-eee7-453b-901f-19af094deca3
QUESTION_KEY: fraud_eval_q2_sb_two
BASE_QUESTION_KEYS: fraud_eval_q2
QUESTION_TEXT: **Statement I:** A False Negative occurs when the model predicts LOW risk but the transaction is actually fraudulent, allowing fraud to go undetected.\n\n**Statement II:** A False Positive occurs when the model predicts LOW risk and the transaction is genuinely safe, meaning the model correctly approved it.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_classification_outcomes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: de97c18d-68e5-4b49-948a-0f3ec253d8d2
OPTION_1: Only Statement I
OPTION_2_ID: 038cd1a3-675e-4d93-ad7b-105ffaa4f80f
OPTION_2: Only Statement II
OPTION_3_ID: d663eee1-d4db-40cd-a019-e4e0114c6cf9
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 2b3652a3-d7b0-4e0c-89c2-66266062fb7b
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct. A False Negative is when the model predicts LOW but the transaction is actually fraud — the model got it wrong. Statement II is incorrect because a LOW prediction on a safe transaction is a True Negative, not a False Positive; a False Positive involves a HIGH prediction on a safe transaction.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Understanding Classification Outcomes
CONCEPT: identifying_classification_outcomes
QUESTION_ID: ae04a3d6-ea8a-45c6-9393-94b6f97a3fa8
QUESTION_KEY: fraud_eval_q2_multi
BASE_QUESTION_KEYS: fraud_eval_q2
QUESTION_TEXT: Which of the following statements correctly describe classification outcomes in a fraud detection model? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_classification_outcomes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5796fab8-c134-4aee-9f33-b8658f5e65be
OPTION_1: A False Negative means the model predicted LOW but the transaction was actual fraud
OPTION_2_ID: 605566bd-2528-4693-be4b-b0f2985f0cb3
OPTION_2: A True Positive means the model predicted HIGH and the transaction was real fraud
OPTION_3_ID: ec022dd9-5f3c-4b9e-871a-f387741ebd3f
OPTION_3: A False Positive means the model predicted LOW and the transaction was legitimate
OPTION_4_ID: 7844438f-d189-42f6-a5cd-01f93d97ecfe
OPTION_4: A True Negative means the model predicted HIGH and the transaction was legitimate
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: Option 1 is correct — False Negative is a LOW prediction on actual fraud (model wrong, predicted Negative). Option 2 is correct — True Positive is a HIGH prediction on actual fraud (model right, predicted Positive). Option 3 is incorrect because a LOW prediction on a legitimate transaction is a True Negative. Option 4 is incorrect because a HIGH prediction on a legitimate transaction is a False Positive.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Classification Outcomes
CONCEPT: Understanding True/False and Positive/Negative Terminology
QUESTION_ID: c03042fa-b7a4-4aa6-ad55-8b449ac0407c
QUESTION_KEY: fraud_eval_q2_all
BASE_QUESTION_KEYS: fraud_eval_q2
QUESTION_TEXT: In the classification outcome framework for fraud detection, which of the following correctly describe what the "True" component of a label (e.g., True Positive or True Negative) tells you about a prediction?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Interpret the four classification outcomes and explain what True, False, Positive, and Negative each signify
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fab939bc-29b4-4ea1-b54a-c79ec82a21aa
OPTION_1: The model's predicted label matched the actual label for that transaction
OPTION_2_ID: 56626b71-152a-48ed-8ad5-ca13c6ee7332
OPTION_2: The model predicted HIGH risk and the transaction was confirmed as fraud
OPTION_3_ID: 4e426d0f-64d1-4652-aa9f-fedd0b5c37ed
OPTION_3: The model predicted LOW risk and the transaction was confirmed as legitimate
OPTION_4_ID: 9f50b07d-ecbb-4b9c-9585-cf5e7af6f608
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. "True" in the classification framework means only that the model's prediction matched reality — it says nothing about which label was predicted. OPTION_2 describes a True Positive specifically (not the general meaning of "True"), and OPTION_3 describes a True Negative specifically. Because OPTION_2 and OPTION_3 each describe only one specific outcome rather than the general meaning of "True," OPTION_4 is incorrect.
BLOOM_LEVEL: Understanding
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Classification Outcomes
CONCEPT: Identifying False Negatives
QUESTION_ID: b7559191-8f99-4822-9536-325642ad3e73
QUESTION_KEY: fraud_eval_q2_none
BASE_QUESTION_KEYS: fraud_eval_q2
QUESTION_TEXT: A fraud detection model reviews transaction T and outputs LOW risk. Transaction T later turns out to be genuine fraud. Which classification outcome does this represent, and why?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Interpret the four classification outcomes and explain what True, False, Positive, and Negative each signify
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 23b6058c-bf6d-44f5-b10c-a0f362352403
OPTION_1: False Negative — the model predicted LOW (Negative) but was wrong because T was fraud (False)
OPTION_2_ID: e0508164-7023-4768-bb99-ad4b6624bb33
OPTION_2: True Negative — the model predicted LOW (Negative) and that prediction was confirmed correct
OPTION_3_ID: 0c84d87b-779d-4e39-a934-58c34970ad77
OPTION_3: False Positive — the model raised an alarm (Positive) that turned out to be incorrect (False)
OPTION_4_ID: b16b72e1-148c-48c3-81c2-368783b647c4
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. "Negative" means the model predicted LOW risk, and "False" means that prediction was wrong — the transaction was actually fraud. This combination defines a False Negative: a missed fraud case. OPTION_2 is wrong because the prediction did not match reality. OPTION_3 is wrong because the model predicted LOW, not HIGH, so no alarm was raised.
BLOOM_LEVEL: Application
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Classification Outcomes
CONCEPT: Applying Classification Outcome Definitions
QUESTION_ID: 36cebcb3-855f-4f5f-9704-52413796c270
QUESTION_KEY: fraud_eval_q2_match
BASE_QUESTION_KEYS: fraud_eval_q2
QUESTION_TEXT: Four transactions were processed by the fraud detection model. Each row below describes one transaction's predicted label and its actual status. Which option correctly identifies the classification outcome for every transaction?\n\n| Transaction | Model Predicted | Actual Status |\n|---|---|---|\n| W | HIGH | Fraud |\n| X | HIGH | Legitimate |\n| Y | LOW | Fraud |\n| Z | LOW | Legitimate |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Interpret the four classification outcomes and explain what True, False, Positive, and Negative each signify
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d8a84bae-1c9a-4d43-a5b6-cf0f413221d2
OPTION_1: W = True Positive, X = False Positive, Y = False Negative, Z = True Negative
OPTION_2_ID: 63d7f0a0-95bc-4e3d-a630-9bccaa0cf369
OPTION_2: W = True Positive, X = False Negative, Y = False Positive, Z = True Negative
OPTION_3_ID: 7ff51952-88a6-49f4-9be9-150a2becc13c
OPTION_3: W = False Negative, X = True Positive, Y = True Negative, Z = False Positive
OPTION_4_ID: b480cb99-8470-4541-b6f4-0c1389c2fcc0
OPTION_4: W = True Negative, X = False Positive, Y = True Positive, Z = False Negative
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. W predicted HIGH on actual fraud — the prediction was correct and positive, so True Positive. X predicted HIGH on a legitimate transaction — the prediction was wrong and positive, so False Positive. Y predicted LOW on actual fraud — the prediction was wrong and negative, so False Negative. Z predicted LOW on a legitimate transaction — the prediction was correct and negative, so True Negative. All other options misclassify at least one transaction.
BLOOM_LEVEL: Application
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Key Definitions — True/False Positive/Negative
CONCEPT: defining_true_false_positive_negative
QUESTION_ID: cb57c11e-35a9-4824-8784-9959e7054b1b
QUESTION_KEY: fraud_eval_q3_v2
BASE_QUESTION_KEYS: fraud_eval_q3
QUESTION_TEXT: A fraud detection model predicts HIGH risk for a transaction that is actually legitimate. Using the classification framework, what is this outcome called and why?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_true_false_positive_negative
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6f8ac88c-f0f4-4260-ad68-877862f0e8d5
OPTION_1: False Positive — the model predicted HIGH (Positive) but was wrong (False)
OPTION_2_ID: 843ceea8-78b2-40f3-a2d0-f47ec1625cc8
OPTION_2: True Negative — the model predicted LOW (Negative) and was correct (True)
OPTION_3_ID: 78579162-8d66-44d3-9cfb-07ac43653248
OPTION_3: False Negative — the model predicted LOW (Negative) but was wrong (False)
OPTION_4_ID: ee5d0e80-acfa-4387-8a67-a80fc2f909d7
OPTION_4: True Positive — the model predicted HIGH (Positive) and was correct (True)
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct. "Positive" means the model predicted HIGH risk, and "False" means the prediction was wrong — the transaction was actually legitimate. This combination defines a False Positive, which represents a false alarm where a safe transaction is incorrectly flagged.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Classification Outcomes
CONCEPT: Understanding Positive and Negative in Classification Labels
QUESTION_ID: 030946d8-e7a3-4047-8a44-1c766d2e721d
QUESTION_KEY: fraud_eval_q3_fill
BASE_QUESTION_KEYS: fraud_eval_q3
QUESTION_TEXT: A fraud detection model labels transaction T as LOW risk. A colleague argues this means the model is uncertain. Which option correctly explains what LOW risk actually signifies in the classification framework, and why the colleague is wrong?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Distinguish what the Positive and Negative components of classification labels signify independently of correctness
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 81611e6e-f286-469d-b47e-b0fbdbc1496c
OPTION_1: LOW is the model's definite Negative prediction — it means the model classified T as not fraudulent, not that it was uncertain
OPTION_2_ID: 763764de-168a-4d6a-9a5e-a4798140593d
OPTION_2: LOW means the model assigned a probability below 0.5, indicating borderline confidence in the fraud label
OPTION_3_ID: 4e68bd53-d1c6-431b-b810-4205e62b49e9
OPTION_3: LOW is shorthand for a soft prediction that must be confirmed by a threshold before becoming a final label
OPTION_4_ID: f7ddb74d-9e79-4fe3-966a-05b0d4ea7088
OPTION_4: LOW indicates the model skipped T because the transaction pattern was outside its training distribution
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. In the classification framework, LOW is the model's definite Negative prediction — it means the model classified the transaction as not fraudulent. There is no uncertainty or probability threshold involved; the model outputs one of two fixed labels. OPTION_2 incorrectly introduces probability thresholds not present in this framework. OPTION_3 incorrectly describes a soft-prediction pipeline. OPTION_4 incorrectly suggests the model abstains from labeling, which does not occur in this binary classification setup.
BLOOM_LEVEL: Understanding
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Key Definitions — True/False Positive/Negative
CONCEPT: defining_true_false_positive_negative
QUESTION_ID: c7f20937-ffc0-46f4-9dd0-1143cc189d46
QUESTION_KEY: fraud_eval_q3_tf_true
BASE_QUESTION_KEYS: fraud_eval_q3
QUESTION_TEXT: In the fraud detection classification framework, the "True" or "False" component of an outcome label refers exclusively to whether the model's prediction was correct, not to any property of the transaction itself.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_true_false_positive_negative
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fed7af30-ae35-4036-ae42-ea39e321cef2
OPTION_1: True
OPTION_2_ID: 15bc18de-3b07-4d8f-9519-44d9023d954f
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true. "True" means the model got the prediction right and "False" means it got it wrong — these terms describe the model's accuracy on a given prediction, not any characteristic of the transaction such as its value, type, or actual fraud status.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Key Definitions — True/False Positive/Negative
CONCEPT: defining_true_false_positive_negative
QUESTION_ID: 7d75f624-4f14-49a4-9d19-8caee66bc67e
QUESTION_KEY: fraud_eval_q3_tf_false
BASE_QUESTION_KEYS: fraud_eval_q3
QUESTION_TEXT: A "False Negative" in the fraud detection classification framework means the model correctly predicted that a transaction was low risk and the transaction was indeed legitimate.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_true_false_positive_negative
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fbcecaa8-7f86-4a3c-a7c8-b6966fdac90d
OPTION_1: True
OPTION_2_ID: 1fd327d1-4f3d-45e1-b045-524de69be1d6
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. A False Negative means the model predicted LOW risk (Negative) but was wrong (False) — the transaction was actually fraudulent. The described scenario, where the model correctly approves a legitimate transaction, is a True Negative, not a False Negative.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Key Definitions — True/False Positive/Negative
CONCEPT: defining_true_false_positive_negative
QUESTION_ID: 9b264999-30db-42f6-bf98-22c804943dc8
QUESTION_KEY: fraud_eval_q3_sb_two
BASE_QUESTION_KEYS: fraud_eval_q3
QUESTION_TEXT: Consider the following statements about the classification outcome labels used in fraud detection:\n\n**Statement I:** The "Positive" component in True Positive and False Positive means the model predicted HIGH risk for the transaction.\n\n**Statement II:** The "True" component in True Positive and True Negative means the transaction was confirmed as genuine (non-fraudulent) by investigators.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_true_false_positive_negative
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0c97f965-5030-4bb0-906e-322fdd8eb6d0
OPTION_1: Only Statement I
OPTION_2_ID: 9b280737-8664-4bab-8750-88978b54c72f
OPTION_2: Only Statement II
OPTION_3_ID: 43637e8e-e375-4dc7-a3e2-d76d156cb5fe
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: a8219c4f-0190-416e-8bf0-709f27b22dbd
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct. "Positive" means the model predicted HIGH risk, which accurately describes both True Positive and False Positive outcomes. Statement II is incorrect because "True" means the model's prediction was correct — it has nothing to do with whether the transaction was confirmed as non-fraudulent.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Key Definitions — True/False Positive/Negative
CONCEPT: defining_true_false_positive_negative
QUESTION_ID: 3c165099-13f7-4366-b811-109d32487cd7
QUESTION_KEY: fraud_eval_q3_multi
BASE_QUESTION_KEYS: fraud_eval_q3
QUESTION_TEXT: Which of the following statements correctly describe how the classification outcome labels are defined in the fraud detection framework? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_true_false_positive_negative
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8331f2d2-ae0d-473d-b26b-9727f2043eec
OPTION_1: "Positive" means the model predicted HIGH risk for the transaction
OPTION_2_ID: e9c64be5-e1d2-40d4-981c-69c6d7dbf484
OPTION_2: "False" means the model's prediction did not match the actual outcome
OPTION_3_ID: 3f82a0c8-1526-4f00-84b2-f4e6b2473dcf
OPTION_3: "Negative" means the transaction was confirmed as non-fraudulent
OPTION_4_ID: 930913a1-bbff-4342-bfd7-4fa2ad0eace4
OPTION_4: "True" means the model's prediction matched the actual outcome
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: Options 1, 2, and 4 are correct. "Positive" means the model predicted HIGH risk; "False" means the model got the prediction wrong (it did not match reality); and "True" means the model got the prediction right (it matched reality). Option 3 is incorrect — "Negative" refers to the model predicting LOW risk, not to the actual status of the transaction.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Key Definitions — True/False Positive/Negative
CONCEPT: defining_true_false_positive_negative
QUESTION_ID: dc1d2d73-6311-4325-bfcf-8ac971d261f5
QUESTION_KEY: fraud_eval_q3_all
BASE_QUESTION_KEYS: fraud_eval_q3
QUESTION_TEXT: Which of the following statements about the classification outcome labels in the fraud detection framework are correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_true_false_positive_negative
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 13f2b15b-dfbe-41a9-970b-7091e7e1437f
OPTION_1: A True Positive means the model predicted HIGH and the transaction was actually fraud
OPTION_2_ID: 87dc4974-fed3-434d-a5a4-1d406016683e
OPTION_2: A False Negative means the model predicted LOW but the transaction was actually fraud
OPTION_3_ID: 67c916b2-bfbd-4c57-b3c0-baed7f3db55f
OPTION_3: A True Negative means the model predicted LOW and the transaction was actually safe
OPTION_4_ID: f6ef580c-0b19-4e3f-858e-c4db111f8c92
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct. A True Positive is a correctly flagged fraud (HIGH prediction, actual fraud); a False Negative is a missed fraud (LOW prediction, actual fraud); and a True Negative is a correctly approved safe transaction (LOW prediction, actually safe). All three definitions align precisely with the classification framework described.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Key Definitions — True/False Positive/Negative
CONCEPT: defining_true_false_positive_negative
QUESTION_ID: 3a597665-6f2c-4285-ab4c-df316bd348c3
QUESTION_KEY: fraud_eval_q3_none
BASE_QUESTION_KEYS: fraud_eval_q3
QUESTION_TEXT: Which of the following correctly defines a component of the classification outcome labels used in the fraud detection framework?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_true_false_positive_negative
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 20ccd1eb-6ece-4328-a019-7a89ceef4051
OPTION_1: "True" means the transaction amount exceeded the fraud threshold
OPTION_2_ID: faa9ae62-20cb-4265-bdaa-140a38334fa5
OPTION_2: "Positive" means the model's prediction matched the investigator's review
OPTION_3_ID: deffd294-3ee4-4499-b108-b8f57ea9f8c6
OPTION_3: "False" means the transaction was synthetic rather than real
OPTION_4_ID: a51f70b5-2844-4cf9-8773-f3fb6e268d06
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options are correct. "True" means the model's prediction was correct — not that a transaction exceeded any threshold. "Positive" means the model predicted HIGH risk — not that it matched an investigator's review. "False" means the model's prediction was wrong — not that the transaction was synthetic. All three options misrepresent the framework's definitions.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Classification Outcomes
CONCEPT: Applying Classification Outcome Definitions
QUESTION_ID: c3484cae-f356-4fae-9924-d09a0a193689
QUESTION_KEY: fraud_eval_q3_match
BASE_QUESTION_KEYS: fraud_eval_q3
QUESTION_TEXT: Four transactions were reviewed by the fraud detection model. Each row below describes one transaction's predicted label and its actual status. Which option correctly identifies the classification outcome for every transaction?\n\n| Transaction | Model Predicted | Actual Status |\n|---|---|---|\n| P | HIGH | Fraud |\n| Q | HIGH | Legitimate |\n| R | LOW | Fraud |\n| S | LOW | Legitimate |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Distinguish what the Positive and Negative components of classification labels signify independently of correctness
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8edad259-08c7-4309-8d66-9206741103b6
OPTION_1: P = True Positive, Q = False Positive, R = False Negative, S = True Negative
OPTION_2_ID: aa711472-0051-4455-a432-727b8602d5b5
OPTION_2: P = True Positive, Q = False Negative, R = False Positive, S = True Negative
OPTION_3_ID: 3627e188-b931-47f8-8265-70771bd0cd61
OPTION_3: P = False Positive, Q = True Negative, R = True Positive, S = False Negative
OPTION_4_ID: 5123c8c0-8104-446b-b9a7-8de80f2147c1
OPTION_4: P = True Negative, Q = False Negative, R = True Positive, S = False Positive
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. P predicted HIGH on actual fraud — correct and positive, so True Positive. Q predicted HIGH on a legitimate transaction — wrong and positive, so False Positive. R predicted LOW on actual fraud — wrong and negative, so False Negative. S predicted LOW on a legitimate transaction — correct and negative, so True Negative. The "True/False" component reflects whether the prediction matched reality; the "Positive/Negative" component reflects whether the model predicted HIGH or LOW.
BLOOM_LEVEL: Application
-END-
TOPIC: Model Evaluation
SUB_TOPIC: Classification Metrics
CONCEPT: calculating_f1_score
QUESTION_ID: 0d3d0c05-3413-4655-867d-892a06619697
QUESTION_KEY: fraud_eval_q7_v2
BASE_QUESTION_KEYS: fraud_eval_q7
QUESTION_TEXT: A fraud detection model is tested on 100 transactions. It achieves a precision of 0.80 and a recall of 0.70. What is the F1 Score?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: calculate_and_interpret_f1_score
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3d9c58f3-9661-42e3-a064-27ccf432f39d
OPTION_1: 0.747 — harmonic mean of precision and recall
OPTION_2_ID: 3f56bc09-9470-48d2-9089-aa4feb451473
OPTION_2: 0.750 — arithmetic average of precision and recall
OPTION_3_ID: 0b0d7261-1d06-4635-972a-258c0019be2a
OPTION_3: 0.700 — the lower of precision and recall is used directly
OPTION_4_ID: 02168b9c-3915-4128-83d5-e1abf45e11fa
OPTION_4: 0.560 — product of precision and recall without scaling
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct: F1 Score = 2 × (0.80 × 0.70) / (0.80 + 0.70) = 1.12 / 1.50 ≈ 0.747. The F1 formula is a harmonic mean, not an arithmetic average (which would give 0.750), not the lower value, and not the raw product.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Model Evaluation
SUB_TOPIC: Classification Metrics
CONCEPT: calculating_f1_score
QUESTION_ID: 5493bdc2-8aec-4063-a228-6e2a236dd41a
QUESTION_KEY: fraud_eval_q7_fill
BASE_QUESTION_KEYS: fraud_eval_q7
QUESTION_TEXT: The F1 Score is calculated as `2 × (Precision × Recall) / (Precision + Recall)`, which makes it a \_\_\_\_\_\_\_ of precision and recall rather than a simple arithmetic average.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: calculate_and_interpret_f1_score
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ee84dbe2-00b2-4888-97fb-dee90bfa993e
OPTION_1: harmonic mean
OPTION_2_ID: 86cb9d04-8613-4d5a-a52b-80d1257194ed
OPTION_2: weighted sum
OPTION_3_ID: 6bdba70b-e77e-4ecc-842b-0da9ef9e8a52
OPTION_3: geometric mean
OPTION_4_ID: a36df7e6-2176-4a7a-9e62-a9f8761e5a80
OPTION_4: arithmetic mean
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct: the formula `2 × (P × R) / (P + R)` is the definition of the harmonic mean of two values. It is not an arithmetic mean (which would be `(P + R) / 2`), not a geometric mean, and not a weighted sum.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Model Evaluation
SUB_TOPIC: Classification Metrics
CONCEPT: calculating_f1_score
QUESTION_ID: 21d6a916-12a9-46a3-aa8e-c2d65acbce88
QUESTION_KEY: fraud_eval_q7_tf_true
BASE_QUESTION_KEYS: fraud_eval_q7
QUESTION_TEXT: The F1 Score is more informative than accuracy alone for fraud detection because it balances both precision and recall in a single number, capturing costs from both false alarms and missed frauds.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: calculate_and_interpret_f1_score
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 29636cb2-e079-4793-a8aa-0098ba7b636e
OPTION_1: True
OPTION_2_ID: 2a7531aa-a218-4c3b-b53c-1c9fafe5c14f
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct: the F1 Score combines precision and recall into one number via the harmonic mean, directly reflecting the cost of false positives (false alarms) and false negatives (missed frauds). Accuracy alone can be misleadingly high even when the model misses most frauds.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Model Evaluation
SUB_TOPIC: Classification Metrics
CONCEPT: calculating_f1_score
QUESTION_ID: eb11fa17-321d-4f9b-8ddd-179d29cc9425
QUESTION_KEY: fraud_eval_q7_tf_false
BASE_QUESTION_KEYS: fraud_eval_q7
QUESTION_TEXT: The F1 Score is calculated by taking the arithmetic average of precision and recall, so a model with precision 0.75 and recall 0.60 would have an F1 Score of 0.675.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: calculate_and_interpret_f1_score
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 44d49e2b-5b2e-438c-9024-99aef5b83b4b
OPTION_1: True
OPTION_2_ID: 9ac4309b-c4da-49b1-90d5-ef050e1c17a3
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct: the F1 Score uses the harmonic mean formula `2 × (P × R) / (P + R)`, not the arithmetic average `(P + R) / 2`. For precision 0.75 and recall 0.60, the correct F1 Score is 2 × (0.75 × 0.60) / (0.75 + 0.60) = 0.90 / 1.35 ≈ 0.667, not 0.675.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Model Evaluation
SUB_TOPIC: Classification Metrics
CONCEPT: calculating_f1_score
QUESTION_ID: 4e5be0c6-7886-4684-a445-bea683b5760c
QUESTION_KEY: fraud_eval_q7_sb_two
BASE_QUESTION_KEYS: fraud_eval_q7
QUESTION_TEXT: **Statement I:** A model with precision 0.80 and recall 0.60 has an F1 Score of approximately 0.686.\n\n**Statement II:** F1 Score is preferred over accuracy in fraud detection because accuracy can remain high even when most frauds go undetected.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: calculate_and_interpret_f1_score
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ca664d43-99fc-41e2-8f84-f81970066802
OPTION_1: Only Statement I
OPTION_2_ID: a884d169-0a5e-4765-9812-c150eeb6de04
OPTION_2: Only Statement II
OPTION_3_ID: 2a938f59-8ddb-4492-b24b-81dfdcdcc20d
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 79a94e1e-2243-48f1-b8b8-d935f065f07b
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct: Statement I is true — F1 = 2 × (0.80 × 0.60) / (0.80 + 0.60) = 0.96 / 1.40 ≈ 0.686. Statement II is also true — a model that always predicts LOW would score 50% accuracy on a balanced dataset while catching zero frauds, which is why F1 is preferred.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Classification Metrics
CONCEPT: Understanding and Applying the F1 Score
QUESTION_ID: f3d3d992-35d6-4e09-a3c1-5d00ef338511
QUESTION_KEY: fraud_eval_q7_multi
BASE_QUESTION_KEYS: fraud_eval_q7
QUESTION_TEXT: A fraud detection model achieves precision of 0.80 and recall of 0.60. A data scientist wants to report a single metric that reflects both the cost of false alarms and the cost of missed frauds. Which of the following statements about using F1 Score for this purpose are correct? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain what the F1 Score measures and why it is preferred over accuracy alone in fraud detection
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2995ad9c-eb29-4cf5-a71a-14a6ec1113cf
OPTION_1: The F1 Score will be lower than 0.80 because recall pulls the harmonic mean below the higher value
OPTION_2_ID: 6ce00f04-6350-4983-883a-42c2685474a8
OPTION_2: The F1 Score penalises the model more than the arithmetic average would, because precision and recall differ
OPTION_3_ID: a90ac60e-22a3-4443-9c6f-1a3b6679d9f7
OPTION_3: The F1 Score equals 0.70 because it takes the arithmetic average of precision and recall
OPTION_4_ID: 1704dcff-02e7-481a-a77d-f747994ca149
OPTION_4: The F1 Score is the right choice here because it combines both false-alarm cost and missed-fraud cost in one number
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1 is correct — the harmonic mean is always ≤ the arithmetic mean, so F1 = 2×(0.80×0.60)/(0.80+0.60) ≈ 0.686, which is below 0.80. OPTION_2 is correct — when precision and recall differ, the harmonic mean penalises the gap more than the arithmetic average does (arithmetic average = 0.70 vs F1 ≈ 0.686). OPTION_4 is correct — F1 is designed to balance precision (false alarms) and recall (missed frauds) in a single score. OPTION_3 is incorrect because the arithmetic average formula (P+R)/2 is not the F1 formula.
BLOOM_LEVEL: Application
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Classification Metrics
CONCEPT: Understanding and Applying the F1 Score
QUESTION_ID: 38d193a4-bbbe-4c3c-8433-2f317ba434a8
QUESTION_KEY: fraud_eval_q7_all
BASE_QUESTION_KEYS: fraud_eval_q7
QUESTION_TEXT: A fraud detection model has TP = 40, FP = 5, FN = 10. Which of the following statements about the F1 Score computed from these counts are true?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain what the F1 Score measures and why it is preferred over accuracy alone in fraud detection
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 93eca9b5-0535-4734-8d98-458f87772efa
OPTION_1: Precision = 40/45 ≈ 0.889, so the F1 Score reflects the model's false-alarm rate
OPTION_2_ID: 2e793af2-e5b3-434e-a12d-20f86182f89d
OPTION_2: Recall = 40/50 = 0.800, so the F1 Score reflects the model's missed-fraud rate
OPTION_3_ID: f737ae70-0015-4625-987e-58587177a8f4
OPTION_3: F1 Score ≈ 0.842, combining both false-alarm and missed-fraud performance in one number
OPTION_4_ID: 5190bb10-5566-4889-9b0d-6dd6a2799e5c
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct. Precision = TP/(TP+FP) = 40/45 ≈ 0.889 captures the false-alarm rate, and F1 incorporates this via precision. Recall = TP/(TP+FN) = 40/50 = 0.800 captures the missed-fraud rate, and F1 incorporates this via recall. F1 = 2×(0.889×0.800)/(0.889+0.800) ≈ 0.842, which is a single number balancing both concerns. Each option states a distinct, independently verifiable fact derived from the same TP/FP/FN counts.
BLOOM_LEVEL: Application
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Classification Metrics
CONCEPT: Calculating the F1 Score
QUESTION_ID: 5934497c-5476-47d2-b227-e10611067e4e
QUESTION_KEY: fraud_eval_q7_none
BASE_QUESTION_KEYS: fraud_eval_q7
QUESTION_TEXT: A fraud detection model has precision = 0.75 and recall = 0.60. Which of the following correctly states the F1 Score for this model?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain what the F1 Score measures and why it is preferred over accuracy alone in fraud detection
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d62a1397-7e97-4c6a-8289-38f05bdd2458
OPTION_1: 0.675 — calculated as the arithmetic average (0.75 + 0.60) / 2
OPTION_2_ID: 460026a5-5cc8-43a5-aec7-05565fccc786
OPTION_2: 0.450 — calculated as the direct product 0.75 × 0.60
OPTION_3_ID: 01577334-7571-44d7-90bf-867f9a69242a
OPTION_3: 0.600 — calculated by taking the lower of the two values as the score
OPTION_4_ID: dd0a9c8f-638b-47ce-ac18-eb0c36817782
OPTION_4: None of the given options — the correct F1 Score is approximately 0.667
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. The F1 Score formula is 2 × (Precision × Recall) / (Precision + Recall) = 2 × (0.75 × 0.60) / (0.75 + 0.60) = 0.90 / 1.35 ≈ 0.667. OPTION_1 uses the arithmetic average, which is not the F1 formula. OPTION_2 uses the raw product without the scaling factor of 2. OPTION_3 takes the minimum value, which is not a recognised metric formula.
BLOOM_LEVEL: Application
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Classification Metrics
CONCEPT: Applying Classification Metrics to Compare Models
QUESTION_ID: 4d6c5428-bbd8-488d-a907-214a8028ec46
QUESTION_KEY: fraud_eval_q7_match
BASE_QUESTION_KEYS: fraud_eval_q7
QUESTION_TEXT: A fraud detection model is tested on 100 transactions and produces TP = 40, FP = 5, TN = 45, FN = 10. A data scientist calculates all four metrics. Which option correctly pairs each metric with its computed value?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain what the F1 Score measures and why it is preferred over accuracy alone in fraud detection
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7ed5d4c8-bb14-4a84-a464-19901e80e89a
OPTION_1: Accuracy = 85%, Precision ≈ 89%, Recall = 80%, F1 ≈ 84%
OPTION_2_ID: c6ecb75d-53e2-45f3-8b5c-57d7adbfa9a5
OPTION_2: Accuracy = 80%, Precision = 80%, Recall ≈ 89%, F1 ≈ 84%
OPTION_3_ID: e2479b30-d683-4d76-a03d-0f99dea432d3
OPTION_3: Accuracy = 85%, Precision = 80%, Recall ≈ 89%, F1 ≈ 84%
OPTION_4_ID: f0249e3a-b86f-48a2-ae24-433bf9a0c0de
OPTION_4: Accuracy ≈ 89%, Precision = 85%, Recall = 80%, F1 ≈ 84%
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Accuracy = (TP+TN)/100 = 85/100 = 85%. Precision = TP/(TP+FP) = 40/45 ≈ 89%. Recall = TP/(TP+FN) = 40/50 = 80%. F1 = 2×(0.89×0.80)/(0.89+0.80) ≈ 84%. OPTION_2 swaps precision and recall. OPTION_3 uses the correct accuracy but swaps precision and recall. OPTION_4 miscomputes accuracy and precision.
BLOOM_LEVEL: Application
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Model Comparison
CONCEPT: Interpreting Metric Comparison Between Base and Fine-Tuned Models
QUESTION_ID: 140c8cd2-fc39-4a4a-aa1f-29b73d6048e1
QUESTION_KEY: fraud_eval_q8_v2
BASE_QUESTION_KEYS: fraud_eval_q8
QUESTION_TEXT: After running both the base Qwen model and the fine-tuned model on the same 100 transactions, the fine-tuned model shows higher precision, recall, and F1 scores. What does this result demonstrate?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Interpret metric comparisons between the base and fine-tuned model to determine whether fine-tuning improved fraud classification
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 938e7fee-116e-4935-955f-580d1fc0c429
OPTION_1: Running both models on identical transactions enables direct metric-based evidence that fine-tuning improved fraud classification
OPTION_2_ID: e949f830-cc19-4467-95c8-908dac32af91
OPTION_2: Higher scores prove the base model's architecture is fundamentally flawed and must be replaced
OPTION_3_ID: 5c8e926e-3d5f-4b3c-9396-948c95a61283
OPTION_3: Precision and recall scores alone confirm the model is ready for production deployment
OPTION_4_ID: 2e8e33f2-f192-4b97-b3f8-e4fca8502718
OPTION_4: The comparison is only valid if both models share the same number of trainable parameters
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Using the same 100 transactions for both models and comparing precision, recall, and F1 — each derived from TP/FP/TN/FN counts — directly shows whether fine-tuning improved classification performance. OPTION_2 is incorrect because better scores on the fine-tuned model say nothing about the base architecture being flawed. OPTION_3 is incorrect because evaluation metrics inform performance but do not alone confirm production readiness. OPTION_4 is incorrect because the validity of metric comparison depends on using the same test set, not on parameter counts.
BLOOM_LEVEL: Analysis
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Base Model vs Fine-Tuned Model Comparison
CONCEPT: comparing_base_vs_finetuned
QUESTION_ID: cb9f034a-c6eb-49b7-b25e-1166cb544026
QUESTION_KEY: fraud_eval_q8_fill
BASE_QUESTION_KEYS: fraud_eval_q8
QUESTION_TEXT: To determine whether fine-tuning helped, both the base model and the fine-tuned model are run on the same 100 transactions, and their \_\_\_\_\_\_\_ are compared to see which model classifies transactions more correctly.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: comparing_base_vs_finetuned
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 71b9523d-c832-4122-b13b-cd54d048e969
OPTION_1: accuracy, precision, recall, and F1 scores
OPTION_2_ID: de7fdcdf-cd69-44f7-95e2-73630f76093a
OPTION_2: training loss curves and learning rate schedules
OPTION_3_ID: f291530b-27d2-4db9-bf83-4e7dcac328ed
OPTION_3: LoRA adapter weights and quantization bit-widths
OPTION_4_ID: 4ef5c85c-ef6d-459e-8fa4-72330e5a9854
OPTION_4: dataset size and class balance ratios
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct. The evaluation framework compares accuracy, precision, recall, and F1 scores — all derived from TP, TN, FP, and FN counts — across both models on the same 100 transactions; consistently better scores on the fine-tuned model confirm that training improved fraud classification.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Base Model vs Fine-Tuned Model Comparison
CONCEPT: comparing_base_vs_finetuned
QUESTION_ID: 51acdc2b-3804-473a-8507-8cc7204f92c7
QUESTION_KEY: fraud_eval_q8_tf_true
BASE_QUESTION_KEYS: fraud_eval_q8
QUESTION_TEXT: Running both the base model and the fine-tuned model on the same set of 100 transactions and comparing their accuracy, precision, recall, and F1 scores is the correct method to determine whether fine-tuning improved the model's fraud classification performance.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: comparing_base_vs_finetuned
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bf32d571-a166-443d-9dd0-d7054434a4cc
OPTION_1: True
OPTION_2_ID: c9c7ffe7-762d-4a1f-99d1-79ebd3e3cfd0
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true. The defined evaluation approach runs both models on the same 100 transactions, derives TP/TN/FP/FN counts for each, and computes accuracy, precision, recall, and F1; if the fine-tuned model consistently scores higher across all four metrics, it confirms that fine-tuning improved fraud classification.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Base Model vs Fine-Tuned Model Comparison
CONCEPT: comparing_base_vs_finetuned
QUESTION_ID: 76012ec0-b64a-41b0-b8e5-e13e9e790b74
QUESTION_KEY: fraud_eval_q8_tf_false
BASE_QUESTION_KEYS: fraud_eval_q8
QUESTION_TEXT: If the fine-tuned model achieves better accuracy, precision, recall, and F1 scores than the base model on the same 100 transactions, this indicates that the base model's architecture must be replaced with a larger one before further use.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: comparing_base_vs_finetuned
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f8f696a1-0b36-4ead-8017-96456657429d
OPTION_1: True
OPTION_2_ID: 785f8f24-a170-4f1b-a4ec-195974f74b0f
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. Better metrics on the fine-tuned model compared to the base model on the same 100 transactions simply confirm that the fine-tuning process improved fraud classification performance; the evaluation framework draws no conclusion about replacing the base model's architecture.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Base Model vs Fine-Tuned Model Comparison
CONCEPT: comparing_base_vs_finetuned
QUESTION_ID: 3859f9ca-26a5-4c4c-bb3e-0c32cb585dca
QUESTION_KEY: fraud_eval_q8_sb_two
BASE_QUESTION_KEYS: fraud_eval_q8
QUESTION_TEXT: **Statement I:** Both the base model and the fine-tuned model must be evaluated on the same set of transactions for the metric comparison to be meaningful.\n\n**Statement II:** If the fine-tuned model consistently outperforms the base model across accuracy, precision, recall, and F1, it confirms that the fine-tuning process improved fraud classification performance.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: comparing_base_vs_finetuned
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 35dc9555-0495-4b19-998a-a99c7a158750
OPTION_1: Only Statement I
OPTION_2_ID: 214b51a2-b213-445d-9e1b-007f2d4d5e9a
OPTION_2: Only Statement II
OPTION_3_ID: 4b5cbb89-b6a8-4bac-ba21-7bfbc2bf911b
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: b5665bba-aac7-413f-a67a-a45baf1345fb
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct. Using the same 100 transactions for both models ensures a fair, direct comparison (Statement I), and consistently higher accuracy, precision, recall, and F1 scores on the fine-tuned model confirm that fine-tuning improved the model's ability to classify fraudulent transactions (Statement II).
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Base Model vs Fine-Tuned Model Comparison
CONCEPT: comparing_base_vs_finetuned
QUESTION_ID: a7415a4f-5fae-48c8-b542-2ca3326d9608
QUESTION_KEY: fraud_eval_q8_multi
BASE_QUESTION_KEYS: fraud_eval_q8
QUESTION_TEXT: When comparing the base model and the fine-tuned model on the same 100 transactions, which of the following are valid metrics used to determine whether fine-tuning improved performance? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: comparing_base_vs_finetuned
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1fb66b4b-708f-41be-8d9c-b49ca36efcf6
OPTION_1: Precision, calculated as TP divided by the sum of TP and FP
OPTION_2_ID: 1165daaa-bc63-4d58-a87e-53a185eaa474
OPTION_2: Recall, calculated as TP divided by the sum of TP and FN
OPTION_3_ID: cb4c46c0-616a-441f-aab2-39a562908cd7
OPTION_3: F1 Score, balancing precision and recall into a single metric
OPTION_4_ID: 9dacfcdb-fd4f-4280-8ea9-5f86f2dc4ee0
OPTION_4: Training epoch count, measuring how many passes were made over data
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Options 1, 2, and 3 are correct. Precision (TP / TP + FP), recall (TP / TP + FN), and F1 score (which balances both) are among the four classification metrics — alongside accuracy — used to compare the base and fine-tuned models on the same 100 transactions. Training epoch count is a training parameter, not an evaluation metric derived from TP/TN/FP/FN counts.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Base Model vs Fine-Tuned Model Comparison
CONCEPT: comparing_base_vs_finetuned
QUESTION_ID: 3e6882d3-cd17-4db4-aca7-fdc613682ff1
QUESTION_KEY: fraud_eval_q8_all
BASE_QUESTION_KEYS: fraud_eval_q8
QUESTION_TEXT: Which of the following correctly describe the purpose or outcome of comparing the base model and the fine-tuned model on the same 100 transactions?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: comparing_base_vs_finetuned
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c4a50b9f-ed37-4a6d-b27e-b564de30dc64
OPTION_1: It determines whether fine-tuning improved the model's fraud classification ability
OPTION_2_ID: 99692475-5a04-4b0c-a856-c14fcce026b6
OPTION_2: It uses TP, TN, FP, and FN counts to derive meaningful performance metrics for each model
OPTION_3_ID: 28b8daf9-35f1-441c-83d2-d45396d2f357
OPTION_3: It provides a direct, side-by-side comparison of accuracy, precision, recall, and F1
OPTION_4_ID: 803a1f75-d4b7-4ebf-8286-6ec219ade0b5
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct. Comparing both models on the same 100 transactions determines whether fine-tuning helped (Option 1), relies on TP/TN/FP/FN counts to compute metrics (Option 2), and produces a side-by-side comparison of accuracy, precision, recall, and F1 (Option 3); consistently better scores on the fine-tuned model confirm that training improved fraud classification.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Model Comparison
CONCEPT: Interpreting Metric Comparison Between Base and Fine-Tuned Models
QUESTION_ID: c1f069db-d80b-4d48-a870-598c0778f6e4
QUESTION_KEY: fraud_eval_q8_none
BASE_QUESTION_KEYS: fraud_eval_q8
QUESTION_TEXT: The fine-tuned model scores higher than the base model on accuracy, precision, recall, and F1 across the same 100 transactions. A colleague claims this means the base model was trained on the wrong dataset entirely. Which option correctly identifies the flaw in that claim?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Interpret metric comparisons between the base and fine-tuned model to determine whether fine-tuning improved fraud classification
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6c7c797e-edd0-4021-8907-20677db3f822
OPTION_1: Better metrics on the fine-tuned model show fine-tuning helped — they do not reveal what the base model was trained on
OPTION_2_ID: a3bc5971-fb33-46dd-a3b0-fc2332e9313f
OPTION_2: The base model always outperforms the fine-tuned model on general transactions outside the training domain
OPTION_3_ID: 127e3cfc-a586-4c8b-adc5-452a29cb74a5
OPTION_3: Metric comparisons are only meaningful when both models are evaluated on the training set, not a test set
OPTION_4_ID: 2594f522-bce3-44b4-8d84-a0eb0ba626d0
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Consistently better accuracy, precision, recall, and F1 on the fine-tuned model — computed from TP/TN/FP/FN counts on the same 100 transactions — confirms that fine-tuning improved fraud classification performance. This result says nothing about what dataset the base model was originally trained on. OPTION_2 is incorrect because no such guarantee exists. OPTION_3 is incorrect because evaluating on a held-out test set is the standard and correct approach.
BLOOM_LEVEL: Analysis
-END-
TOPIC: Evaluating the Financial Fraud Detection Model
SUB_TOPIC: Model Comparison
CONCEPT: Applying All Four Classification Metrics
QUESTION_ID: da220280-c44e-45e7-a829-53b0665844f1
QUESTION_KEY: fraud_eval_q8_match
BASE_QUESTION_KEYS: fraud_eval_q8
QUESTION_TEXT: Two models — a base model and a fine-tuned model — are each tested on the same 100 transactions. The fine-tuned model produces TP = 40, FP = 5, TN = 45, FN = 10. The base model produces TP = 28, FP = 12, TN = 38, FN = 22. Which option correctly identifies which model performs better on each metric and why?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Interpret metric comparisons between the base and fine-tuned model to determine whether fine-tuning improved fraud classification
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a6ac5a22-a44c-4281-a0c6-1f1bd59c0825
OPTION_1: Fine-tuned wins on all four metrics — it catches more fraud, raises fewer false alarms, and scores higher overall
OPTION_2_ID: 01b8fb62-3047-41a7-b55a-7248cf10e599
OPTION_2: Base model wins on precision because it flags fewer transactions as HIGH risk in total
OPTION_3_ID: 2f946c6a-3479-43b3-8387-5eb542431b86
OPTION_3: Both models tie on F1 because their combined TP counts average to the same harmonic mean
OPTION_4_ID: 8c30d137-19f6-4f44-909b-ba62c3a49acb
OPTION_4: Base model wins on recall because it has a higher ratio of correct LOW-risk predictions
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Fine-tuned: Accuracy = 85%, Precision = 40/45 ≈ 89%, Recall = 40/50 = 80%, F1 ≈ 84%. Base: Accuracy = 66%, Precision = 28/40 = 70%, Recall = 28/50 = 56%, F1 ≈ 62%. The fine-tuned model outperforms the base model on every metric. OPTION_2 is incorrect — the base model's precision is 70% vs 89% for the fine-tuned model. OPTION_3 is incorrect — the F1 scores differ substantially. OPTION_4 is incorrect — recall measures caught frauds (TP/total frauds), not correct LOW predictions; the base model's recall is lower.
BLOOM_LEVEL: Analysis
-END-
