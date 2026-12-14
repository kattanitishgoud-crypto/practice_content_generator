TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: understanding_structured_prompting
QUESTION_ID: 3cb8e376-8797-4979-b7c3-b572e7bcce48
QUESTION_KEY: esp_q1_structured_prompting_definition
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What distinguishes structured prompting from writing instructions in plain paragraphs?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_structured_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 66f3f44d-dad2-4016-aa95-0d5853c75da4
OPTION_1: It restricts the AI to producing only numerical outputs
OPTION_2_ID: 067299bd-3749-4e11-bc28-90279b4d0612
OPTION_2: It uses formal formats like JSON or TOON to guide the AI toward clear, organized, and consistent responses
OPTION_3_ID: 557b7e60-9c63-4d54-9519-7c9a3cf3d303
OPTION_3: It embeds example outputs directly inside the model's training data
OPTION_4_ID: dad192e6-fb84-4b81-9f99-7f88f0ce7b4e
OPTION_4: It limits the AI to answering questions within a predefined word count
CORRECT_OPTION: OPTION_2
EXPLANATION: Structured prompting writes prompts in formal formats such as JSON or TOON so the model is told exactly what is wanted, producing clear, organized, and consistent responses instead of guessing intent.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: problem_with_unstructured_prompts
QUESTION_ID: 6f25f8cf-cbcb-4ab9-b4b1-1c35a832a750
QUESTION_KEY: esp_q2_unstructured_prompt_problems
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why do plain-paragraph instructions increase the risk of incorrect or unpredictable AI output?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: problem_with_unstructured_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3ad1aaf3-ec06-4b09-9055-808096ecf051
OPTION_1: The AI treats plain text as code and attempts to execute it
OPTION_2_ID: ee5bc104-82df-4fe5-b4c9-39d6a26567a6
OPTION_2: Plain paragraphs force the model to use a higher token budget than structured formats
OPTION_3_ID: 411bfd95-140c-4e57-b11a-a841f347c9f6
OPTION_3: The AI may miss important details, skip steps, or format the output inconsistently
OPTION_4_ID: 21909ab9-ebe4-4214-8ca7-6ae1b8a86f99
OPTION_4: Plain-paragraph prompts bypass the model's context window entirely
CORRECT_OPTION: OPTION_3
EXPLANATION: When instructions are given in plain paragraphs, the AI may miss important details, skip steps in a multi-step task, or format the output inconsistently, leading to incorrect, messy, or unpredictable results.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: when_to_use_structured
QUESTION_ID: 074cef95-14e2-407f-97ef-e0b4e90a5af0
QUESTION_KEY: esp_q4_when_to_use_structured
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which scenario is a recognized use case for structured prompting?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: when_to_use_structured
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c60de993-ed46-4c8d-9047-7d6eede4ebc1
OPTION_1: Generating casual conversational replies where tone consistency is unnecessary
OPTION_2_ID: f16eb411-b3a5-4175-bd42-fb16113e9f61
OPTION_2: Sending AI output directly to a backend API or database
OPTION_3_ID: 249cb2cd-e081-46f0-89c1-4f4962c36213
OPTION_3: Reducing the model's overall parameter count during inference
OPTION_4_ID: d5c55617-7536-425a-b17d-fb09a87caaf5
OPTION_4: Bypassing token limits by splitting long documents into smaller chunks
CORRECT_OPTION: OPTION_2
EXPLANATION: Structured prompting is recommended when sending AI output to a backend API or database, as well as for data extraction, accurate responses, and multi-step agent workflows.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: benefits_of_structured_prompting
QUESTION_ID: 9cf99e5a-2b64-40ff-8036-81454d7b50ed
QUESTION_KEY: esp_q5_benefits_structured_prompting
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which combination correctly captures the core benefits of structured prompting?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_structured_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 222ca167-5c7c-464e-8241-0922300398cc
OPTION_1: Increases creative ambiguity, expands token usage, and speeds up model training
OPTION_2_ID: 5996f796-76fb-46bb-ada9-7ed95811a132
OPTION_2: Makes AI answers organized and predictable, minimizes errors and misinterpretations, and saves time in parsing and debugging output
OPTION_3_ID: 07e066c3-51f4-45c0-8acd-0a6133f7f945
OPTION_3: Reduces the number of parameters the model needs, lowers GPU memory usage, and simplifies fine-tuning
OPTION_4_ID: 3ac6d11b-e9e1-4af7-858e-58bebc5a5dd9
OPTION_4: Enforces strict word limits, prevents hallucinations entirely, and removes the need for prompt iteration
CORRECT_OPTION: OPTION_2
EXPLANATION: The benefits of structured prompting are that it makes AI answers organized and predictable, minimizes errors and misinterpretations, and saves time in parsing and debugging the output.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: TOON Format
CONCEPT: understanding_toon_format
QUESTION_ID: b7987ec1-8fe1-44da-972f-1900a40d75d6
QUESTION_KEY: esp_q6_toon_format_understanding
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What three design choices make TOON more token-efficient than an equivalent JSON prompt?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_toon_format
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2c3601d1-417e-4104-8ad1-4d770df210b5
OPTION_1: Compressed key names, binary encoding of values, and removal of whitespace
OPTION_2_ID: d5df8ae4-ff66-4f98-a3e1-d6e420314a10
OPTION_2: Schema declared once, minimal punctuation using CSV-style rows, and explicit array length notation
OPTION_3_ID: 95938c9b-26b9-4b69-ae79-34944fda3f69
OPTION_3: Inline comments, optional field omission, and automatic type inference
OPTION_4_ID: 29618536-8a29-4d0f-a483-328139265a23
OPTION_4: Base64-encoded strings, single-character field aliases, and nested object flattening
CORRECT_OPTION: OPTION_2
EXPLANATION: TOON achieves token efficiency by declaring the schema once, using minimal punctuation with CSV-style rows, and indicating the explicit array length (e.g., fields[5]) rather than repeating keys and heavy punctuation as JSON does.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Meta Prompting
CONCEPT: understanding_meta_prompting
QUESTION_ID: a4edb665-475f-483a-a8d3-f9749415f1c7
QUESTION_KEY: esp_q8_meta_prompting_definition
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What does meta-prompting involve, and why is it useful?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_meta_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f980275a-5887-4ffa-a0c2-80ebea4587f1
OPTION_1: Embedding system-level instructions inside JSON fields to override the model's default behavior
OPTION_2_ID: 404a35eb-6eda-40b6-a56f-fb820cc92f7f
OPTION_2: Using the language model itself to generate or improve prompts before applying them to the final task, reducing trial-and-error and yielding better answers
OPTION_3_ID: ec1c2454-f540-4dd7-aee9-d1f78e1deb1b
OPTION_3: Splitting a long prompt into multiple shorter prompts and merging the model's responses afterward
OPTION_4_ID: cdb550d2-b0fe-4cd4-9338-6275c9437d8f
OPTION_4: Storing previously successful prompts in a database and retrieving them automatically for similar tasks
CORRECT_OPTION: OPTION_2
EXPLANATION: Meta-prompting uses the language model itself to generate or improve prompts before the final task is run, which gets better and more creative answers while saving time by reducing trial-and-error with prompts.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: understanding_structured_prompting
QUESTION_ID: e36e1d8c-8f2f-48b3-88b9-5543134f3e47
QUESTION_KEY: esp_q1_structured_prompting_definition_v2
BASE_QUESTION_KEYS: esp_q1_structured_prompting_definition
QUESTION_TEXT: What problem does structured prompting directly solve when compared to plain paragraph instructions?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_structured_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c616d39d-c1b5-4896-8379-a92535ec94fd
OPTION_1: AI producing incorrect, messy, or unpredictable results
OPTION_2_ID: f2833a81-365d-4152-a47d-b564a7a8fedb
OPTION_2: AI exceeding the maximum allowed token limit per request
OPTION_3_ID: fb165ce8-330f-4ac1-b456-70a8cf3f1b47
OPTION_3: AI refusing to process requests without user authentication
OPTION_4_ID: 15d5d64b-b828-41ab-8f0f-c545b2a20afa
OPTION_4: AI generating responses only in a single fixed language
CORRECT_OPTION: OPTION_1
EXPLANATION: Structured prompting addresses the problem of incorrect, messy, or unpredictable results that arise when plain paragraph instructions cause the AI to miss details, skip steps, or format output inconsistently.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: Definition and Purpose of Structured Prompting
QUESTION_ID: cae47eb5-d909-4521-a488-65e0c697b779
QUESTION_KEY: esp_q1_structured_prompting_definition_fill
BASE_QUESTION_KEYS: esp_q1_structured_prompting_definition
QUESTION_TEXT: Structured prompting tells the model exactly what you want by using formal formats like JSON or TOON, rather than leaving the model to \_\_\_\_\_\_\_ your intent.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_structured_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c68c43c1-c5ab-4f63-8bb1-15b1526cda4c
OPTION_1: guess
OPTION_2_ID: c48ac662-b9c9-4af4-899b-8b5c0f48595b
OPTION_2: summarize
OPTION_3_ID: ada29df5-e862-428c-bac8-6911977713c0
OPTION_3: translate
OPTION_4_ID: 8fffa6d3-aa66-4dd7-9f91-bc92a0f7ddeb
OPTION_4: cache
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The core purpose of structured prompting is to eliminate ambiguity — instead of leaving the model to guess intent from vague instructions, formal formats like JSON or TOON specify exactly what is required.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: Definition and Purpose of Structured Prompting
QUESTION_ID: 73274eed-6ab9-44e1-8e61-4470043fb5ba
QUESTION_KEY: esp_q1_structured_prompting_definition_tf_true
BASE_QUESTION_KEYS: esp_q1_structured_prompting_definition
QUESTION_TEXT: A developer receives inconsistent AI outputs when using plain-paragraph prompts. Switching to JSON-structured prompts would most likely resolve this problem.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_structured_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8ab619f5-f4b1-488d-a13b-eaf8a5cddd4b
OPTION_1: True
OPTION_2_ID: f04fc671-7cde-42ef-aa65-82196bc6d4ad
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Inconsistent output is a known consequence of unstructured prompts. JSON-structured prompts explicitly define the task and desired output structure, which directly addresses inconsistency and produces crisper, more relevant responses.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: Definition and Purpose of Structured Prompting
QUESTION_ID: 38fc1b88-e0e0-46e3-995c-05ecc21fa92f
QUESTION_KEY: esp_q1_structured_prompting_definition_tf_false
BASE_QUESTION_KEYS: esp_q1_structured_prompting_definition
QUESTION_TEXT: A team wants to automate data extraction and pipe results into a backend database. Using plain-paragraph prompts would be equally effective as structured prompting for this workflow.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_structured_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2cbfbcf8-dbe0-4864-8ac3-f1f2af09d87d
OPTION_1: True
OPTION_2_ID: f2e9f56f-b5bb-4804-b477-e090ab932dd0
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct. Plain-paragraph prompts lead to inconsistent, unpredictable output — a serious problem when results must feed into automated systems. Structured prompting is specifically recommended for data extraction and backend API or database integration precisely because it produces organized, predictable output.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: understanding_structured_prompting
QUESTION_ID: 33784e84-c7dc-4aa5-abff-cafb4a1f3553
QUESTION_KEY: esp_q1_structured_prompting_definition_sb_two
BASE_QUESTION_KEYS: esp_q1_structured_prompting_definition
QUESTION_TEXT: Statement I: Structured prompting minimizes errors and misinterpretations by making AI answers organized and predictable.\n\nStatement II: Plain paragraph instructions guarantee that the AI will never skip steps in a multi-step task.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_structured_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 863342f2-07d1-4aa0-aaf0-df14d10701c8
OPTION_1: Only Statement I
OPTION_2_ID: 1c443940-41de-4244-ae59-bad45b197fa5
OPTION_2: Only Statement II
OPTION_3_ID: 43838cc3-6b2c-4db9-9c04-e9dffd9b8b90
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 1f39adbc-d790-40cd-a576-6a26db191f93
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct — structured prompting makes AI answers organized and predictable, thereby minimizing errors and misinterpretations. Statement II is false because plain paragraph instructions can cause the AI to skip steps in a multi-step task.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: Definition and Purpose of Structured Prompting
QUESTION_ID: 78c6918e-29bf-4eb3-9ee7-3617391aa091
QUESTION_KEY: esp_q1_structured_prompting_definition_multi
BASE_QUESTION_KEYS: esp_q1_structured_prompting_definition
QUESTION_TEXT: A developer is choosing between plain-paragraph prompts and structured prompts for a production system. Which of the following outcomes can structured prompting help achieve? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_structured_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 20758095-e7c9-4bfa-a0c4-43ac03bf7f81
OPTION_1: Consistent output format across multiple AI responses
OPTION_2_ID: be904b9d-b483-40af-8552-9771d61f89bd
OPTION_2: Reduced effort when debugging unexpected AI outputs
OPTION_3_ID: abe54589-14f1-4e30-a0fa-0e331643c486
OPTION_3: Fewer tokens consumed per request compared to plain text
OPTION_4_ID: b8f132ac-e55a-4559-99f3-cf5b1fa92cd5
OPTION_4: Lower likelihood of the AI missing key details in the task
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are correct. Structured prompting makes AI answers organized and predictable (consistent format), minimizes errors and misinterpretations (fewer missed details), and saves time in parsing and debugging output. OPTION_3 is incorrect — token reduction is a benefit of TOON over JSON, not a general benefit of structured prompting over plain text.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: Definition and Purpose of Structured Prompting
QUESTION_ID: dec40e8c-59d6-4233-817e-1ec8bd101050
QUESTION_KEY: esp_q1_structured_prompting_definition_all
BASE_QUESTION_KEYS: esp_q1_structured_prompting_definition
QUESTION_TEXT: An engineer is building an AI pipeline that must extract customer order details, store them in a database, and coordinate multiple dependent processing steps. Which of the following structured prompting use cases apply to this scenario?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_structured_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 90d0ae0f-84bb-4858-b1eb-30e2466dcab7
OPTION_1: Data extraction for automation
OPTION_2_ID: 61cf559a-fd47-431a-8648-32651823aee3
OPTION_2: Sending AI output to a backend API or database
OPTION_3_ID: fc4ca3b8-cf61-4070-9c6c-4ca540ac139f
OPTION_3: Working with multi-step agent workflows
OPTION_4_ID: 8afedbf4-0e93-454a-82dd-33815e89d239
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. The described pipeline involves extracting order details (data extraction for automation), storing results in a database (backend API or database integration), and coordinating dependent steps (multi-step agent workflows) — all three are recognized use cases for structured prompting.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: Definition and Purpose of Structured Prompting
QUESTION_ID: 0473975c-2bb0-4e98-941d-287670d754f6
QUESTION_KEY: esp_q1_structured_prompting_definition_none
BASE_QUESTION_KEYS: esp_q1_structured_prompting_definition
QUESTION_TEXT: Which of the following correctly describes what structured prompting does?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_structured_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9a8eeb79-a23a-4f76-a295-b4d1640d72a6
OPTION_1: It lets the AI freely interpret vague instructions for creative flexibility
OPTION_2_ID: 77b2b3ed-6427-43b0-b42d-ec5c2c6979df
OPTION_2: It improves responses by embedding examples into the model's training data
OPTION_3_ID: e2a99fe4-b20b-4049-b70e-5592f9751bd4
OPTION_3: It increases output variety by randomizing the response format each time
OPTION_4_ID: d669972e-6f0f-449c-b7f1-57e4935be9b5
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. Structured prompting does the opposite of OPTION_1 — it eliminates guesswork by specifying exactly what is wanted. OPTION_2 confuses prompting with model training. OPTION_3 contradicts structured prompting's goal of consistent, predictable output. None of the options accurately describe structured prompting.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: Definition and Purpose of Structured Prompting
QUESTION_ID: a5508052-84a4-409a-b928-701821d1e84b
QUESTION_KEY: esp_q1_structured_prompting_definition_match
BASE_QUESTION_KEYS: esp_q1_structured_prompting_definition
QUESTION_TEXT: Match each prompting format or approach on the left with the characteristic that best describes it on the right.\n\n| Format / Approach | Characteristic |\n|---|---|\n| A. JSON prompt | 1. May cause the AI to miss details or skip steps |\n| B. TOON prompt | 2. Uses key-value pairs with braces and quotes to define task and output |\n| C. Plain-paragraph prompt | 3. Achieves the same structure as JSON but with fewer tokens and minimal punctuation |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_structured_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 95984544-fb05-4122-a07c-7a37fd114937
OPTION_1: A→2, B→3, C→1
OPTION_2_ID: 57118c96-0f5d-43fb-80b2-910142170f21
OPTION_2: A→1, B→3, C→2
OPTION_3_ID: a4a8f69e-c2af-4379-9fba-b8c4a72fcacb
OPTION_3: A→3, B→2, C→1
OPTION_4_ID: cc2565cb-cf81-40cf-af78-da97c21c1697
OPTION_4: A→2, B→1, C→3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. JSON uses key-value pairs with braces and quotes to define task and output structure (A→2). TOON achieves equivalent structure with fewer tokens and minimal punctuation (B→3). Plain-paragraph prompts may cause the AI to miss details or skip steps (C→1).
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: problem_with_unstructured_prompts
QUESTION_ID: f8325031-f724-498b-b8d1-39d9b099a2b3
QUESTION_KEY: esp_q2_unstructured_prompt_problems_v2
BASE_QUESTION_KEYS: esp_q2_unstructured_prompt_problems
QUESTION_TEXT: Which of the following best describes the outcome of using unstructured plain-paragraph prompts with an AI model?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: problem_with_unstructured_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6a638515-6146-4696-bdca-5c3f9d5123f9
OPTION_1: The AI produces incorrect, messy, or unpredictable results
OPTION_2_ID: 7ae77f9f-0d95-4727-aeb4-91118a4fa8af
OPTION_2: The AI automatically converts the paragraph into JSON format
OPTION_3_ID: 16678b7e-1057-42bc-96bd-ec6275713edb
OPTION_3: The AI refuses to process any prompt written in plain text
OPTION_4_ID: 5cc32ab7-e929-405f-a0f4-78b966975be6
OPTION_4: The AI generates responses using a reduced context window
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Unstructured plain-paragraph prompts cause the AI to miss details, skip steps, or format output inconsistently, leading to incorrect, messy, or unpredictable results.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: problem_with_unstructured_prompts
QUESTION_ID: ac7655ae-a847-4091-95b4-3920fb9689a2
QUESTION_KEY: esp_q2_unstructured_prompt_problems_fill
BASE_QUESTION_KEYS: esp_q2_unstructured_prompt_problems
QUESTION_TEXT: When instructions are given in plain paragraphs, the AI may miss important details, skip steps, or format the output \_\_\_\_\_\_\_, leading to incorrect or unpredictable results.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: problem_with_unstructured_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4d25da71-3ce3-45ff-a666-45aefb94e483
OPTION_1: inconsistently
OPTION_2_ID: 3f556ba6-d4e5-48f4-be90-26c77b3bafaf
OPTION_2: in JSON notation
OPTION_3_ID: 333d50b1-2374-47fd-b553-e262e66cd23c
OPTION_3: using fewer tokens
OPTION_4_ID: 30281a97-f3ae-47da-b6f4-c5dbfb22c7c9
OPTION_4: in a structured schema
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The material explicitly states that plain-paragraph prompts cause the AI to format the output inconsistently, which is one of the key problems of unstructured prompting.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: problem_with_unstructured_prompts
QUESTION_ID: 386769cd-b951-4e4c-9a74-44d34fe6df94
QUESTION_KEY: esp_q2_unstructured_prompt_problems_tf_true
BASE_QUESTION_KEYS: esp_q2_unstructured_prompt_problems
QUESTION_TEXT: Plain-paragraph prompts can cause an AI to skip steps in a multi-step task, resulting in messy or unpredictable output.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: problem_with_unstructured_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fa364c8d-4df0-43ea-b3e5-0d25be6a2e0b
OPTION_1: True
OPTION_2_ID: a28d7799-f216-43fb-bf34-0786234ce20d
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. The material states that when instructions are given in plain paragraphs, the AI may skip steps in a multi-step task, leading to messy or unpredictable results.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: problem_with_unstructured_prompts
QUESTION_ID: 0a5cb4fb-4f00-46c6-afc6-ea5e7af93d9e
QUESTION_KEY: esp_q2_unstructured_prompt_problems_tf_false
BASE_QUESTION_KEYS: esp_q2_unstructured_prompt_problems
QUESTION_TEXT: Plain-paragraph prompts guarantee that the AI will always format its output consistently and completely.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: problem_with_unstructured_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 61c3312f-02dd-497e-989c-2ba1c345a3b5
OPTION_1: True
OPTION_2_ID: 88d21d7f-0e05-4802-99bd-a4507a6e51ff
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. Plain-paragraph prompts do the opposite — they cause the AI to format output inconsistently and may lead to missed details or skipped steps, not consistent and complete responses.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: Problems with Unstructured Prompts
QUESTION_ID: e84b05bb-9606-48fa-9a06-09fc3b4b2e55
QUESTION_KEY: esp_q2_unstructured_prompt_problems_sb_two
BASE_QUESTION_KEYS: esp_q2_unstructured_prompt_problems
QUESTION_TEXT: **Statement I:** When a plain-paragraph prompt describes a multi-step task, the AI may complete only some steps and omit others.\n\n**Statement II:** Plain-paragraph prompts can lead to output that varies in structure and format across different runs of the same prompt.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: problem_with_unstructured_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e5830c07-9d84-411e-8a0e-4e9ede1c7611
OPTION_1: Only Statement I
OPTION_2_ID: 6eb0af38-962f-42a4-8c53-016b4025f4e4
OPTION_2: Only Statement II
OPTION_3_ID: 6f7862c9-6a5e-40ac-8266-e68f58b3d073
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: c2e1c9df-bfb2-4122-9ecb-a45dee6a3807
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct. Statement I describes the problem of skipping steps in a multi-step task — a distinct issue caused by unstructured prompts. Statement II describes inconsistent output formatting — a separate, independently verifiable problem. Both are explicitly identified consequences of plain-paragraph prompts.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: problem_with_unstructured_prompts
QUESTION_ID: 808dd35a-c671-4733-aeb2-e5063d43f1a2
QUESTION_KEY: esp_q2_unstructured_prompt_problems_multi
BASE_QUESTION_KEYS: esp_q2_unstructured_prompt_problems
QUESTION_TEXT: Which of the following are specific problems that can occur when using plain-paragraph prompts with an AI model? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: problem_with_unstructured_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fdd3a8e0-62f6-422f-9d16-abe158df99d3
OPTION_1: The AI may miss important details in the instructions
OPTION_2_ID: 3d77d812-8ae5-4eed-8543-0751e9c2c0bd
OPTION_2: The AI may skip steps in a multi-step task
OPTION_3_ID: b2796150-55e8-4067-9ca7-5a90caf6a99c
OPTION_3: The AI may format the output inconsistently
OPTION_4_ID: 145dff72-c8f5-4629-bb0b-25829677beba
OPTION_4: The AI may automatically switch to TOON format
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are correct. The material explicitly lists all three as problems with plain-paragraph prompts: missing important details, skipping steps in multi-step tasks, and formatting output inconsistently. OPTION_4 is not a stated consequence.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: Problems with Unstructured Prompts
QUESTION_ID: 6b65900e-a341-425d-a0d4-e1c59a25911c
QUESTION_KEY: esp_q2_unstructured_prompt_problems_all
BASE_QUESTION_KEYS: esp_q2_unstructured_prompt_problems
QUESTION_TEXT: A developer notices their AI assistant sometimes ignores parts of a request, produces differently formatted responses each time, and overlooks specific requirements buried in a long paragraph. Which of the following best explains why these problems occur?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: problem_with_unstructured_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 67b3a12b-cfab-488c-a6b7-345e092d57ad
OPTION_1: The AI model has insufficient training data for the topic
OPTION_2_ID: 3ba5a6c7-adb1-4bbe-97ee-9be3336543af
OPTION_2: The prompts are too short to convey the full task
OPTION_3_ID: ef741e76-bd78-4b0c-a031-c5620a45b288
OPTION_3: The instructions are given in plain-paragraph format
OPTION_4_ID: 1ee71482-3d23-43aa-a4ce-dfa0e536fc29
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct. The described symptoms — missing details, skipping steps, and inconsistent formatting — are all recognized consequences of providing instructions in plain-paragraph format. OPTION_1 and OPTION_2 are not supported by the material and do not explain these specific patterns.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: Problems with Unstructured Prompts
QUESTION_ID: 5ac45f11-ad98-4e84-8823-4957b80620c2
QUESTION_KEY: esp_q2_unstructured_prompt_problems_none
BASE_QUESTION_KEYS: esp_q2_unstructured_prompt_problems
QUESTION_TEXT: Which of the following is a problem that plain-paragraph prompts can cause when used with an AI model?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: problem_with_unstructured_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b12f7338-4e9c-4aea-a243-4b8a1c46bd3e
OPTION_1: The AI produces responses that are always too short to be useful
OPTION_2_ID: 60ad6c13-a474-4951-9967-3434bc45c0d9
OPTION_2: The AI refuses to process any prompt longer than one sentence
OPTION_3_ID: fc959bbc-6722-4b1d-b01b-eb1076b5a521
OPTION_3: The AI generates responses that are always factually incorrect
OPTION_4_ID: f1182a73-13c3-4caf-a8c6-a7e819ce30ef
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. The actual problems caused by plain-paragraph prompts are missing important details, skipping steps in multi-step tasks, and inconsistent output formatting. None of OPTION_1, OPTION_2, or OPTION_3 describe these problems — they are plausible-sounding but incorrect characterizations that a student familiar with the material would recognize as wrong.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: Problems with Unstructured Prompts
QUESTION_ID: f4485dce-6478-4c76-9372-0417f3032b73
QUESTION_KEY: esp_q2_unstructured_prompt_problems_match
BASE_QUESTION_KEYS: esp_q2_unstructured_prompt_problems
QUESTION_TEXT: A plain-paragraph prompt causes three distinct problems. Match each problem on the left with the scenario on the right that best illustrates it.\n\n| Problem | Scenario |\n|---|---|\n| A. Missing important details | 1. The AI returns a numbered list for one request and a paragraph for an identical follow-up request |\n| B. Skipping steps | 2. The AI ignores a specific constraint mentioned mid-paragraph in the instructions |\n| C. Inconsistent formatting | 3. The AI completes the first and last parts of a five-step task but omits the middle steps |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: problem_with_unstructured_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 51be504a-8e04-479d-ae80-37ed240b5686
OPTION_1: A→2, B→3, C→1
OPTION_2_ID: 631a459d-609d-4f7b-9745-609bb85a794e
OPTION_2: A→1, B→2, C→3
OPTION_3_ID: 07b22e25-c85d-47c9-bc83-c958a8d6fe59
OPTION_3: A→3, B→1, C→2
OPTION_4_ID: 4e88b900-81a9-45ff-b3b9-8f757e0b2ca4
OPTION_4: A→2, B→1, C→3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Missing important details is illustrated by the AI ignoring a specific constraint in the instructions (A→2). Skipping steps is illustrated by the AI omitting middle steps of a five-step task (B→3). Inconsistent formatting is illustrated by the AI returning different structures for identical requests (C→1).
BLOOM_LEVEL: APPLY
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: when_to_use_structured
QUESTION_ID: ca8a8447-c7b0-411e-8e09-1de2f1047162
QUESTION_KEY: esp_q4_when_to_use_structured_v2
BASE_QUESTION_KEYS: esp_q4_when_to_use_structured
QUESTION_TEXT: For which of the following tasks is structured prompting explicitly recommended?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: when_to_use_structured
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7527735c-cf8c-432a-9d0a-95dcfa873c5f
OPTION_1: Automating data extraction from unstructured text inputs
OPTION_2_ID: d0bfad63-2395-4426-be38-7c8781bd5b3d
OPTION_2: Generating informal social media captions with no fixed format
OPTION_3_ID: 15b7c012-4346-4e14-910c-784af5afc4db
OPTION_3: Reducing the number of parameters loaded during model inference
OPTION_4_ID: 7c285a3f-9b64-47bf-9279-6edc3c344548
OPTION_4: Splitting large documents to avoid exceeding context windows
CORRECT_OPTION: OPTION_1
EXPLANATION: Data extraction for automation is one of the explicitly listed use cases for structured prompting. The other options describe tasks unrelated to structured prompting as defined in the material.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: when_to_use_structured
QUESTION_ID: 7e3cfb19-29ae-41ac-b48d-fc2d7f4d6990
QUESTION_KEY: esp_q4_when_to_use_structured_fill
BASE_QUESTION_KEYS: esp_q4_when_to_use_structured
QUESTION_TEXT: Structured prompting is recommended when working with multi-step agent workflows, data extraction, and when sending AI output to a \_\_\_\_\_\_\_.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: when_to_use_structured
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 92c19bf8-2ce6-4af9-9c76-d89f360017ad
OPTION_1: backend API or database
OPTION_2_ID: 19cc3a52-5a5e-4539-ad24-cc7665f6daf5
OPTION_2: token compression layer
OPTION_3_ID: 023287c4-301c-42cb-8c8c-25a7d6b1a327
OPTION_3: parameter fine-tuning pipeline
OPTION_4_ID: 41e288a8-0e95-4d60-ae77-aa4024b6741f
OPTION_4: document chunking service
CORRECT_OPTION: OPTION_1
EXPLANATION: The correct fill-in is "backend API or database." The material explicitly lists sending AI output to a backend API or database as a recognized use case for structured prompting.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: When to Use Structured Prompting
QUESTION_ID: 6bb827c5-732e-494d-82e7-7fba25002f2e
QUESTION_KEY: esp_q4_when_to_use_structured_tf_true
BASE_QUESTION_KEYS: esp_q4_when_to_use_structured
QUESTION_TEXT: A team is building a chatbot that must extract customer details from free-text messages and insert them into a CRM database. Structured prompting would be an appropriate choice for this use case.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: when_to_use_structured
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 176d713f-484f-41a5-b3d7-8f48086dbd89
OPTION_1: True
OPTION_2_ID: f32ca7fd-9d4a-4bfb-9917-36eea0758cf0
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. This scenario combines two recognized use cases for structured prompting: data extraction for automation (pulling customer details from free text) and sending AI output to a backend database (inserting into a CRM). Structured prompting is explicitly recommended for both.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: when_to_use_structured
QUESTION_ID: 0726bdae-43e3-42f9-b52b-d51f5447dbb2
QUESTION_KEY: esp_q4_when_to_use_structured_tf_false
BASE_QUESTION_KEYS: esp_q4_when_to_use_structured
QUESTION_TEXT: Structured prompting is best suited for casual conversational replies where output consistency is not required.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: when_to_use_structured
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6c7f26ca-6bca-476e-a0ed-2753f899dbf0
OPTION_1: True
OPTION_2_ID: c2140310-ede9-4d5c-8394-bb4aff47fc3e
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. Structured prompting is recommended for data extraction, accurate responses, backend API integration, and multi-step agent workflows — not for casual conversations where consistency is unnecessary.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: When to Use Structured Prompting
QUESTION_ID: cfe46da9-a0b2-477e-a100-c0b0109cbafa
QUESTION_KEY: esp_q4_when_to_use_structured_sb_two
BASE_QUESTION_KEYS: esp_q4_when_to_use_structured
QUESTION_TEXT: **Statement I:** Structured prompting is recommended when AI output must be consumed by a backend API or stored in a database.\n\n**Statement II:** Structured prompting is recommended when coordinating multiple AI agents that depend on each other's outputs in sequence.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: when_to_use_structured
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 19cf73fc-fb0d-494b-89ec-bc4336ac1b0f
OPTION_1: Only Statement I
OPTION_2_ID: 9bc6d818-3fb0-43e4-a258-4036486d4967
OPTION_2: Only Statement II
OPTION_3_ID: 043fea8f-6970-44ee-83a1-a36b3f46db06
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 0ce77923-abc4-4ca0-b110-b9acc024242b
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct. Statement I correctly identifies backend API or database integration as a recognized use case for structured prompting. Statement II independently identifies multi-step agent workflows — a separately listed use case — making both statements independently verifiable and correct.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: when_to_use_structured
QUESTION_ID: 15e482fd-3016-4903-b4bb-6fe10e534100
QUESTION_KEY: esp_q4_when_to_use_structured_multi
BASE_QUESTION_KEYS: esp_q4_when_to_use_structured
QUESTION_TEXT: Which of the following are recognized use cases for structured prompting?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: when_to_use_structured
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 38a9ee45-0042-4120-af98-af1d11a4e8e7
OPTION_1: Data extraction for automation purposes
OPTION_2_ID: 80b908b2-c9f6-4db8-88b0-26b4b02bca51
OPTION_2: Working with multi-step agent workflows
OPTION_3_ID: ba33f5d9-54bd-4da5-8f9d-5bc9eae792bf
OPTION_3: Reducing the model's parameter count at runtime
OPTION_4_ID: 3c641ff6-4de0-4f1f-bbc2-cf8f29592766
OPTION_4: Sending AI output to a backend API or database
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: Data extraction for automation, multi-step agent workflows, and sending AI output to a backend API or database are all explicitly listed use cases for structured prompting. Reducing a model's parameter count is unrelated to prompting techniques.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: When to Use Structured Prompting
QUESTION_ID: 035c66fb-b08a-4d89-9da6-62c8b2cf620e
QUESTION_KEY: esp_q4_when_to_use_structured_all
BASE_QUESTION_KEYS: esp_q4_when_to_use_structured
QUESTION_TEXT: A solutions architect is evaluating whether to use structured prompting for a new AI system. The system must pull specific fields from customer emails, pass results to a REST API, and run a sequence of dependent AI tasks. Which use cases for structured prompting are relevant here?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: when_to_use_structured
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d54077be-09b6-4754-93ff-c07003a8ed2d
OPTION_1: Data extraction for automation
OPTION_2_ID: 4213c8ae-eba3-4c4c-9c3a-5268bebf4237
OPTION_2: Sending AI output to a backend API or database
OPTION_3_ID: b5f46d87-607c-45dc-aa2e-7b62ce3a9774
OPTION_3: Working with multi-step agent workflows
OPTION_4_ID: 3d0a4b70-b85e-4ac7-bc70-427de08ad398
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. The described system maps directly to all three recognized use cases: pulling fields from emails is data extraction for automation, passing results to a REST API is backend API integration, and running dependent AI tasks is a multi-step agent workflow.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: When to Use Structured Prompting
QUESTION_ID: 306642c8-29b9-4397-8603-f7641ae4421e
QUESTION_KEY: esp_q4_when_to_use_structured_none
BASE_QUESTION_KEYS: esp_q4_when_to_use_structured
QUESTION_TEXT: Which of the following is a recognized use case for structured prompting?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: when_to_use_structured
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 52cdfc84-719d-4724-a2c6-ff3bd1d50264
OPTION_1: Generating open-ended creative stories where format is unimportant
OPTION_2_ID: 038e5c4c-28eb-4f9a-bb99-e68b3a674133
OPTION_2: Producing casual conversational replies with no consistency requirement
OPTION_3_ID: 2f43b8fb-b05c-44d4-b401-81787a995420
OPTION_3: Summarizing content where output structure does not need to be predictable
OPTION_4_ID: b0622a7f-3002-4c72-92a8-b537f6e6e30c
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. The recognized use cases for structured prompting are data extraction for automation, obtaining accurate and clear responses, backend API or database integration, and multi-step agent workflows. All three options describe scenarios where output consistency is irrelevant — the opposite of what structured prompting is designed for.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: When to Use Structured Prompting
QUESTION_ID: e3d5b93d-50c4-40db-b40b-840bdc19fe31
QUESTION_KEY: esp_q4_when_to_use_structured_match
BASE_QUESTION_KEYS: esp_q4_when_to_use_structured
QUESTION_TEXT: Match each scenario on the left with the structured prompting use case on the right that it best represents.\n\n| Scenario | Use Case |\n|---|---|\n| A. An AI reads customer messages and pulls out name, phone, and product fields | 1. Multi-step agent workflows |\n| B. AI-generated results are formatted as JSON and sent directly to a REST endpoint | 2. Data extraction for automation |\n| C. One AI agent's output becomes the input for the next agent in a pipeline | 3. Sending AI output to a backend API or database |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: when_to_use_structured
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5f3567d5-1c9d-422d-b49c-11fd6bf8b4c1
OPTION_1: A→2, B→3, C→1
OPTION_2_ID: 5eda083e-90d0-4a17-9b7d-ea35d75f89ab
OPTION_2: A→1, B→2, C→3
OPTION_3_ID: 0f32d477-63eb-4f6f-b643-610c619efc0b
OPTION_3: A→3, B→1, C→2
OPTION_4_ID: 702ba53f-9f05-4bb9-83be-85bec68ce52e
OPTION_4: A→2, B→1, C→3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Pulling specific fields from customer messages is data extraction for automation (A→2). Sending formatted AI output to a REST endpoint is backend API integration (B→3). One agent's output feeding the next is a multi-step agent workflow (C→1).
BLOOM_LEVEL: APPLY
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: Benefits of Structured Prompting
QUESTION_ID: c7f3c65c-561d-4617-a06f-5856690c55cb
QUESTION_KEY: esp_q5_benefits_structured_prompting_v2
BASE_QUESTION_KEYS: esp_q5_benefits_structured_prompting
QUESTION_TEXT: A developer switches from plain-paragraph prompts to structured prompts and finds that post-processing AI output now takes significantly less effort. Which benefit of structured prompting best explains this improvement?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_structured_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: dc4cc283-bfee-43e6-b4e0-e9828e73fb0c
OPTION_1: Structured prompting saves time in parsing and debugging the output
OPTION_2_ID: 679186d1-9c2f-449b-9f73-a8f0029066da
OPTION_2: Structured prompting reduces the number of tokens used per prompt
OPTION_3_ID: 1105d9d9-11d4-4305-b468-39f524bda540
OPTION_3: Structured prompting trains the model on domain-specific patterns
OPTION_4_ID: 350d2532-00a4-44ec-b02b-237c27f2591e
OPTION_4: Structured prompting eliminates the need for backend validation logic
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. When output is consistently structured, developers spend less time parsing and debugging it — this is an explicitly listed benefit of structured prompting. OPTION_2 describes a TOON-specific advantage, not a general benefit of structured prompting. OPTION_3 and OPTION_4 are not supported by the material.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: Benefits of Structured Prompting
QUESTION_ID: 08dc74c4-6c5a-44cf-9010-102fb4063408
QUESTION_KEY: esp_q5_benefits_structured_prompting_fill
BASE_QUESTION_KEYS: esp_q5_benefits_structured_prompting
QUESTION_TEXT: Because structured prompting produces organized and predictable AI answers, it directly \_\_\_\_\_\_\_ the time a developer spends parsing and debugging the output.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_structured_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 88600bec-21d8-4014-a931-5c80e7cb325a
OPTION_1: reduces
OPTION_2_ID: d9aac536-fad3-4312-a91b-909a0fd20dbe
OPTION_2: increases
OPTION_3_ID: d8bcd6bd-5901-430f-ad55-afbf9c6337aa
OPTION_3: doubles
OPTION_4_ID: 26cc7dd5-8009-44b7-9f2c-86d28cae9e0e
OPTION_4: randomizes
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The question asks students to reason about the causal relationship: organized and predictable output reduces the effort needed for parsing and debugging. This connects two listed benefits rather than recalling a single phrase verbatim.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: Benefits of Structured Prompting
QUESTION_ID: a8b1beb6-4152-4819-a4b8-b77a36ddb874
QUESTION_KEY: esp_q5_benefits_structured_prompting_tf_true
BASE_QUESTION_KEYS: esp_q5_benefits_structured_prompting
QUESTION_TEXT: A team that frequently spends time fixing inconsistent AI output formats and debugging unexpected responses would benefit from adopting structured prompting.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_structured_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2eb81843-95f7-4a2f-aaef-2f736e9ecac6
OPTION_1: True
OPTION_2_ID: cac33c00-fe67-4ce7-a0ea-b0119f6c391b
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The described pain points — inconsistent output formats and time spent debugging — are directly addressed by structured prompting's benefits: making AI answers organized and predictable, minimizing errors and misinterpretations, and saving time in parsing and debugging output.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: benefits_of_structured_prompting
QUESTION_ID: 841de44c-1382-438c-a420-ec6cc20c0f13
QUESTION_KEY: esp_q5_benefits_structured_prompting_tf_false
BASE_QUESTION_KEYS: esp_q5_benefits_structured_prompting
QUESTION_TEXT: A benefit of structured prompting is that it increases creative ambiguity in AI responses.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_structured_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 08ad7449-bc13-4820-bc24-063cebaf82f2
OPTION_1: True
OPTION_2_ID: d70edb07-3d85-47cd-a4f8-d6d19868dbec
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. Structured prompting does the opposite — it makes AI answers organized and predictable, and minimizes errors and misinterpretations, not increase ambiguity.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: Benefits of Structured Prompting
QUESTION_ID: db67a2f6-56a8-4e5a-8ee8-951806b83770
QUESTION_KEY: esp_q5_benefits_structured_prompting_sb_two
BASE_QUESTION_KEYS: esp_q5_benefits_structured_prompting
QUESTION_TEXT: **Statement I:** Structured prompting makes AI answers organized and predictable, reducing the chance of unexpected output formats.\n\n**Statement II:** Structured prompting is beneficial even when AI output does not need to be consumed by any downstream system or process.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_structured_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6106b3e8-e749-44d9-a35f-57e16ccb690b
OPTION_1: Only Statement I
OPTION_2_ID: d4ac6b0c-a8ee-4f50-8abb-c39967c000c8
OPTION_2: Only Statement II
OPTION_3_ID: 37a1d999-a2af-46e7-9838-41179d2da9d2
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 23df9fc7-7d8f-4bbc-aaa8-a6653134a497
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I accurately reflects a listed benefit — structured prompting produces organized and predictable output. Statement II is not supported: the material frames structured prompting's benefits in terms of parsing, debugging, and downstream use; it does not claim structured prompting adds value when output consistency is irrelevant.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: Benefits of Structured Prompting
QUESTION_ID: 25a1467c-cbb3-4d41-80ac-3d12ddb53923
QUESTION_KEY: esp_q5_benefits_structured_prompting_multi
BASE_QUESTION_KEYS: esp_q5_benefits_structured_prompting
QUESTION_TEXT: A product manager asks why the engineering team prefers structured prompts over plain-paragraph prompts in their AI pipeline. Which of the following are valid reasons the team could give? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_structured_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e19e7861-7e03-4e3e-91b7-c594aea661c9
OPTION_1: AI responses are more consistent and easier to process automatically
OPTION_2_ID: 481f67fa-fd3c-4a77-8056-6c3beb390409
OPTION_2: Errors and misinterpretations in AI output are less frequent
OPTION_3_ID: 612dd9f0-eb1e-4418-a7a2-486f8c488630
OPTION_3: The AI model requires less GPU memory when structured prompts are used
OPTION_4_ID: 1f7669d0-65e4-4f19-a4a1-9643f1f5def3
OPTION_4: Less time is spent debugging unexpected or malformed AI responses
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are correct. These map to the three listed benefits: organized and predictable answers (OPTION_1), minimized errors and misinterpretations (OPTION_2), and saved time in parsing and debugging (OPTION_4). OPTION_3 is incorrect — GPU memory usage is unrelated to prompting style.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: Benefits of Structured Prompting
QUESTION_ID: f8828fb4-8ecf-4fcb-a9c5-108cc32d4b10
QUESTION_KEY: esp_q5_benefits_structured_prompting_all
BASE_QUESTION_KEYS: esp_q5_benefits_structured_prompting
QUESTION_TEXT: An AI engineer is justifying the adoption of structured prompting to stakeholders. Which of the following outcomes can they cite as direct benefits?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_structured_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 758f8e42-0f04-4230-82ca-7ffe3daaec3c
OPTION_1: AI answers become organized and predictable
OPTION_2_ID: bfe7d137-ef2e-4693-9540-82c0c8d8ae5d
OPTION_2: Errors and misinterpretations are minimized
OPTION_3_ID: 4fd12c6e-446b-460c-b378-ddc0eb0864cd
OPTION_3: Time spent parsing and debugging output is reduced
OPTION_4_ID: d43b84a8-4457-4b06-830a-a50a1d26d8d2
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. All three options are direct benefits of structured prompting that an engineer could legitimately cite: organized and predictable answers, minimized errors and misinterpretations, and reduced time in parsing and debugging output.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: Benefits of Structured Prompting
QUESTION_ID: 833fb276-62ed-476d-aded-145435a561e0
QUESTION_KEY: esp_q5_benefits_structured_prompting_none
BASE_QUESTION_KEYS: esp_q5_benefits_structured_prompting
QUESTION_TEXT: Which of the following is a benefit of structured prompting?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_structured_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 093cd387-6237-4e61-868b-a3b430bb5588
OPTION_1: Guarantees the AI will never produce an incorrect factual answer
OPTION_2_ID: ea7bba75-8820-46f0-9d5a-e0c9752bcf09
OPTION_2: Allows the AI to learn new skills without retraining
OPTION_3_ID: d71ae471-827f-4fae-a5fa-cd990bdefcc0
OPTION_3: Automatically selects the best model for each task
OPTION_4_ID: 3a2c58f6-a1cc-4fbd-8f8f-ce7700eac285
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. The listed benefits of structured prompting are organized and predictable answers, minimized errors and misinterpretations, and saved time in parsing and debugging. OPTION_1 overstates what prompting can achieve, OPTION_2 confuses prompting with fine-tuning, and OPTION_3 describes a routing system — none are listed benefits.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Structured Prompting
CONCEPT: Benefits of Structured Prompting
QUESTION_ID: ce6fcb6b-4217-4917-bb80-77a26eaaa23e
QUESTION_KEY: esp_q5_benefits_structured_prompting_match
BASE_QUESTION_KEYS: esp_q5_benefits_structured_prompting
QUESTION_TEXT: Match each benefit of structured prompting on the left with the practical outcome on the right that it produces for a development team.\n\n| Benefit | Practical Outcome |\n|---|---|\n| A. Organized and predictable answers | 1. The team spends less time fixing broken output parsers |\n| B. Minimizes errors and misinterpretations | 2. The AI reliably returns the same output structure across requests |\n| C. Saves time in parsing and debugging | 3. The AI is less likely to misunderstand what the prompt is asking for |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_structured_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5db87311-9eae-4ab3-80bd-8df3824802a5
OPTION_1: A→2, B→3, C→1
OPTION_2_ID: ba4400bf-5880-44ef-920b-4613dd91e1e8
OPTION_2: A→1, B→2, C→3
OPTION_3_ID: f6dbbc74-544f-4f2f-bc54-7df79518222f
OPTION_3: A→3, B→1, C→2
OPTION_4_ID: 309d4616-fac2-4305-81c2-0db0a65afbef
OPTION_4: A→2, B→1, C→3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Organized and predictable answers means the AI returns consistent output structures (A→2). Minimizing errors and misinterpretations means the AI is less likely to misunderstand the prompt (B→3). Saving time in parsing and debugging means the team spends less time fixing output parsers (C→1).
BLOOM_LEVEL: APPLY
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: TOON Format
CONCEPT: TOON Format and Token Efficiency
QUESTION_ID: fd136959-afdf-41b7-a756-6b1911f4feac
QUESTION_KEY: esp_q6_toon_format_understanding_v2
BASE_QUESTION_KEYS: esp_q6_toon_format_understanding
QUESTION_TEXT: A prompt engineer wants to reduce API costs by lowering token consumption without losing the structure and clarity of JSON prompts. Which format should they use?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_toon_format
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d86ddc17-3592-4079-b77f-5615e3fbc113
OPTION_1: TOON (Token-Oriented Object Notation)
OPTION_2_ID: 5a21e7dd-eb07-4c26-b044-84213aebce89
OPTION_2: Plain-paragraph prompts with bullet points
OPTION_3_ID: a8f67514-26bf-4744-9b39-d1859705b6bc
OPTION_3: XML with nested tags for each field
OPTION_4_ID: 9315639c-29c5-475f-82da-e6ce8175249f
OPTION_4: YAML with indented key-value blocks
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. TOON is specifically designed as a lightweight alternative to JSON that maintains structured prompting benefits while using minimal punctuation to reduce token count and cost. The other options either lack structure (OPTION_2) or are not discussed as token-efficient alternatives in the material (OPTION_3, OPTION_4).
BLOOM_LEVEL: APPLY
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: TOON Format
CONCEPT: TOON Format and Token Efficiency
QUESTION_ID: 5e5aa8c5-3268-4b02-b1a3-994f7cb0d96f
QUESTION_KEY: esp_q6_toon_format_understanding_fill
BASE_QUESTION_KEYS: esp_q6_toon_format_understanding
QUESTION_TEXT: JSON prompts repeat key names for every record, whereas TOON reduces token usage by listing all field names \_\_\_\_\_\_\_ and using CSV-style rows instead of repeated key-value pairs.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_toon_format
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7298f007-ec4c-45f9-9d4d-56b53a38fdf6
OPTION_1: once
OPTION_2_ID: 395e86f7-d727-4878-aecf-218d4b3c7fca
OPTION_2: alphabetically
OPTION_3_ID: ddfa2efd-6dc8-4f65-a1bb-957afbe15722
OPTION_3: as nested objects
OPTION_4_ID: 2b8f6fd9-6baa-4729-92fc-5e24c3121f0c
OPTION_4: after each value
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The question requires students to understand why TOON is more efficient than JSON: JSON repeats keys for every entry, while TOON declares the schema once and uses CSV-style rows, avoiding that repetition and reducing token count.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: TOON Format
CONCEPT: TOON Format and Token Efficiency
QUESTION_ID: c16d0b3c-e737-44a2-af00-4a6d32f20f0b
QUESTION_KEY: esp_q6_toon_format_understanding_tf_true
BASE_QUESTION_KEYS: esp_q6_toon_format_understanding
QUESTION_TEXT: A developer converts a JSON prompt to TOON format. Even though both prompts instruct the AI to perform the same task, the TOON version will consume fewer tokens and therefore cost less to run.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_toon_format
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 03c94435-29ef-4cc2-8a93-fac811ea8512
OPTION_1: True
OPTION_2_ID: ad1bb493-0a12-488f-9281-ad3f0e9a8e59
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. TOON uses minimal punctuation and declares the schema once rather than repeating keys, reducing token count from approximately 105–110 tokens (JSON) to approximately 70–75 tokens (TOON) for an equivalent prompt — directly lowering API costs.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: TOON Format
CONCEPT: TOON Format and Token Efficiency
QUESTION_ID: 612b6f9a-2159-47a0-8b72-9503f7e39807
QUESTION_KEY: esp_q6_toon_format_understanding_tf_false
BASE_QUESTION_KEYS: esp_q6_toon_format_understanding
QUESTION_TEXT: TOON achieves token efficiency by compressing the AI model's weights, which allows it to process the same prompt using fewer internal computations.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_toon_format
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 121d33be-9691-4def-a2a4-1afadd024187
OPTION_1: True
OPTION_2_ID: 36db2fbc-9c3f-4659-90fd-897d24466b4f
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct. TOON's token efficiency comes from its prompt structure — minimal punctuation, schema declared once, and CSV-style rows — not from anything related to model weights or internal computations. TOON reduces the number of tokens in the input prompt itself.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: TOON Format
CONCEPT: understanding_toon_format
QUESTION_ID: 0180e276-1bfc-44c6-af76-756845cea993
QUESTION_KEY: esp_q6_toon_format_understanding_sb_two
BASE_QUESTION_KEYS: esp_q6_toon_format_understanding
QUESTION_TEXT: Statement I: A key problem with JSON prompts is their verbosity due to heavy punctuation and repeated keys, which increases token cost. Statement II: TOON uses explicit array length notation (e.g., fields[5]) to indicate the number of fields in the schema.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_toon_format
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6303b42f-c1e9-45ee-9c79-aaf238a60e6d
OPTION_1: Only Statement I
OPTION_2_ID: 8c47dd6f-e6bc-4fdc-8f68-190b2b917540
OPTION_2: Only Statement II
OPTION_3_ID: d88590e7-b37e-4b06-91db-67f571404793
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 0138ef06-3661-46e5-b01b-166f3692f266
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct. JSON's verbosity with punctuation and repeated keys is the stated problem TOON solves, and TOON explicitly uses array length notation such as fields[5] to declare the number of fields.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: TOON Format
CONCEPT: understanding_toon_format
QUESTION_ID: d27f8c7f-f05f-4648-9169-42bb106b94a4
QUESTION_KEY: esp_q6_toon_format_understanding_multi
BASE_QUESTION_KEYS: esp_q6_toon_format_understanding
QUESTION_TEXT: Which of the following are stated benefits of using TOON over JSON for structured prompting? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_toon_format
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c706ea97-879a-4041-ab68-1e1b372be598
OPTION_1: Reduced token count and lower cost
OPTION_2_ID: cd7ec319-5ffa-44fa-9f8e-433323192bd1
OPTION_2: Schema field names are declared only once
OPTION_3_ID: be9f9d10-491c-4484-8dbf-703a1d5031e0
OPTION_3: Automatic type inference for field values
OPTION_4_ID: e30980ae-7d05-4c74-bdf4-e3150283d098
OPTION_4: Minimal punctuation using CSV-style rows
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are correct. TOON reduces token count and cost, declares the schema once to avoid key repetition, and uses minimal punctuation with CSV-style rows. Automatic type inference is not a stated feature of TOON.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: TOON Format
CONCEPT: TOON Format and Token Efficiency
QUESTION_ID: ebe84a29-d930-448e-a4fe-6d37f66a0101
QUESTION_KEY: esp_q6_toon_format_understanding_all
BASE_QUESTION_KEYS: esp_q6_toon_format_understanding
QUESTION_TEXT: A developer is explaining to a colleague why TOON produces fewer tokens than an equivalent JSON prompt. Which of the following design choices in TOON contribute to this token reduction?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_toon_format
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ed9db1ae-3317-480e-8eb9-425f9fe230df
OPTION_1: Schema is declared once rather than repeating keys for each record
OPTION_2_ID: 16070ef8-d2da-42e9-bb5f-5f96ad092d34
OPTION_2: Punctuation such as braces, quotes, and commas is minimized
OPTION_3_ID: ca89aec0-b287-43a3-8543-f53a556d4e6d
OPTION_3: Array length is stated explicitly so the parser knows the field count upfront
OPTION_4_ID: 34b9df55-b98c-49fa-8065-353e16110566
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. All three design choices contribute to TOON's token efficiency: declaring the schema once avoids key repetition, minimizing punctuation removes heavy JSON symbols, and explicit array length notation (e.g., fields[5]) provides structural clarity without additional tokens.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: TOON Format
CONCEPT: understanding_toon_format
QUESTION_ID: f9890684-287d-43fd-8777-4be6022c098b
QUESTION_KEY: esp_q6_toon_format_understanding_none
BASE_QUESTION_KEYS: esp_q6_toon_format_understanding
QUESTION_TEXT: Which of the following is a stated reason why TOON is more token-efficient than JSON?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_toon_format
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7ffc8794-46f0-4e06-adc2-0550a2b53f39
OPTION_1: TOON uses base64 encoding to compress field values
OPTION_2_ID: ca5cd7ca-b060-444b-a0a7-821c7a633d4f
OPTION_2: TOON replaces field names with single-character aliases
OPTION_3_ID: c6cb0e18-8417-4493-8f0e-a665d3c1eece
OPTION_3: TOON flattens nested objects into a single level automatically
OPTION_4_ID: 55529870-4c27-4edb-a198-b7c23a177fd6
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options are correct. TOON's token efficiency comes from declaring the schema once, using minimal punctuation with CSV-style rows, and explicit array length notation — not from encoding, aliasing, or flattening.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: TOON Format
CONCEPT: TOON Format and Token Efficiency
QUESTION_ID: ad5bfeef-255d-40d8-a7c0-7cecd7817a9e
QUESTION_KEY: esp_q6_toon_format_understanding_match
BASE_QUESTION_KEYS: esp_q6_toon_format_understanding
QUESTION_TEXT: Match each TOON design feature on the left with the explanation of how it reduces token usage on the right.\n\n| TOON Feature | How It Reduces Tokens |\n|---|---|\n| A. Schema declared once | 1. Replaces brackets, quotes, colons, and commas with CSV-style rows |\n| B. Minimal punctuation | 2. Provides field count in the notation (e.g., fields[5]) without extra descriptive text |\n| C. Explicit array length | 3. Field names are written once rather than repeated alongside every value |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_toon_format
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1d49ccff-72fe-4377-9fe0-c7406f3f87b9
OPTION_1: A→3, B→1, C→2
OPTION_2_ID: f2141b55-b03f-4152-b235-b2078f9ad634
OPTION_2: A→1, B→2, C→3
OPTION_3_ID: dc5496d5-e7aa-4f1e-9b71-353d120ce6f2
OPTION_3: A→2, B→3, C→1
OPTION_4_ID: bf702cfa-3822-4866-820f-821d52685a7a
OPTION_4: A→3, B→2, C→1
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Declaring the schema once means field names are written once rather than repeated with every value (A→3). Minimal punctuation replaces heavy JSON symbols with CSV-style rows (B→1). Explicit array length provides the field count compactly in the notation itself (C→2).
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Meta Prompting
CONCEPT: understanding_meta_prompting
QUESTION_ID: 0c252ce9-2a8b-418f-a876-67bb97844306
QUESTION_KEY: esp_q8_meta_prompting_definition_v2
BASE_QUESTION_KEYS: esp_q8_meta_prompting_definition
QUESTION_TEXT: Which of the following best describes the core mechanism of meta-prompting?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_meta_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f42ead2d-e46c-4cb2-886a-9f43ed8e5bed
OPTION_1: Asking the LLM to first generate an improved prompt, then using that prompt for the final task
OPTION_2_ID: 0fe61af4-3e15-49f9-a632-f618c94cd50b
OPTION_2: Formatting prompts as JSON objects to enforce a structured output schema
OPTION_3_ID: 5329cd31-a5de-4a49-865c-7b3cef2268f7
OPTION_3: Breaking a complex task into parallel sub-prompts and combining their outputs
OPTION_4_ID: 2a5a7c9a-8c76-4ccb-aa39-e8be6ecc777e
OPTION_4: Retrieving a cached prompt from a previous session to reuse for a similar task
CORRECT_OPTION: OPTION_1
EXPLANATION: Meta-prompting's core mechanism is using the language model itself to generate or improve a prompt before running the final task, as shown in Option 1. This reduces trial-and-error and produces better, more creative answers.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Meta Prompting
CONCEPT: understanding_meta_prompting
QUESTION_ID: 86b03952-3874-4cf4-8b67-cde1377ccb2b
QUESTION_KEY: esp_q8_meta_prompting_definition_fill
BASE_QUESTION_KEYS: esp_q8_meta_prompting_definition
QUESTION_TEXT: Meta-prompting involves using the language model itself to \_\_\_\_\_\_\_ before applying them to the final task.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_meta_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 021b5f6b-fa31-4a41-b9b4-a14ebbf55a05
OPTION_1: generate or improve prompts
OPTION_2_ID: 39f9156c-7d7e-471a-b5e7-46eb3ab75eff
OPTION_2: extract structured data fields
OPTION_3_ID: 9de7a856-e8a0-40db-9636-5a89fb4c04e9
OPTION_3: merge and compress multiple outputs
OPTION_4_ID: 51a101fc-dbd1-442e-bdcf-f9a34cd7c4dd
OPTION_4: cache and retrieve prior responses
CORRECT_OPTION: OPTION_1
EXPLANATION: The correct fill-in is "generate or improve prompts." Meta-prompting uses the LLM to create or refine a prompt first, which then yields better results when applied to the actual task.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Meta Prompting
CONCEPT: Meta Prompting Definition and Benefits
QUESTION_ID: 0d0af826-9a48-4c39-a9ea-017bba285cc3
QUESTION_KEY: esp_q8_meta_prompting_definition_tf_true
BASE_QUESTION_KEYS: esp_q8_meta_prompting_definition
QUESTION_TEXT: A prompt engineer is struggling to write an effective prompt for a complex multi-step task after several failed attempts. Using meta-prompting — asking the LLM to generate the prompt first — would be an appropriate strategy in this situation.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_meta_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ec9e3882-8eeb-4353-9c45-ac41d1c0aa2c
OPTION_1: True
OPTION_2_ID: f2e3118d-3077-4b14-b9ae-22e0d57fe5f1
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Meta-prompting is specifically recommended for complex or multi-step problems and reduces trial-and-error when crafting prompts. The described scenario — repeated failed attempts on a complex task — is precisely the situation where meta-prompting adds the most value.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Meta Prompting
CONCEPT: understanding_meta_prompting
QUESTION_ID: be6d06b5-508a-42e4-a622-88fa5eae0005
QUESTION_KEY: esp_q8_meta_prompting_definition_tf_false
BASE_QUESTION_KEYS: esp_q8_meta_prompting_definition
QUESTION_TEXT: Meta-prompting requires storing previously successful prompts in a database so the model can retrieve them automatically.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_meta_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f8ff0ea9-17a0-4978-ba3a-a36e13c45d71
OPTION_1: True
OPTION_2_ID: d7c1fb82-f7de-40c7-b17a-8b5ba493ad0b
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. Meta-prompting involves using the language model itself to generate or improve prompts before the final task — it has nothing to do with storing or retrieving prompts from a database.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Meta Prompting
CONCEPT: Meta Prompting Definition and Benefits
QUESTION_ID: 337f7bfb-dfaf-42a2-89d8-955b6c17e92c
QUESTION_KEY: esp_q8_meta_prompting_definition_sb_two
BASE_QUESTION_KEYS: esp_q8_meta_prompting_definition
QUESTION_TEXT: **Statement I:** Meta-prompting involves using the LLM to generate or improve a prompt before that prompt is used for the actual task.\n\n**Statement II:** Meta-prompting is most valuable when the final task is simple and the prompt requires no refinement.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_meta_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ffba5cc4-d370-4e3d-9f88-b1e11578d019
OPTION_1: Only Statement I
OPTION_2_ID: aae66bfc-00de-46e3-85db-e21f219bab11
OPTION_2: Only Statement II
OPTION_3_ID: 9b52a8a5-d480-4c43-90bc-9ee02bceb0d5
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: fb64dd0a-3c3e-43c8-9a43-5f7427815106
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I accurately describes the mechanism of meta-prompting. Statement II is false — meta-prompting is recommended specifically for complex or multi-step problems where trial-and-error would otherwise be needed, not for simple tasks requiring no refinement.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Meta Prompting
CONCEPT: understanding_meta_prompting
QUESTION_ID: 6d51b28a-09ac-4d37-890e-b353725e6f88
QUESTION_KEY: esp_q8_meta_prompting_definition_multi
BASE_QUESTION_KEYS: esp_q8_meta_prompting_definition
QUESTION_TEXT: Which of the following are stated benefits of meta-prompting? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_meta_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 529c59ed-a999-41bf-b229-7d072ba3d7cb
OPTION_1: Gets better, clearer, and more creative answers
OPTION_2_ID: bf76a468-3f45-4af8-8b03-1d7da3122d0b
OPTION_2: Saves time by reducing trial-and-error with prompts
OPTION_3_ID: fb79be32-fb97-4ce9-ac30-2ff4646c2630
OPTION_3: Reduces token count by removing punctuation from prompts
OPTION_4_ID: 1db136df-33f5-47b1-a757-ba573e7063a5
OPTION_4: Helps with complex or multi-step problems
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: Options 1, 2, and 4 are correct. The stated benefits of meta-prompting are: getting better, clearer, and more creative answers; saving time by reducing trial-and-error; and helping with complex or multi-step problems. Reducing token count via punctuation removal is a benefit of TOON format, not meta-prompting.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Meta Prompting
CONCEPT: understanding_meta_prompting
QUESTION_ID: a5975700-5a48-4502-b972-5e5944519a68
QUESTION_KEY: esp_q8_meta_prompting_definition_all
BASE_QUESTION_KEYS: esp_q8_meta_prompting_definition
QUESTION_TEXT: Which of the following accurately describe meta-prompting?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_meta_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 87379eb7-17d9-47bb-8893-28b984e44794
OPTION_1: It uses the LLM itself to generate or improve a prompt before the final task
OPTION_2_ID: dadfef81-7aeb-4017-bb7f-8ade7facc95e
OPTION_2: It reduces trial-and-error when crafting prompts for complex tasks
OPTION_3_ID: e0dfcf56-4e0e-4289-8f67-a82912c944ee
OPTION_3: It produces better and more creative answers compared to basic prompts
OPTION_4_ID: 0d0e6384-68b6-46c9-929e-9198b71a02dd
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct. Meta-prompting uses the LLM to generate or improve prompts, reduces trial-and-error, and yields better and more creative answers — all explicitly stated as its definition and benefits.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Meta Prompting
CONCEPT: understanding_meta_prompting
QUESTION_ID: 95cfea4c-6438-46e5-8aff-c2d4b489f2f2
QUESTION_KEY: esp_q8_meta_prompting_definition_none
BASE_QUESTION_KEYS: esp_q8_meta_prompting_definition
QUESTION_TEXT: Which of the following correctly describes meta-prompting?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_meta_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ec9b1cbc-5edd-4da1-8cce-5c733f62b563
OPTION_1: Embedding task instructions inside JSON fields to enforce structured model output
OPTION_2_ID: abc98571-f440-4451-b0bd-26d0212318c2
OPTION_2: Splitting one long prompt into parallel shorter prompts and merging responses
OPTION_3_ID: 9723877a-3a14-4d07-9d6c-305b1a9fe253
OPTION_3: Automatically retrieving cached prompts from a database for repeated tasks
OPTION_4_ID: abfbee34-afa9-46de-8d4b-c6c3e3cd652c
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options correctly describes meta-prompting. Options 1, 2, and 3 describe unrelated techniques. Meta-prompting is specifically defined as using the language model itself to generate or improve prompts before the final task is executed.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Effective Prompting Techniques
SUB_TOPIC: Meta Prompting
CONCEPT: Meta Prompting Definition and Benefits
QUESTION_ID: 0b3e1bfb-5a8f-46bb-9c3c-9df1505f32e8
QUESTION_KEY: esp_q8_meta_prompting_definition_match
BASE_QUESTION_KEYS: esp_q8_meta_prompting_definition
QUESTION_TEXT: Match each aspect of meta-prompting on the left with the statement on the right that best describes it.\n\n| Aspect | Description |\n|---|---|\n| A. How meta-prompting works | 1. Tasks involving multiple dependent steps that are difficult to prompt for directly |\n| B. A key benefit of meta-prompting | 2. The LLM is asked to generate or refine a prompt before the final task is executed |\n| C. When meta-prompting is most useful | 3. Reduces the number of prompt iterations needed to achieve a good result |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_meta_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 835b0738-4e80-42e3-9918-223a419e5df3
OPTION_1: A→2, B→3, C→1
OPTION_2_ID: 30dacc0a-c7e7-452d-b64f-dfce092a7c83
OPTION_2: A→1, B→2, C→3
OPTION_3_ID: 0c929902-9ade-4547-ae5f-05319a07ef7c
OPTION_3: A→3, B→1, C→2
OPTION_4_ID: 043d85f9-3052-4756-b9ba-6dc479b691b1
OPTION_4: A→2, B→1, C→3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. How meta-prompting works is that the LLM generates or refines a prompt before the final task (A→2). A key benefit is reducing prompt iterations needed to get a good result (B→3). It is most useful for complex multi-step tasks that are difficult to prompt for directly (C→1).
BLOOM_LEVEL: APPLY
-END-
