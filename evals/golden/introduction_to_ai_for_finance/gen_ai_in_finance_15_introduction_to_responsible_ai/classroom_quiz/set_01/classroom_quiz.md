TOPIC: Introduction to Responsible AI
SUB_TOPIC: What Is Responsible AI
CONCEPT: understanding_responsible_ai_definition
QUESTION_ID: df1f23bb-dd62-441b-85c8-c7db81112a44
QUESTION_KEY: rai_definition_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A fintech team builds a loan-approval model and wants to ensure it remains safe, transparent, and aligned with human values throughout its entire lifecycle — from training to deployment to monitoring. Which description best captures what they are practicing?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_responsible_ai_definition
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bd0c104e-9948-4654-9a9a-ba9736706ce1
OPTION_1: Applying AI ethics by defining the values and principles that justify building the model
OPTION_2_ID: 21a8f848-e670-4ad3-b974-571989fc380f
OPTION_2: Practicing Responsible AI by translating ethical values into engineering checks, tests, and documentation across the full AI lifecycle
OPTION_3_ID: 7bfa24d9-cb18-44d9-a128-6aa59c1f2a3e
OPTION_3: Conducting a risk audit by identifying legal liabilities before the model goes into production
OPTION_4_ID: ae5881fa-e6f6-45f6-83b8-332e41c8769f
OPTION_4: Implementing model governance by restricting access to the model's training data and outputs
CORRECT_OPTION: OPTION_2
EXPLANATION: Responsible AI is the approach of designing and deploying AI systems that are safe, transparent, ethical, and aligned with human values — turning principles into real engineering practice (tests, documentation, oversight) across the entire AI lifecycle, which is exactly what the team is doing.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: AI Ethics vs Responsible AI
CONCEPT: distinguishing_ethics_vs_responsible_ai
QUESTION_ID: 2667df78-59bc-4442-81da-7c3dbc65d3fb
QUESTION_KEY: rai_ethics_vs_rai_002
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A bank's leadership has published a statement declaring that their AI systems must never discriminate against customers. Their engineering team, however, has no checklists, no bias tests, and no pre-launch review process. What is the most accurate diagnosis of this situation?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguishing_ethics_vs_responsible_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 39f4ecb9-1744-4da7-a1e5-2ae8e658cb31
OPTION_1: The bank has Responsible AI but lacks AI Ethics, because the engineering team has not yet defined the underlying values
OPTION_2_ID: c8bf898c-3921-4a02-9d7f-ba5486d0834b
OPTION_2: The bank has both AI Ethics and Responsible AI, because the leadership statement covers principles and the engineering team covers practice
OPTION_3_ID: b6dc9ca3-13a4-4958-9b7d-244cdbac466d
OPTION_3: The bank has AI Ethics but lacks Responsible AI, because the values exist as a declaration without the checks, tests, and documents that turn them into practice
OPTION_4_ID: 8e344037-f966-4ae4-a9bf-57ded4868820
OPTION_4: The bank has neither AI Ethics nor Responsible AI, because a published statement alone does not constitute a formal ethical framework
CORRECT_OPTION: OPTION_3
EXPLANATION: AI Ethics supplies the "why" — the values and principles — while Responsible AI supplies the "how" — the checks, tests, and documents; the bank has the ethical promise but, without any engineering process, it remains a poster on the wall rather than practice.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Oversight and Testing
CONCEPT: applying_oversight_and_testing
QUESTION_ID: 840dbec1-86b3-4ebc-856d-b3d1855005d8
QUESTION_KEY: rai_oversight_testing_003
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A financial platform uses dozens of AI models to flag suspicious transactions. The team wants to apply the Oversight and Testing checkpoint correctly. Which approach best reflects that checkpoint?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_oversight_and_testing
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4151ec08-5b3d-47dd-b073-928345040161
OPTION_1: Encrypting all model outputs and storing them in an audit log so regulators can review decisions after the fact
OPTION_2_ID: a9b18986-6964-4e3d-8da1-12976123da76
OPTION_2: Running the models once before launch to confirm accuracy, then monitoring only when customer complaints arise
OPTION_3_ID: 3b805ec1-f573-4035-98c7-b6a421a1fb8e
OPTION_3: Testing models frequently and keeping a human responsible for approving critical decisions rather than letting the AI act autonomously
OPTION_4_ID: 8fad39e4-15c2-4553-b191-e127aba065da
OPTION_4: Limiting the number of models in production to one so that oversight responsibility is clearly assigned to a single team
CORRECT_OPTION: OPTION_3
EXPLANATION: The Oversight and Testing checkpoint requires testing models often and maintaining human oversight of critical decisions — the AI suggests, but a human decides — which is precisely what option 3 describes.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Clean and Accurate Data
CONCEPT: ensuring_clean_accurate_data
QUESTION_ID: d475be6b-980b-4dff-ac83-5100b28b4e3d
QUESTION_KEY: rai_clean_data_004
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A credit-scoring model is trained exclusively on historical loan data from one demographic group in a single city. Even if the model performs well on that group, why does this training data create a Responsible AI problem?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ensuring_clean_accurate_data
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: be1730fe-c919-4fb6-acb6-30cafd04ee50
OPTION_1: The data violates privacy principles because it contains personally identifiable financial information
OPTION_2_ID: f58306a6-9e13-4c05-9a61-04b3a18b951e
OPTION_2: The data is not diverse and does not provide a fair picture of all the people the AI will serve, meaning the model inherits the bias present in that narrow dataset
OPTION_3_ID: f7bb0cc5-ae39-47cc-9ce7-672933c18fe5
OPTION_3: The data lacks transparency because users were not informed their loan records would be used for model training
OPTION_4_ID: c083afa3-b71c-4c5b-bc79-c5f644d5d7f1
OPTION_4: The data undermines human oversight because no human reviewer approved the selection of that specific demographic group
CORRECT_OPTION: OPTION_2
EXPLANATION: Clean and accurate training data must be diverse and a fair picture of the people the AI will serve; data drawn from only one demographic group is not diverse and embeds bias into the model — a direct violation of this checkpoint.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Ethical Design
CONCEPT: implementing_ethical_design
QUESTION_ID: a5b7adb6-2fce-4c57-ae26-7c38cf4ac57b
QUESTION_KEY: rai_ethical_design_005
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A product team is building an AI assistant for retail banking customers. During a design review, nobody can clearly articulate what the assistant is supposed to do or whether its purpose aligns with regulations and customer expectations. According to the Ethical Design checkpoint, what should the team do?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: implementing_ethical_design
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9c46ea91-704a-457d-807b-ef9bbc500d7c
OPTION_1: Proceed with development and refine the purpose statement based on user feedback after launch
OPTION_2_ID: d929f26e-5cf4-4cc4-b916-be59b55c78e7
OPTION_2: Pause the project until the team can state out loud what the AI is for and confirm that goal matches their values, the law, and societal expectations
OPTION_3_ID: 7b9c086a-54b3-4183-aff6-ece8a657bb7f
OPTION_3: Delegate the purpose definition to the compliance department so that legal alignment is guaranteed before engineering begins
OPTION_4_ID: 190cc752-57b7-4ebc-9b88-31c0f6ea4d96
OPTION_4: Reduce the assistant's feature set to the minimum viable product so that any misalignment has limited impact on customers
CORRECT_OPTION: OPTION_2
EXPLANATION: Ethical Design requires that the AI's goal clearly matches the team's values, the law, and what society expects — and if the team cannot state out loud what the AI is for, the guidance is explicit: pause.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: A Story First — Google AI Overviews
CONCEPT: identifying_google_ai_failure
QUESTION_ID: 714c61bd-e8b3-47a6-bba2-4c58f4cd9064
QUESTION_KEY: rai_google_failure_006
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: When Google AI Overviews generated harmful and absurd recommendations in May 2024, engineers later confirmed the model itself was not faulty and no team member had acted unethically. What does this incident most clearly illustrate about the root cause of AI failures?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_google_ai_failure
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5af03485-4f59-45f3-a35b-bd0bc03fb69e
OPTION_1: A technically sound model and an ethical team are sufficient guarantees that an AI product will behave safely in production
OPTION_2_ID: 175f663a-efcd-475b-8d52-7b3f75216c0b
OPTION_2: AI failures are primarily caused by low-quality training data, which causes the model to generate factually incorrect outputs
OPTION_3_ID: 15877d81-5fa8-40ba-9523-e598de553b12
OPTION_3: Harmful AI outputs can occur even without a technical fault or unethical intent, when the team fails to ask "what could go wrong?" before launch
OPTION_4_ID: a87be5c9-018d-401e-8d9c-49f9232e6f6d
OPTION_4: Public AI products require independent third-party audits before launch because internal teams cannot objectively assess their own models
CORRECT_OPTION: OPTION_3
EXPLANATION: The Google AI Overviews incident shows that a working model and an ethical team are not enough — the failure happened because the team did not ask "what could go wrong?" before launch, which is precisely where Responsible AI begins.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: What Is Responsible AI
CONCEPT: understanding_responsible_ai_definition
QUESTION_ID: 2df23e76-ecaa-4381-ac82-37cfd87e7c27
QUESTION_KEY: rai_definition_001_v2
BASE_QUESTION_KEYS: rai_definition_001
QUESTION_TEXT: A bank's AI team writes model cards, runs monthly fairness checks, and keeps a human approver on all loan decisions. Which term best describes this overall approach?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_responsible_ai_definition
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4679dddb-e698-4084-9bf9-b1fb2bcf47d5
OPTION_1: AI Ethics — defining the values that justify building the system
OPTION_2_ID: ab0d09b9-6cd5-457d-9c5d-b1bc61eb4fbd
OPTION_2: Responsible AI — turning ethical values into engineering checks and oversight
OPTION_3_ID: ed59ec15-bb5f-4a10-959c-5afe6e743f1d
OPTION_3: Model governance — restricting who can access training data and outputs
OPTION_4_ID: 0091ea06-972c-4af1-b64a-9d66b14267b8
OPTION_4: Risk auditing — identifying legal liabilities before production deployment
CORRECT_OPTION: OPTION_2
EXPLANATION: Responsible AI translates ethical values into concrete engineering practices — tests, documentation, and human oversight across the full AI lifecycle. Writing model cards, running fairness checks, and keeping humans on critical decisions are exactly those practices, making Responsible AI the correct term.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: What Is Responsible AI
CONCEPT: understanding_responsible_ai_definition
QUESTION_ID: ed504643-07b3-4f6f-bdbc-02d4673b15d8
QUESTION_KEY: rai_definition_001_fill
BASE_QUESTION_KEYS: rai_definition_001
QUESTION_TEXT: Responsible AI turns ethical values into real engineering practice — things we can test, document, and ship — with the goal of preventing harm, mitigating bias, and ensuring \_\_\_\_\_\_\_ across the entire AI lifecycle.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_responsible_ai_definition
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 24cc4ccf-0cde-4add-9088-868530fc579f
OPTION_1: human oversight
OPTION_2_ID: bbba856d-845f-4595-aafb-ebe79d2012ce
OPTION_2: legal compliance
OPTION_3_ID: 6217d16f-5b59-483a-9903-9c3304f9b781
OPTION_3: data encryption
OPTION_4_ID: 43c5199e-03f9-44cf-a4f0-6099655c8685
OPTION_4: model accuracy
CORRECT_OPTION: OPTION_1
EXPLANATION: The definition of Responsible AI states that its goal is to prevent harm, mitigate bias, and ensure human oversight across the entire AI lifecycle. Human oversight is the term used in the source definition, making it the correct fill-in.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: What Is Responsible AI
CONCEPT: understanding_responsible_ai_definition
QUESTION_ID: f6db5eaf-c951-43f9-ac83-4b1eb8a2e9f7
QUESTION_KEY: rai_definition_001_tf_true
BASE_QUESTION_KEYS: rai_definition_001
QUESTION_TEXT: Responsible AI converts ethical principles into concrete engineering practices — such as tests, documentation, and oversight mechanisms — that can be applied across the entire AI lifecycle.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_responsible_ai_definition
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3afdcb60-3482-4997-bc77-e5878b195f28
OPTION_1: True
OPTION_2_ID: 8b7465a2-bef8-49db-89be-08c3f67bdc89
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true. Responsible AI is defined as an approach that turns values into real engineering practice — things we can test, document, and ship — ensuring safety, transparency, and alignment with human values across the entire AI lifecycle.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: What Is Responsible AI
CONCEPT: understanding_responsible_ai_definition
QUESTION_ID: 9b45bddc-d4a2-4565-846f-42192a2650df
QUESTION_KEY: rai_definition_001_tf_false
BASE_QUESTION_KEYS: rai_definition_001
QUESTION_TEXT: Responsible AI and AI Ethics address the same question: both ask whether an AI system should be built at all.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_responsible_ai_definition
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 217e4cb0-becd-4760-8144-17a2c9ffee28
OPTION_1: True
OPTION_2_ID: 5db2230e-723f-40f1-917a-e5fd3561c9f2
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. AI Ethics asks "Should we build this?" while Responsible AI asks "How do we build it the right way?" They address different questions — Ethics provides the values and principles; Responsible AI translates those into engineering checks, tests, and documentation.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: What Is Responsible AI
CONCEPT: understanding_responsible_ai_definition
QUESTION_ID: 4505f71f-42e0-4c78-a6da-31f2a1bf124b
QUESTION_KEY: rai_definition_001_sb_two
BASE_QUESTION_KEYS: rai_definition_001
QUESTION_TEXT: **Statement I:** Responsible AI is concerned with designing and deploying AI systems that are safe, transparent, and aligned with human values.\n\n**Statement II:** Responsible AI replaces AI Ethics by making ethical principles unnecessary once engineering checks are in place.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_responsible_ai_definition
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f99d9bf9-ba06-40c5-9359-9d7a96244073
OPTION_1: Only Statement I
OPTION_2_ID: 0096f1ae-b974-45a5-9d48-dc53f1463663
OPTION_2: Only Statement II
OPTION_3_ID: 4d67cb95-3774-44a0-a9e1-fc4261160f92
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: e87b0184-a3e5-4973-b6de-3b3628462bb1
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct. Responsible AI is defined as an approach to designing and deploying AI systems that are safe, transparent, ethical, and aligned with human values. Statement II is false — Responsible AI does not replace AI Ethics; both are needed together, with Ethics providing the "why" and Responsible AI providing the "how."
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: What Is Responsible AI
CONCEPT: understanding_responsible_ai_definition
QUESTION_ID: b929cb36-160d-4a7b-a5fa-413470e0d9fb
QUESTION_KEY: rai_definition_001_multi
BASE_QUESTION_KEYS: rai_definition_001
QUESTION_TEXT: Which of the following are stated goals of Responsible AI? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_responsible_ai_definition
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4059f2bb-2a53-45d4-a9d1-50da86d38433
OPTION_1: Preventing harm to users and affected communities
OPTION_2_ID: 46beab8d-2ef5-4d01-bcb3-c68f578903cd
OPTION_2: Mitigating bias in AI systems
OPTION_3_ID: aab37571-6a68-40aa-aaf1-0fba85e8fbef
OPTION_3: Ensuring human oversight across the AI lifecycle
OPTION_4_ID: fbecd42a-8ee8-4f0b-ab45-f57cdf1a574e
OPTION_4: Maximising model prediction speed and throughput
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Responsible AI is defined as having three explicit goals: preventing harm, mitigating bias, and ensuring human oversight across the entire AI lifecycle. Maximising model prediction speed and throughput is not mentioned as a goal of Responsible AI in the material.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: What Is Responsible AI
CONCEPT: understanding_responsible_ai_definition
QUESTION_ID: e6a5847f-8d04-45fc-a16e-d60861a5f771
QUESTION_KEY: rai_definition_001_all
BASE_QUESTION_KEYS: rai_definition_001
QUESTION_TEXT: Which of the following correctly describe characteristics of Responsible AI as an approach?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_responsible_ai_definition
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: de6b0c3e-a469-40cb-af73-91b2e0920ad9
OPTION_1: It translates ethical values into engineering checks and tests
OPTION_2_ID: 73c11107-bea4-44c8-b911-978501014df5
OPTION_2: It covers the entire AI lifecycle from design through deployment
OPTION_3_ID: 01823797-e9cc-451e-9dad-b83d53492c7e
OPTION_3: It aims to keep AI systems safe, transparent, and aligned with human values
OPTION_4_ID: 05fb9dc7-a5de-4e61-acd9-ef71eb7d3e8b
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct. Responsible AI translates ethical values into engineering checks and tests, spans the entire AI lifecycle, and aims to keep systems safe, transparent, and aligned with human values — all of which are explicitly part of its definition.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: What Is Responsible AI
CONCEPT: understanding_responsible_ai_definition
QUESTION_ID: 0860eee7-b069-4121-84f8-ab8e221a0c6b
QUESTION_KEY: rai_definition_001_none
BASE_QUESTION_KEYS: rai_definition_001
QUESTION_TEXT: Which of the following correctly describes what Responsible AI primarily focuses on?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_responsible_ai_definition
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9e7459b7-90df-4c88-a5a6-2efa4bff8319
OPTION_1: Deciding whether an AI system is ethically justified to build
OPTION_2_ID: 6ae6ea88-d9aa-4d5c-b2d5-33e7ee3cd402
OPTION_2: Defining the moral values that an organisation believes in
OPTION_3_ID: 66ce2a73-1e3a-4415-afa9-eceab353f1af
OPTION_3: Identifying legal liabilities before an AI system enters production
OPTION_4_ID: d475efaa-829a-4673-9833-18ebc7d01671
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options correctly describes Responsible AI. Deciding whether to build is AI Ethics; defining moral values is also AI Ethics; identifying legal liabilities is a risk audit. Responsible AI focuses on translating ethical values into engineering practices — tests, documentation, and oversight — across the full AI lifecycle.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: AI Ethics vs Responsible AI
CONCEPT: distinguishing_ethics_vs_responsible_ai
QUESTION_ID: 6a7bbb54-022f-424d-b0c8-4cadb37666ca
QUESTION_KEY: rai_ethics_vs_rai_002_fill
BASE_QUESTION_KEYS: rai_ethics_vs_rai_002
QUESTION_TEXT: While AI Ethics supplies the "why" by providing values and principles, Responsible AI supplies the \_\_\_\_\_\_\_ by providing checks, tests, and documents that turn those values into practice.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguishing_ethics_vs_responsible_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ac9640cb-dec8-48ea-a7c3-efd934c562ab
OPTION_1: "how"
OPTION_2_ID: e7b3d138-df09-4b20-b043-2fbebae4b9a2
OPTION_2: "what"
OPTION_3_ID: e2503f72-0328-4f6b-945a-be57c7eea5f4
OPTION_3: "who"
OPTION_4_ID: cc445978-9c01-4143-b3bd-20dbc97e565d
OPTION_4: "when"
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because the reading material explicitly states "Ethics is the why. Responsible AI is the how," positioning Responsible AI as the practical implementation layer that converts ethical principles into engineering action.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: AI Ethics vs Responsible AI
CONCEPT: distinguishing_ethics_vs_responsible_ai
QUESTION_ID: 4d11a6b6-b4d6-45bf-9d93-9454e5965a5c
QUESTION_KEY: rai_ethics_vs_rai_002_tf_true
BASE_QUESTION_KEYS: rai_ethics_vs_rai_002
QUESTION_TEXT: AI Ethics and Responsible AI are complementary — one provides the values that motivate action, and the other provides the engineering practices that implement those values.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguishing_ethics_vs_responsible_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ddbb2434-9fad-415c-af5c-3c958efcd7d0
OPTION_1: True
OPTION_2_ID: 02f1824b-5168-45f1-a5c1-c7207d20cdca
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct because AI Ethics asks "Should we build this?" and supplies values and principles, while Responsible AI asks "How do we build it the right way?" and supplies checks, tests, and documents — the two layers work together and neither is sufficient alone.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: AI Ethics vs Responsible AI
CONCEPT: distinguishing_ethics_vs_responsible_ai
QUESTION_ID: b76bea99-da5f-4e18-9f93-7d5ec33200d3
QUESTION_KEY: rai_ethics_vs_rai_002_tf_false
BASE_QUESTION_KEYS: rai_ethics_vs_rai_002
QUESTION_TEXT: A team that has defined clear ethical values for its AI system has automatically satisfied the requirements of Responsible AI, because values are the foundation of all responsible practice.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguishing_ethics_vs_responsible_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d4f2fa16-6e9a-481d-9188-374d3f4533f7
OPTION_1: True
OPTION_2_ID: 6e17f185-5d4d-47f4-ae40-70700d109a69
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct because having ethical values alone does not constitute Responsible AI; Responsible AI additionally requires checks, tests, and documents that operationalise those values — a promise without the engineering rules is described as "just a poster on the wall."
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: AI Ethics vs Responsible AI
CONCEPT: distinguishing_ethics_vs_responsible_ai
QUESTION_ID: aba60e45-4c4d-476f-9284-1e3b41e548f7
QUESTION_KEY: rai_ethics_vs_rai_002_sb_two
BASE_QUESTION_KEYS: rai_ethics_vs_rai_002
QUESTION_TEXT: Consider the following statements about AI Ethics and Responsible AI:\n\n**Statement I:** AI Ethics lives in code reviews, model records, and pre-launch checklists, while Responsible AI lives in boardrooms, papers, and the news.\n\n**Statement II:** Responsible AI turns ethical values into real engineering practice — things that can be tested, documented, and shipped.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguishing_ethics_vs_responsible_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ebe84fb6-4c70-4440-8249-47854f0b254c
OPTION_1: Only Statement I
OPTION_2_ID: 1608f9a6-1b03-4914-9cce-cf2b342838fb
OPTION_2: Only Statement II
OPTION_3_ID: 76838103-6e27-4376-9b98-9918db27c5cb
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 26ea585f-608e-474e-bf76-310d2eec1a94
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct because Statement I reverses the descriptions — it is Responsible AI that lives in code reviews and checklists, and AI Ethics that lives in boardrooms and papers; Statement II is accurate because Responsible AI is explicitly defined as turning values into engineering practice that can be tested, documented, and shipped.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: AI Ethics vs Responsible AI
CONCEPT: distinguishing_ethics_vs_responsible_ai
QUESTION_ID: 076f293f-e4f5-4348-b8db-faa4745ddf7f
QUESTION_KEY: rai_ethics_vs_rai_002_multi
BASE_QUESTION_KEYS: rai_ethics_vs_rai_002
QUESTION_TEXT: Which of the following are accurate characteristics of Responsible AI as distinct from AI Ethics? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguishing_ethics_vs_responsible_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 38adf13f-e87f-457e-9624-2ffe0b682a98
OPTION_1: It answers the question "How do we build it the right way?"
OPTION_2_ID: 842600a2-28cb-437d-bdc5-f3f5801cc05a
OPTION_2: It is made up of checks, tests, and documents
OPTION_3_ID: 42a04c52-caf6-40f7-8c5a-c399550dd972
OPTION_3: It asks whether an AI system should be built at all
OPTION_4_ID: 577ec571-36fa-4298-9c97-aa372933724c
OPTION_4: It lives in code reviews, model records, and pre-launch checklists
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are correct because Responsible AI is defined by its practical orientation — answering "how," being composed of checks, tests, and documents, and residing in engineering artefacts like code reviews and pre-launch checklists; OPTION_3 describes AI Ethics, which asks "Should we build this?" not Responsible AI.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: AI Ethics vs Responsible AI
CONCEPT: distinguishing_ethics_vs_responsible_ai
QUESTION_ID: 1aec62c0-03f0-459a-89e7-ddec15c1d81a
QUESTION_KEY: rai_ethics_vs_rai_002_all
BASE_QUESTION_KEYS: rai_ethics_vs_rai_002
QUESTION_TEXT: Which of the following correctly describe where Responsible AI operates in an organisation?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguishing_ethics_vs_responsible_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fc2fd358-9622-484d-98f6-fe9037825347
OPTION_1: In code reviews where model behaviour is examined before release
OPTION_2_ID: d7a5ea1b-594d-474d-813f-9730cd86e2a0
OPTION_2: In model records that document ownership and version history
OPTION_3_ID: 3cd98ea6-7fa5-43e7-b1d1-0440cd69c95a
OPTION_3: In pre-launch checklists that verify safety and bias controls
OPTION_4_ID: 79f31454-7195-42d5-ada4-ca4a5663764e
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct because Responsible AI explicitly lives in code reviews, model records, and pre-launch checklists — all three are named in the reading material as the engineering artefacts that distinguish Responsible AI from the boardroom-level discourse of AI Ethics.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Oversight and Testing
CONCEPT: applying_oversight_and_testing
QUESTION_ID: f0fc0b62-17b4-4132-9b4f-25f673524d5e
QUESTION_KEY: rai_oversight_testing_003_v2
BASE_QUESTION_KEYS: rai_oversight_testing_003
QUESTION_TEXT: A bank's AI system automatically denies loan applications without any human review. Which statement best explains why this violates the Oversight and Testing checkpoint?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_oversight_and_testing
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9c7b92c5-cf93-415c-b6c5-76e740558bb9
OPTION_1: The AI is acting autonomously on critical decisions instead of having a human approve them
OPTION_2_ID: 738252d0-deff-445c-9827-dd62fa48630a
OPTION_2: The AI has not been encrypted before processing customer financial data
OPTION_3_ID: 55560f43-a23a-4769-831c-f8a9958e27a1
OPTION_3: The team has not limited the system to a single model with one assigned owner
OPTION_4_ID: 4cb933dc-107d-4e67-b734-656364837e81
OPTION_4: The AI lacks a published explanation of the values it was designed to reflect
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct. The Oversight and Testing checkpoint requires that critical decisions — such as denying a loan — wait for human approval rather than being executed autonomously by the AI. Removing human approval from that loop directly violates this checkpoint.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Responsible AI
SUB_TOPIC: Pre-launch Checkpoints
CONCEPT: Oversight and Testing checkpoint
QUESTION_ID: b86c8c26-9471-43ad-afa2-f8f7b7610206
QUESTION_KEY: rai_oversight_testing_003_fill
BASE_QUESTION_KEYS: rai_oversight_testing_003
QUESTION_TEXT: Under the Oversight and Testing checkpoint, when an AI system evaluates a critical action such as blocking a bank account, the AI \_\_\_\_\_\_\_ an outcome, and a human is responsible for the final approval.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Describe the respective roles of AI and human oversight in critical decisions under the Oversight and Testing checkpoint
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 33eee8f4-3bd8-4b34-9527-a8d097e2df50
OPTION_1: suggests
OPTION_2_ID: 394999f9-da22-4207-a816-8711f77047d1
OPTION_2: executes
OPTION_3_ID: f1136e22-8f92-4cdb-aaa4-ce4f413e6f3e
OPTION_3: encrypts
OPTION_4_ID: 6ea61556-5658-40cd-9a0f-c5f0b0abb0f0
OPTION_4: documents
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Under the Oversight and Testing checkpoint, the AI's role in critical decisions is to suggest an outcome; the human retains authority to approve or reject that suggestion. The AI does not execute, encrypt, or document the decision autonomously.
BLOOM_LEVEL: UNDERSTANDING
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Oversight and Testing
CONCEPT: applying_oversight_and_testing
QUESTION_ID: 2cba7929-b1de-4ef6-a598-beac56b738f8
QUESTION_KEY: rai_oversight_testing_003_tf_true
BASE_QUESTION_KEYS: rai_oversight_testing_003
QUESTION_TEXT: The Oversight and Testing checkpoint requires that AI models be tested frequently and that a human remain responsible for approving critical decisions rather than allowing the AI to act autonomously.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_oversight_and_testing
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 485481f0-3672-4103-b1e1-f12a072715f6
OPTION_1: True
OPTION_2_ID: 89779ce4-562c-4d80-8b7a-01d8cb0d7dbc
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 (True) is correct. The Oversight and Testing checkpoint explicitly calls for frequent testing of models and maintaining human oversight over critical decisions — the AI suggests, and a human decides — rather than allowing autonomous AI action.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Oversight and Testing
CONCEPT: applying_oversight_and_testing
QUESTION_ID: c8da084f-b953-4da2-9c36-77df4b598762
QUESTION_KEY: rai_oversight_testing_003_tf_false
BASE_QUESTION_KEYS: rai_oversight_testing_003
QUESTION_TEXT: The Oversight and Testing checkpoint states that once an AI model passes a pre-launch accuracy test, no further testing is needed unless customer complaints are received.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_oversight_and_testing
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ad9e02a8-53d5-4685-975e-240308f41e81
OPTION_1: True
OPTION_2_ID: 15ee00f6-5448-44bf-9224-40c605a37362
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 (False) is correct. The Oversight and Testing checkpoint requires that models be tested frequently on an ongoing basis, not just once before launch. Waiting for customer complaints before resuming monitoring directly contradicts this checkpoint.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Oversight and Testing
CONCEPT: applying_oversight_and_testing
QUESTION_ID: 4048fccf-f564-4694-b258-410f06114d82
QUESTION_KEY: rai_oversight_testing_003_sb_two
BASE_QUESTION_KEYS: rai_oversight_testing_003
QUESTION_TEXT: **Statement I:** The Oversight and Testing checkpoint applies to modern AI products that may use many models, sometimes hundreds, and requires that they be tested often.\n\n**Statement II:** Under the Oversight and Testing checkpoint, a human must approve critical decisions rather than allowing the AI to act on its own.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_oversight_and_testing
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f3972a46-4f4b-4a47-bc6d-8a4ceb78bae6
OPTION_1: Only Statement I
OPTION_2_ID: 9bd2d823-8686-4656-8dfc-45769744aa35
OPTION_2: Only Statement II
OPTION_3_ID: b168bf63-3892-4967-b568-eb80d3192a77
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 67de5a7b-2e8b-437d-b630-503c394b134d
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Option 3 is correct. Both statements accurately reflect the Oversight and Testing checkpoint. Statement I is correct because the checkpoint acknowledges that modern AI products use many models and requires frequent testing. Statement II is correct because the checkpoint mandates human approval of critical decisions rather than autonomous AI action.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Oversight and Testing
CONCEPT: applying_oversight_and_testing
QUESTION_ID: b6ac5c09-77b5-455a-8d99-0bd3d291b63a
QUESTION_KEY: rai_oversight_testing_003_multi
BASE_QUESTION_KEYS: rai_oversight_testing_003
QUESTION_TEXT: Which of the following practices are required by the Oversight and Testing checkpoint? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_oversight_and_testing
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1aa79c74-33e2-48c8-a838-d20831ef4b86
OPTION_1: Testing AI models frequently rather than only at the time of launch
OPTION_2_ID: 301808d3-3591-4528-9e1e-8ba10a38f59c
OPTION_2: Keeping a human responsible for approving critical AI-driven decisions
OPTION_3_ID: 4c4d9fda-7f35-4255-a5c4-05dfc62b35a4
OPTION_3: Replacing all human reviewers with a secondary AI validation model
OPTION_4_ID: 8a1b3155-4db5-4dda-aed6-6ad4d1cd49e4
OPTION_4: Encrypting training data before it is used to build the model
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: Options 1 and 2 are correct. The Oversight and Testing checkpoint requires two things: frequent testing of models (not just a one-time pre-launch check) and maintaining human oversight so that critical decisions are approved by a human rather than executed autonomously by the AI. Options 3 and 4 describe practices not associated with this checkpoint.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Oversight and Testing
CONCEPT: applying_oversight_and_testing
QUESTION_ID: c941dcc9-fd27-4c5c-a44c-646b79c2f235
QUESTION_KEY: rai_oversight_testing_003_all
BASE_QUESTION_KEYS: rai_oversight_testing_003
QUESTION_TEXT: Which of the following statements correctly describe the Oversight and Testing checkpoint?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_oversight_and_testing
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ce0c7a0d-a32e-42ba-b6a3-9bcb30001ec5
OPTION_1: AI models should be tested frequently, not just once before launch
OPTION_2_ID: ac8bf280-e401-4248-a5f3-28bc6d6ceb26
OPTION_2: A human must remain responsible for approving critical decisions
OPTION_3_ID: fe63ed7e-d1c0-4d15-ac15-4b5ebf60ea0f
OPTION_3: The checkpoint is relevant even when a product uses hundreds of models
OPTION_4_ID: 50eb52c1-d1e8-4d81-a08d-4d8a323cc9d3
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: Option 4 (All of the given options) is correct. The Oversight and Testing checkpoint requires frequent testing of models, mandates human approval of critical decisions rather than autonomous AI action, and explicitly acknowledges that modern AI products may use many models — sometimes hundreds — all of which fall under this checkpoint.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Oversight and Testing
CONCEPT: applying_oversight_and_testing
QUESTION_ID: 86c4fe4b-115b-41f5-8f97-2482a8037203
QUESTION_KEY: rai_oversight_testing_003_none
BASE_QUESTION_KEYS: rai_oversight_testing_003
QUESTION_TEXT: Which of the following practices correctly implements the Oversight and Testing checkpoint?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_oversight_and_testing
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 434cd04d-e517-4ffe-bfff-a83cf2e08663
OPTION_1: Testing the AI model once at launch and archiving results for future audits
OPTION_2_ID: 8fd3ae86-7d2e-4f05-a93b-fee7f5b42212
OPTION_2: Allowing the AI to autonomously execute critical decisions to reduce human error
OPTION_3_ID: 39f78aa5-98dc-4e2f-9fb9-3edbae53db7c
OPTION_3: Limiting production to one model so a single team handles all oversight tasks
OPTION_4_ID: 6056d641-d911-4715-a476-c88021a042b1
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: Option 4 (None of the given options) is correct. The Oversight and Testing checkpoint requires frequent ongoing testing and human approval of critical decisions. Option 1 describes a one-time test only; Option 2 removes human oversight entirely; Option 3 conflates team structure with the testing and oversight requirements. None of these correctly implements the checkpoint.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Clean and Accurate Data
CONCEPT: ensuring_clean_accurate_data
QUESTION_ID: 28eedc99-3ddb-450e-9821-4d76c542d9d0
QUESTION_KEY: rai_clean_data_004_v2
BASE_QUESTION_KEYS: rai_clean_data_004
QUESTION_TEXT: A team building a loan-approval AI discovers that its training dataset contains records only from high-income urban applicants. Which property of clean and accurate training data does this dataset most directly violate?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ensuring_clean_accurate_data
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 61fb180c-50ed-47f0-b6b1-133bef5cfc6b
OPTION_1: It is not diverse and does not fairly represent all people the AI will serve
OPTION_2_ID: ba6ce1af-2214-4dc6-b73f-f34104f3184a
OPTION_2: It lacks transparency because applicants were not told their data was used
OPTION_3_ID: 7a8685eb-9622-464e-b576-712d31171fb6
OPTION_3: It bypasses human oversight by excluding a reviewer from data selection
OPTION_4_ID: c1b72c48-d5af-44b6-a5fb-33eb350b8951
OPTION_4: It violates accountability because no single owner is assigned to the dataset
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Training data must be diverse and a fair picture of the people the AI will serve. A dataset drawn only from high-income urban applicants is neither diverse nor representative, directly violating this requirement of the Clean and Accurate Data checkpoint.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Clean and Accurate Data
CONCEPT: ensuring_clean_accurate_data
QUESTION_ID: e64a80c1-7e84-47b6-9817-7a36683f414f
QUESTION_KEY: rai_clean_data_004_tf_true
BASE_QUESTION_KEYS: rai_clean_data_004
QUESTION_TEXT: Training data that is biased or drawn from a narrow group will cause the AI model built on it to inherit that bias, making data diversity a core requirement of Responsible AI.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ensuring_clean_accurate_data
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2a73329c-4e10-42dd-bc66-874360291a0e
OPTION_1: True
OPTION_2_ID: a1ef5be5-3d28-494a-9a6b-e90cca9d28cb
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. The Clean and Accurate Data checkpoint explicitly requires training data to be diverse and free of obvious bias. When data comes from a narrow group, the model inherits the bias embedded in that dataset — a direct Responsible AI concern captured by the principle "garbage in, garbage out."
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Clean and Accurate Data
CONCEPT: ensuring_clean_accurate_data
QUESTION_ID: 5920c81c-2fb7-4a3b-91a7-56377c407d9b
QUESTION_KEY: rai_clean_data_004_tf_false
BASE_QUESTION_KEYS: rai_clean_data_004
QUESTION_TEXT: A model that performs well on its training group automatically satisfies the Clean and Accurate Data checkpoint, regardless of how narrow or unrepresentative that training group is.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ensuring_clean_accurate_data
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4d618510-7656-4202-9877-a246a97925f5
OPTION_1: True
OPTION_2_ID: e6c58ac8-7b34-4b56-84c6-d523cfdebfb5
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. Strong performance on a narrow training group does not satisfy the Clean and Accurate Data checkpoint. The checkpoint requires data to be diverse and a fair picture of all people the AI will serve — high performance within a limited group still leaves the model biased against unrepresented groups.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Clean and Accurate Data
CONCEPT: ensuring_clean_accurate_data
QUESTION_ID: dcf29563-7197-45d7-957b-61273f87428a
QUESTION_KEY: rai_clean_data_004_sb_two
BASE_QUESTION_KEYS: rai_clean_data_004
QUESTION_TEXT: **Statement I:** Training data must be diverse and represent a fair picture of all the people the AI will serve, not just the group most readily available.\n\n**Statement II:** If training data is of good quality within its own scope, the presence of obvious bias in that data is acceptable under the Clean and Accurate Data checkpoint.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ensuring_clean_accurate_data
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 12e2b68a-6e74-4506-aa60-8d9553e43f1a
OPTION_1: Only Statement I is correct
OPTION_2_ID: 8f06b0fd-6432-49c2-a25e-181ea970ee67
OPTION_2: Only Statement II is correct
OPTION_3_ID: 0b5a5ad7-ed92-4d55-82e9-f2f181d5cd8a
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: 2d0db959-0ce5-4e76-a291-94120a6bb87b
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I accurately reflects the Clean and Accurate Data checkpoint, which requires training data to be diverse and a fair picture of the people the AI will serve. Statement II is false — the checkpoint explicitly requires data to be free of obvious bias; good quality within a narrow scope does not override this requirement.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Clean and Accurate Data
CONCEPT: ensuring_clean_accurate_data
QUESTION_ID: f4e0aed3-aef1-4211-b389-980bf6a763b5
QUESTION_KEY: rai_clean_data_004_none
BASE_QUESTION_KEYS: rai_clean_data_004
QUESTION_TEXT: Which of the following actions would satisfy the Clean and Accurate Data checkpoint for a model that will serve a nationally diverse population?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ensuring_clean_accurate_data
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 920e3872-cc4c-4c0f-a0af-a996726b8451
OPTION_1: Training the model only on data from the largest demographic group in the country
OPTION_2_ID: fe29e45b-5594-4999-8560-ae0804284e2b
OPTION_2: Using historical data that reflects past discriminatory lending decisions without correction
OPTION_3_ID: b05318ed-1f20-4267-9c3c-28ab676eb2cb
OPTION_3: Selecting training data solely from the most recent six months to maximise recency
OPTION_4_ID: 1f7a6b4b-e126-47ef-9c9b-c2adf7d3f86e
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct. Each of the other options violates the Clean and Accurate Data checkpoint. Using only the largest demographic group is not diverse; using uncorrected historically biased data introduces obvious bias; and selecting only recent data without regard for diversity or representativeness does not ensure a fair picture of all people the AI will serve.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Responsible AI
SUB_TOPIC: Pre-launch Checkpoints
CONCEPT: Applying training data properties to a scenario
QUESTION_ID: 5f96f3af-fef6-4a93-8c2d-14e64daefc74
QUESTION_KEY: rai_clean_data_004_match
BASE_QUESTION_KEYS: rai_clean_data_004
QUESTION_TEXT: A data team is auditing its training dataset for a loan-approval model. For each problem they discover in **List I**, match the Clean and Accurate Data property in **List II** that the dataset is violating.\n\n**List I**\nA. The dataset contains duplicate records and missing income fields\nB. All applicants in the dataset are from a single city and age group\nC. Loan approvals in the dataset consistently favour one demographic group\n\n**List II**\n1. Diverse — data must cover a broad range of groups and scenarios\n2. Free of obvious bias — data must not systematically favour any group\n3. Good quality — data must be accurate, complete, and reliable\n\nWhich option correctly maps every problem in List I to the property it violates?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Apply the required properties of training data to identify violations in a real scenario
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c0f8cdc3-851b-4b43-9aa6-2bbd2a4f8ef2
OPTION_1: A maps to 3, B maps to 1, and C maps to 2
OPTION_2_ID: d6df843d-3e9d-442b-8246-cb7d7f6d7519
OPTION_2: A maps to 1, B maps to 2, and C maps to 3
OPTION_3_ID: cd1ee411-1ab5-4864-b653-404997b184e4
OPTION_3: A maps to 2, B maps to 3, and C maps to 1
OPTION_4_ID: b7772d1b-d72a-428c-a649-ac9241541f75
OPTION_4: A maps to 3, B maps to 2, and C maps to 1
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Duplicate records and missing fields (A) violate the good quality requirement — data must be accurate, complete, and reliable (3). Restricting data to one city and age group (B) violates the diversity requirement — data must cover a broad range of groups (1). Systematic approval favouring one demographic (C) violates the free-of-obvious-bias requirement — data must not disadvantage any group (2).
BLOOM_LEVEL: APPLICATION
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Ethical Design
CONCEPT: implementing_ethical_design
QUESTION_ID: 66994b19-89f5-4fea-adc2-ff61e30b5e82
QUESTION_KEY: rai_ethical_design_005_v2
BASE_QUESTION_KEYS: rai_ethical_design_005
QUESTION_TEXT: Which of the following best describes the Ethical Design checkpoint's core requirement before an AI system is launched?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: implementing_ethical_design
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 94bb0385-0900-4cb1-a1bd-e94cd82c0aab
OPTION_1: The AI's purpose must align with the team's values, the law, and societal expectations
OPTION_2_ID: a6ea2aa2-b6ee-42cb-8ac0-19637501cac7
OPTION_2: The AI must be tested across hundreds of models before any deployment decision
OPTION_3_ID: 5c85e514-340f-4e34-987b-3b78b4e9a613
OPTION_3: Personal data must be masked and locked before the AI processes any user input
OPTION_4_ID: 4086b959-0e4a-4aca-8570-e3269bab42ce
OPTION_4: A human approver must be assigned to every decision the AI makes at launch
CORRECT_OPTION: OPTION_1
EXPLANATION: Ethical Design requires that the goal of the AI clearly matches the team's values, the law, and what society expects. Option 1 captures all three alignment criteria that define this checkpoint. The other options describe elements of different checkpoints — Oversight and Testing, Privacy and Security, and Human Oversight respectively.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Ethical Design
CONCEPT: implementing_ethical_design
QUESTION_ID: db94652e-fbd7-4e04-8eb6-bdc25692d20c
QUESTION_KEY: rai_ethical_design_005_fill
BASE_QUESTION_KEYS: rai_ethical_design_005
QUESTION_TEXT: According to the Ethical Design checkpoint, if a team cannot clearly state what their AI is for, they should \_\_\_\_\_\_\_ the project until the purpose is defined and aligned with values, the law, and societal expectations.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: implementing_ethical_design
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bb28c2ec-60f0-4c85-bd49-6ee0a32c256e
OPTION_1: pause
OPTION_2_ID: 55941af8-13c5-4eaa-a0fd-ede725a49211
OPTION_2: launch
OPTION_3_ID: fcd11524-cec5-40e6-a234-baf06923f354
OPTION_3: delegate
OPTION_4_ID: 313d7a2d-0bd2-42f9-b325-1161dc8905e9
OPTION_4: simplify
CORRECT_OPTION: OPTION_1
EXPLANATION: The Ethical Design checkpoint states explicitly that if the team cannot say out loud what the AI is for, they should pause. Launching, delegating, or simplifying the project does not address the fundamental requirement of establishing a clear, aligned purpose before proceeding.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Ethical Design
CONCEPT: implementing_ethical_design
QUESTION_ID: 3ae93aed-842e-4f56-829a-dc5e84a1bb04
QUESTION_KEY: rai_ethical_design_005_tf_true
BASE_QUESTION_KEYS: rai_ethical_design_005
QUESTION_TEXT: The Ethical Design checkpoint requires that an AI system's goal must match the team's values, the law, and what society expects before the system is shipped.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: implementing_ethical_design
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1e0a0523-485f-404f-afdc-8d73f04a3b5b
OPTION_1: True
OPTION_2_ID: ebd06e96-50be-4723-a8fc-36aff560fcd8
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true. Ethical Design explicitly requires that the AI's goal aligns with three things: the team's values, the law, and societal expectations. All three must be satisfied before the system is launched.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Ethical Design
CONCEPT: implementing_ethical_design
QUESTION_ID: 391934e4-1aee-4b43-abce-aea9ee524888
QUESTION_KEY: rai_ethical_design_005_tf_false
BASE_QUESTION_KEYS: rai_ethical_design_005
QUESTION_TEXT: Under the Ethical Design checkpoint, a team that cannot articulate the AI's purpose should proceed with development and clarify the purpose after gathering post-launch user feedback.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: implementing_ethical_design
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: febfa094-4356-4829-bf08-1da51218dd2b
OPTION_1: True
OPTION_2_ID: 50df618c-3e71-456e-8d9d-84d1d785775d
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. The Ethical Design checkpoint is explicit: if the team cannot state out loud what the AI is for, they should pause — not proceed and clarify later. Launching without a defined, aligned purpose violates this checkpoint's core requirement.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Ethical Design
CONCEPT: implementing_ethical_design
QUESTION_ID: 58b1fabf-5adb-47e1-9023-5ebe2f7ed28f
QUESTION_KEY: rai_ethical_design_005_sb_two
BASE_QUESTION_KEYS: rai_ethical_design_005
QUESTION_TEXT: **Statement I:** Ethical Design requires the AI's purpose to align with the team's values, the law, and societal expectations before launch.\n\n**Statement II:** If a team cannot clearly articulate what their AI is for, they should reduce the feature set to a minimum viable product and proceed with development.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: implementing_ethical_design
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0c731760-c164-40d5-85fd-35a4261fa0ee
OPTION_1: Only Statement I
OPTION_2_ID: e9a7a440-989a-4a21-94e0-afc2e247ca27
OPTION_2: Only Statement II
OPTION_3_ID: 28909596-a6ae-4c19-a656-4a2c94ece49e
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: d11634d9-1c1a-446d-90f8-b335db6e3b18
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct. Ethical Design requires alignment with values, the law, and societal expectations before launch. Statement II is false — the guidance is to pause the project entirely when the purpose cannot be articulated, not to reduce scope and continue development.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Ethical Design
CONCEPT: implementing_ethical_design
QUESTION_ID: 2e162757-d549-4883-9049-7d9a518fea77
QUESTION_KEY: rai_ethical_design_005_multi
BASE_QUESTION_KEYS: rai_ethical_design_005
QUESTION_TEXT: Which of the following are requirements that the Ethical Design checkpoint places on an AI system's stated goal? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: implementing_ethical_design
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ecf5a05d-e958-493e-ac86-bb59f00fb843
OPTION_1: The goal must align with the team's values
OPTION_2_ID: 6354a54a-2dcd-476b-9a29-e8532bca8514
OPTION_2: The goal must comply with the law
OPTION_3_ID: ec7a6ee9-5de9-46df-811a-7c467a7ffeef
OPTION_3: The goal must match what society expects
OPTION_4_ID: a5ce2dbe-e466-412e-a94b-fd68b96372b1
OPTION_4: The goal must be validated by at least one external regulator
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Ethical Design specifies three alignment criteria for an AI's goal: the team's values, the law, and societal expectations. Options 1, 2, and 3 each correspond to one of these criteria. Option 4 is not mentioned anywhere in the Ethical Design checkpoint — external regulator validation is not listed as a requirement.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Ethical Design
CONCEPT: implementing_ethical_design
QUESTION_ID: 00da99a6-7395-44a4-86eb-8f525c761894
QUESTION_KEY: rai_ethical_design_005_all
BASE_QUESTION_KEYS: rai_ethical_design_005
QUESTION_TEXT: Which of the following correctly describe conditions that must be satisfied under the Ethical Design checkpoint before an AI system is shipped?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: implementing_ethical_design
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 34e664b7-438f-43fb-bae6-a55a0e633b73
OPTION_1: The AI's purpose must align with the team's values
OPTION_2_ID: bf465004-fa05-40fd-b0bd-63e889b7c26a
OPTION_2: The AI's purpose must comply with the law
OPTION_3_ID: b98c5584-f8aa-49c5-8d48-b0663dc7f01f
OPTION_3: The AI's purpose must match societal expectations
OPTION_4_ID: 313db8a1-a66b-4141-b548-d5d30e1edf92
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three conditions — alignment with the team's values, the law, and societal expectations — are explicitly required by the Ethical Design checkpoint. Since Options 1, 2, and 3 are all fully correct, "All of the given options" is the right answer.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: Three Checkpoints Before Launch — Ethical Design
CONCEPT: implementing_ethical_design
QUESTION_ID: 6b9898a5-3f70-4a56-bbfd-2e015b39e9ec
QUESTION_KEY: rai_ethical_design_005_none
BASE_QUESTION_KEYS: rai_ethical_design_005
QUESTION_TEXT: Which of the following actions does the Ethical Design checkpoint recommend when a team cannot clearly articulate what their AI is for?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: implementing_ethical_design
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ec679bf8-bb8b-4cf3-8e0f-5de47be72ddf
OPTION_1: Launch with a limited feature set and refine the purpose post-deployment
OPTION_2_ID: 84fb86d1-a48b-4eb0-bb69-1469b2c3dc1c
OPTION_2: Transfer purpose definition entirely to the compliance department
OPTION_3_ID: b219d3e7-3d1f-4f0c-9b1e-d5460519af52
OPTION_3: Collect user feedback for two weeks before defining the AI's goal
OPTION_4_ID: 2fa9af21-1686-4dad-80b0-1e2227af7565
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: The Ethical Design checkpoint recommends pausing the project when the team cannot state what the AI is for — none of the other options reflect this guidance. Launching with limited features, delegating to compliance, or waiting for user feedback are all incorrect responses to an undefined AI purpose.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: A Story First — Google AI Overviews
CONCEPT: identifying_google_ai_failure
QUESTION_ID: 0c152528-7ba5-4c34-8860-73ba52e58803
QUESTION_KEY: rai_google_failure_006_v2
BASE_QUESTION_KEYS: rai_google_failure_006
QUESTION_TEXT: The Google AI Overviews incident in May 2024 revealed that the model was technically sound and the team was acting ethically. What was the single missing step that Responsible AI identifies as the starting point for preventing such failures?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_google_ai_failure
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e1af7242-c333-4022-88f4-9e970c9e5ebf
OPTION_1: Asking "what could go wrong?" before launching the product
OPTION_2_ID: 81572ff3-6ab5-4877-80f2-f836abc7002f
OPTION_2: Replacing the model with one trained on higher-quality data
OPTION_3_ID: 5824377a-fac7-4eeb-9b56-35919da0c5bd
OPTION_3: Conducting an independent third-party audit of the codebase
OPTION_4_ID: 1f2980c4-573a-448b-957b-b80f8839891a
OPTION_4: Delaying the launch until the model's accuracy reached 100%
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct. The reading material states explicitly that the Google team "simply didn't ask one question before launch: what could go wrong?" and that Responsible AI starts precisely with asking that question — not with data replacement, external audits, or perfect accuracy.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: A Story First — Google AI Overviews
CONCEPT: identifying_google_ai_failure
QUESTION_ID: ed72e8dc-f22c-4e48-82ea-04ecbfa2525b
QUESTION_KEY: rai_google_failure_006_tf_false
BASE_QUESTION_KEYS: rai_google_failure_006
QUESTION_TEXT: The Google AI Overviews incident in May 2024 was caused by a faulty model that had been trained on low-quality, biased data.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_google_ai_failure
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3b72dda9-82e6-4cb9-a846-ba67a093dee2
OPTION_1: True
OPTION_2_ID: 47bf007b-610d-4b1c-a1e8-1135ef450bf7
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 (False) is correct. The reading material explicitly states that "nothing broke" and "the model wasn't faulty" — the incident was caused by the team failing to ask "what could go wrong?" before launch, not by a defective or poorly trained model.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: A Story First — Google AI Overviews
CONCEPT: identifying_google_ai_failure
QUESTION_ID: cd78cca7-0e4f-4cd9-9df3-67fa91b8fe7a
QUESTION_KEY: rai_google_failure_006_multi
BASE_QUESTION_KEYS: rai_google_failure_006
QUESTION_TEXT: Which of the following statements about the Google AI Overviews incident in May 2024 are accurate? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_google_ai_failure
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 79f3b301-ecd0-41af-98a3-8c6149804a7a
OPTION_1: The model was technically functioning and had not broken down
OPTION_2_ID: eb34102c-d663-425e-b6da-1dc9c28d546f
OPTION_2: No member of the Google team was identified as having acted unethically
OPTION_3_ID: 8245dc6e-2267-4820-84af-2813e69f29ba
OPTION_3: The failure occurred because the team skipped the pre-launch question of what could go wrong
OPTION_4_ID: f95b4181-054a-4e31-b926-40447f3f2bdc
OPTION_4: The incident was triggered by a deliberate decision to ignore safety guidelines
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Options 1, 2, and 3 are correct. The reading material states "nothing broke, the model wasn't faulty," "nobody at Google was being unethical," and that the team "simply didn't ask what could go wrong before launch." Option 4 is incorrect — the reading material makes no mention of any deliberate decision to ignore safety guidelines.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: A Story First — Google AI Overviews
CONCEPT: identifying_google_ai_failure
QUESTION_ID: b9401719-9372-435f-bbc8-7d53591415dc
QUESTION_KEY: rai_google_failure_006_all
BASE_QUESTION_KEYS: rai_google_failure_006
QUESTION_TEXT: Which of the following accurately describe the Google AI Overviews incident of May 2024?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_google_ai_failure
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c5176799-8260-420f-ba4e-7eaef8a8776c
OPTION_1: The model was technically sound and had not malfunctioned
OPTION_2_ID: f96ca4f0-c80d-4d6e-94e5-2c121e9c3eb5
OPTION_2: No team member at Google was found to have acted unethically
OPTION_3_ID: ad4081f5-c6ad-4590-80ca-9465d2bcf644
OPTION_3: The team failed to ask "what could go wrong?" before the launch
OPTION_4_ID: 009c5e91-7f91-42ed-837f-7d8e3e9b6bbc
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: Option 4 (All of the given options) is correct. The reading material confirms all three preceding statements: the model was not faulty, no one acted unethically, and the missing pre-launch question — "what could go wrong?" — was the identified root cause of the harmful outputs.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Introduction to Responsible AI
SUB_TOPIC: A Story First — Google AI Overviews
CONCEPT: identifying_google_ai_failure
QUESTION_ID: 49b4540a-429b-4412-8217-1b61b7be9ba4
QUESTION_KEY: rai_google_failure_006_none
BASE_QUESTION_KEYS: rai_google_failure_006
QUESTION_TEXT: Which of the following correctly explains the root cause of the Google AI Overviews incident in May 2024?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_google_ai_failure
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ec0c9ea4-e92c-466e-be9a-81fcf4e4bd5e
OPTION_1: The model was trained on biased data that caused factually incorrect outputs
OPTION_2_ID: aae7710b-0891-4cfe-8fc6-71b91e71b2e0
OPTION_2: A team member deliberately bypassed the pre-launch safety review process
OPTION_3_ID: c5611a96-53ba-4639-85c5-5685cf9dce52
OPTION_3: Google failed to obtain a mandatory third-party audit before the product launched
OPTION_4_ID: aab55463-28e9-4b09-ade6-1581d188115e
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: Option 4 (None of the given options) is correct. The reading material states the model was not faulty, no one acted unethically, and there is no mention of a bypassed safety review or a mandatory third-party audit requirement. The actual root cause was the team's failure to ask "what could go wrong?" — which none of the other options describe.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Responsible AI
SUB_TOPIC: Introduction to Responsible AI
CONCEPT: Mapping observations from the Google AI Overviews incident to Responsible AI principles
QUESTION_ID: 382b29bf-642d-40b0-9e7b-69eeaf4f5388
QUESTION_KEY: rai_google_failure_006_match
BASE_QUESTION_KEYS: rai_google_failure_006
QUESTION_TEXT: Match each observation from the Google AI Overviews incident in **List I** with the Responsible AI principle it illustrates in **List II**.\n\n**List I**\nA. The model was technically sound and had not broken down\nB. No team member acted unethically during development\nC. The team did not ask "what could go wrong?" before launch\n\n**List II**\n1. A working model alone does not guarantee safe outputs in production\n2. Ethical intent alone does not prevent harmful AI behaviour\n3. Responsible AI requires a structured pre-launch risk assessment\n\nWhich option correctly maps every observation in List I to its principle in List II?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Apply lessons from the Google AI Overviews incident to identify core Responsible AI principles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b67d63af-bc92-496d-b59e-50d9674f84f6
OPTION_1: A maps to 1, B maps to 2, and C maps to 3
OPTION_2_ID: dba346cf-7441-45c8-83a8-3bcab0cbfe39
OPTION_2: A maps to 3, B maps to 1, and C maps to 2
OPTION_3_ID: 75021b81-d2e4-49fe-b60b-bcd0a061d539
OPTION_3: A maps to 2, B maps to 3, and C maps to 1
OPTION_4_ID: efe8b077-d1ce-458a-a2f1-7e0ae066980c
OPTION_4: A maps to 1, B maps to 3, and C maps to 2
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. A technically sound model that still produced harmful outputs illustrates that a working model alone cannot guarantee safe production outputs (A maps to 1). An ethical team that still produced harmful content illustrates that ethical intent alone is insufficient (B maps to 2). The missing pre-launch question directly maps to the principle that Responsible AI requires structured pre-launch risk assessment (C maps to 3).
BLOOM_LEVEL: APPLICATION
-END-
