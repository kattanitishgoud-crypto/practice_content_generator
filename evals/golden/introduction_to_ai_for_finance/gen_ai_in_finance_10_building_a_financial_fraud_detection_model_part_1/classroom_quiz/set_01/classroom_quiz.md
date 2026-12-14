TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Fraud Detection Scenario and Problem Statement
CONCEPT: Identifying fraud detection scenario
QUESTION_ID: 1da4f8f9-2c51-4304-bed0-623a508376eb
QUESTION_KEY: Q1_fraud_detection_scenario
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What specific problem does a bank's fraud detection model solve in the context of transaction monitoring?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_fraud_detection_scenario
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6851318c-4adb-4153-b883-b466b76b322f
OPTION_1: It eliminates the need for customers to verify their own transactions through mobile banking apps
OPTION_2_ID: 743cfd8f-611e-4ed9-8c91-6e1d121d374c
OPTION_2: It flags suspicious transactions in real-time to reduce false alarms, missed fraud, and analyst review time
OPTION_3_ID: 053d6709-02df-4e54-a465-0df1a4b96579
OPTION_3: It replaces all human analysts with an automated system that makes final fraud determinations
OPTION_4_ID: 7dd106b9-0353-476e-932b-40e5ac40ec25
OPTION_4: It stores transaction history in a centralized database accessible to all bank employees
CORRECT_OPTION: OPTION_2
EXPLANATION: The material describes that fraud detection models address the specific problem of generating thousands of alerts (most false alarms), allowing real fraud to slip through, and wasting analyst hours — a model solves this by learning subtle patterns across millions of transactions rather than relying on hand-written rules.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Limitations of Rule-Based Systems
CONCEPT: Understanding rule-based limitations
QUESTION_ID: 4b331758-dced-4a49-9eda-3700d691f8cc
QUESTION_KEY: Q2_rule_based_limitations
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why are hand-written rule-based fraud detection systems insufficient for modern banking?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_rule_based_limitations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ce1f8440-c6e7-473a-afc9-47b0caa7e610
OPTION_1: They require more computational power than machine learning models
OPTION_2_ID: 3b37c6aa-87b0-4131-99f7-494323f8ac74
OPTION_2: They examine one transaction at a time and miss subtle pattern combinations that hide real fraud signals
OPTION_3_ID: 96482ad2-a227-48b2-8c82-84ed453ea56c
OPTION_3: They are unable to process transactions in real-time due to latency constraints
OPTION_4_ID: f6d4c353-7f21-4f76-9a4e-796fe77511df
OPTION_4: They cannot be updated without retraining an entire neural network from scratch
CORRECT_OPTION: OPTION_2
EXPLANATION: The material states that rule-based systems look at one transaction at a time and miss the bigger picture, whereas real fraud signals hide in subtle combinations of transaction type, amount, balance changes, and timing — patterns that span millions of historical transactions.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Fraud Model Output and Behavior
CONCEPT: Defining fraud model output
QUESTION_ID: 622d8017-edc0-43cc-816f-5dda20930b0a
QUESTION_KEY: Q3_fraud_model_output
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What structured output does the fraud detection model produce for each transaction it evaluates?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_fraud_model_output
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 884a66e5-0217-4e36-ac20-c724e21f6fe4
OPTION_1: A probability score between 0 and 1 indicating the likelihood of fraud
OPTION_2_ID: 4b5cee1a-e79e-44d7-b7da-52133d68a2cd
OPTION_2: A categorical risk verdict of either HIGH or LOW
OPTION_3_ID: 6b65294c-8f8d-4751-8b8f-de1d31f7533f
OPTION_3: A detailed written explanation of which rule was triggered
OPTION_4_ID: 4d34b872-e92a-4cb8-9eb2-2456fecdb41b
OPTION_4: A recommendation to either approve or deny the transaction permanently
CORRECT_OPTION: OPTION_2
EXPLANATION: The material explicitly states that the fraud detector outputs a structured risk verdict — **HIGH** or **LOW** — given any single transaction's details.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Dataset Sources and Selection
CONCEPT: Describing dataset source
QUESTION_ID: 46bbf525-2f09-4c58-9ab0-f844c8d5c372
QUESTION_KEY: Q6_dataset_source
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why was HuggingFace Hub selected as the source for the fraud detection dataset in this project?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: describing_dataset_source
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c33b4bd5-6bff-4c70-a564-88211de4c5af
OPTION_1: It is the only platform that hosts financial datasets with more than 1 million rows
OPTION_2_ID: 4c772509-2318-4124-b321-de0071b271d4
OPTION_2: The dataset is cleaned, version-tracked, and downloadable in a single line of Python
OPTION_3_ID: 4285239b-eeda-4918-8727-676822a251fa
OPTION_3: It provides real-time access to bank internal data warehouses without requiring permission
OPTION_4_ID: 89aacbf8-6ba9-4b71-8d8f-0d257b8c758a
OPTION_4: It automatically balances fraud and legitimate transactions so no preprocessing is needed
CORRECT_OPTION: OPTION_2
EXPLANATION: The material states that HuggingFace was chosen because the dataset is cleaned, tracked by version, and downloadable in a single line of Python — offering convenience and data quality advantages over other sources like Kaggle, public portals, or company warehouses.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Fraud Detection Scenario and Problem Statement
CONCEPT: Identifying fraud detection scenario
QUESTION_ID: 081ea96f-fd92-4b3c-ba36-8927a9c35c80
QUESTION_KEY: Q1_fraud_detection_scenario_fill
BASE_QUESTION_KEYS: Q1_fraud_detection_scenario
QUESTION_TEXT: Banks receive thousands of fraud alerts daily, but most turn out to be \_\_\_\_\_\_ — legitimate purchases wrongly flagged as fraud — which wastes analyst time and frustrates customers.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_fraud_detection_scenario
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7f7552b4-fc4f-4e49-b105-6214ca98dc41
OPTION_1: false alarms
OPTION_2_ID: e59461a9-bb17-427c-a786-614b51fb341a
OPTION_2: confirmed frauds
OPTION_3_ID: 96c1cfbf-e514-4e74-b893-2b9044b8e93b
OPTION_3: system errors
OPTION_4_ID: 8d3a7914-1940-4df6-adc3-17a9798645a6
OPTION_4: data anomalies
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because the material explicitly states that "Most flagged transactions turn out to be false alarms (legitimate purchases wrongly flagged as fraud)," describing the core problem that fraud detection models must solve.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Fraud Detection Scenario and Problem Statement
CONCEPT: Identifying fraud detection scenario
QUESTION_ID: cf2181de-05bd-43fa-ab26-a85cd8653f75
QUESTION_KEY: Q1_fraud_detection_scenario_tf_true
BASE_QUESTION_KEYS: Q1_fraud_detection_scenario
QUESTION_TEXT: Real fraud signals hide in subtle combinations of transaction features such as type, amount, balance changes, and timing, rather than appearing in obvious individual transaction characteristics.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_fraud_detection_scenario
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1ef58927-8003-412d-b0da-6a98aab77eec
OPTION_1: True
OPTION_2_ID: f50c5744-13df-40d2-86a7-9028905904ee
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because the material states that "real fraud signals hide in subtle combinations — transaction type, amount, balance changes, timing — and that this kind of pattern recognition lives across millions of historical transactions," as supported by industry research from IBM and Feedzai.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Rule-Based vs. Machine Learning Approaches
CONCEPT: Limitations of Rule-Based Fraud Detection
QUESTION_ID: 7ad5cf8a-a20c-4491-962d-06c70037eab7
QUESTION_KEY: Q1_fraud_detection_scenario_sb_two
BASE_QUESTION_KEYS: Q1_fraud_detection_scenario
QUESTION_TEXT: Statement I: Rule-based fraud detection systems generate thousands of alerts, most of which are false positives that waste analyst time. Statement II: Fine-tuned machine learning models can recognize subtle fraud patterns hidden in combinations of transaction attributes that rule-based systems miss.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_fraud_detection_scenario
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6a858dd2-53e7-4f0c-8638-6e81db2e463e
OPTION_1: Only Statement I is correct
OPTION_2_ID: 1af1a48e-b88a-428c-a3f8-8e15084d2602
OPTION_2: Only Statement II is correct
OPTION_3_ID: 65f56c58-e6f9-4984-97f2-3ac79e304a12
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: 6b9f1566-cd05-4aa6-83bc-d25a2cf95c5b
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct. Statement I is supported by the material, which states that rule-based systems generate thousands of alerts with most being false alarms, wasting analyst hours. Statement II is independently supported—the material explicitly notes that real fraud signals hide in subtle combinations of transaction type, amount, balance changes, and timing, and that fine-tuning teaches the model to recognize these patterns directly from data.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Fraud Detection Scenario and Problem Statement
CONCEPT: Identifying fraud detection scenario
QUESTION_ID: eb0978a9-c227-43c0-89f6-7910ba1ad0db
QUESTION_KEY: Q1_fraud_detection_scenario_multi
BASE_QUESTION_KEYS: Q1_fraud_detection_scenario
QUESTION_TEXT: Which of the following are problems with the bank's existing rule-based fraud detection system that a machine learning model is designed to address? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_fraud_detection_scenario
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e14c8663-860e-4c38-befc-a5ab386c85c2
OPTION_1: Most flagged transactions are false alarms rather than actual fraud
OPTION_2_ID: afad473b-9964-4f0e-addd-3176792d5d7f
OPTION_2: Real fraud slips through unnoticed because patterns are missed
OPTION_3_ID: b763f675-469e-4878-9c45-161da6b8da79
OPTION_3: Analysts waste hours reviewing transactions that were never suspicious
OPTION_4_ID: d15d3549-5349-4092-a0e6-16e3d807d718
OPTION_4: The system requires customers to manually approve all transactions before processing
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are correct because the material explicitly lists these as outcomes of the existing rule-based system: "Most flagged transactions turn out to be false alarms," "Real fraud still slips through unnoticed," and "Analysts waste hours reviewing transactions that were never suspicious." OPTION_4 is incorrect because the material does not mention customer manual approval as part of the current system.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Fraud Detection Scenario and Problem Statement
CONCEPT: Identifying fraud detection scenario
QUESTION_ID: 3414e63e-f39a-4c93-880c-b2b35d277388
QUESTION_KEY: Q1_fraud_detection_scenario_all
BASE_QUESTION_KEYS: Q1_fraud_detection_scenario
QUESTION_TEXT: Which of the following are benefits of using a fine-tuned machine learning model instead of hand-written rules for fraud detection?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_fraud_detection_scenario
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 11ce3743-7573-4581-9508-6a829d417568
OPTION_1: One trained model replaces a long list of hand-written rules that require constant maintenance
OPTION_2_ID: 71ec6009-8cb1-46b4-9606-a853de3c30c3
OPTION_2: The model adapts to new fraud patterns by retraining rather than rewriting if-statements
OPTION_3_ID: 3d30d24d-2a5b-42f2-a19c-1269898a118d
OPTION_3: The model's reasoning is human-readable so analysts can audit each fraud determination
OPTION_4_ID: 018d4122-4569-41d5-8df8-a6e5d3ab2e7f
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct because all three benefits are explicitly stated in the material under "Why This Helps the Bank": the model replaces hand-written rules, adapts through retraining, and provides human-readable reasoning for audit purposes.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Limitations of Rule-Based Systems
CONCEPT: Understanding rule-based limitations
QUESTION_ID: a206caeb-2159-4224-a4e1-9fd70052c40c
QUESTION_KEY: Q2_rule_based_limitations_tf_true
BASE_QUESTION_KEYS: Q2_rule_based_limitations
QUESTION_TEXT: Rule-based fraud detection systems generate thousands of false alarms because they cannot recognize subtle fraud patterns that span multiple transaction attributes and historical data.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_rule_based_limitations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 00e9f213-841b-4794-b713-0f9f60223246
OPTION_1: True
OPTION_2_ID: 0dc317ec-b776-40a5-bbd2-acf4721c33aa
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct because the material confirms that rule-based systems generate thousands of alerts with most being false alarms, and that real fraud signals hide in subtle combinations across millions of historical transactions that these systems cannot detect.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Limitations of Rule-Based Systems
CONCEPT: Understanding rule-based limitations
QUESTION_ID: be9a49ff-3890-4efd-a559-9e4b272a8422
QUESTION_KEY: Q2_rule_based_limitations_tf_false
BASE_QUESTION_KEYS: Q2_rule_based_limitations
QUESTION_TEXT: Hand-written rule-based systems are effective at fraud detection because they can automatically adapt to new fraud patterns without requiring any code modifications.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_rule_based_limitations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6b580e4b-783a-4bf2-a31d-8395bca58a62
OPTION_1: True
OPTION_2_ID: b50ef80d-6047-4f32-af07-b692864c5c98
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct because the material indicates that rule-based systems require hand-written if-then rules that must be manually maintained and rewritten, and they cannot adapt to new fraud patterns without explicit rule updates—unlike models that can be retrained.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Rule-Based vs. Machine Learning Approaches
CONCEPT: Limitations of Rule-Based Fraud Detection
QUESTION_ID: 6990ee4f-51b3-450a-9787-2e615d02535b
QUESTION_KEY: Q2_rule_based_limitations_sb_two
BASE_QUESTION_KEYS: Q2_rule_based_limitations
QUESTION_TEXT: Statement I: Rule-based fraud detection systems examine transactions individually and cannot recognize patterns that emerge across multiple transaction attributes. Statement II: Real fraud signals hide in subtle combinations of transaction type, amount, balance changes, and timing that rule-based systems cannot detect.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_rule_based_limitations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d16598f9-6d1d-4278-89e7-71fa0a63166c
OPTION_1: Only Statement I is correct
OPTION_2_ID: db619404-c440-477a-8b45-7de0bb9910aa
OPTION_2: Only Statement II is correct
OPTION_3_ID: d642ad5a-804c-4e3f-a88e-8186aae48e9b
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: ce365670-1ae5-4069-a623-26f360eaac74
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct and independently verifiable. Statement I is supported by the material's description that rule-based systems look at one transaction at a time and miss the bigger picture. Statement II is independently supported—the material explicitly states that real fraud signals hide in subtle combinations of these specific attributes, which is a distinct claim about where fraud patterns actually exist.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Limitations of Rule-Based Systems
CONCEPT: Understanding rule-based limitations
QUESTION_ID: ffee676e-cb63-4420-811d-3f6649527816
QUESTION_KEY: Q2_rule_based_limitations_multi
BASE_QUESTION_KEYS: Q2_rule_based_limitations
QUESTION_TEXT: Which of the following are limitations of hand-written rule-based fraud detection systems? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_rule_based_limitations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 45d187f3-674f-402c-a799-68ff3d85e7fa
OPTION_1: They examine one transaction at a time and miss subtle pattern combinations
OPTION_2_ID: 7bf38b24-313c-46f3-9001-84ec0001fc97
OPTION_2: They generate thousands of alerts with most being false alarms
OPTION_3_ID: 88ce312c-7498-4197-b771-2d9c33fe1fb9
OPTION_3: They require manual rewriting of if-statements to adapt to new fraud patterns
OPTION_4_ID: e5f285d0-034c-4d1c-938d-745a45c3435b
OPTION_4: They use neural networks that cannot be audited by human analysts
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are all correct because the material states that rule-based systems look at one transaction at a time and miss the bigger picture, generate thousands of alerts that are mostly false alarms, and require hand-written rules that must be maintained and rewritten. OPTION_4 is incorrect because the material does not mention rule-based systems using neural networks; it contrasts rule-based systems with fine-tuned models.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Limitations of Rule-Based Systems
CONCEPT: Understanding rule-based limitations
QUESTION_ID: fecae4b6-1b62-4993-85cb-c5835b891cef
QUESTION_KEY: Q2_rule_based_limitations_all
BASE_QUESTION_KEYS: Q2_rule_based_limitations
QUESTION_TEXT: Which of the following accurately describes problems with rule-based fraud detection systems?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_rule_based_limitations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f6b70e57-091e-4d57-ad78-052057274949
OPTION_1: They analyze transactions individually rather than recognizing patterns across multiple attributes
OPTION_2_ID: 1be3eacc-5e0b-4dc9-9ff6-02567271dabb
OPTION_2: They produce high volumes of false alarms that waste analyst time
OPTION_3_ID: 17b0f79a-9243-4a53-9ef5-a62bc37094e0
OPTION_3: They require manual rule updates to respond to emerging fraud tactics
OPTION_4_ID: aab3090c-cab4-453e-b68b-4a9d4852a050
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct because the material confirms that rule-based systems look at one transaction at a time and miss the bigger picture, generate thousands of alerts that are mostly false alarms, and require hand-written if-then rules that must be maintained and rewritten rather than adapting automatically through retraining.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Rule-Based vs. Machine Learning Approaches
CONCEPT: Limitations of Rule-Based Fraud Detection
QUESTION_ID: 06b3ae56-4890-4e89-837c-179a88467ce4
QUESTION_KEY: Q2_rule_based_limitations_none
BASE_QUESTION_KEYS: Q2_rule_based_limitations
QUESTION_TEXT: Which of the following best describes a key limitation of rule-based fraud detection systems?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_rule_based_limitations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: db573e87-8e7b-437c-9d94-cf6338983588
OPTION_1: They require rewriting if-statements to adapt to new fraud patterns instead of retraining
OPTION_2_ID: 750ec2d5-47e0-41a3-b5c1-f7124444c0f7
OPTION_2: They can only process transactions in English-language formats
OPTION_3_ID: 587ab1f6-c6d5-43a6-ac5d-eb64e9e6fa3f
OPTION_3: They are prohibited by international banking regulations from flagging certain transaction types
OPTION_4_ID: bbf6f272-c701-44e0-829d-864b942f08e8
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The material explicitly states that rule-based systems require manual rule maintenance and cannot adapt without rewriting if-statements, whereas fine-tuned models adapt by retraining. OPTION_2 and OPTION_3 are not mentioned in the material and are not actual limitations of rule-based fraud detection systems.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Rule-Based vs. Machine Learning Approaches
CONCEPT: Limitations of Rule-Based Fraud Detection
QUESTION_ID: 5073c91e-42de-475a-aada-047131f5fba3
QUESTION_KEY: Q2_rule_based_limitations_match
BASE_QUESTION_KEYS: Q2_rule_based_limitations
QUESTION_TEXT: Match each limitation of rule-based fraud detection systems with its consequence.
| Limitation | Consequence |
|---|---|
| A. Examining transactions one at a time | 1. Real fraud signals go undetected |
| B. Requiring hand-written if-then rules | 2. Analysts waste hours reviewing false alarms |
| C. Missing subtle pattern combinations | 3. Systems cannot adapt without manual code rewriting |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_rule_based_limitations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4c20ee8c-779e-40c1-9f11-b597f132cf1a
OPTION_1: A→2, B→3, C→1
OPTION_2_ID: aca774eb-e707-4789-9efe-39ecf3fc1ddd
OPTION_2: A→1, B→2, C→3
OPTION_3_ID: 0938df7e-4350-4bbd-b691-68d1c38ceb19
OPTION_3: A→3, B→1, C→2
OPTION_4_ID: 816d2fa9-3492-4c99-b5fa-41c596e5f3c0
OPTION_4: A→2, B→1, C→3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The material states that examining transactions one at a time causes analysts to waste hours on false alarms (A→2), requiring hand-written rules means systems cannot adapt without rewriting code (B→3), and missing subtle pattern combinations allows real fraud to slip through undetected (C→1).
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Fraud Model Output and Behavior
CONCEPT: Defining fraud model output
QUESTION_ID: 38c139b3-dcf7-47e6-8c2c-85a400218cf0
QUESTION_KEY: Q3_fraud_model_output_v2
BASE_QUESTION_KEYS: Q3_fraud_model_output
QUESTION_TEXT: When the fraud detection model evaluates a transaction, what form does its risk assessment take?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_fraud_model_output
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8f259fe0-7842-4dd9-9bde-1c3f65b406dd
OPTION_1: A binary classification of HIGH or LOW risk
OPTION_2_ID: 57e2a414-ce7e-41cd-a761-376c38fab048
OPTION_2: A numerical confidence score ranging from 0 to 100
OPTION_3_ID: 94176331-eb82-4f20-94bc-9610dd019d23
OPTION_3: A list of triggered rule names and their conditions
OPTION_4_ID: 452a675b-cd69-4ae5-8d83-eb62b9d4ede5
OPTION_4: An approval status with a transaction ID reference
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The material explicitly defines the fraud detector's output as a structured risk verdict — **HIGH** or **LOW** — for each transaction evaluated.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Fraud Detection Model Outputs
CONCEPT: Defining Fraud Model Output Format
QUESTION_ID: 7fcaef73-08fa-43e8-b4b8-b1db47b3722c
QUESTION_KEY: Q3_fraud_model_output_fill
BASE_QUESTION_KEYS: Q3_fraud_model_output
QUESTION_TEXT: The fraud detection model produces a structured risk verdict of \_\_\_\_\_\_ for each transaction it processes.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_fraud_model_output
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 85fed8e3-89cc-473d-bb57-943140ce5299
OPTION_1: HIGH or LOW
OPTION_2_ID: 44eaf670-4b1f-46b5-a3f9-9d98b01c6c63
OPTION_2: FRAUD or LEGITIMATE
OPTION_3_ID: b975a20d-fec5-458d-a293-6646578e31ce
OPTION_3: APPROVED or DENIED
OPTION_4_ID: b8d279e9-1573-41b0-8a9b-9eeb57a7d3e7
OPTION_4: RISKY or SAFE
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The material explicitly states that the fraud detector outputs a structured risk verdict—HIGH or LOW—given any single transaction's details.
BLOOM_LEVEL: REMEMBER
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Fraud Model Output and Behavior
CONCEPT: Defining fraud model output
QUESTION_ID: 65504f8f-9964-4fbc-b1e3-c0931a3f72bb
QUESTION_KEY: Q3_fraud_model_output_tf_true
BASE_QUESTION_KEYS: Q3_fraud_model_output
QUESTION_TEXT: The fraud detection model produces a categorical risk verdict of either HIGH or LOW for each transaction it evaluates.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_fraud_model_output
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e44514c4-8769-41ee-b819-ac7097f78d0b
OPTION_1: True
OPTION_2_ID: 3cd19032-09b5-4913-904d-f2c416dc7143
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The material explicitly states that the fraud detector outputs a structured risk verdict — **HIGH** or **LOW** — given any single transaction's details.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Fraud Model Output and Behavior
CONCEPT: Defining fraud model output
QUESTION_ID: 8c95be3f-d718-4245-a415-77d2341fe657
QUESTION_KEY: Q3_fraud_model_output_tf_false
BASE_QUESTION_KEYS: Q3_fraud_model_output
QUESTION_TEXT: The fraud detection model outputs a probability score between 0 and 1 for each transaction it processes.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_fraud_model_output
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c4c793fb-2976-4fdc-84aa-9d11705ecf60
OPTION_1: True
OPTION_2_ID: fad0f1b5-9355-4095-bfd6-fad79c17b005
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct. The material specifies that the fraud detector outputs a structured risk verdict — **HIGH** or **LOW** — not a probability score between 0 and 1.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Fraud Detection Model Outputs
CONCEPT: Defining Fraud Model Output Format
QUESTION_ID: beffaafc-0b6a-492c-a850-4113e88471a5
QUESTION_KEY: Q3_fraud_model_output_sb_two
BASE_QUESTION_KEYS: Q3_fraud_model_output
QUESTION_TEXT: Statement I: The fraud detection model outputs a categorical risk verdict for each transaction. Statement II: The fraud detection model is designed so that analysts can audit and verify each decision through human-readable reasoning.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_fraud_model_output
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c2c9ee02-eaaa-44be-a83f-b59b86473d97
OPTION_1: Only Statement I is correct
OPTION_2_ID: e2beef06-653b-483b-8b58-20b1e53f008b
OPTION_2: Only Statement II is correct
OPTION_3_ID: ea1cb47f-e083-4aeb-8557-d47e401d3e89
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: 3d119520-0477-4738-9799-1d9296a2b3d7
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct. Statement I is true—the material explicitly states the fraud detector outputs a structured risk verdict (HIGH or LOW), which is categorical. Statement II is independently true—the material states that reasoning is human-readable so analysts can audit each call, making this a distinct and verifiable claim about model design.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Fraud Detection Model Outputs
CONCEPT: Defining Fraud Model Output Format
QUESTION_ID: 20fa9311-20d7-4539-b604-e2f6913a1bcf
QUESTION_KEY: Q3_fraud_model_output_multi
BASE_QUESTION_KEYS: Q3_fraud_model_output
QUESTION_TEXT: Which of the following accurately describe the fraud detection model's output? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_fraud_model_output
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c3ca5fd7-4142-40ab-ab55-bc452411dbe4
OPTION_1: It produces a structured risk verdict for each transaction
OPTION_2_ID: aebb5b38-50c8-4ce7-9e5b-4f1148a52d29
OPTION_2: It classifies transactions as either HIGH or LOW risk
OPTION_3_ID: aa691b49-289c-4933-bd27-6cd7a44cbc14
OPTION_3: It provides human-readable reasoning so analysts can audit each decision
OPTION_4_ID: d57c578f-e88c-4a1a-8153-ac2beceeb924
OPTION_4: It generates a probability score between 0 and 1
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are correct. The material states the fraud detector outputs a structured risk verdict—HIGH or LOW—and that reasoning is human-readable so analysts can audit each call. OPTION_4 is incorrect; the model outputs categorical verdicts (HIGH or LOW), not continuous probability scores.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Fraud Detection Model Outputs
CONCEPT: Defining Fraud Model Output Format
QUESTION_ID: 61516a99-a3e4-4ee8-add7-ed2c3ec7f4d5
QUESTION_KEY: Q3_fraud_model_output_all
BASE_QUESTION_KEYS: Q3_fraud_model_output
QUESTION_TEXT: Which of the following are characteristics of the fraud detection model's output?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_fraud_model_output
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ac14fea5-8fd6-4b41-a5cb-f36522b916ba
OPTION_1: The verdict is categorical, not a continuous numerical score
OPTION_2_ID: c74f5f2c-6301-4257-9c58-7a4edbf11121
OPTION_2: The verdict classifies risk as either HIGH or LOW
OPTION_3_ID: 724a9f76-6b26-401f-9f52-0bb44f9af654
OPTION_3: The reasoning is human-readable for analyst audit and verification
OPTION_4_ID: a5113bd9-5479-4e5a-85de-343ac5fba9c0
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. All three statements are independently supported by the material: the fraud detector outputs a categorical verdict (OPTION_1), specifically HIGH or LOW (OPTION_2), and the material states that reasoning is human-readable so analysts can audit each call (OPTION_3).
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Dataset Sources and Selection
CONCEPT: Describing dataset source
QUESTION_ID: 03721cfc-7743-4a13-8aad-33016ca45a94
QUESTION_KEY: Q6_dataset_source_v2
BASE_QUESTION_KEYS: Q6_dataset_source
QUESTION_TEXT: Among the labeled data sources mentioned for fraud detection projects, which one did the project team choose and why?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: describing_dataset_source
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a2eda8da-4a44-4351-970d-e26f46ee69fb
OPTION_1: HuggingFace Hub, because the dataset is cleaned, version-tracked, and downloadable in one line of Python
OPTION_2_ID: 86733a60-b590-43d4-998d-3a9c0fda7382
OPTION_2: Kaggle datasets, because they contain real bank transaction data with millions of labeled examples
OPTION_3_ID: 9c0dc6a8-0120-4c70-91a4-a2da97d9bdee
OPTION_3: Company internal data warehouse, because it provides automatic fraud-legitimate transaction balancing
OPTION_4_ID: 8877e4a1-aab0-4e77-9eb3-57e7423a6014
OPTION_4: Government data portals, because they offer free access to real-time financial transaction records
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The material explicitly states that HuggingFace was selected because the dataset is cleaned, tracked by version, and downloadable in a single line of Python — offering data quality and convenience advantages over other sources like Kaggle, public portals, or company warehouses.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Dataset Sources and Selection
CONCEPT: Describing dataset source
QUESTION_ID: 3d4f48df-c99b-4698-88d2-9918c724a0fa
QUESTION_KEY: Q6_dataset_source_fill
BASE_QUESTION_KEYS: Q6_dataset_source
QUESTION_TEXT: The fraud detection dataset was sourced from \_\_\_\_\_\_ because it provides cleaned, version-tracked data that can be downloaded in a single line of Python.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: describing_dataset_source
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6554116e-9272-4faf-90dc-57d39dd72329
OPTION_1: HuggingFace Hub
OPTION_2_ID: c21b8a7d-6fbe-4f15-bdf8-924bf75accb9
OPTION_2: Kaggle datasets
OPTION_3_ID: a74fb148-8417-4e80-b954-79cdcec31022
OPTION_3: Company internal data warehouses
OPTION_4_ID: 0a6f6610-e78e-423f-937c-63857b9040b2
OPTION_4: Government data portals
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The material states that HuggingFace Hub was selected as the source because the dataset is cleaned, tracked by version, and downloadable in a single line of Python.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Dataset Selection and Sources
CONCEPT: Selecting Dataset Sources
QUESTION_ID: d5daef8b-b59f-4700-bdfd-2226deea3420
QUESTION_KEY: Q6_dataset_source_tf_true
BASE_QUESTION_KEYS: Q6_dataset_source
QUESTION_TEXT: The Cifer Fraud Detection Dataset on HuggingFace Hub contains 21 million synthetic transactions labeled as fraud or legitimate.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: describing_dataset_source
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c22cc07f-f7c1-4ede-951a-85e1c188d1da
OPTION_1: True
OPTION_2_ID: 70276f36-69e8-43da-a6d5-62626739fa24
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The material explicitly states that the Cifer Fraud Detection Dataset contains 21 million synthetic financial transactions based on the PaySim simulator, labeled as fraud or legitimate.
BLOOM_LEVEL: REMEMBER
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Dataset Selection and Sources
CONCEPT: Selecting Dataset Sources
QUESTION_ID: bfaec528-e03a-41f0-8734-9c4e99f2a22d
QUESTION_KEY: Q6_dataset_source_tf_false
BASE_QUESTION_KEYS: Q6_dataset_source
QUESTION_TEXT: The fraud detection dataset was selected from Kaggle because it provides real-time access to active bank transaction streams without requiring permission.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: describing_dataset_source
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a0d63576-f73b-455b-972e-a3466a2d5710
OPTION_1: True
OPTION_2_ID: 58c83ae2-69ea-4ec3-aa3a-68c340b7403e
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct. The material states that HuggingFace Hub was selected, not Kaggle. Additionally, the material does not mention real-time access to active bank streams as a feature of any dataset source; it describes the Cifer dataset as synthetic transactions, not real-time bank data.
BLOOM_LEVEL: REMEMBER
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Dataset Selection and Sources
CONCEPT: Reasons for Selecting HuggingFace Hub
QUESTION_ID: 587d394f-5ac8-4878-880a-efcd348db2dd
QUESTION_KEY: Q6_dataset_source_sb_two
BASE_QUESTION_KEYS: Q6_dataset_source
QUESTION_TEXT: Statement I: HuggingFace Hub was selected because the dataset is cleaned and version-tracked for reproducibility. Statement II: HuggingFace Hub was selected because it is the only platform that hosts financial datasets with more than 10 million rows.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: describing_dataset_source
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ca10f394-07e0-491b-a93e-bbe266e9290d
OPTION_1: Only Statement I is correct
OPTION_2_ID: 8ce1dc4b-a650-47f8-a7d4-bd335c852a1b
OPTION_2: Only Statement II is correct
OPTION_3_ID: f5683adb-cf4c-40b0-a5d3-4d33a2bb95b2
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: 1820114b-60f0-4b62-b730-167ed7f6a140
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I is true—the material explicitly states HuggingFace was chosen because the dataset is cleaned, tracked by version, and downloadable in a single line of Python. Statement II is false—the material does not claim HuggingFace is the only platform with large financial datasets; it simply lists HuggingFace as one of several labeled data sources.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Dataset Sources and Selection
CONCEPT: Describing dataset source
QUESTION_ID: 51d7d79d-e904-4e72-8519-4a56cdacf67c
QUESTION_KEY: Q6_dataset_source_multi
BASE_QUESTION_KEYS: Q6_dataset_source
QUESTION_TEXT: Which of the following are advantages of using HuggingFace Hub for the fraud detection dataset? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: describing_dataset_source
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 08943081-0ad2-4f2d-a7bd-139a6741521b
OPTION_1: The dataset is cleaned and ready for use
OPTION_2_ID: 2743270e-9078-4b4f-90bd-0f3444e1d20a
OPTION_2: The dataset is version-tracked for reproducibility
OPTION_3_ID: cbe5c3c5-50d4-4de3-a7d7-e99ef5f0e676
OPTION_3: The dataset can be downloaded in a single line of Python
OPTION_4_ID: dea4a696-b263-4ac8-b160-a6ae6b65c1f5
OPTION_4: The dataset automatically balances fraud and legitimate transactions
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are correct. The material states that HuggingFace was selected because the dataset is cleaned, tracked by version, and downloadable in a single line of Python. OPTION_4 is incorrect — automatic balancing is not mentioned as a feature of HuggingFace; the material discusses balancing as a separate preprocessing step.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Dataset Selection and Sources
CONCEPT: Reasons for Selecting HuggingFace Hub
QUESTION_ID: 9bec419b-29a4-41d6-81fd-a1ddc92744e6
QUESTION_KEY: Q6_dataset_source_all
BASE_QUESTION_KEYS: Q6_dataset_source
QUESTION_TEXT: Which of the following are reasons HuggingFace Hub was selected for the fraud detection dataset?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: describing_dataset_source
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 16a48f79-2f68-40a1-89d7-21d56833f465
OPTION_1: The dataset is cleaned and of high quality
OPTION_2_ID: 202f8b39-2403-40a2-a36f-c81997e12c44
OPTION_2: The dataset is version-tracked for reproducibility and consistency
OPTION_3_ID: ea3d1ed3-c31d-4b27-94cc-089582b201f1
OPTION_3: The dataset is downloadable in a single line of Python code
OPTION_4_ID: 09986b86-bdc6-4cad-b471-4765f063c522
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. All three reasons are explicitly stated in the material as advantages of HuggingFace Hub: the dataset is cleaned, tracked by version, and downloadable in a single line of Python.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Dataset Selection and Sources
CONCEPT: Reasons for Selecting HuggingFace Hub
QUESTION_ID: 7785b017-1f2e-46d4-bb41-c8934e3051a7
QUESTION_KEY: Q6_dataset_source_none
BASE_QUESTION_KEYS: Q6_dataset_source
QUESTION_TEXT: Which of the following describes where labeled fraud data can be sourced?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: describing_dataset_source
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 21992b47-7462-4616-821b-81d93a2ebed7
OPTION_1: Kaggle datasets, public government data portals, and company internal data warehouses
OPTION_2_ID: 8d67c503-2af3-413b-95ff-17b4569611cd
OPTION_2: Only from bank internal systems that require special regulatory approval
OPTION_3_ID: b41b68a4-c2d7-4f4f-bbf3-343d94b1565c
OPTION_3: Exclusively from real-time transaction feeds that update every second
OPTION_4_ID: 0e257704-60ac-4df6-a37a-791352595a99
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The material explicitly states that labeled data lives in many places, including Kaggle datasets, public and government data portals, and company internal data warehouses. OPTION_2 and OPTION_3 are not mentioned in the material.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Model
SUB_TOPIC: Dataset Selection and Sources
CONCEPT: Dataset Characteristics and Sources
QUESTION_ID: 24a29f32-29da-4e06-a973-1edcc1a7f7c6
QUESTION_KEY: Q6_dataset_source_match
BASE_QUESTION_KEYS: Q6_dataset_source
QUESTION_TEXT: Match each dataset source with its key characteristic or role.
| Dataset Source | Characteristic |
|---|---|
| A. HuggingFace Hub | 1. Contains patterns across millions of table rows that must be learned, not retrieved |
| B. Kaggle datasets | 2. Cleaned, version-tracked, and downloadable in one line of Python |
| C. Company internal data warehouse | 3. One of many places where labeled data exists |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: describing_dataset_source
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 673e1b2d-16e3-4e7d-a43e-a3e7bd7a9cd2
OPTION_1: A→2, B→3, C→1
OPTION_2_ID: fdc865c4-1197-4395-8a3c-396d75b68a1a
OPTION_2: A→3, B→1, C→2
OPTION_3_ID: 2cf34433-c422-4b99-9af2-f1cc9227f2a0
OPTION_3: A→2, B→1, C→3
OPTION_4_ID: aecfb78e-4a2d-4b4e-8787-093414bd5418
OPTION_4: A→1, B→3, C→2
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. HuggingFace Hub was selected because the dataset is cleaned, version-tracked, and downloadable in one line of Python (A→2). Kaggle is listed as one of many places where labeled data exists (B→3). The company internal data warehouse contains patterns across millions of table rows that must be learned through fine-tuning, not retrieved as documents (C→1).
BLOOM_LEVEL: UNDERSTAND
-END-

