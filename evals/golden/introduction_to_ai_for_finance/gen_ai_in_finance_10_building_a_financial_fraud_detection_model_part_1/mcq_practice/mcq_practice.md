TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Scenario and Problem Statement
CONCEPT: understanding_fraud_detection_scenario
QUESTION_ID: 83c667c2-edff-413b-ad48-d55374cd6f5d
QUESTION_KEY: q01_v2
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which of the following best describes why machine learning is necessary for fraud detection rather than rule-based systems alone?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_fraud_detection_scenario
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 58e34555-2997-454b-a9d8-ced4b1929948
OPTION_1: Rule-based systems require fewer computational resources than machine learning models
OPTION_2_ID: ec2334a4-c1b5-4245-9a27-442a35c690ac
OPTION_2: Machine learning can identify subtle fraud patterns across millions of transactions that hand-written rules cannot capture
OPTION_3_ID: 43399f40-af84-4a6e-9f0f-fec3f33f74d0
OPTION_3: Rule-based systems are too expensive to maintain compared to machine learning approaches
OPTION_4_ID: cc890109-5bb0-4a1b-948b-6c5c05a868b6
OPTION_4: Machine learning eliminates the need for any human analyst review of transactions
CORRECT_OPTION: OPTION_2
EXPLANATION: Real fraud signals hide in subtle combinations of transaction features (type, amount, balance changes, timing) that emerge across millions of historical transactions. Hand-written rules cannot capture these complex patterns; machine learning discovers them directly from data.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Rule-Based System Limitations
CONCEPT: identifying_rule_based_system_limitations
QUESTION_ID: 2be05d6e-d89f-46f9-96d6-28d60c03d670
QUESTION_KEY: q02_fill
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Rule-based fraud detection systems fail because they generate thousands of alerts, but most flagged transactions are \_\_\_\_\_\_\_ and real fraud still slips through unnoticed.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_rule_based_system_limitations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fbb0e25f-511d-4cad-8d18-c14077c88a0e
OPTION_1: high-value purchases
OPTION_2_ID: 6f5af0fe-e3f1-41b8-a41a-ea40e142602f
OPTION_2: false alarms
OPTION_3_ID: 4f01a0e3-8702-4c4c-91b0-841ed8b5700f
OPTION_3: customer complaints
OPTION_4_ID: 99070ebf-604b-4b9d-a327-cd36f420ff72
OPTION_4: system errors
CORRECT_OPTION: OPTION_2
EXPLANATION: The material states that rule-based systems generate thousands of alerts but most flagged transactions turn out to be false alarms (legitimate purchases wrongly flagged), causing analysts to waste hours reviewing non-suspicious transactions.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Teaching Approaches for Fraud Detection
CONCEPT: comparing_prompt_rag_finetuning
QUESTION_ID: b875e960-6b22-4aa1-91c5-a85b9baf423c
QUESTION_KEY: q03_match
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Match each teaching approach with its primary limitation or fit for fraud detection:
**List I (Approaches)**
A. Prompt Engineering
B. RAG
C. Fine-Tuning
**List II (Characteristics)**
1. The prompt would run out of room before covering millions of fraud patterns
2. Designed for document lookup, but fraud patterns must be learned from data, not retrieved
3. Directly trains patterns into the model from specialized transaction data
Which pairing is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: match_teaching_approaches_to_fraud_detection_fit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 14c7ecd9-7930-4385-926a-f37cf153cbac
OPTION_1: A-1, B-2, C-3
OPTION_2_ID: 65695578-0998-40af-837e-c047bef54a8a
OPTION_2: A-2, B-1, C-3
OPTION_3_ID: 56131756-a36b-4d0b-a547-f32b69381779
OPTION_3: A-3, B-1, C-2
OPTION_4_ID: 253da8e9-db1c-4886-a914-a34f8cac35fc
OPTION_4: A-1, B-3, C-2
CORRECT_OPTION: OPTION_1
EXPLANATION: Prompt engineering runs out of room before covering millions of fraud patterns (A-1); RAG is designed for document lookup but fraud patterns must be learned from data, not retrieved (B-2); fine-tuning directly trains patterns into the model from specialized transaction data (C-3), making it the right fit for this use case
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Fine-Tuning Fundamentals
CONCEPT: explaining_finetuning_process
QUESTION_ID: 8cc1dce3-b36e-482e-9c1d-3bc10c8e5350
QUESTION_KEY: q04_tf_true
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Fine-tuning transforms a general-purpose language model into a specialized expert by training it on a smaller, specialized dataset. Which of the following best describes what this process enables the model to learn?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_fine_tuning_specialization
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b784d79b-56b3-464f-a016-5a80400ac502
OPTION_1: Domain-specific patterns, style, and task-specific rules directly from your data
OPTION_2_ID: 1ce5915c-c234-43c3-b97a-7db70ee6848f
OPTION_2: Only the formatting and tone of responses without changing underlying knowledge
OPTION_3_ID: 4f928608-0577-4f9f-b1c3-6583229ccd00
OPTION_3: General knowledge about all possible domains without specialization
OPTION_4_ID: 9fbcd7cb-6013-44af-9c02-82d8fc3df055
OPTION_4: The ability to retrieve external documents during inference
CORRECT_OPTION: OPTION_1
EXPLANATION: Fine-tuning enables the model to learn domain-specific patterns, style, and task-specific rules directly from your data, transforming it from a general-purpose model into a specialized expert adapted to your specific task
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Dataset Preparation and Sampling
CONCEPT: sampling_balanced_dataset
QUESTION_ID: d7aaa3e6-ef09-49ce-8cbe-5f6e7881ac09
QUESTION_KEY: q09_sb_two
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Given the code above that combines balanced fraud and non-fraud samples, consider these two statements:
**Statement I:** The `.shuffle(seed=42)` method randomizes row order and ensures the same random arrangement occurs across multiple runs due to the fixed seed value.
**Statement II:** Without shuffling the combined dataset after concatenation, the model could learn position-based patterns (e.g., "rows 1–500 are fraud, rows 501–1000 are legitimate") instead of actual fraud signals.
Which statement(s) correctly describe the purpose and effect of shuffling in this context?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_shuffle_and_reproducibility
CODE: ```python
from datasets import concatenate_datasets
# After sampling 500 fraud and 500 non-fraud rows
fraud_sample = fraud_data.shuffle(seed=42).select(range(500))
non_fraud_sample = non_fraud_data.shuffle(seed=42).select(range(500))
# Combine the two samples
balanced_dataset = concatenate_datasets([fraud_sample, non_fraud_sample])
# Shuffle the combined dataset
balanced_dataset = balanced_dataset.shuffle(seed=42)
CODE_LANGUAGE: python
OPTION_1_ID: 49303529-f450-4446-83e9-d3678419c0b5
OPTION_1: Only Statement I
OPTION_2_ID: 4693df69-1958-46a0-87b3-dfe39f915610
OPTION_2: Only Statement II
OPTION_3_ID: 37fdec30-7e19-4a22-8f6c-ad24c817c840
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 8c8e6402-2baf-4d19-9ead-d18734944a08
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Statement I is correct—the seed parameter (42) ensures reproducible randomization; running the same code multiple times produces identical shuffled orders. Statement II is correct—`concatenate_datasets()` places all fraud rows first (rows 1–500), then all non-fraud rows (rows 501–1000); without shuffling, the model learns that position predicts fraud rather than learning actual transaction characteristics like amount, balance changes, and transaction type.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Conversational Format
CONCEPT: understanding_conversational_format
QUESTION_ID: 9a9e90fb-61b7-406a-b558-c48a6b3cd9a4
QUESTION_KEY: q11_v2
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why must transaction data be converted to a conversational format with user and assistant messages before fine-tuning?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_conversational_format
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: db764d66-6366-40de-a8fa-d4c940649210
OPTION_1: To reduce the file size of the dataset so it fits in GPU memory
OPTION_2_ID: 05f4d4ca-cafa-4b8c-9509-b7fbc8bc0d66
OPTION_2: To train the model to respond to conversations, matching the format it was built to expect
OPTION_3_ID: 9ee09cad-0b0b-4704-8ab2-298a3ed13213
OPTION_3: To make the data easier for humans to read and audit manually
OPTION_4_ID: ec9258dc-f30a-4791-b237-20a3891b26dc
OPTION_4: To eliminate the need for balancing fraud and legitimate transactions
CORRECT_OPTION: OPTION_2
EXPLANATION: The model is instruction-tuned, meaning it was trained on conversational data with user and assistant turns. Training data must match the format the model expects to learn properly — each transaction becomes a user message (input) paired with an assistant message (fraud/legitimate label).
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Map Transformation
CONCEPT: applying_map_transformation
QUESTION_ID: 6ed967f1-6a4d-4eff-9447-bf00cd8ec935
QUESTION_KEY: q13_multi
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which of the following correctly describe what the `.map()` method does when applied to a dataset?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_map_transformation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: afa261af-f2d1-4e89-abba-2f62bce4e6d0
OPTION_1: It applies a function to every row in the dataset
OPTION_2_ID: 1174e041-43e0-4ffb-a0ae-6c4af9ec6b47
OPTION_2: It adds the function's output as a new column for each row
OPTION_3_ID: f77d6e33-95e1-4e01-ba84-946636610d19
OPTION_3: It permanently deletes the original dataset
OPTION_4_ID: 4f86387f-7cf2-4ded-bcfb-faeb076bed27
OPTION_4: It returns a new dataset with the transformed rows
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: The `.map()` method applies a function to each row, adds the result as a new column, and returns a new dataset; it does not delete the original dataset.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Cifer Dataset Structure
CONCEPT: understanding_dataset_columns
QUESTION_ID: 4a72a5f7-52df-4348-932b-4bb0112ca585
QUESTION_KEY: q15_all
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which of the following are key columns in the Cifer fraud detection dataset that describe transaction characteristics and labels?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_cifer_dataset_columns
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f122e157-32fb-40aa-a41e-644760d0594f
OPTION_1: `type` column describes the transaction type (e.g., TRANSFER, CASH_OUT)
OPTION_2_ID: 06c3459e-c654-4753-8292-867a55afa19e
OPTION_2: `amount` column contains the transaction value in dollars
OPTION_3_ID: 4a04050e-ae00-4132-8a2d-40d42488a48d
OPTION_3: `isFraud` column is a binary label where 1 indicates fraud and 0 indicates legitimate
OPTION_4_ID: e89ef3d4-7314-4c9b-a9d2-d4ddf4ba2c32
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three options describe key columns in the Cifer dataset: `type` identifies the transaction type, `amount` specifies the transaction value, and `isFraud` provides the binary fraud label (1=fraud, 0=legitimate)
BLOOM_LEVEL: REMEMBER
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Benefits of Fine-Tuned Fraud Detection
CONCEPT: explaining_fraud_detection_benefits
QUESTION_ID: 9a97d531-d5d3-40d8-993f-c3fd89e64c8e
QUESTION_KEY: q16_sb_two
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Statement I: A fine-tuned fraud detection model eliminates the need to maintain hand-written rules and can adapt to new fraud patterns through retraining rather than code rewrites.
Statement II: A fine-tuned fraud detection model produces outputs that are opaque and cannot be audited by human analysts.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_fine_tuned_model_advantages
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3214800b-c888-4053-81c9-35f7104aff4d
OPTION_1: Only Statement I
OPTION_2_ID: 81bd1095-af92-48b5-a247-f34f353d8cb0
OPTION_2: Only Statement II
OPTION_3_ID: 38ca88ea-3922-4cc9-9b50-951b5704e207
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 305d6257-f5c4-49ab-bc25-a78c50d16661
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Statement I is correct—a fine-tuned model replaces hand-written rules and adapts via retraining. Statement II is incorrect—the material explicitly states that fine-tuned models provide human-readable reasoning, allowing analysts to audit each decision
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Cifer Dataset Columns
CONCEPT: interpreting_fraud_labels
QUESTION_ID: d852811a-6a3a-49d0-9158-453fd7491e0b
QUESTION_KEY: q20_none
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: In the Cifer dataset, what does the `newbalanceOrig` column represent?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_dataset_column_meaning
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 705fb21c-faf1-49de-80ec-921034783a0d
OPTION_1: The sender's account balance before the transaction
OPTION_2_ID: b004ed81-5b91-4789-99d4-36d35f4123c8
OPTION_2: The sender's account balance after the transaction
OPTION_3_ID: 313a8a6c-86bf-4d7b-afcc-9ece8e959ec2
OPTION_3: The recipient's account balance before the transaction
OPTION_4_ID: 27cc33c5-0b9e-4be8-a493-f5b3b60ff40b
OPTION_4: A binary label indicating whether the transaction is fraudulent
CORRECT_OPTION: OPTION_2
EXPLANATION: The `newbalanceOrig` column represents the sender's account balance after the transaction, as stated in the dataset description where "Orig" refers to the originating (sender's) account and "newbalance" indicates the post-transaction state
BLOOM_LEVEL: REMEMBER
-END-
