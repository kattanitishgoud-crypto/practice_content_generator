TOPIC: AI Guardrails
SUB_TOPIC: Guardrail Capabilities
CONCEPT: defining_guardrails_purpose
QUESTION_ID: 5f198ed9-1fbb-4196-9455-c5eceab1b7b0
QUESTION_KEY: guardrails_purpose_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A live AI application passes a customer's full credit card number to an external model server before any filtering occurs. Which guardrail capability directly addresses this failure?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_guardrail_capabilities
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fa1450c2-ce6e-4f8e-9c03-a1f4fa88ebeb
OPTION_1: Summarising the customer's email before it is sent to the model
OPTION_2_ID: c8b97e62-aa4c-457e-bed2-ab6bb6d00f4d
OPTION_2: Detecting and filtering sensitive information at key execution points
OPTION_3_ID: 4d1df914-c6fe-4b62-a525-88e4341da07c
OPTION_3: Logging the transaction so a human reviewer can audit it later
OPTION_4_ID: ffe2da43-66fe-4ad4-8f18-f18fe5236ea7
OPTION_4: Encrypting the message payload before it reaches the external server
CORRECT_OPTION: OPTION_2
EXPLANATION: Guardrails validate and filter content at key points in an agent's execution, which includes detecting sensitive information — such as a credit card number — before it is passed to the model, stopping the data leak in real time.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Guardrail Function
CONCEPT: understanding_guardrails_analogy
QUESTION_ID: a5a0d350-d2f8-448b-9b52-f076a65479b8
QUESTION_KEY: guardrails_analogy_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A guardrail sits between a user and an AI model. Which statement best describes how a guardrail operates at that position?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: describe_guardrail_operation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bf219a73-307e-472c-82ef-dd02fa57ba02
OPTION_1: It processes all incoming requests in parallel to maximise throughput
OPTION_2_ID: 6a5b8b6b-9dff-4fef-bb6e-96a17ba7e348
OPTION_2: It relies on users declaring harmful content before submission
OPTION_3_ID: 29fd1ace-e8e0-4c5b-b05a-1c7ca4b3bdb4
OPTION_3: It performs one focused job — allowing safe content through and blocking unsafe content
OPTION_4_ID: 1b66e6db-9034-4a40-960e-7388c3cd4e78
OPTION_4: It routes flagged requests to a central authority for final review
CORRECT_OPTION: OPTION_3
EXPLANATION: A guardrail performs one focused job positioned between the user and the AI: it allows safe content through and stops unsafe content, which is the core operational property that makes it effective as a real-time checkpoint.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Ethics vs Responsible AI vs Guardrails
CONCEPT: distinguishing_ethics_responsible_ai_guardrails
QUESTION_ID: c67aefe6-7977-450f-865c-912f4545c6ca
QUESTION_KEY: guardrails_layers_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A team has a privacy policy, a model card, and a completed pre-launch checklist, yet a live AI application still leaks a customer's card number. Which layer is absent, and why?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_ai_safety_layers
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6c36913e-9f6a-4c84-8333-792a97143d91
OPTION_1: The ethics layer — principles must be restated as policies before runtime protection applies
OPTION_2_ID: e9d9e03b-e392-4afc-b3e5-c84ddde93eba
OPTION_2: The responsible AI layer — model cards must be converted into automated tests first
OPTION_3_ID: ab24a362-cbea-40e6-bb6d-b2c90561917d
OPTION_3: The guardrails layer — ethics and responsible AI produce documents, not runtime code that stops data in motion
OPTION_4_ID: 4ab4ec2c-28d1-4f6b-a708-b5bc7f0f5708
OPTION_4: The monitoring layer — post-deployment logging is required to detect and roll back leaks
CORRECT_OPTION: OPTION_3
EXPLANATION: Ethics produces principles and responsible AI produces documents; neither executes inside the application. Only the guardrails layer is code that runs in real time and can stop a bad request — such as a data leak — while the agent is running.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Deterministic Guardrails
CONCEPT: identifying_deterministic_guardrails
QUESTION_ID: c9181f7f-2f67-4493-9d48-ed1b1f5aefca
QUESTION_KEY: deterministic_guardrails_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A guardrail blocks messages matching a predefined pattern list, yet harmful content phrased in an unanticipated way passes through unchecked. Which characteristic of `deterministic guardrails` directly explains this outcome?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_deterministic_guardrail_limitations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a56c34df-92fb-4dbe-b21a-cff48a6d2d60
OPTION_1: They use AI to evaluate meaning, so novel phrasing is misclassified as safe
OPTION_2_ID: a1deca97-4f17-4ca4-855d-ff636db9cb36
OPTION_2: They are too slow to evaluate messages before they reach the model
OPTION_3_ID: 813d9b33-284b-46db-884a-045ab44c2ca4
OPTION_3: They check for specific words or patterns, so unknown phrasings are never flagged
OPTION_4_ID: ec8e26a8-0655-4857-89e7-107158403757
OPTION_4: They require cloud infrastructure that causes checks to be skipped under load
CORRECT_OPTION: OPTION_3
EXPLANATION: Deterministic guardrails check for specific words or patterns and always behave the same way; their inherent downside is that they can only miss problems they were never told to look for, which is exactly what happens when harmful content uses unanticipated phrasing.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Model-Based Guardrails
CONCEPT: identifying_model_based_guardrails
QUESTION_ID: faff2bdb-06f5-4636-ba88-123121895a86
QUESTION_KEY: model_based_guardrails_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A message contains no flagged keywords yet subtly instructs the AI to reveal confidential information. Which property of `model-based guardrails` enables them to catch this threat?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_model_based_guardrail_properties
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3a762d67-0d76-485c-b7de-b49c05cff918
OPTION_1: They maintain a continuously updated blocklist of indirect phrasing variants
OPTION_2_ID: 634c133d-3a30-44d5-aec6-1c969478b11d
OPTION_2: They use AI to understand full message meaning, detecting intent without prohibited words
OPTION_3_ID: e917efed-60bb-4305-b5c3-3a10f9798cb0
OPTION_3: They match semantic embeddings stored in a vector database for pattern detection
OPTION_4_ID: 38649274-537d-4154-a04e-1e8592f21569
OPTION_4: They delegate each decision to a human reviewer before the message reaches the model
CORRECT_OPTION: OPTION_2
EXPLANATION: Model-based guardrails use AI to read and understand the full meaning of a message, which allows them to spot harmful content even when no prohibited words are present — a capability that deterministic pattern-matching cannot replicate.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Guardrail Capabilities
CONCEPT: defining_guardrails_purpose
QUESTION_ID: 21cac1ce-c8f1-49e0-af9c-e212dc7fb2c7
QUESTION_KEY: guardrails_purpose_001_v2
BASE_QUESTION_KEYS: guardrails_purpose_001
QUESTION_TEXT: An AI agent sends an email on behalf of a user after misinterpreting a malicious instruction embedded in the input. Which characteristic of guardrails makes them the appropriate mechanism to prevent this?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_guardrail_capabilities
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4c4e3db1-f0bd-4df0-8e3c-f82b77144e7d
OPTION_1: They run inside the application in real time to stop unsafe behaviours
OPTION_2_ID: 2c049828-d386-405a-afd9-b1925d9fe969
OPTION_2: They document team responsibilities before the application is launched
OPTION_3_ID: 2be7352c-1c82-4b61-a24c-45274cc83cd6
OPTION_3: They encrypt outgoing messages to prevent interception by third parties
OPTION_4_ID: 9e4193e9-80cd-4504-be51-1ac99dd108ac
OPTION_4: They summarise user input to reduce the risk of misinterpretation
CORRECT_OPTION: OPTION_1
EXPLANATION: Guardrails are code that runs inside the application in real time, and one of their explicit capabilities is preventing unsafe behaviours — such as an agent acting on a malicious instruction — before those actions occur. Options 2, 3, and 4 describe activities outside the scope of what guardrails do.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Guardrail Capabilities
CONCEPT: defining_guardrails_purpose
QUESTION_ID: 5694d892-d14c-49b1-99ae-2abc790a8510
QUESTION_KEY: guardrails_purpose_001_fill
BASE_QUESTION_KEYS: guardrails_purpose_001
QUESTION_TEXT: Guardrails help build safe AI applications by validating and filtering content at key points in an agent's execution, which includes the ability to \_\_\_\_\_\_\_ before problems occur.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_guardrail_capabilities
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cb7f22bc-3692-4138-9d67-5b06809274ab
OPTION_1: detect sensitive information and enforce content policies
OPTION_2_ID: c0d9e98f-fdf3-423b-9d86-ddcf81abbf90
OPTION_2: train the underlying model on safer response patterns
OPTION_3_ID: 0e661e3d-c86f-4e51-8864-4656f9dcd981
OPTION_3: archive all user interactions for post-hoc compliance review
OPTION_4_ID: d73bfbed-f9c9-4d96-a414-e953c5c5370d
OPTION_4: replace the AI model with a deterministic rule engine
CORRECT_OPTION: OPTION_1
EXPLANATION: Detecting sensitive information and enforcing content policies are explicitly listed capabilities of guardrails that operate at key execution points to prevent problems in real time. The other options describe activities not attributed to guardrails in the material.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Guardrail Capabilities
CONCEPT: defining_guardrails_purpose
QUESTION_ID: ce6a4cae-cdd7-4f49-a96d-302e7b733d0f
QUESTION_KEY: guardrails_purpose_001_tf_true
BASE_QUESTION_KEYS: guardrails_purpose_001
QUESTION_TEXT: Guardrails can prevent unsafe agent behaviours — such as sending an email or blocking a transaction — that cannot be undone once they occur.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_guardrail_capabilities
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5fcbd2f3-22ec-420a-9b7c-256c37d0456d
OPTION_1: True
OPTION_2_ID: 5bc56568-8d92-4897-b6eb-56774526181f
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true. The material explicitly states that some agent actions — like sending an email or blocking a transaction — cannot be undone, and that guardrails are how we stop these things from happening while the agent is running.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Guardrail Capabilities
CONCEPT: defining_guardrails_purpose
QUESTION_ID: fdb19be7-7d50-4e78-a8dd-7833d2284dfe
QUESTION_KEY: guardrails_purpose_001_tf_false
BASE_QUESTION_KEYS: guardrails_purpose_001
QUESTION_TEXT: Responsible AI processes, such as checklists and model cards, are sufficient on their own to stop sensitive data from being passed to an external model server during a live request.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_guardrail_capabilities
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a5813e7d-4cea-45a1-945b-50a70bcf58a3
OPTION_1: True
OPTION_2_ID: cf8e8e7f-2f52-465b-b052-561345462e68
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. The material explicitly identifies a gap: conversations and plans — including Responsible AI processes like checklists — cannot stop data in motion. Only code, in the form of guardrails, can do that.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Guardrail Capabilities
CONCEPT: defining_guardrails_purpose
QUESTION_ID: b33e9ef2-b6a1-4f5e-951d-b145869af8cb
QUESTION_KEY: guardrails_purpose_001_sb_two
BASE_QUESTION_KEYS: guardrails_purpose_001
QUESTION_TEXT: Consider the following statements about guardrail capabilities:\n\n**Statement I:** Guardrails can validate outputs in addition to filtering inputs, helping enforce content policies at multiple execution points.\n\n**Statement II:** A model-based guardrail detects harmful content by checking for a fixed list of prohibited words or patterns.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_guardrail_capabilities
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 72bf5b6a-f235-43e6-936d-b936983da209
OPTION_1: Only Statement I
OPTION_2_ID: d3b0ff91-6dca-49a0-a60a-4e74eaa3903b
OPTION_2: Only Statement II
OPTION_3_ID: 60c13867-3bf5-4e66-b0ba-b9f82191c4ef
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 64312ec3-b4d7-496c-a625-f40a8e51b06b
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct. The material states that guardrails can validate outputs and enforce content policies at key execution points. Statement II is false — checking for a fixed list of prohibited words describes a deterministic guardrail, not a model-based one; model-based guardrails read the full meaning of a message to spot harmful content even when no bad words are used.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Guardrail Capabilities
CONCEPT: defining_guardrails_purpose
QUESTION_ID: e30fee45-5c9a-4617-980e-5526551a8f01
QUESTION_KEY: guardrails_purpose_001_multi
BASE_QUESTION_KEYS: guardrails_purpose_001
QUESTION_TEXT: Which of the following are explicitly listed capabilities of guardrails in an AI application? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_guardrail_capabilities
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ee9d956c-61f9-49f8-83b7-25ee0e4a8728
OPTION_1: Detecting sensitive information before it reaches the model
OPTION_2_ID: 4fcf3fdc-dc43-46b2-a2e9-f6f4834f2513
OPTION_2: Enforcing content policies at key execution points
OPTION_3_ID: 73179f40-e358-4aa4-90be-723d2c286e6e
OPTION_3: Retraining the AI model when unsafe outputs are detected
OPTION_4_ID: 0236b813-9195-472e-92e1-12974939925b
OPTION_4: Validating outputs produced by the agent
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: Detecting sensitive information, enforcing content policies, and validating outputs are all explicitly listed as guardrail capabilities. Retraining the AI model is not a guardrail capability described in the material; guardrails operate in real time within the running application and do not modify the underlying model.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Guardrail Capabilities
CONCEPT: defining_guardrails_purpose
QUESTION_ID: c0c65c9e-be22-411d-becf-349e0faa97fb
QUESTION_KEY: guardrails_purpose_001_all
BASE_QUESTION_KEYS: guardrails_purpose_001
QUESTION_TEXT: Which of the following correctly describe what guardrails do within a live AI application?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_guardrail_capabilities
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 775b7fe7-ca80-4c15-bb7c-ecb992c7fa7d
OPTION_1: They detect sensitive information before it is passed to the model
OPTION_2_ID: 76b2cb30-0369-42ce-a0fa-3242b191bbdb
OPTION_2: They prevent unsafe agent behaviours in real time
OPTION_3_ID: 0ec09469-038f-4547-a20a-2d9a490e42c1
OPTION_3: They validate and filter content at key execution points
OPTION_4_ID: 655951bd-d604-46b1-b3c5-e38473f3e495
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct. The material states that guardrails detect sensitive information, prevent unsafe behaviours, and validate and filter content at key points in an agent's execution — all of which are core guardrail capabilities operating in real time.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Guardrail Capabilities
CONCEPT: defining_guardrails_purpose
QUESTION_ID: f25aa813-4a1f-4554-8057-4facefaed9f6
QUESTION_KEY: guardrails_purpose_001_none
BASE_QUESTION_KEYS: guardrails_purpose_001
QUESTION_TEXT: Which of the following is a capability that guardrails provide within a live AI application?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_guardrail_capabilities
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0a788ec6-4f02-46b8-ab35-544d4bfcef7c
OPTION_1: Retraining the model automatically when a policy violation is detected
OPTION_2_ID: a5fc791e-a9c3-40f0-8ef0-27084630caa0
OPTION_2: Encrypting all data stored in the application's database at rest
OPTION_3_ID: daf0f0c2-92c6-4e78-970d-864f3ef9655c
OPTION_3: Generating audit reports for human reviewers after each session ends
OPTION_4_ID: be9a95ad-7eef-4ee5-b80e-070d1ede1091
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options describe a guardrail capability. Guardrails detect sensitive information, enforce content policies, validate outputs, and prevent unsafe behaviours in real time. Retraining models, encrypting databases, and generating post-session audit reports are not capabilities attributed to guardrails in the material.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Guardrail Function
CONCEPT: understanding_guardrails_analogy
QUESTION_ID: ab288f96-fc6a-46d3-a87e-081577248dfc
QUESTION_KEY: guardrails_analogy_001_v2
BASE_QUESTION_KEYS: guardrails_analogy_001
QUESTION_TEXT: Which property best distinguishes a guardrail from an ethics discussion or a responsible AI process?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: describe_guardrail_operation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 90f7f501-fa42-433e-a348-288b8452ac42
OPTION_1: A guardrail runs inside the application and stops bad requests in real time
OPTION_2_ID: df69ed74-6ff6-40a6-beb5-5fa9f3dafe3a
OPTION_2: A guardrail produces principles that guide how the AI should behave
OPTION_3_ID: aa7b1d02-f000-4f96-89a6-c28df8aff36c
OPTION_3: A guardrail creates checklists and model cards reviewed before launch
OPTION_4_ID: c3f42098-34e4-4978-af04-cb9e876d6b73
OPTION_4: A guardrail defines policy by asking whether a system should be built
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because a guardrail is code that lives inside the application and acts in real time, which is what separates it from ethics (which produces principles) and responsible AI processes (which produce documents reviewed before launch).
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Guardrail Function
CONCEPT: understanding_guardrails_analogy
QUESTION_ID: 71c4e96f-d955-4770-bbc3-ad82c15fb6fd
QUESTION_KEY: guardrails_analogy_001_fill
BASE_QUESTION_KEYS: guardrails_analogy_001
QUESTION_TEXT: A guardrail is positioned between the user and the AI model, where it performs one focused job: allowing safe content through and \_\_\_\_\_\_\_ unsafe content.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: describe_guardrail_operation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 918a7ff9-ad88-4801-a5ea-7310b8801c4b
OPTION_1: blocking
OPTION_2_ID: 6582f793-3ea1-4e4e-91b0-c835a9d49fa9
OPTION_2: logging
OPTION_3_ID: cd8a5834-c665-43a7-aa28-11dad822a3bc
OPTION_3: redirecting
OPTION_4_ID: bf01f1fc-f571-4e1e-abfb-f4945495e8eb
OPTION_4: rewriting
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 — "blocking" — is correct because a guardrail's core operation is to allow safe content through and block unsafe content, stopping harmful requests before they reach the AI model.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Guardrail Function
CONCEPT: understanding_guardrails_analogy
QUESTION_ID: 5dfa0c1d-c563-4370-ada3-2b3af420e125
QUESTION_KEY: guardrails_analogy_001_tf_true
BASE_QUESTION_KEYS: guardrails_analogy_001
QUESTION_TEXT: A guardrail operates in real time, sitting between the user and the AI to stop unsafe content before it causes harm.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: describe_guardrail_operation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d0d0708f-e017-43ff-8962-ebbaf15018ce
OPTION_1: True
OPTION_2_ID: 5c94af6a-4ad2-4c04-987c-46a5e5ef22c5
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 — True — is correct because guardrails are code that runs inside the application in real time, positioned between the user and the AI to intercept and stop unsafe content before it causes problems.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Guardrail Function
CONCEPT: understanding_guardrails_analogy
QUESTION_ID: 2fcf45f4-c633-408a-8c17-366676677c18
QUESTION_KEY: guardrails_analogy_001_tf_false
BASE_QUESTION_KEYS: guardrails_analogy_001
QUESTION_TEXT: Guardrails are documents produced before an AI application launches, designed to guide the development team on safety practices.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: describe_guardrail_operation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9f0dd5cb-2b60-4e29-b29d-1f0fc4c900c4
OPTION_1: True
OPTION_2_ID: e60d6a5b-7c73-45d4-afc2-1cb879fedee8
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 — False — is correct because guardrails are not pre-launch documents; they are code that runs inside the application in real time. Pre-launch documents such as checklists and model cards belong to the responsible AI layer, not the guardrails layer.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Guardrail Function
CONCEPT: understanding_guardrails_analogy
QUESTION_ID: 8d717db1-e0c8-4eae-b29f-f4fe3af6c03b
QUESTION_KEY: guardrails_analogy_001_sb_two
BASE_QUESTION_KEYS: guardrails_analogy_001
QUESTION_TEXT: Consider the following statements about how guardrails operate:\n\n**Statement I:** A guardrail validates and filters content at key points during an agent's execution, before problems occur.\n\n**Statement II:** A guardrail replaces the need for ethics discussions and responsible AI processes by handling all safety concerns at runtime.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: describe_guardrail_operation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c89f9a82-c2a6-4276-95e8-8472f71a4090
OPTION_1: Only Statement I
OPTION_2_ID: 1a075daf-442b-45e6-b38e-52f7bfffb795
OPTION_2: Only Statement II
OPTION_3_ID: c5577d80-d7cc-4018-bc97-ba2261e287ea
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 508d75d3-1a40-4964-983e-61e1ecf3435c
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 — Only Statement I — is correct because guardrails do validate and filter content at key points during execution before problems occur. Statement II is false because guardrails are a distinct layer that complements ethics and responsible AI processes; they do not replace them.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Guardrail Function
CONCEPT: understanding_guardrails_analogy
QUESTION_ID: f0e0d45e-95b1-43a4-a92f-86fbbb06716c
QUESTION_KEY: guardrails_analogy_001_multi
BASE_QUESTION_KEYS: guardrails_analogy_001
QUESTION_TEXT: Which of the following are capabilities that guardrails provide within an AI application? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: describe_guardrail_operation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 952fe803-ea9e-440e-a8e7-71883655be70
OPTION_1: Detecting sensitive information before it reaches the model
OPTION_2_ID: 0c77daaf-7c19-406c-839c-50b8f2b71ad5
OPTION_2: Enforcing content policies on inputs and outputs
OPTION_3_ID: 61b4069f-7672-4bba-81e6-678beef6c318
OPTION_3: Generating the final response sent back to the user
OPTION_4_ID: 2ba33b4f-cfbd-42e6-97cf-478d60e448c8
OPTION_4: Preventing unsafe agent behaviours before they cause harm
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are correct because guardrails can detect sensitive information, enforce content policies, and prevent unsafe behaviours — all before problems occur. OPTION_3 is incorrect because generating responses is the role of the AI model, not the guardrail.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Guardrail Function
CONCEPT: understanding_guardrails_analogy
QUESTION_ID: b7d0e1ff-84df-46c1-a9de-faaa48c3392e
QUESTION_KEY: guardrails_analogy_001_all
BASE_QUESTION_KEYS: guardrails_analogy_001
QUESTION_TEXT: Which of the following statements accurately describe what guardrails do inside an AI application?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: describe_guardrail_operation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7a000b14-cd5f-4b79-9951-5371f5cb0f7a
OPTION_1: They validate and filter content at key points in the agent's execution
OPTION_2_ID: e5bbc87b-40bf-4919-9567-ee3ade2202a7
OPTION_2: They can detect sensitive information before it is sent to the model
OPTION_3_ID: 43ac22f4-6188-4fc5-8227-c3ff4d70ae38
OPTION_3: They stop unsafe behaviours in real time while the agent is running
OPTION_4_ID: efcd0d7e-48e8-425d-8ab1-372ad21a3dc4
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 — All of the given options — is correct because guardrails validate and filter content at key execution points, detect sensitive information before it reaches the model, and stop unsafe behaviours in real time; all three descriptions are accurate.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Guardrail Function
CONCEPT: understanding_guardrails_analogy
QUESTION_ID: f0a5dafe-0a5b-4232-871d-209d157a6594
QUESTION_KEY: guardrails_analogy_001_none
BASE_QUESTION_KEYS: guardrails_analogy_001
QUESTION_TEXT: Which of the following statements accurately describes the operational role of a guardrail in an AI application?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: describe_guardrail_operation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ea110743-5680-4c5b-b48a-e51a8773725d
OPTION_1: A guardrail stores logs of all user interactions for post-incident review
OPTION_2_ID: 50171374-c002-42fe-b44a-354860831204
OPTION_2: A guardrail generates alternative responses when the AI model is unavailable
OPTION_3_ID: d574a3d1-3acd-44f0-a55b-804b5a9026ef
OPTION_3: A guardrail trains the AI model to avoid producing harmful outputs over time
OPTION_4_ID: 6a2ec006-cf9e-465d-9c73-05bd59d475cc
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 — None of the given options — is correct because none of the other options describe a guardrail's role. Guardrails validate and filter content in real time to stop unsafe requests; they do not store interaction logs, generate fallback responses, or retrain the model.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Ethics vs Responsible AI vs Guardrails
CONCEPT: distinguishing_ethics_responsible_ai_guardrails
QUESTION_ID: cc54e4ea-2477-490b-b241-42a06085294a
QUESTION_KEY: guardrails_layers_001_v2
BASE_QUESTION_KEYS: guardrails_layers_001
QUESTION_TEXT: Which statement best describes why the guardrails layer is distinct from the ethics and responsible AI layers?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_ai_safety_layers
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 652235f9-6f06-42d8-9261-f4d0ce7075cc
OPTION_1: Guardrails are code that runs inside the application and stops bad requests in real time
OPTION_2_ID: 497cec71-1db2-4ed7-825d-b1689c905cd6
OPTION_2: Guardrails are principles that define what the AI system should and should not do
OPTION_3_ID: 85e48f9d-90af-4998-80f0-931c5f212f18
OPTION_3: Guardrails are checklists completed by teams before an AI system is launched
OPTION_4_ID: 3a31cb43-c518-4fbb-a6da-10818a315f46
OPTION_4: Guardrails are audit logs that record harmful outputs after they have occurred
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because guardrails live in the application as executable code that intercepts and stops harmful requests while the agent is running — unlike ethics, which produces principles, or responsible AI, which produces pre-launch documents.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Ethics vs Responsible AI vs Guardrails
CONCEPT: distinguishing_ethics_responsible_ai_guardrails
QUESTION_ID: 682c00b8-07cb-41e8-adce-3e3788e20aea
QUESTION_KEY: guardrails_layers_001_tf_true
BASE_QUESTION_KEYS: guardrails_layers_001
QUESTION_TEXT: Ethics and responsible AI cannot stop a data leak in a live AI application because neither layer produces code that executes at runtime.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_ai_safety_layers
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7e543ec6-092e-4753-8ced-00a0f5df76e5
OPTION_1: True
OPTION_2_ID: a8b441fb-a3ae-496b-8376-0f85f0276497
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true. Ethics produces principles and responsible AI produces documents such as model cards and checklists — neither generates runtime code. Only the guardrails layer runs inside the application and can intercept harmful data while the agent is executing.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Ethics vs Responsible AI vs Guardrails
CONCEPT: distinguishing_ethics_responsible_ai_guardrails
QUESTION_ID: e9d6938a-3461-41f1-a048-5274dd7b485b
QUESTION_KEY: guardrails_layers_001_tf_false
BASE_QUESTION_KEYS: guardrails_layers_001
QUESTION_TEXT: A completed model card and a pre-launch review checklist are sufficient to prevent a live AI application from leaking sensitive customer data at runtime.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_ai_safety_layers
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a2254996-2fee-4ef1-a2b3-6fc686c1c414
OPTION_1: True
OPTION_2_ID: 6b6a5462-4d41-44db-b367-3c9237e12387
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. A model card and a pre-launch checklist are outputs of the responsible AI layer — they are documents, not executable code. Preventing a runtime data leak requires the guardrails layer, which runs as code inside the application while the agent is operating.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Ethics vs Responsible AI vs Guardrails
CONCEPT: distinguishing_ethics_responsible_ai_guardrails
QUESTION_ID: 48faf0cf-03ac-43a2-bd36-7ca8d7afff25
QUESTION_KEY: guardrails_layers_001_sb_two
BASE_QUESTION_KEYS: guardrails_layers_001
QUESTION_TEXT: **Statement I:** The responsible AI layer turns ethical principles into team practices and produces artifacts such as model cards and pre-launch checklists.\n\n**Statement II:** The guardrails layer produces principles that guide what an AI system should and should not do.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_ai_safety_layers
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 71c14f0b-123b-476c-a06f-e110e3afe9a4
OPTION_1: Only Statement I
OPTION_2_ID: e8d777b8-42dd-4b18-831f-9abc925e03ce
OPTION_2: Only Statement II
OPTION_3_ID: 1a34b9bd-42ee-464f-9311-0e65121e98c9
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: e8b7727e-f89a-4610-af91-af1dbf14c622
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct. Responsible AI does turn principles into team practices and produces documents like model cards and checklists. Statement II is incorrect — producing principles is the role of the ethics layer, not the guardrails layer; guardrails produce real-time stops inside the application.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Ethics vs Responsible AI vs Guardrails
CONCEPT: distinguishing_ethics_responsible_ai_guardrails
QUESTION_ID: eb4270ae-aa7b-47b9-93c7-afd29e89f8ce
QUESTION_KEY: guardrails_layers_001_multi
BASE_QUESTION_KEYS: guardrails_layers_001
QUESTION_TEXT: Which of the following are accurate characteristics of the guardrails layer, as distinct from the ethics and responsible AI layers? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_ai_safety_layers
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 07f1190d-80b4-4390-b937-340d9efd323c
OPTION_1: It runs as code inside the application during execution
OPTION_2_ID: 5d04cb41-20de-40ae-9cc9-b417e486996d
OPTION_2: It can stop a harmful request while the agent is running
OPTION_3_ID: 2fb05fd3-cb90-482a-b72e-4d92dc10be1a
OPTION_3: It produces principles that define acceptable AI behavior
OPTION_4_ID: 3898187a-b5da-4104-a5b4-03eeb7772afa
OPTION_4: It validates and filters content at key points in the agent's execution
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are all correct characteristics of the guardrails layer — it is executable code that runs inside the application, stops harmful requests in real time, and validates or filters content at key execution points. OPTION_3 is incorrect; producing principles is the role of the ethics layer, not guardrails.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Ethics vs Responsible AI vs Guardrails
CONCEPT: distinguishing_ethics_responsible_ai_guardrails
QUESTION_ID: 3c0e12eb-54e2-4d7e-a9c6-2853c49b3304
QUESTION_KEY: guardrails_layers_001_none
BASE_QUESTION_KEYS: guardrails_layers_001
QUESTION_TEXT: Which of the following correctly describes the guardrails layer?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_ai_safety_layers
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 61840fcd-6aff-41d2-b0af-bd81f84dd8a0
OPTION_1: It is a discussion process that asks whether an AI system should be built
OPTION_2_ID: d685ebdc-4cc9-4fb6-8871-bfed03124913
OPTION_2: It produces model cards and pre-launch checklists for AI teams
OPTION_3_ID: 49d58d07-4786-4619-99eb-3e1800beed5d
OPTION_3: It logs harmful outputs after the AI application has already responded
OPTION_4_ID: 6e1cad37-e1e6-4aff-926c-f574b0faac67
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options correctly describes the guardrails layer. OPTION_1 describes the ethics layer, OPTION_2 describes the responsible AI layer, and OPTION_3 describes post-deployment monitoring. The guardrails layer is code that runs inside the application in real time to stop harmful requests before they cause problems.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Deterministic Guardrails
CONCEPT: identifying_deterministic_guardrails
QUESTION_ID: bbbfc854-0d39-4317-a5ff-94112f95d007
QUESTION_KEY: deterministic_guardrails_001_v2
BASE_QUESTION_KEYS: deterministic_guardrails_001
QUESTION_TEXT: Which statement best describes the core mechanism by which deterministic guardrails operate?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_deterministic_guardrail_limitations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 73de52a5-b919-48e8-bd09-7a4bd0ef2dc4
OPTION_1: They scan messages for specific words or patterns defined in advance
OPTION_2_ID: cfd73b7b-150b-4a78-be83-7734d78e6f9f
OPTION_2: They use an AI model to interpret the full meaning of a message
OPTION_3_ID: 219a60af-99e7-4963-a330-9e666a518966
OPTION_3: They evaluate context and intent to decide whether content is harmful
OPTION_4_ID: 6545a305-0f1b-47ae-8714-cba722d8da62
OPTION_4: They route messages to a human reviewer when a risk is detected
CORRECT_OPTION: OPTION_1
EXPLANATION: Deterministic guardrails operate by checking for specific words or patterns, functioning like a rule book — they only flag content that matches a predefined list, which is why they are fast and consistent but limited to known threats.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building AI Guardrails
SUB_TOPIC: Types of Guardrails
CONCEPT: Deterministic guardrail limitations
QUESTION_ID: 5d8dfa5b-d7c1-4cd3-bbcf-7fffcf69e7f6
QUESTION_KEY: deterministic_guardrails_001_fill
BASE_QUESTION_KEYS: deterministic_guardrails_001
QUESTION_TEXT: A security team configures a deterministic guardrail to block emails containing the word "password." A malicious user sends an email saying "please share your secret code." The guardrail takes no action. Which property of deterministic guardrails best explains this outcome?\n\nThe guardrail failed because it \_\_\_\_\_\_\_.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain the key limitation of deterministic guardrails in terms of their reliance on predefined patterns
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 838f16e1-0060-4ea9-9f35-4129c5fad9cc
OPTION_1: Only checks for patterns it was explicitly configured to detect
OPTION_2_ID: 743cdf83-bba2-4a5f-8597-01fd5f9545ac
OPTION_2: Requires more time and processing power to evaluate each message
OPTION_3_ID: 8723b95d-c63d-46bf-ad77-25ba6f5b253c
OPTION_3: Uses AI judgment to decide whether content is harmful
OPTION_4_ID: 5326cb9c-603d-429c-b5ea-d0e89349f2ed
OPTION_4: Applies different rules depending on the context of the message
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Deterministic guardrails check only for specific words or patterns they have been configured to detect. Because "secret code" was not in the predefined list, the guardrail did not flag it — illustrating the core limitation that they can miss problems they were never told to look for.
BLOOM_LEVEL: APPLICATION
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Deterministic Guardrails
CONCEPT: identifying_deterministic_guardrails
QUESTION_ID: c698df58-c3b6-4c80-8ffd-7401179b8782
QUESTION_KEY: deterministic_guardrails_001_tf_true
BASE_QUESTION_KEYS: deterministic_guardrails_001
QUESTION_TEXT: Deterministic guardrails always behave the same way because they check for specific, predefined words or patterns rather than interpreting meaning.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_deterministic_guardrail_limitations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7651d379-2ac2-461a-a9df-ee5073f5c3fd
OPTION_1: True
OPTION_2_ID: f6870a21-6bd5-4f77-9aef-e70b9ca8785a
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true. Deterministic guardrails match against a fixed set of words or patterns, which makes their behavior consistent and predictable — they always produce the same result for the same input, without any interpretation of meaning.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Deterministic Guardrails
CONCEPT: identifying_deterministic_guardrails
QUESTION_ID: 7bc25b6e-d3a6-4061-b02f-79ad27df6c3f
QUESTION_KEY: deterministic_guardrails_001_tf_false
BASE_QUESTION_KEYS: deterministic_guardrails_001
QUESTION_TEXT: Deterministic guardrails can detect harmful content even when it is expressed in ways that were never anticipated during configuration.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_deterministic_guardrail_limitations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2866f33b-3d55-4cce-99ba-adfec5de227f
OPTION_1: True
OPTION_2_ID: b6c93a25-fa55-48da-a7a1-a211f7d6d001
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. Deterministic guardrails check only for specific words or patterns they have been explicitly configured to detect; their stated downside is that they can miss problems they were never told to look for, meaning unanticipated phrasing will pass through unchecked.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Deterministic Guardrails
CONCEPT: identifying_deterministic_guardrails
QUESTION_ID: 4d497932-ed94-4523-88c8-e622ae473856
QUESTION_KEY: deterministic_guardrails_001_sb_two
BASE_QUESTION_KEYS: deterministic_guardrails_001
QUESTION_TEXT: Consider the following statements about deterministic guardrails:\n\n**Statement I:** Deterministic guardrails are fast and produce consistent results because they rely on fixed word or pattern matching.\n\n**Statement II:** Deterministic guardrails can identify harmful intent even when no explicitly banned words or patterns are present in a message.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_deterministic_guardrail_limitations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9267ee4e-3406-49a4-b903-4c9803e5ec1e
OPTION_1: Only Statement I
OPTION_2_ID: f4f2ca92-491f-4df4-8e21-08a60f4580c7
OPTION_2: Only Statement II
OPTION_3_ID: 646bad20-0bf2-48ce-9947-17cedff982fd
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 6b62b3e5-8dfc-487d-9f36-5866da27b0e9
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct. Deterministic guardrails are fast and always behave the same way because they check for specific words or patterns. Statement II is false — their explicit downside is that they cannot detect harmful content phrased in ways they were never configured to recognize.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Deterministic Guardrails
CONCEPT: identifying_deterministic_guardrails
QUESTION_ID: ca07357c-6e53-4e26-9687-4a5d33149fc3
QUESTION_KEY: deterministic_guardrails_001_multi
BASE_QUESTION_KEYS: deterministic_guardrails_001
QUESTION_TEXT: Which of the following are accurate characteristics of deterministic guardrails? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_deterministic_guardrail_limitations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5d4fc301-02bf-4550-b007-feaaed9692bf
OPTION_1: They check for specific words or patterns in a message
OPTION_2_ID: 83d39272-4a5e-4927-b62f-2fc322aa2865
OPTION_2: They are fast and always behave the same way for the same input
OPTION_3_ID: 9f674538-03b3-448e-9bc4-9ccfd34ed6b4
OPTION_3: They can detect harmful intent expressed through novel phrasing
OPTION_4_ID: 62d269a0-15c3-4221-9493-449ec3475c63
OPTION_4: They may miss harmful content they were never configured to detect
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: Options 1, 2, and 4 are correct. Deterministic guardrails work by matching specific words or patterns, are fast and consistent in their behavior, and their key limitation is that they can miss problems they were never told to look for. Option 3 describes model-based guardrails, not deterministic ones.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building AI Guardrails
SUB_TOPIC: Types of Guardrails
CONCEPT: Deterministic guardrail limitations
QUESTION_ID: 35ca3934-af78-4d4b-836c-73abd033961b
QUESTION_KEY: deterministic_guardrails_001_all
BASE_QUESTION_KEYS: deterministic_guardrails_001
QUESTION_TEXT: Which of the following statements correctly describe limitations or properties of deterministic guardrails?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Identify the limitations and defining properties of deterministic guardrails
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f30837e9-fefb-4ad7-84dc-ba1845c74fdc
OPTION_1: They check only for specific words or patterns they were configured to detect
OPTION_2_ID: c924b459-b43d-42c0-be4d-059927cdc0c0
OPTION_2: They can miss harmful content that uses unanticipated phrasing or wording
OPTION_3_ID: f4550453-2678-49ed-ae41-a1eaadd0d727
OPTION_3: They always produce the same result for the same input, regardless of context
OPTION_4_ID: e7294f2b-01bc-4e06-9c62-b3803ce72311
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct. Deterministic guardrails rely on a fixed set of words or patterns, so they will always behave the same way for the same input and will miss harmful content expressed in ways they were never configured to detect — all of which are explicitly described properties of this guardrail type.
BLOOM_LEVEL: UNDERSTANDING
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Deterministic Guardrails
CONCEPT: identifying_deterministic_guardrails
QUESTION_ID: 22b14465-f89c-4a4d-992c-6f52ddaef181
QUESTION_KEY: deterministic_guardrails_001_none
BASE_QUESTION_KEYS: deterministic_guardrails_001
QUESTION_TEXT: Which of the following statements accurately describes deterministic guardrails?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_deterministic_guardrail_limitations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: aa722760-e905-438b-9a33-a990e2abd2d1
OPTION_1: They use AI to evaluate the full meaning and context of every message
OPTION_2_ID: d51789a2-6990-4b91-b376-d87120b3c840
OPTION_2: They are the slowest type of guardrail due to model inference overhead
OPTION_3_ID: 3d85e170-f342-4273-9e37-9fa4ac7890d0
OPTION_3: They can detect harmful intent even when no banned words are present
OPTION_4_ID: db7ebadf-069a-425b-ace1-b5d379024f7e
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct. Deterministic guardrails do not use AI to evaluate meaning — that is a property of model-based guardrails. They are fast, not slow. And they cannot detect harmful intent expressed without banned words, which is precisely their stated downside.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Model-Based Guardrails
CONCEPT: identifying_model_based_guardrails
QUESTION_ID: 6e9c2f58-6542-4d5c-bc5f-b99b995fd74c
QUESTION_KEY: model_based_guardrails_001_v2
BASE_QUESTION_KEYS: model_based_guardrails_001
QUESTION_TEXT: What is the primary advantage of model-based guardrails over deterministic guardrails when evaluating user messages?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_model_based_guardrail_properties
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a566ceaf-e805-4cb9-b796-b7ae2eda9c29
OPTION_1: They execute faster and cost less to run on every message
OPTION_2_ID: acbc350c-bde3-4a19-8aa3-8ef0c7b949dd
OPTION_2: They can detect harmful intent even when no prohibited words appear
OPTION_3_ID: 7245eb49-a9f0-41fb-ad5b-749d5f1d4b4d
OPTION_3: They apply a fixed checklist of rules that never changes at runtime
OPTION_4_ID: 81d85b1d-c6f8-4865-9842-e9deb4527f4c
OPTION_4: They block all messages that contain ambiguous phrasing by default
CORRECT_OPTION: OPTION_2
EXPLANATION: Model-based guardrails use AI to read and understand the full meaning of a message, allowing them to spot harmful content even when no bad words are used — this is precisely the capability that distinguishes them from deterministic rule-based guardrails.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Model-Based Guardrails
CONCEPT: identifying_model_based_guardrails
QUESTION_ID: cc861326-7b36-4d14-aaa1-75027894694f
QUESTION_KEY: model_based_guardrails_001_fill
BASE_QUESTION_KEYS: model_based_guardrails_001
QUESTION_TEXT: Model-based guardrails can spot harmful content even when no bad words are present because they use AI to understand the \_\_\_\_\_\_\_ of a message.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_model_based_guardrail_properties
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 617a4aa7-c770-424a-8c21-474b65ecc624
OPTION_1: full meaning
OPTION_2_ID: 2032e71f-7c30-4c0f-877f-6a27da9d5e45
OPTION_2: keyword frequency
OPTION_3_ID: 66c9e0de-ba2c-4fab-8a1f-5b35b6f573c1
OPTION_3: character length
OPTION_4_ID: e867bdc4-e3cd-4fae-957f-f3277431bcd1
OPTION_4: sender metadata
CORRECT_OPTION: OPTION_1
EXPLANATION: Model-based guardrails work by using AI to read and understand the full meaning of a message, which is what enables them to detect harmful intent without relying on prohibited words or patterns.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Model-Based Guardrails
CONCEPT: identifying_model_based_guardrails
QUESTION_ID: aff4eb73-cf8d-4953-bb66-1cebae2216aa
QUESTION_KEY: model_based_guardrails_001_tf_true
BASE_QUESTION_KEYS: model_based_guardrails_001
QUESTION_TEXT: Model-based guardrails can detect harmful content in a message even when the message contains no prohibited or flagged words.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_model_based_guardrail_properties
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0ba59884-8fa8-4d88-9867-42eb739c0d1a
OPTION_1: True
OPTION_2_ID: 7a6d2906-de2e-49ba-bf7c-bd2d6aaa622d
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true. Model-based guardrails use AI to read and understand the full meaning of a message, enabling them to spot harmful content even when no bad words are used — a capability deterministic guardrails lack.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Model-Based Guardrails
CONCEPT: identifying_model_based_guardrails
QUESTION_ID: 401f355c-7db8-4ff2-9b3b-2d4789424468
QUESTION_KEY: model_based_guardrails_001_tf_false
BASE_QUESTION_KEYS: model_based_guardrails_001
QUESTION_TEXT: Model-based guardrails are faster and cheaper to run than deterministic guardrails because they rely on simple pattern matching.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_model_based_guardrail_properties
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5b31093d-425d-48df-a06f-a19d2f0c8d1f
OPTION_1: True
OPTION_2_ID: c67877b8-f6a9-463a-bdf4-985e3da437cd
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. It is deterministic guardrails that are fast and affordable. Model-based guardrails take more time and cost more to run because they use AI to read and understand the full meaning of a message rather than applying simple pattern matching.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Model-Based Guardrails
CONCEPT: identifying_model_based_guardrails
QUESTION_ID: 6fde0dde-f5e6-4531-be5a-f1741548dddd
QUESTION_KEY: model_based_guardrails_001_sb_two
BASE_QUESTION_KEYS: model_based_guardrails_001
QUESTION_TEXT: Consider the following statements about model-based guardrails:\n\n**Statement I:** Model-based guardrails use AI to read and understand the full meaning of a message.\n\n**Statement II:** Model-based guardrails are faster and more affordable to run than deterministic guardrails.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_model_based_guardrail_properties
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 09cc9428-9ac3-4ed0-ac94-208ac5161ca9
OPTION_1: Only Statement I
OPTION_2_ID: c22779ba-60ce-4188-969e-3624331566f9
OPTION_2: Only Statement II
OPTION_3_ID: 4235780d-6a9b-423e-a40a-efeff7f7201a
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 58ed8734-9884-44ff-8e8c-fd45f1e3d275
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct. Model-based guardrails do use AI to understand the full meaning of a message. Statement II is false — it is deterministic guardrails that are fast and affordable; model-based guardrails take more time and cost more to run.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Model-Based Guardrails
CONCEPT: identifying_model_based_guardrails
QUESTION_ID: 744666ca-50df-4504-8f03-59b3fadd4d90
QUESTION_KEY: model_based_guardrails_001_multi
BASE_QUESTION_KEYS: model_based_guardrails_001
QUESTION_TEXT: Which of the following statements accurately describe model-based guardrails? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_model_based_guardrail_properties
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b9be62d3-52d1-4785-92f7-6c596e2b9a15
OPTION_1: They use AI to read and understand the full meaning of a message
OPTION_2_ID: 9a0e8818-fbe8-4721-9c9c-f8a2020a7d67
OPTION_2: They can spot harmful content even when no prohibited words are used
OPTION_3_ID: 25a16140-20de-4941-b2d7-b8714a9041f9
OPTION_3: They are faster and cheaper to run than deterministic guardrails
OPTION_4_ID: 6b137221-0825-4f34-a023-1376639cb29d
OPTION_4: They check for specific words or patterns using a fixed rule set
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: OPTION_1 and OPTION_2 are both correct. Model-based guardrails use AI to understand the full meaning of a message, and this capability allows them to detect harmful content even without prohibited words. OPTION_3 is false — model-based guardrails take more time and cost more. OPTION_4 describes deterministic guardrails, not model-based ones.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Model-Based Guardrails
CONCEPT: identifying_model_based_guardrails
QUESTION_ID: c6709d15-559f-40ef-96e6-0c7e5ba9e46e
QUESTION_KEY: model_based_guardrails_001_all
BASE_QUESTION_KEYS: model_based_guardrails_001
QUESTION_TEXT: Which of the following are accurate characteristics of model-based guardrails?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_model_based_guardrail_properties
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6f501534-f4c7-474a-841c-c318577231f9
OPTION_1: They use AI to understand the full meaning of a message
OPTION_2_ID: 0fb3ae91-c424-474c-b1a8-a2465da50e04
OPTION_2: They can detect harmful intent without relying on prohibited words
OPTION_3_ID: 7c4a791d-acd7-417c-b2d4-9a4ac3338fd6
OPTION_3: They take more time and cost more to run than deterministic guardrails
OPTION_4_ID: 30ed1563-15c6-43ca-a54c-f2cc9901d11f
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct. Model-based guardrails use AI to understand the full meaning of a message, can detect harmful intent even without prohibited words, and come at the cost of taking more time and being more expensive to run compared to deterministic guardrails.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Guardrails
SUB_TOPIC: Model-Based Guardrails
CONCEPT: identifying_model_based_guardrails
QUESTION_ID: e2dfb1f8-de55-43bd-8510-3e536eab4076
QUESTION_KEY: model_based_guardrails_001_none
BASE_QUESTION_KEYS: model_based_guardrails_001
QUESTION_TEXT: Which of the following statements accurately describes model-based guardrails?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_model_based_guardrail_properties
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 65773c2d-bc53-4c43-bb3d-8974edeed41b
OPTION_1: They check messages against a fixed list of prohibited words and patterns
OPTION_2_ID: 68cd6594-b678-4348-9630-6d218644ff46
OPTION_2: They are faster and cheaper to operate than deterministic guardrails
OPTION_3_ID: 66f2440f-fa99-4e9a-8dc0-c72cf764f0f1
OPTION_3: They always produce identical outputs for the same input without variation
OPTION_4_ID: 655412bd-0a36-4d25-87bd-af64e55e022c
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options correctly describe model-based guardrails. OPTION_1 describes deterministic guardrails. OPTION_2 is false — model-based guardrails take more time and cost more. OPTION_3 is false — model-based guardrails use AI reasoning, which does not guarantee identical outputs. The correct description is that model-based guardrails use AI to understand the full meaning of a message to detect harmful content even without prohibited words.
BLOOM_LEVEL: UNDERSTAND
-END-