TOPIC: Building a Fraud Detection Fine-Tuning Pipeline
SUB_TOPIC: Step 2: Loading and Balancing the Dataset
CONCEPT: installing datasets package
QUESTION_ID: 9a8c3f1d-512c-40df-9b85-9bb63dc93820
QUESTION_KEY: Q002_INSTALL_DATASETS
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What is the primary purpose of installing the `datasets` package before working with HuggingFace datasets?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: installing_datasets_package
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 849dfc3a-24f8-4e65-9610-359418f1e155
OPTION_1: It encrypts dataset files to protect sensitive transaction data from unauthorized access
OPTION_2_ID: 2ce6a0e9-22e7-4ee3-97c5-ce9a9287a833
OPTION_2: It provides functions for downloading, filtering, and transforming datasets from HuggingFace Hub
OPTION_3_ID: d3042b09-b4e8-4196-8682-4574e86e1473
OPTION_3: It automatically balances imbalanced datasets by removing duplicate rows
OPTION_4_ID: b7900d9b-9f7c-4e93-a08b-64293d02b8b3
OPTION_4: It converts table-format data into conversational format without requiring custom code
CORRECT_OPTION: OPTION_2
EXPLANATION: The `datasets` package provides the core functions (`load_dataset()`, `.filter()`, `.map()`) needed to download, filter, and transform datasets directly from HuggingFace Hub.
BLOOM_LEVEL: UNDERSTAND
-END-


TOPIC: Building a Fraud Detection Fine-Tuning Pipeline
SUB_TOPIC: Step 3: Converting to Conversational Format
CONCEPT: understanding conversational format
QUESTION_ID: cc68889c-2a9e-4764-80c2-5b873e34eb49
QUESTION_KEY: Q008_CONVERSATIONAL_FORMAT
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why must the fraud detection dataset be converted from table rows into a conversational format with user and assistant messages?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_conversational_format
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0c227de7-7d4b-4464-89c7-ac401bb98159
OPTION_1: Conversational format reduces file size, allowing larger datasets to fit in Colab memory
OPTION_2_ID: c25fe70b-ba67-460e-a340-75b7474bc2dd
OPTION_2: The model is instruction-tuned and expects training data in user-assistant conversation structure, not raw table rows
OPTION_3_ID: 90763464-0dd1-496f-93e2-dcd733d33b71
OPTION_3: Conversational format automatically removes fraudulent transactions, leaving only legitimate ones for training
OPTION_4_ID: 4fddffde-bf0f-449e-8c84-7f812904c5cf
OPTION_4: Converting to conversations prevents the dataset from becoming imbalanced during the fine-tuning process
CORRECT_OPTION: OPTION_2
EXPLANATION: Instruction-tuned models are trained to respond to conversations; training data must match this format with user messages (input) and assistant messages (expected output) for the model to learn properly.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Fraud Detection Fine-Tuning Pipeline
SUB_TOPIC: Step 2: Loading and Balancing the Dataset
CONCEPT: installing datasets package
QUESTION_ID: c65f711c-5b93-405d-ba19-3478f359dd29
QUESTION_KEY: Q002_INSTALL_DATASETS_v2
BASE_QUESTION_KEYS: Q002_INSTALL_DATASETS
QUESTION_TEXT: Before working with HuggingFace datasets in this fraud detection pipeline, the `datasets` package must be installed. Which of the following best describes what this package enables?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: installing_datasets_package
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3d31add1-92de-400e-a5c2-aca045abdd3d
OPTION_1: Downloading, filtering, and transforming datasets directly from HuggingFace Hub
OPTION_2_ID: b9b99e73-7ea8-45bc-bb89-5d73fc5ce02f
OPTION_2: Automatically splitting raw data into train, validation, and test sets
OPTION_3_ID: 0f6e6967-1ad3-4909-a9fb-b1f0afccbdd0
OPTION_3: Converting fraud labels from numeric to categorical formats
OPTION_4_ID: a018478d-de1a-43ea-aa10-360ae6ed7bda
OPTION_4: Storing datasets locally in encrypted format for security compliance
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The `datasets` package provides core functions like `load_dataset()`, `.filter()`, and `.map()` that enable downloading, filtering, and transforming datasets from HuggingFace Hub. The other options describe tasks that either happen after installation or are not the package's primary purpose.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Fraud Detection Fine-Tuning Pipeline
SUB_TOPIC: Step 2: Loading and Balancing the Dataset
CONCEPT: installing datasets package
QUESTION_ID: e564b10c-61ea-40a6-972a-364dba1149bd
QUESTION_KEY: Q002_INSTALL_DATASETS_fill
BASE_QUESTION_KEYS: Q002_INSTALL_DATASETS
QUESTION_TEXT: The `datasets` package provides \_\_\_\_\_\_\_ for downloading, filtering, and transforming datasets from HuggingFace Hub, making it essential before working with the Cifer fraud detection dataset.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: installing_datasets_package
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6860c349-8497-4371-8873-b6726d920f28
OPTION_1: functions
OPTION_2_ID: df36c0b6-e397-432b-8498-14b3e64364f3
OPTION_2: encryption protocols
OPTION_3_ID: 83675b32-e681-4f0a-b673-dfc8053a4ddd
OPTION_3: neural network models
OPTION_4_ID: 4fbf33fa-c661-4f18-b973-ad980aa533ea
OPTION_4: cloud storage credentials
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The `datasets` package provides functions (such as `load_dataset()`, `.filter()`, and `.map()`) that enable the core operations needed to work with HuggingFace datasets. The other options are not provided by this package.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Fraud Detection Fine-Tuning Pipeline
SUB_TOPIC: Step 2: Loading and Balancing the Dataset
CONCEPT: installing datasets package
QUESTION_ID: eb3752c8-52a6-4808-ba5f-7f7e2f59a4d7
QUESTION_KEY: Q002_INSTALL_DATASETS_tf_true
BASE_QUESTION_KEYS: Q002_INSTALL_DATASETS
QUESTION_TEXT: The `datasets` package must be installed to access functions that download and transform datasets from HuggingFace Hub.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: installing_datasets_package
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 03e05c49-a5fc-4a1a-8a06-b800e8ccc3bf
OPTION_1: True
OPTION_2_ID: 1d4d971a-38d3-4c3e-85ad-15e208cc5c0a
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The reading material explicitly states that the `datasets` library provides functions for downloading, filtering, and transforming datasets from HuggingFace Hub, and it must be installed before working with these datasets.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Fraud Detection Fine-Tuning Pipeline
SUB_TOPIC: Step 2: Loading and Balancing the Dataset
CONCEPT: installing datasets package
QUESTION_ID: e73804fd-0a29-4ae4-86ac-68c9c171407c
QUESTION_KEY: Q002_INSTALL_DATASETS_tf_false
BASE_QUESTION_KEYS: Q002_INSTALL_DATASETS
QUESTION_TEXT: Installing the `datasets` package automatically balances imbalanced datasets by removing duplicate rows without requiring additional filtering steps.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: installing_datasets_package
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d1813cd9-5289-4a55-bea1-69b2155d632d
OPTION_1: True
OPTION_2_ID: 30a1c0f3-e24f-4d9e-a728-7e60d80d5c67
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct. The `datasets` package provides functions for downloading and transforming data, but balancing an imbalanced dataset requires explicit filtering and sampling steps (as shown in Step 2 with `.filter()` and `.select()` methods). The package does not automatically balance datasets.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Fraud Detection Fine-Tuning Pipeline
SUB_TOPIC: Step 2: Loading and Balancing the Dataset
CONCEPT: installing datasets package
QUESTION_ID: d9415c2e-c49e-4b8f-8e07-1b84f07ffa9c
QUESTION_KEY: Q002_INSTALL_DATASETS_sb_two
BASE_QUESTION_KEYS: Q002_INSTALL_DATASETS
QUESTION_TEXT: Statement I: The `datasets` package provides functions for downloading and filtering datasets from HuggingFace Hub. Statement II: The `datasets` package automatically converts table-format data into conversational format without requiring custom code.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: installing_datasets_package
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 92bd498e-7506-4759-b378-c9f8ceb2cd3c
OPTION_1: Only Statement I
OPTION_2_ID: 9ba5ca00-a83b-4200-9825-46d41078d63e
OPTION_2: Only Statement II
OPTION_3_ID: 4904690d-0920-4d6b-b3b0-88a0050bcfe0
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: a9a53c74-7edf-40b3-bd86-4d10d5b7d504
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I is true — the `datasets` package provides functions like `load_dataset()` and `.filter()` for downloading and filtering. Statement II is false — converting to conversational format requires a custom function (as shown in Step 3 with `create_conversation()`), not automatic conversion by the package.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Fraud Detection Fine-Tuning Pipeline
SUB_TOPIC: Step 2: Loading and Balancing the Dataset
CONCEPT: installing datasets package
QUESTION_ID: e4bb6677-dca6-4bed-a0d4-3c16149af1bd
QUESTION_KEY: Q002_INSTALL_DATASETS_multi
BASE_QUESTION_KEYS: Q002_INSTALL_DATASETS
QUESTION_TEXT: Which of the following are functions or capabilities provided by the `datasets` package? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: installing_datasets_package
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f6e6ef8c-65d1-4115-83b9-5461a00b7621
OPTION_1: Downloading datasets from HuggingFace Hub using load_dataset()
OPTION_2_ID: cb37d138-fbf2-4a2b-bb7b-32d061251529
OPTION_2: Filtering dataset rows based on conditions using .filter()
OPTION_3_ID: 5389cfb7-bbc7-45ef-95a0-a27ad5e7fa28
OPTION_3: Encrypting sensitive transaction data for compliance
OPTION_4_ID: 0ec8a5b8-97ff-4c70-871d-dc2f95d848be
OPTION_4: Transforming dataset structure using .map()
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are correct. The reading material explicitly describes these three capabilities: `load_dataset()` for downloading, `.filter()` for filtering rows, and `.map()` for transforming data. OPTION_3 is incorrect — encryption is not a function provided by the `datasets` package.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Fraud Detection Fine-Tuning Pipeline
SUB_TOPIC: Step 2: Loading and Balancing the Dataset
CONCEPT: installing datasets package
QUESTION_ID: ca07a342-4d0b-4a1d-bca4-8b512b8bbfe3
QUESTION_KEY: Q002_INSTALL_DATASETS_all
BASE_QUESTION_KEYS: Q002_INSTALL_DATASETS
QUESTION_TEXT: Which of the following are true about the `datasets` package?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: installing_datasets_package
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 65cf9f1a-4e97-4437-ad6a-1fac7fa53e92
OPTION_1: It provides the load_dataset() function to download datasets from HuggingFace Hub
OPTION_2_ID: a942dbf0-9551-40f0-992b-fc7f7e481bb2
OPTION_2: It includes filtering methods like .filter() to select specific rows from a dataset
OPTION_3_ID: 423d6387-5055-4735-b149-a33b3c93597d
OPTION_3: It enables transformation of dataset structure through methods like .map()
OPTION_4_ID: 89350350-b877-475a-97ea-918eb6a9446a
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. All three statements are true according to the reading material. The `datasets` package provides `load_dataset()` for downloading, `.filter()` for filtering rows, and `.map()` for transforming dataset structure — all essential functions used in Step 2 of the pipeline.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Fraud Detection Fine-Tuning Pipeline
SUB_TOPIC: Step 2: Loading and Balancing the Dataset
CONCEPT: installing datasets package
QUESTION_ID: 43f3ceb9-d798-42c0-9990-be834568331e
QUESTION_KEY: Q002_INSTALL_DATASETS_none
BASE_QUESTION_KEYS: Q002_INSTALL_DATASETS
QUESTION_TEXT: Which of the following is a primary function of the `datasets` package?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: installing_datasets_package
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 37ea0dfe-746e-4d81-a91c-cafbd5b1c597
OPTION_1: Compressing large datasets to reduce storage requirements
OPTION_2_ID: 3d94a5d9-f818-407c-8c66-57746082fed5
OPTION_2: Automatically training machine learning models on raw data
OPTION_3_ID: c05a4d04-5300-4f9e-8090-3c7356121423
OPTION_3: Generating synthetic fraud transactions for augmentation
OPTION_4_ID: d3826948-4e09-4ff2-970d-6ae183d5d92e
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. None of the listed options describe actual functions of the `datasets` package. The package's primary purposes are downloading, filtering, and transforming datasets from HuggingFace Hub — not compression, automatic model training, or synthetic data generation.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning LLMs for Fraud Detection
SUB_TOPIC: Dataset Preparation and Loading
CONCEPT: HuggingFace datasets library functions
QUESTION_ID: 5a1df6bc-8ee2-44bd-8572-51dd6671a622
QUESTION_KEY: Q002_INSTALL_DATASETS_match
BASE_QUESTION_KEYS: Q002_INSTALL_DATASETS
QUESTION_TEXT: Match each `datasets` package function or method with its primary purpose.
| Function/Method | Purpose |
|---|---|
| A. load_dataset() | 1. Apply a custom function to every row in a dataset |
| B. .filter() | 2. Download a dataset from HuggingFace Hub using its repo name |
| C. .map() | 3. Keep only rows where a condition returns True |
Which pairing is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: installing_datasets_package
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ea9b48e0-bed6-453a-9dda-20c31d31f8c2
OPTION_1: A-2, B-3, C-1
OPTION_2_ID: 07a11f80-8f6d-444e-a736-4a44237d70af
OPTION_2: A-1, B-2, C-3
OPTION_3_ID: 9b4cabca-7079-41ad-9089-eeafb06c42e4
OPTION_3: A-3, B-1, C-2
OPTION_4_ID: ef71ad9f-3b1a-4bf2-a148-cdef949b1ef2
OPTION_4: A-2, B-1, C-3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. `load_dataset()` downloads datasets from HuggingFace Hub (2), `.filter()` keeps rows where a condition is true (3), and `.map()` applies a custom function to every row (1). These mappings reflect the exact usage described in Step 2 and Step 3 of the reading material.
BLOOM_LEVEL: Remember
-END-

TOPIC: Building a Fraud Detection Fine-Tuning Pipeline
SUB_TOPIC: Step 3: Converting to Conversational Format
CONCEPT: understanding conversational format
QUESTION_ID: 06e2be2c-754b-4c15-824b-3e1abcdd0982
QUESTION_KEY: Q008_CONVERSATIONAL_FORMAT_v2
BASE_QUESTION_KEYS: Q008_CONVERSATIONAL_FORMAT
QUESTION_TEXT: What is the primary reason the fraud detection model requires training data structured as user-assistant message pairs rather than plain table rows?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_conversational_format
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 60a09a9a-fbe0-45c8-ba91-87e65f663b92
OPTION_1: The model was instruction-tuned to respond to conversation structures during its original training
OPTION_2_ID: 4c8cc277-6e48-45fe-91bb-d53b8327f9b6
OPTION_2: Table rows consume more GPU memory than conversational formats in Colab
OPTION_3_ID: 4868e0bd-8b60-4ce8-b248-40be80be38a6
OPTION_3: Converting to conversations automatically balances fraud and legitimate transaction counts
OPTION_4_ID: 7c7b9dc2-e529-48a8-9aba-5578c28217b9
OPTION_4: Conversational format allows the dataset to be split into train, validation, and test sets
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because instruction-tuned models are trained to respond to conversations; training data must match this format with user messages (input) and assistant messages (expected output) for the model to learn properly.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Fraud Detection Fine-Tuning Pipeline
SUB_TOPIC: Step 3: Converting to Conversational Format
CONCEPT: understanding conversational format
QUESTION_ID: bd83596a-f71f-4ca2-b33e-e61124ccaa1e
QUESTION_KEY: Q008_CONVERSATIONAL_FORMAT_fill
BASE_QUESTION_KEYS: Q008_CONVERSATIONAL_FORMAT
QUESTION_TEXT: In the conversational format, each transaction row is transformed into a user message containing \_\_\_\_\_\_\_ and an assistant message containing the fraud risk label.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_conversational_format
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: af6e91a6-21d3-4d0e-bec7-5792524a8ea2
OPTION_1: transaction details formatted as a question
OPTION_2_ID: 8c15bf8b-1bed-4b80-b9bb-0cda31482fca
OPTION_2: the isFraud column value only
OPTION_3_ID: 1a0c43a4-17b6-4962-b1dd-74a2b6ffb3a9
OPTION_3: a Python dictionary with all raw column names
OPTION_4_ID: 565712f0-1db3-40e3-9d2d-ada2416be722
OPTION_4: the model's prediction before fine-tuning
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because the user message contains transaction details (type, amount, sender and recipient balances) formatted as a question for the model to analyze, while the assistant message provides the expected output (HIGH or LOW fraud risk).
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Fraud Detection Fine-Tuning Pipeline
SUB_TOPIC: Step 3: Converting to Conversational Format
CONCEPT: understanding conversational format
QUESTION_ID: 1416ddee-c1f8-4b35-851b-6803fcab0f57
QUESTION_KEY: Q008_CONVERSATIONAL_FORMAT_tf_true
BASE_QUESTION_KEYS: Q008_CONVERSATIONAL_FORMAT
QUESTION_TEXT: True or False: The conversational format wraps each transaction into a structure with a user role message and an assistant role message, matching the instruction-tuned model's expected input format.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_conversational_format
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 08fa47f3-a0de-437a-850e-36e521b82936
OPTION_1: True
OPTION_2_ID: 536f4bcc-7494-42fd-8eb1-1097e975ddaf
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because the reading material explicitly states that the model is instruction-tuned and expects training data in user-assistant conversation structure, with each transaction becoming a user message (input) and assistant message (expected output).
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Fraud Detection Fine-Tuning Pipeline
SUB_TOPIC: Step 3: Converting to Conversational Format
CONCEPT: understanding conversational format
QUESTION_ID: b03721ad-d7a1-4f97-9feb-8046ee9be548
QUESTION_KEY: Q008_CONVERSATIONAL_FORMAT_tf_false
BASE_QUESTION_KEYS: Q008_CONVERSATIONAL_FORMAT
QUESTION_TEXT: True or False: Converting table rows to conversational format eliminates the need for dataset balancing because the conversation structure automatically handles imbalanced fraud and legitimate transaction ratios.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_conversational_format
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 46ec85ad-3d77-4a14-beda-875a45044906
OPTION_1: True
OPTION_2_ID: 5ecf0561-1f33-4713-b3cb-022ff6c64a8d
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct because dataset balancing (Step 2) and format conversion (Step 3) are separate concerns. Balancing addresses the imbalance problem by sampling 500 fraud and 500 legitimate rows; conversion to conversational format addresses the shape problem by restructuring rows into user-assistant messages. Neither step replaces the other.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Fraud Detection Fine-Tuning Pipeline
SUB_TOPIC: Step 3: Converting to Conversational Format
CONCEPT: understanding conversational format
QUESTION_ID: 6c61c8d5-1a91-4ee8-855c-a34dd937055c
QUESTION_KEY: Q008_CONVERSATIONAL_FORMAT_sb_two
BASE_QUESTION_KEYS: Q008_CONVERSATIONAL_FORMAT
QUESTION_TEXT: Consider the following statements about conversational format conversion:
Statement I: The `.map()` function applies the `create_conversation()` function to every row in the dataset and adds a new "messages" column.
Statement II: The assistant message in the conversation contains the transaction type and amount, while the user message contains the fraud risk label.
Which statement(s) is/are correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_conversational_format
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e2b19390-1784-43ae-96d6-f40731b8bcae
OPTION_1: Only Statement I
OPTION_2_ID: a1de8d73-040c-4a5c-9b5c-d98102c91c2c
OPTION_2: Only Statement II
OPTION_3_ID: a0823fe3-1c05-4516-8721-13367362d876
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 73ad9e15-63e2-4a5d-8b3f-f4d265a43b74
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because Statement I accurately describes how `.map()` applies the conversion function to all 1,000 rows and produces a dataset with a new "messages" column. Statement II is incorrect because it reverses the roles: the user message contains transaction details (type, amount, balances), and the assistant message contains the fraud risk label (HIGH or LOW).
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Fraud Detection Fine-Tuning Pipeline
SUB_TOPIC: Step 3: Converting to Conversational Format
CONCEPT: understanding conversational format
QUESTION_ID: 06e60e2f-2744-4b0d-9c4f-c4ab7a338a34
QUESTION_KEY: Q008_CONVERSATIONAL_FORMAT_multi
BASE_QUESTION_KEYS: Q008_CONVERSATIONAL_FORMAT
QUESTION_TEXT: Which of the following are components of the conversational format structure required by instruction-tuned models? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_conversational_format
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4d87aa6b-82af-4277-9cf4-e56751ce1df5
OPTION_1: A user message containing the input (transaction details formatted as a question)
OPTION_2_ID: ca494a99-d930-4438-a0a0-ff4f67c500fa
OPTION_2: An assistant message containing the expected output (fraud risk label)
OPTION_3_ID: dc4e2a37-37d8-41f2-a5da-058b2dd4c3ee
OPTION_3: A messages list that wraps both user and assistant message dictionaries
OPTION_4_ID: d4818369-b47a-4061-8e3a-b7dd5c60767e
OPTION_4: The raw isFraud column value stored separately from the messages structure
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are correct because the conversational format requires a "messages" list containing dictionaries with role ("user" or "assistant") and content fields. The user message provides transaction details, the assistant message provides the fraud risk label (HIGH or LOW), and both are wrapped in the messages structure. OPTION_4 is incorrect because the isFraud value is converted into the assistant message content (HIGH or LOW), not stored separately.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Fine-Tuning LLMs for Fraud Detection
SUB_TOPIC: Conversational Format Conversion
CONCEPT: Why conversational format is required for instruction-tuned models
QUESTION_ID: 27780b6a-da9f-4d47-8626-8e584531fb25
QUESTION_KEY: Q008_CONVERSATIONAL_FORMAT_all
BASE_QUESTION_KEYS: Q008_CONVERSATIONAL_FORMAT
QUESTION_TEXT: Why is the dataset converted to conversational format before fine-tuning?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_conversational_format
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: db60ce45-d080-4e4a-ab09-5d1673cb1dd9
OPTION_1: Instruction-tuned models were trained to respond to conversations, not table rows
OPTION_2_ID: 7249a400-30a3-4cf2-aa84-23ba48f47d0f
OPTION_2: Conversational format enables the model to learn fraud patterns from structured user-assistant exchanges
OPTION_3_ID: a7dd70cc-04dd-4c96-9615-b6046a79dacf
OPTION_3: The format change allows the trainer to properly pair transaction inputs with fraud/legitimate labels
OPTION_4_ID: 691112e3-1203-4dc6-bf95-788f940ce216
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. All three statements are independently accurate. OPTION_1 explains the model's training paradigm, OPTION_2 describes how the format supports learning, and OPTION_3 explains the practical pairing of inputs and outputs. Together, they fully justify why Step 3 converts the balanced dataset to conversational format before training.
BLOOM_LEVEL: Understand
-END-
TOPIC: Fine-Tuning LLMs for Fraud Detection
SUB_TOPIC: Conversational Format Conversion
CONCEPT: Components and mechanics of conversational format conversion
QUESTION_ID: e612e8e7-3407-4fdf-8201-314542384eef
QUESTION_KEY: Q008_CONVERSATIONAL_FORMAT_match
BASE_QUESTION_KEYS: Q008_CONVERSATIONAL_FORMAT
QUESTION_TEXT: Match each component of the conversion process with its role or output.
| Component | Role or Output |
|---|---|
| A. `create_conversation()` function | 1. Applies the conversion function to all 1,000 rows in the dataset |
| B. `.map()` method | 2. Transaction details (type, amount, balances) formatted as a question |
| C. User message content | 3. Transforms a single row into a dict with "messages" key containing role dictionaries |
| D. Assistant message content | 4. Fraud risk label ("HIGH" for fraud, "LOW" for legitimate) |
Which pairing is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_conversational_format
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f4779499-2945-41e3-a819-7d0b995e572c
OPTION_1: A-3, B-1, C-2, D-4
OPTION_2_ID: a2fffb66-5adb-415e-a05b-0435aa1095c5
OPTION_2: A-1, B-3, C-4, D-2
OPTION_3_ID: 137c3879-f74a-4a91-92b1-16550c115da5
OPTION_3: A-2, B-4, C-1, D-3
OPTION_4_ID: 81689600-b9d8-497a-ba34-fbf8d460979a
OPTION_4: A-4, B-2, C-3, D-1
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The `create_conversation()` function transforms a single row into the required dict structure (3), the `.map()` method applies this function across all rows (1), the user message contains transaction details formatted as a question (2), and the assistant message contains the fraud risk label (4). This mapping reflects the exact workflow described in Step 3.
BLOOM_LEVEL: Understand
-END-
