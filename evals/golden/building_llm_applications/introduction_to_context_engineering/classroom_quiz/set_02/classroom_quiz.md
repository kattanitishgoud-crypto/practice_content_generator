TOPIC: Common Context Failures and Fixes
SUB_TOPIC: Context Confusion
CONCEPT: diagnosing_common_context_failures
QUESTION_ID: 1aa386be-a974-4a4e-a750-c1de68d6d1e1
QUESTION_KEY: ctx_eng_diag_failure_01
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: An agent given many tools along with vague, unclear descriptions of when each applies begins calling the wrong tool for a task. Which context failure does this describe?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: diagnosing_common_context_failures
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b0e78a10-6a03-4259-ad8a-7fc383830393
OPTION_1: Context Distraction
OPTION_2_ID: b5a247f0-0033-4adf-8ab9-e852fdec84da
OPTION_2: Context Confusion
OPTION_3_ID: 1a464140-6c28-4b4c-8ae7-34bc0a3aa78d
OPTION_3: Context Clash
OPTION_4_ID: b0d59b36-de13-4f8e-926c-d07d5fab7acb
OPTION_4: Context Poisoning
CORRECT_OPTION: OPTION_2
EXPLANATION: Context Confusion occurs when an AI receives too many tools or unclear instructions about what to do, causing it to select or use tools incorrectly, unlike distraction (too much information), clash (contradictory sources), or poisoning (incorrect saved data).
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Core Context Engineering Techniques
CONCEPT: applying_writing_and_selecting_context
QUESTION_ID: 17213c18-2211-41c1-904f-4173245961d0
QUESTION_KEY: ctx_eng_write_select_02
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which pairing correctly matches each technique with the action it performs?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_writing_selecting_context
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5c5dfba0-1cbe-4b44-b665-b9af6885bd9e
OPTION_1: Writing saves information outside the context window; selecting retrieves only what is needed
OPTION_2_ID: 08c14165-9f8c-43a8-906c-8e019b4c8800
OPTION_2: Writing retrieves relevant documents via semantic search; selecting deletes outdated conversation content
OPTION_3_ID: 6e6db479-58fc-493b-a24a-f28a2feda1fa
OPTION_3: Writing distributes work across specialized agents; selecting summarizes older conversation content
OPTION_4_ID: 6b325f68-6719-4b8b-b659-6b822bf1004a
OPTION_4: Writing prioritizes recent information over comprehensive results; selecting sets priority order among conflicting sources
CORRECT_OPTION: OPTION_1
EXPLANATION: `Writing context` means saving information outside the context window for later use, such as with a scratchpad, while `selecting context` means retrieving exactly the right information when needed through methods like RAG or tool-based selection, so OPTION_1 correctly pairs both techniques with their actions.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Core Context Engineering Techniques
SUB_TOPIC: Compressing and Isolating Context
CONCEPT: applying_compressing_and_isolating_context
QUESTION_ID: 6b0d42be-3865-4249-96b7-278cd6202a48
QUESTION_KEY: ctx_eng_compress_isolate_03
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which statement correctly distinguishes compressing context from isolating context?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_compressing_and_isolating_context
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 54c5c4a8-25c2-4223-afaf-e827567e8ef7
OPTION_1: Compressing splits work across specialized agents; isolating summarizes older content while keeping recent messages intact
OPTION_2_ID: 04b2911d-5457-4aa2-be9f-a61838daff7b
OPTION_2: Compressing summarizes older content while keeping recent messages intact; isolating splits work across specialized agents with focused context
OPTION_3_ID: 33730e7f-229d-4029-83b6-c2b887829b02
OPTION_3: Compressing retrieves only relevant documents through semantic search; isolating saves notes to external storage for later use
OPTION_4_ID: e8718a46-ca96-4293-88dd-a7ed26d6b175
OPTION_4: Compressing saves information outside the context window; isolating sets a priority order among conflicting sources
CORRECT_OPTION: OPTION_2
EXPLANATION: Compressing context reduces size by periodically summarizing older content while keeping recent messages intact, whereas isolating context distributes work across specialized agents that each work with only their own focused context.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: Context Engineering
SUB_TOPIC: Quality Over Quantity Principle
CONCEPT: understanding_quality_over_quantity_principle
QUESTION_ID: 936c15d1-ad5d-4277-bbdf-69879c5077db
QUESTION_KEY: ctx_eng_quality_quantity_04
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why can a focused 300-token context outperform an unfocused context of over 100,000 tokens?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_context_rot_effect
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0f6f8657-658d-407a-be17-ee40a6aba66a
OPTION_1: Additional tokens always improve accuracy while raising processing costs proportionally
OPTION_2_ID: ae14f0d3-333f-4b4d-a484-4b5fe19e087c
OPTION_2: Context rot causes performance to drop unpredictably as input context grows
OPTION_3_ID: 1592c510-3c2b-4f35-a7bb-dbd7fa818444
OPTION_3: Every model shares one identical safe token limit beyond which performance degrades
OPTION_4_ID: 79f7977d-c8ec-4e45-a76f-85d995b821c2
OPTION_4: Removing extra tokens from context always eliminates the risk of context poisoning
CORRECT_OPTION: OPTION_2
EXPLANATION: `Context rot` describes how, as input context grows, LLM performance drops in unpredictable ways, which is why a smaller focused context can outperform a much larger unfocused one, making OPTION_2 correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Importance of Context Engineering
CONCEPT: recognizing_context_engineering_importance
QUESTION_ID: 9777b813-e286-42ad-815e-4581250dab93
QUESTION_KEY: ctx_eng_importance_05
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why is context engineering considered the primary responsibility for engineers building AI agents?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: justify_context_engineering_priority
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6b8b6d0a-7dde-4b2b-965c-1493558273d8
OPTION_1: It guarantees that longer context windows always produce more accurate responses
OPTION_2_ID: b27740f4-bf6b-4fbf-9afd-54d1e4da08fa
OPTION_2: It removes the need for retrieval methods such as semantic search
OPTION_3_ID: ec86e68c-6e3b-4591-9641-965ed9aeda90
OPTION_3: How information is written, selected, compressed, and isolated determines an agent's overall performance
OPTION_4_ID: 25aa97e0-dab6-4fa2-bec1-3c92e6003fb0
OPTION_4: It eliminates the need to write clear, specific descriptions for agent tools
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct because how information is written, selected, compressed, and isolated directly determines whether an agent stays focused, accurate, and within cost limits, which is why context engineering is treated as the top priority for engineers building AI agents.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Common Context Failures and Fixes
SUB_TOPIC: Context Confusion
CONCEPT: diagnosing_common_context_failures
QUESTION_ID: 5f168551-9ff9-46a8-9878-54e9adcfaccd
QUESTION_KEY: ctx_eng_diag_failure_01_v2
BASE_QUESTION_KEYS: ctx_eng_diag_failure_01
QUESTION_TEXT: A support agent saves one incorrect refund policy to memory, and this wrong detail keeps shaping every later decision it makes. Which context failure does this describe?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: diagnosing_common_context_failures
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 226288d6-5fbb-4f54-8bdc-f2c13c36fc05
OPTION_1: Context Poisoning
OPTION_2_ID: 867123b8-2ffb-438b-a537-7be2d1f14a8d
OPTION_2: Context Distraction
OPTION_3_ID: 786a8337-b708-41cf-87dd-b4da9d12a9fe
OPTION_3: Context Confusion
OPTION_4_ID: 05106c25-37bb-4284-8243-9b9de18bb867
OPTION_4: Context Clash
CORRECT_OPTION: OPTION_1
EXPLANATION: Context Poisoning happens when the AI saves incorrect information and keeps using it in future responses, causing one bad piece of data to affect all future decisions, unlike distraction, confusion, or clash.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Common Context Failures and Fixes
SUB_TOPIC: Context Confusion
CONCEPT: diagnosing_common_context_failures
QUESTION_ID: 7bbaaaa2-3eb5-43a9-9011-bd64f50d741c
QUESTION_KEY: ctx_eng_diag_failure_01_fill
BASE_QUESTION_KEYS: ctx_eng_diag_failure_01
QUESTION_TEXT: The failure where an AI gets confused after receiving too many tools or unclear instructions about what to do is called \_\_\_\_\_\_\_.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: diagnosing_common_context_failures
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 63a546d8-a51e-44e9-a615-7bd43f334557
OPTION_1: Context Distraction
OPTION_2_ID: 91d6f041-351a-4f55-842d-ea8d36cf6af1
OPTION_2: Context Confusion
OPTION_3_ID: 44e142db-2f7b-43fd-b71f-7563523877a5
OPTION_3: Context Clash
OPTION_4_ID: 5d6583e8-7e18-42e9-940a-b6f3b097800f
OPTION_4: Context Poisoning
CORRECT_OPTION: OPTION_2
EXPLANATION: Context Confusion is defined as the AI getting confused when it receives too many tools or unclear instructions about what to do.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Common Context Failures and Fixes
SUB_TOPIC: Context Confusion
CONCEPT: diagnosing_common_context_failures
QUESTION_ID: 2f8251d8-293a-4b88-88b4-d8bb6bdeed6d
QUESTION_KEY: ctx_eng_diag_failure_01_tf_true
BASE_QUESTION_KEYS: ctx_eng_diag_failure_01
QUESTION_TEXT: Context Confusion occurs when an AI receives too many tools or unclear instructions about what to do.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: diagnosing_common_context_failures
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1d853e90-3ba0-4c14-b097-2eb4c7e06071
OPTION_1: True
OPTION_2_ID: b275ac63-36c9-4b90-8717-612858e256f2
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true because Context Confusion is explicitly defined as the AI getting confused from too many tools or unclear instructions about what to do.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Common Context Failures and Fixes
SUB_TOPIC: Context Confusion
CONCEPT: diagnosing_common_context_failures
QUESTION_ID: a077ddd8-94ba-42dd-8d7b-6a221d81702d
QUESTION_KEY: ctx_eng_diag_failure_01_tf_false
BASE_QUESTION_KEYS: ctx_eng_diag_failure_01
QUESTION_TEXT: Context Confusion happens when contradictory information from different sources creates inconsistent behavior.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: diagnosing_common_context_failures
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a38207e0-a8b2-4286-9634-55d5f895b8dd
OPTION_1: True
OPTION_2_ID: 135f73ac-a7d8-4537-bc4d-d2d874db0bf5
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false because contradictory information from different sources creating inconsistent behavior describes Context Clash, not Context Confusion, which is caused by too many tools or unclear instructions.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering for AI Agents
SUB_TOPIC: Common Context Failures and Fixes
CONCEPT: Context Confusion
QUESTION_ID: 4f4659c4-b1ed-44a9-bf02-1d2840735868
QUESTION_KEY: ctx_eng_diag_failure_01_sb_two
BASE_QUESTION_KEYS: ctx_eng_diag_failure_01
QUESTION_TEXT: An AI agent is given 20 tools with vague, overlapping descriptions and no examples showing when to use each, causing it to repeatedly call the wrong tool for simple tasks. Statement I: This scenario describes Context Confusion. Statement II: Writing clear, specific tool descriptions with usage examples would help resolve this issue. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: diagnosing_common_context_failures
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f3d181d6-3462-4056-b11d-ade632377758
OPTION_1: Only Statement I
OPTION_2_ID: 474ee27d-3a06-4f75-9c79-ab741f0314a6
OPTION_2: Only Statement II
OPTION_3_ID: 03856f68-1f29-4084-8999-5c16a8cf1021
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 660a19b6-48f7-4f64-a19a-437b4094faff
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct — vague, overlapping tool descriptions with no usage examples cause Context Confusion, and writing clear tool descriptions with examples is the recommended fix for this exact failure
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Common Context Failures and Fixes
SUB_TOPIC: Context Confusion
CONCEPT: diagnosing_common_context_failures
QUESTION_ID: 5c3f2817-2877-47ac-a4dc-aff79d30945c
QUESTION_KEY: ctx_eng_diag_failure_01_multi
BASE_QUESTION_KEYS: ctx_eng_diag_failure_01
QUESTION_TEXT: Which of the following are fixes for Context Confusion?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: diagnosing_common_context_failures
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fa8b592c-b60a-400f-b8c8-25666bc2d3cc
OPTION_1: Write clear, specific tool descriptions instead of vague ones
OPTION_2_ID: f5c0ef77-8720-4cf2-a682-ee51ce605831
OPTION_2: Show examples of when to use each tool
OPTION_3_ID: 091df1a7-cf53-4c55-95eb-fef09a145035
OPTION_3: Set clear rules for which tool handles what
OPTION_4_ID: f2e1b92f-c881-48e5-8499-adeb31b79283
OPTION_4: Delete outdated or completed information
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Writing clear tool descriptions, showing usage examples, and setting clear rules for which tool handles what are all fixes for Context Confusion, while deleting outdated information is a fix for Context Distraction.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Common Context Failures and Fixes
SUB_TOPIC: Context Confusion
CONCEPT: diagnosing_common_context_failures
QUESTION_ID: a7acdb13-7fdc-48ad-93ba-e0fe41ca4a4b
QUESTION_KEY: ctx_eng_diag_failure_01_all
BASE_QUESTION_KEYS: ctx_eng_diag_failure_01
QUESTION_TEXT: Which of these are recommended fixes for Context Confusion?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: diagnosing_common_context_failures
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: da2a9965-48e9-4abc-a2b2-f364588a9620
OPTION_1: Write clear, specific tool descriptions rather than vague ones
OPTION_2_ID: 0531adfc-6a9a-4c2f-8a86-fd573301cfd3
OPTION_2: Show examples of when to use each tool
OPTION_3_ID: 964bd4b9-059a-44e9-898c-9b8bd03d3c34
OPTION_3: Use structured formats so the model knows what to expect
OPTION_4_ID: 4f5561eb-ffbb-4e82-98cb-4a3f75ce5739
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct because writing clear tool descriptions, showing usage examples, and using structured formats are all listed fixes for Context Confusion.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Common Context Failures and Fixes
SUB_TOPIC: Context Confusion
CONCEPT: diagnosing_common_context_failures
QUESTION_ID: d6c55bfa-87dc-43dc-aea5-73d94887edda
QUESTION_KEY: ctx_eng_diag_failure_01_none
BASE_QUESTION_KEYS: ctx_eng_diag_failure_01
QUESTION_TEXT: Which of these correctly describes Context Confusion?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: diagnosing_common_context_failures
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6c52a187-62e5-482d-9f9d-85e5963e19ff
OPTION_1: The AI saves incorrect information and keeps using it in future responses
OPTION_2_ID: 2a2f0350-f900-46fd-84cf-de5f7f34a5ba
OPTION_2: Too much information makes the model lose focus on what matters
OPTION_3_ID: 4a9d8130-ea81-43e5-890d-061752e89ebc
OPTION_3: Contradictory information from different sources creates inconsistent behavior
OPTION_4_ID: e6749853-4e28-44a1-aa27-92b892e4503e
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because those statements describe Context Poisoning, Context Distraction, and Context Clash respectively, not Context Confusion, which involves too many tools or unclear instructions.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Common Context Failures and Fixes
SUB_TOPIC: Context Confusion
CONCEPT: diagnosing_common_context_failures
QUESTION_ID: 3f6d54bd-bea8-4ad8-b6af-c12497bad600
QUESTION_KEY: ctx_eng_diag_failure_01_match
BASE_QUESTION_KEYS: ctx_eng_diag_failure_01
QUESTION_TEXT: Match each context failure in List I with its description in List II. List I: A. Context Poisoning, B. Context Distraction, C. Context Confusion, D. Context Clash. List II: 1. The AI saves incorrect information and keeps using it in future responses, 2. Too much information makes the model lose focus on what matters, 3. The AI gets confused when it receives too many tools or unclear instructions about what to do, 4. Contradictory information from different sources creates inconsistent behavior.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: diagnosing_common_context_failures
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2fc232bd-f15b-4927-877c-5157761cb808
OPTION_1: A-1, B-2, C-3, D-4
OPTION_2_ID: 9d745147-711f-4054-8ae0-0cd6d5ec1043
OPTION_2: A-2, B-1, C-4, D-3
OPTION_3_ID: 5e4ebf19-4e14-4da8-87d9-f823e84247aa
OPTION_3: A-3, B-4, C-1, D-2
OPTION_4_ID: aa2a00d0-7dee-48fa-8833-0d7a9b159b0a
OPTION_4: A-4, B-3, C-2, D-1
CORRECT_OPTION: OPTION_1
EXPLANATION: A-1, B-2, C-3, D-4 is correct because Context Poisoning is incorrect saved information reused, Context Distraction is loss of focus from too much information, Context Confusion is caused by too many tools or unclear instructions, and Context Clash is contradictory information causing inconsistent behavior.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Core Context Engineering Techniques
CONCEPT: applying_writing_and_selecting_context
QUESTION_ID: 47e2e923-eb2f-4b83-ad5e-a6c587fb0503
QUESTION_KEY: ctx_eng_write_select_02_v2
BASE_QUESTION_KEYS: ctx_eng_write_select_02
QUESTION_TEXT: Which technique uses a scratchpad to save notes and intermediate results outside the context window?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_writing_selecting_context
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ce393044-2cf0-4a57-9e10-d85dcd659872
OPTION_1: Writing context
OPTION_2_ID: 07777519-b7d1-4ff8-acdf-ed16add27315
OPTION_2: Selecting context
OPTION_3_ID: 90c15285-c3a6-493f-a661-e6d6d7b9ef48
OPTION_3: Compressing context
OPTION_4_ID: d115619a-3fce-4364-984f-a105baaa1980
OPTION_4: Isolating context
CORRECT_OPTION: OPTION_1
EXPLANATION: Writing context is the technique of saving information outside the context window for later use, such as through a scratchpad for notes and intermediate results
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Core Context Engineering Techniques
CONCEPT: applying_writing_and_selecting_context
QUESTION_ID: 8439e095-15c5-453d-9416-e1d4d070c7be
QUESTION_KEY: ctx_eng_write_select_02_fill
BASE_QUESTION_KEYS: ctx_eng_write_select_02
QUESTION_TEXT: The technique that retrieves exactly the right information when needed, using methods like RAG, is called \_\_\_\_\_\_\_ context.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_writing_selecting_context
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0baf494f-d7cd-4f44-bc3a-46a51e7f5f49
OPTION_1: writing
OPTION_2_ID: 8405edd4-29c7-4e22-a04e-e42c63e13c39
OPTION_2: selecting
OPTION_3_ID: 3f8586dc-5bb3-48ec-99ac-db7996ef3448
OPTION_3: compressing
OPTION_4_ID: 2bcaef9b-deb3-448e-bdf7-160a6b14079f
OPTION_4: isolating
CORRECT_OPTION: OPTION_2
EXPLANATION: Selecting context means retrieving exactly the right information when needed, using methods such as retrieval augmented generation
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Core Context Engineering Techniques
CONCEPT: applying_writing_and_selecting_context
QUESTION_ID: 93f104ac-6c2c-4c51-8633-c7f4ae1a921a
QUESTION_KEY: ctx_eng_write_select_02_tf_true
BASE_QUESTION_KEYS: ctx_eng_write_select_02
QUESTION_TEXT: Selecting context involves retrieving exactly the right information when it is needed rather than giving the model everything.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_writing_selecting_context
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 21b060f1-4128-4e09-b959-521166c3637a
OPTION_1: True
OPTION_2_ID: 1614bfa7-aec6-41cb-a2c0-b34e15a02dd7
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true because selecting context is defined as retrieving exactly the right information when needed, pulling information dynamically instead of giving the model everything
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Core Context Engineering Techniques
CONCEPT: applying_writing_and_selecting_context
QUESTION_ID: b0e68d89-8d78-4e97-8b6c-bca4f7d306df
QUESTION_KEY: ctx_eng_write_select_02_tf_false
BASE_QUESTION_KEYS: ctx_eng_write_select_02
QUESTION_TEXT: Writing context retrieves relevant documents using semantic search based on the current task.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_writing_selecting_context
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b3ec9b34-7113-4a6e-a9d8-0337ae47e22e
OPTION_1: True
OPTION_2_ID: 999b496a-d8f1-42a7-975c-f22380fdb8af
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false because retrieving relevant documents through semantic search is part of selecting context, while writing context saves information outside the context window for later use
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Core Context Engineering Techniques
CONCEPT: applying_writing_and_selecting_context
QUESTION_ID: e045395c-b999-4f49-aba4-1d022de4d768
QUESTION_KEY: ctx_eng_write_select_02_sb_two
BASE_QUESTION_KEYS: ctx_eng_write_select_02
QUESTION_TEXT: Statement I: Writing context saves information outside the context window for later use. Statement II: Selecting context retrieves exactly the right information when needed. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_writing_selecting_context
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 480fd5be-fc5e-493b-8b4b-c00e998e6200
OPTION_1: Only Statement I
OPTION_2_ID: 62777496-5216-4950-8455-ea78c62e01e9
OPTION_2: Only Statement II
OPTION_3_ID: a7b455e8-cf00-4569-ad3a-8df6ca0ffd6d
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 20d4c28a-cf39-4f93-9536-4aa968f94e66
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct since writing context is defined as saving information outside the context window for later use, and selecting context is defined as retrieving exactly the right information when needed
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Core Context Engineering Techniques
CONCEPT: applying_writing_and_selecting_context
QUESTION_ID: 9e861ae9-7cf6-4246-8c11-64039d200a96
QUESTION_KEY: ctx_eng_write_select_02_multi
BASE_QUESTION_KEYS: ctx_eng_write_select_02
QUESTION_TEXT: Which statements correctly describe writing context or selecting context?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_writing_selecting_context
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4c426d14-ee07-4f87-a569-6344bca43635
OPTION_1: Writing context can be implemented through file writes or database inserts
OPTION_2_ID: 2127b052-4499-420d-8514-327f269f9e40
OPTION_2: Selecting context uses RAG to return only relevant sections of documents
OPTION_3_ID: 91344e1f-42b4-4ead-805d-6ecebd1726ee
OPTION_3: Writing context distributes work across specialized agents
OPTION_4_ID: 5e0bb54c-a721-409d-8a27-648ecf4bd436
OPTION_4: Selecting context periodically summarizes older conversation content
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: OPTION_1 and OPTION_2 are correct because writing context can be implemented through file writes or database inserts, and selecting context uses RAG to return only relevant document sections, while distributing work across agents describes isolating context and summarizing older content describes compressing context
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Core Context Engineering Techniques
CONCEPT: applying_writing_and_selecting_context
QUESTION_ID: 46b10f88-6326-474d-94a7-37dbed9eabe4
QUESTION_KEY: ctx_eng_write_select_02_all
BASE_QUESTION_KEYS: ctx_eng_write_select_02
QUESTION_TEXT: Which of these statements about writing context and selecting context are correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_writing_selecting_context
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7b9e3a24-feea-46ff-906b-ee5322c98fd2
OPTION_1: Writing context saves information outside the context window for later use
OPTION_2_ID: 47b46dfc-aafd-4e4f-ba92-8e032acf3032
OPTION_2: Selecting context retrieves exactly the right information when needed
OPTION_3_ID: c14dfe03-ae0a-4fa9-92d7-b6092a208f84
OPTION_3: Writing context can be implemented through file writes or database inserts
OPTION_4_ID: 4eeb4fda-69b5-4d4e-8e97-caa7680ea1fc
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All the options are correct since writing context saves information outside the context window for later use, can be implemented through file writes or database inserts, while selecting context retrieves exactly the right information when needed
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Core Context Engineering Techniques
CONCEPT: applying_writing_and_selecting_context
QUESTION_ID: 5f9276ba-6bbf-463c-ab3c-97735a3fe967
QUESTION_KEY: ctx_eng_write_select_02_none
BASE_QUESTION_KEYS: ctx_eng_write_select_02
QUESTION_TEXT: Which of these statements about writing context and selecting context is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_writing_selecting_context
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a3691dfb-beb7-4e78-b964-cf63011a610d
OPTION_1: Writing context retrieves relevant documents through semantic search
OPTION_2_ID: 08b5293b-c438-462a-bf5f-e76f0e512000
OPTION_2: Selecting context saves information outside the context window for later use
OPTION_3_ID: 4b709c76-b616-4c84-809d-de04748a86be
OPTION_3: Writing context distributes work across specialized agents with focused context
OPTION_4_ID: 999a9327-4347-4091-a3d4-4c45314a69dc
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the options are correct since retrieving documents through semantic search describes selecting context, saving information outside the context window describes writing context, and distributing work across agents describes isolating context
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Core Context Engineering Techniques
CONCEPT: applying_writing_and_selecting_context
QUESTION_ID: 9ebea11b-ac19-43aa-b7bd-cd04bf585ac6
QUESTION_KEY: ctx_eng_write_select_02_match
BASE_QUESTION_KEYS: ctx_eng_write_select_02
QUESTION_TEXT: Match each technique in List I with the action it performs in List II. List I: A. Writing context, B. Selecting context, C. Compressing context, D. Isolating context. List II: 1. Saves information outside the context window for later use, 2. Retrieves exactly the right information when needed, 3. Reduces context size while preserving important information, 4. Splits work across specialized agents with focused context.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_writing_selecting_context
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b4cce679-0695-460e-bc82-659c9fdb77b5
OPTION_1: A-1, B-2, C-3, D-4
OPTION_2_ID: 835bb0c1-6a2a-4035-8cf0-e4d2d9aed748
OPTION_2: A-2, B-1, C-4, D-3
OPTION_3_ID: f3601263-51a6-4a94-be17-935755c58e59
OPTION_3: A-1, B-3, C-2, D-4
OPTION_4_ID: 0448372b-f40d-44b0-8ac0-2c4ed136d0b7
OPTION_4: A-4, B-2, C-1, D-3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because writing context saves information outside the context window for later use, selecting context retrieves exactly the right information when needed, compressing context reduces context size while preserving important information, and isolating context splits work across specialized agents with focused context
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Core Context Engineering Techniques
SUB_TOPIC: Compressing and Isolating Context
CONCEPT: applying_compressing_and_isolating_context
QUESTION_ID: 82f2941f-7ca7-4a5b-af42-150bfa0f2872
QUESTION_KEY: ctx_eng_compress_isolate_03_v2
BASE_QUESTION_KEYS: ctx_eng_compress_isolate_03
QUESTION_TEXT: Which technique addresses models repeating old actions and forgetting early instructions as context grows?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_compressing_and_isolating_context
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8ddb2bda-ba8e-470a-beaf-067ba9a31e5f
OPTION_1: Compressing context
OPTION_2_ID: 2ccb0b4d-fb34-4c1c-b793-c0c44e416663
OPTION_2: Isolating context
OPTION_3_ID: 4b005973-dfcf-4073-9ffa-c8fc7e5d0b67
OPTION_3: Selecting context
OPTION_4_ID: 800fe9a0-5fc4-412a-8e94-92fe53f4ffc0
OPTION_4: Writing context
CORRECT_OPTION: OPTION_1
EXPLANATION: Compressing context solves the problem of models repeating old actions and forgetting early instructions by periodically summarizing older content while keeping recent messages intact.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: Core Context Engineering Techniques
SUB_TOPIC: Compressing and Isolating Context
CONCEPT: applying_compressing_and_isolating_context
QUESTION_ID: fe51b9da-2437-42ee-a6fd-548c711001ca
QUESTION_KEY: ctx_eng_compress_isolate_03_fill
BASE_QUESTION_KEYS: ctx_eng_compress_isolate_03
QUESTION_TEXT: Compressing context reduces size by periodically \_\_\_\_\_\_\_ older content while keeping recent messages intact.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_compressing_and_isolating_context
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f454a6af-13bd-4785-a01c-9d104a37996b
OPTION_1: summarizing
OPTION_2_ID: 69d5d3d2-cc79-4359-8a88-b962611620ec
OPTION_2: isolating
OPTION_3_ID: 18a3955f-2560-4009-98de-3d05229be56b
OPTION_3: selecting
OPTION_4_ID: e4f33c82-7bf0-4bd7-a6fa-eaf34c2c8d04
OPTION_4: writing
CORRECT_OPTION: OPTION_1
EXPLANATION: Compressing context works by summarizing older content periodically while keeping recent messages intact.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: HARD
-END-
TOPIC: Core Context Engineering Techniques
SUB_TOPIC: Compressing and Isolating Context
CONCEPT: applying_compressing_and_isolating_context
QUESTION_ID: 35b799a9-cf4a-4d81-9632-83c9e6a79154
QUESTION_KEY: ctx_eng_compress_isolate_03_tf_true
BASE_QUESTION_KEYS: ctx_eng_compress_isolate_03
QUESTION_TEXT: Isolating context distributes work across specialized agents each with focused context.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_compressing_and_isolating_context
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 86510491-e953-4089-95db-23a971537f96
OPTION_1: True
OPTION_2_ID: 7040a6d8-2108-4944-aa4c-ba1d49ad56ea
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: True — isolating context splits work across specialized agents with focused context, distributing tasks instead of handling everything in one context.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: HARD
-END-
TOPIC: Core Context Engineering Techniques
SUB_TOPIC: Compressing and Isolating Context
CONCEPT: applying_compressing_and_isolating_context
QUESTION_ID: 2791ca33-dd11-41e7-9b92-042617527866
QUESTION_KEY: ctx_eng_compress_isolate_03_tf_false
BASE_QUESTION_KEYS: ctx_eng_compress_isolate_03
QUESTION_TEXT: Compressing context splits work across specialized agents with focused context.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_compressing_and_isolating_context
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cd60c2aa-888c-4d03-b83a-ebbdeb800b0d
OPTION_1: True
OPTION_2_ID: 22521f8e-fabf-43a3-bf2d-f8ac18f8004d
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: False — splitting work across specialized agents with focused context describes isolating context, while compressing context summarizes older content and keeps recent messages intact.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: HARD
-END-
TOPIC: Core Context Engineering Techniques
SUB_TOPIC: Compressing and Isolating Context
CONCEPT: applying_compressing_and_isolating_context
QUESTION_ID: 56a6196c-d1a5-445f-b15f-b528f6ef61ed
QUESTION_KEY: ctx_eng_compress_isolate_03_sb_two
BASE_QUESTION_KEYS: ctx_eng_compress_isolate_03
QUESTION_TEXT: Statement I: Compressing context uses summarization, filtering, and abstraction to reduce context size. Statement II: Isolating context uses multi-agent decomposition and focused context per agent to distribute work.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_compressing_and_isolating_context
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 66cef1ee-ed5e-4309-90aa-7940b8a77173
OPTION_1: Only Statement I
OPTION_2_ID: e1bb5176-a9da-48fa-84cb-f5d63ae9cde0
OPTION_2: Only Statement II
OPTION_3_ID: cf93fbfa-fcbb-4abd-8dd0-1f0b33e85c03
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 2d54a281-b902-47ee-b5d9-91f0ec2ed548
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct — compressing context uses summarization, filtering, and abstraction, while isolating context uses multi-agent decomposition and focused context per agent.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: HARD
-END-
TOPIC: Core Context Engineering Techniques
SUB_TOPIC: Compressing and Isolating Context
CONCEPT: applying_compressing_and_isolating_context
QUESTION_ID: c7f4d80e-5382-4368-a7b7-daa7a1a46dc9
QUESTION_KEY: ctx_eng_compress_isolate_03_multi
BASE_QUESTION_KEYS: ctx_eng_compress_isolate_03
QUESTION_TEXT: Which of the following are methods listed for isolating context?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_compressing_and_isolating_context
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 355d8490-06d0-4116-80a2-4d9b7a357c49
OPTION_1: Multi-Agent Decomposition
OPTION_2_ID: 541fd88c-c177-4816-b179-1953c492ab78
OPTION_2: Focused Context Per Agent
OPTION_3_ID: b8706f18-24e6-4f65-96f9-39b805e3aa2d
OPTION_3: Context Passing
OPTION_4_ID: 223c0584-7d00-4501-a9cb-beec0b13431b
OPTION_4: Summarization
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Multi-Agent Decomposition, Focused Context Per Agent, and Context Passing are the methods listed for isolating context; Summarization instead belongs to compressing context.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: HARD
-END-
TOPIC: Core Context Engineering Techniques
SUB_TOPIC: Compressing and Isolating Context
CONCEPT: applying_compressing_and_isolating_context
QUESTION_ID: 7884a088-c8fe-4c8c-89ce-457c9c25c7bb
QUESTION_KEY: ctx_eng_compress_isolate_03_all
BASE_QUESTION_KEYS: ctx_eng_compress_isolate_03
QUESTION_TEXT: Which statement correctly describes compressing or isolating context?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_compressing_and_isolating_context
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 50e4ede2-2eb3-42a6-8f65-b8b2ede27d41
OPTION_1: Compressing context periodically summarizes older content while keeping recent messages intact
OPTION_2_ID: 062fdea2-4ffa-4348-a9e6-bb72db83a3f6
OPTION_2: Isolating context splits work across specialized agents with focused context
OPTION_3_ID: 1faa91a8-1ff0-4a66-aeeb-cb551a766023
OPTION_3: Compressing context is reliable on longer tasks but hard to get right
OPTION_4_ID: 80249f6a-920e-4f87-82c0-ffa72f869366
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three statements are correct — compressing context summarizes older content while keeping recent messages intact and is reliable on longer tasks though hard to get right, while isolating context splits work across specialized agents with focused context.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: HARD
-END-
TOPIC: Core Context Engineering Techniques
SUB_TOPIC: Compressing and Isolating Context
CONCEPT: applying_compressing_and_isolating_context
QUESTION_ID: f6b1aaab-833b-40ad-bc17-b3ebe4cad8c6
QUESTION_KEY: ctx_eng_compress_isolate_03_none
BASE_QUESTION_KEYS: ctx_eng_compress_isolate_03
QUESTION_TEXT: Which statement correctly describes compressing or isolating context?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_compressing_and_isolating_context
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cba75f51-e438-4a0c-8c98-f86de0212eea
OPTION_1: Compressing context splits work across specialized agents with focused context
OPTION_2_ID: 164e68d8-e0b9-4ad7-90d2-ecb258b6195f
OPTION_2: Isolating context summarizes older content while keeping recent messages intact
OPTION_3_ID: b5fad40f-26fc-46f6-bd1b-4bda9bd711bf
OPTION_3: Compressing context retrieves relevant documents using semantic search
OPTION_4_ID: 2828b922-8542-40ef-93ba-74a60c060f2e
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the statements are correct — splitting work across agents describes isolating context, summarizing older content describes compressing context, and semantic search retrieval describes selecting context, so each option swaps in the wrong technique's description.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: Core Context Engineering Techniques
SUB_TOPIC: Compressing and Isolating Context
CONCEPT: applying_compressing_and_isolating_context
QUESTION_ID: aaff834c-c107-4aa2-bbd9-413407ff0444
QUESTION_KEY: ctx_eng_compress_isolate_03_match
BASE_QUESTION_KEYS: ctx_eng_compress_isolate_03
QUESTION_TEXT: Match each context engineering technique in List I with its method in List II.
List I
A. Compressing Context
B. Isolating Context
C. Writing Context
List II
1. Multi-Agent Decomposition
2. Summarization, Filtering, and Abstraction
3. Saving notes to a scratchpad outside the context window
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_compressing_and_isolating_context
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 62c4111d-5e7c-4ace-ac9b-87517d180d67
OPTION_1: A-2, B-1, C-3
OPTION_2_ID: 24e9ed32-4708-4408-948e-01a5fce2206c
OPTION_2: A-1, B-2, C-3
OPTION_3_ID: f36c863f-e986-4a50-afbe-3dadeed0d77a
OPTION_3: A-3, B-1, C-2
OPTION_4_ID: 6e07a93f-5be8-410b-a6b3-1c2291ab49a1
OPTION_4: A-2, B-3, C-1
CORRECT_OPTION: OPTION_1
EXPLANATION: Compressing context uses summarization, filtering, and abstraction (A-2); isolating context uses multi-agent decomposition (B-1); writing context saves notes to a scratchpad outside the context window (C-3).
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: HARD
-END-
TOPIC: Context Engineering
SUB_TOPIC: Quality Over Quantity Principle
CONCEPT: understanding_quality_over_quantity_principle
QUESTION_ID: 28ada7b7-e1a9-48ab-a80c-8a33d189f352
QUESTION_KEY: ctx_eng_quality_quantity_04_v2
BASE_QUESTION_KEYS: ctx_eng_quality_quantity_04
QUESTION_TEXT: What does the term "context rot" describe in the quality over quantity principle?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_context_rot_effect
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 680a21b1-6514-4f61-81bd-7912ef649491
OPTION_1: LLM performance dropping unpredictably as input context grows
OPTION_2_ID: 2d8a7336-08e6-454e-8dad-b25361cb41e8
OPTION_2: LLM performance improving steadily as input context grows
OPTION_3_ID: c5c832f6-0077-40b9-899a-f92905d96cb6
OPTION_3: LLM context window shrinking automatically over time
OPTION_4_ID: c71d85d9-879f-4391-abe7-d6519ef274e0
OPTION_4: LLM tools losing memory access after every session
CORRECT_OPTION: OPTION_1
EXPLANATION: Context rot refers to LLM performance dropping in unpredictable ways as input context grows, making OPTION_1 correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Quality Over Quantity Principle
CONCEPT: understanding_quality_over_quantity_principle
QUESTION_ID: 4a3aa14c-6c6b-4fc6-b889-0636bc034fb6
QUESTION_KEY: ctx_eng_quality_quantity_04_fill
BASE_QUESTION_KEYS: ctx_eng_quality_quantity_04
QUESTION_TEXT: As input context grows, LLM performance drops in \_\_\_\_\_\_\_ ways.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_context_rot_effect
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7bc902c1-4bc1-4f76-9776-91b79e533608
OPTION_1: unpredictable
OPTION_2_ID: bf8fe27a-173b-471d-9aff-5e39fb2705ec
OPTION_2: predictable
OPTION_3_ID: 72caf073-9b0f-49dd-a8fa-62eb521774f5
OPTION_3: linear
OPTION_4_ID: a967a608-f5ed-41ab-924e-a69abf954804
OPTION_4: consistent
CORRECT_OPTION: OPTION_1
EXPLANATION: The correct fill-in is "unpredictable", since context rot causes performance to drop in unpredictable ways as context grows.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Quality Over Quantity Principle
CONCEPT: understanding_quality_over_quantity_principle
QUESTION_ID: 8683652e-ab3c-4f89-afda-007609eab66d
QUESTION_KEY: ctx_eng_quality_quantity_04_tf_true
BASE_QUESTION_KEYS: ctx_eng_quality_quantity_04
QUESTION_TEXT: A focused 300-token context can outperform an unfocused context of over 100,000 tokens.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_context_rot_effect
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5950a9f0-b540-41e2-ab64-6dd8fa893071
OPTION_1: True
OPTION_2_ID: f2fd0ffd-80bc-4551-a083-efde48e9a868
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is True, since a focused 300-token context can outperform an unfocused 100,000+ token context due to context rot.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Quality Over Quantity Principle
CONCEPT: understanding_quality_over_quantity_principle
QUESTION_ID: 4032a87f-cb66-4b4e-be5c-f274090fdfb7
QUESTION_KEY: ctx_eng_quality_quantity_04_tf_false
BASE_QUESTION_KEYS: ctx_eng_quality_quantity_04
QUESTION_TEXT: Longer context always leads to higher cost and consistently better quality.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_context_rot_effect
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c3f10532-6903-499c-94ed-87e241f1ac48
OPTION_1: True
OPTION_2_ID: f523eb26-ba55-44c1-8a48-cc83af57bd20
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is False, since longer context leads to higher cost AND often lower quality, not consistently better quality.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Quality Over Quantity Principle
CONCEPT: understanding_quality_over_quantity_principle
QUESTION_ID: ee4fb4a3-e439-4e7a-82fb-d0fbc86ba599
QUESTION_KEY: ctx_eng_quality_quantity_04_sb_two
BASE_QUESTION_KEYS: ctx_eng_quality_quantity_04
QUESTION_TEXT: Statement I: Longer context often increases cost and reduces quality. Statement II: A single safe token limit applies to every model and task. Which statement(s) are true?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_context_rot_effect
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ab73232a-54ed-44d3-8abd-3ca9b441663a
OPTION_1: Only Statement I
OPTION_2_ID: d7e99b62-7065-468b-afe5-9aba37e2ffff
OPTION_2: Only Statement II
OPTION_3_ID: 79050de3-da0d-4ea4-8278-1c32dd862df7
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: bf35e61e-13a5-4188-9585-3db768e53a61
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is true — longer context often raises cost and lowers quality, while performance drop depends on model and task, so no single safe token limit applies to every model, making Statement II false.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Quality Over Quantity Principle
CONCEPT: understanding_quality_over_quantity_principle
QUESTION_ID: 9f5bfb50-41e4-40bb-8644-a6d0ed64c704
QUESTION_KEY: ctx_eng_quality_quantity_04_multi
BASE_QUESTION_KEYS: ctx_eng_quality_quantity_04
QUESTION_TEXT: Which statements accurately describe the quality over quantity principle?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_context_rot_effect
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f17f8b84-d6c5-49c4-9717-f7fe009fc2d0
OPTION_1: Longer context often raises cost and lowers quality
OPTION_2_ID: 391f1c07-9f54-4415-aa1e-8c972411f368
OPTION_2: Context rot causes unpredictable performance drops as context grows
OPTION_3_ID: 37fc14c3-28d8-462d-8c78-31925000baef
OPTION_3: Performance drop depends on the specific model and task
OPTION_4_ID: a74f7c9f-409f-46e1-9574-be20f094c466
OPTION_4: A focused 300-token context can never outperform a larger context
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are all true — longer context often costs more and performs worse, context rot causes unpredictable drops, and this drop depends on model and task; OPTION_4 is false since a focused small context can outperform a much larger one.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Quality Over Quantity Principle
CONCEPT: understanding_quality_over_quantity_principle
QUESTION_ID: da29958e-adbf-4144-862c-f392b06e7660
QUESTION_KEY: ctx_eng_quality_quantity_04_all
BASE_QUESTION_KEYS: ctx_eng_quality_quantity_04
QUESTION_TEXT: Which of these are true about the quality over quantity principle?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_context_rot_effect
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: de7d9bf5-0bf0-4121-9b66-67d46f4d3a3f
OPTION_1: Longer context often raises cost and lowers quality
OPTION_2_ID: 78510dea-1f86-47e6-8b48-f2902ffee3e9
OPTION_2: Performance degradation depends on the specific model and task
OPTION_3_ID: bd44ddfc-53e6-4b50-b2b6-a177549903dd
OPTION_3: A focused 300-token context can outperform a much larger unfocused context
OPTION_4_ID: dce6852e-d2a8-41f9-8bc2-6d98187960a5
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three statements are true — longer context often costs more and performs worse, the degradation depends on model and task, and a focused small context can outperform a much larger one, so OPTION_4 is correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Quality Over Quantity Principle
CONCEPT: understanding_quality_over_quantity_principle
QUESTION_ID: ac52735a-9990-4df2-a4a3-cb7a8f0f2a65
QUESTION_KEY: ctx_eng_quality_quantity_04_none
BASE_QUESTION_KEYS: ctx_eng_quality_quantity_04
QUESTION_TEXT: Which of these statements about the quality over quantity principle is true?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_context_rot_effect
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fccad3e3-d56d-4994-b3c2-0e0d7e10a782
OPTION_1: More context always improves LLM performance
OPTION_2_ID: e555c0db-1337-4d17-b084-83d5ab3063a3
OPTION_2: A single universal safe token limit applies to all models
OPTION_3_ID: f4e0b59a-850f-4fed-97a5-b1a037972607
OPTION_3: Adding tokens always lowers processing cost
OPTION_4_ID: 3e95696f-869e-4720-a9f1-d98e72db6e36
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three statements are false — more context does not always improve performance, there is no single safe token limit for every model, and longer context raises rather than lowers cost, so OPTION_4 is correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Quality Over Quantity Principle
CONCEPT: understanding_quality_over_quantity_principle
QUESTION_ID: 58dfe9c3-72dd-4a4f-a1ef-f9e5dd2b7456
QUESTION_KEY: ctx_eng_quality_quantity_04_match
BASE_QUESTION_KEYS: ctx_eng_quality_quantity_04
QUESTION_TEXT: Match List I with List II.\n\nList I\nA. Context rot\nB. Focused small context\nC. Unfocused large context\n\nList II\n1. Can outperform a much larger context despite fewer tokens\n2. Causes unpredictable performance drops as input grows\n3. Often raises cost and lowers quality
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_context_rot_effect
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9e25d3d1-d489-4f5a-8004-936ddfd6031a
OPTION_1: A-2, B-1, C-3
OPTION_2_ID: d5193e1c-bb1a-435b-82de-d5c52f308a83
OPTION_2: A-1, B-3, C-2
OPTION_3_ID: 63dad183-9e25-49f1-b318-c420a2b2445e
OPTION_3: A-3, B-2, C-1
OPTION_4_ID: 055f1b5f-b7e3-4c7b-9644-edb924979a8c
OPTION_4: A-2, B-3, C-1
CORRECT_OPTION: OPTION_1
EXPLANATION: A-2, B-1, C-3 is correct — context rot causes unpredictable performance drops, a focused small context can outperform a larger one, and an unfocused large context often raises cost and lowers quality.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Importance of Context Engineering
CONCEPT: recognizing_context_engineering_importance
QUESTION_ID: 771c588a-38cd-4480-91bc-e80bb0c12869
QUESTION_KEY: ctx_eng_importance_05_v2
BASE_QUESTION_KEYS: ctx_eng_importance_05
QUESTION_TEXT: What does the quality over quantity principle reveal about context length and performance?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: justify_context_engineering_priority
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0f2b6fed-3c1e-4283-b862-51a36dc7d2be
OPTION_1: A focused, smaller context can outperform a large unfocused context
OPTION_2_ID: 18c6e703-4d48-4ebd-b630-64666b5234fb
OPTION_2: Increasing context length always improves response accuracy
OPTION_3_ID: 84a69803-ad31-421b-a2ee-41f3e6d90022
OPTION_3: Context length has no relationship with response cost
OPTION_4_ID: 020a82d3-6b8d-4822-85b5-0158947e54e1
OPTION_4: Adding more tools always reduces model confusion
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because a focused 300-token context can outperform an unfocused 100,000+ token context, showing that quality of context matters more than sheer quantity.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Importance of Context Engineering
CONCEPT: recognizing_context_engineering_importance
QUESTION_ID: 91f72719-a1f1-410c-9462-204c39b2c04e
QUESTION_KEY: ctx_eng_importance_05_fill
BASE_QUESTION_KEYS: ctx_eng_importance_05
QUESTION_TEXT: A focused 300-token context can \_\_\_\_\_\_\_ a 100,000+ token unfocused context.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: justify_context_engineering_priority
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8323e1af-8520-4600-b3f7-bbbc0a4528b3
OPTION_1: outperform
OPTION_2_ID: b7ec0272-87fd-4ff9-a2eb-1349d9a9d27a
OPTION_2: always cost less than
OPTION_3_ID: 4d5ede18-a340-411f-b153-27eda7635e71
OPTION_3: be identical to
OPTION_4_ID: 2903634a-ccef-4dbe-a43e-35ddb225cd53
OPTION_4: never match
CORRECT_OPTION: OPTION_1
EXPLANATION: outperform is correct because a small, focused context can deliver better results than a much larger, unfocused one.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Importance of Context Engineering
CONCEPT: recognizing_context_engineering_importance
QUESTION_ID: 7ddf07b4-90a2-40be-ac46-e5fcd2ce4dab
QUESTION_KEY: ctx_eng_importance_05_tf_true
BASE_QUESTION_KEYS: ctx_eng_importance_05
QUESTION_TEXT: As input context grows, LLM performance can drop in unpredictable ways
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: justify_context_engineering_priority
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b5adf301-d0a0-4bbd-a8dc-65de267005e8
OPTION_1: True
OPTION_2_ID: 4a290526-7ec2-4663-a432-95d660d7b058
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: True is correct because context rot describes exactly this unpredictable performance drop as input context size increases.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Importance of Context Engineering
CONCEPT: recognizing_context_engineering_importance
QUESTION_ID: 4c547b8a-293d-4097-8cbe-69cc1dab8c86
QUESTION_KEY: ctx_eng_importance_05_tf_false
BASE_QUESTION_KEYS: ctx_eng_importance_05
QUESTION_TEXT: Longer context windows always guarantee higher quality responses
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: justify_context_engineering_priority
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 898a04df-874a-42bf-8738-150179ea30b3
OPTION_1: True
OPTION_2_ID: b3619610-bf19-40e0-829a-6f7b4710789d
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: False is correct because longer context often increases cost and can actually lower response quality rather than guaranteeing improvement.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Importance of Context Engineering
CONCEPT: recognizing_context_engineering_importance
QUESTION_ID: f8e65b9b-5a2a-40aa-b2d7-12101286d561
QUESTION_KEY: ctx_eng_importance_05_sb_two
BASE_QUESTION_KEYS: ctx_eng_importance_05
QUESTION_TEXT: Statement I: Context engineering involves writing, selecting, compressing, and isolating context. Statement II: Longer context windows always produce more accurate responses. Which statement is true?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: justify_context_engineering_priority
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bddc8f38-ac95-4e38-a07d-1fae492143b9
OPTION_1: Only Statement I
OPTION_2_ID: b9be0df0-cab3-48cb-a50e-b6d6f10ffef9
OPTION_2: Only Statement II
OPTION_3_ID: fdbfc86b-d484-46de-8200-2fda2b6285dd
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 62e94651-8f96-41db-8e33-999e548c3567
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because writing, selecting, compressing, and isolating are the core context engineering techniques, while longer context does not always improve accuracy.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Importance of Context Engineering
CONCEPT: recognizing_context_engineering_importance
QUESTION_ID: e470ae14-263c-4680-bba4-9b89608556d1
QUESTION_KEY: ctx_eng_importance_05_multi
BASE_QUESTION_KEYS: ctx_eng_importance_05
QUESTION_TEXT: Which of these are core techniques used to manage an agent's context?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: justify_context_engineering_priority
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 040b4074-330d-4561-a20f-ee88c83abd99
OPTION_1: Writing context to external storage
OPTION_2_ID: 62ac622c-10b0-4b4b-82a6-4756eb3ef24a
OPTION_2: Selecting relevant context dynamically
OPTION_3_ID: 6cfcf311-a6f4-4f57-92e3-7328cb6e1453
OPTION_3: Compressing context by summarizing older content
OPTION_4_ID: 0ef69ac3-b676-4048-b660-e3262d07f873
OPTION_4: Expanding context by always keeping full history
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Writing, selecting, and compressing context are correct because these are core techniques for managing an agent's context, unlike expanding context by keeping full history.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Importance of Context Engineering
CONCEPT: recognizing_context_engineering_importance
QUESTION_ID: 96c89dee-ef82-4195-b3d6-9341eebfc181
QUESTION_KEY: ctx_eng_importance_05_all
BASE_QUESTION_KEYS: ctx_eng_importance_05
QUESTION_TEXT: Which statement explains why quality of context outweighs quantity?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: justify_context_engineering_priority
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 868b0834-6bb3-465b-bf29-7d5195355d6f
OPTION_1: A focused context can outperform a much larger unfocused context
OPTION_2_ID: 030e89c8-0029-45ca-aba5-84e1eaedb8b8
OPTION_2: Longer context often raises cost while lowering quality
OPTION_3_ID: bb739adb-daee-4007-98d7-710a61637c92
OPTION_3: The performance drop from context rot has no single safe token limit
OPTION_4_ID: c6659171-f2f6-40ef-9159-b85e106b55af
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options is correct because each statement independently reflects why more context does not mean better performance, together justifying the quality over quantity principle.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Importance of Context Engineering
CONCEPT: recognizing_context_engineering_importance
QUESTION_ID: 8614121c-1d8d-48b9-addf-e2d54204dfcc
QUESTION_KEY: ctx_eng_importance_05_none
BASE_QUESTION_KEYS: ctx_eng_importance_05
QUESTION_TEXT: Which statement correctly describes an effect of context engineering?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: justify_context_engineering_priority
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 53cc2013-5962-4613-bcd2-c1cfb5e4839d
OPTION_1: It guarantees that tool descriptions become unnecessary
OPTION_2_ID: 023c29e0-5416-4910-98a8-046fa1f3f776
OPTION_2: It ensures more context always lowers cost and raises quality
OPTION_3_ID: 545bda1b-7e10-40db-8de9-39b863f2ea9f
OPTION_3: It removes the need for retrieval methods such as semantic search
OPTION_4_ID: fc2ff0ea-8d0b-4a8f-89d6-02a7a7a5d25f
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because tool descriptions, cost-quality tradeoffs, and retrieval methods like semantic search remain necessary regardless of context engineering.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Importance of Context Engineering
CONCEPT: recognizing_context_engineering_importance
QUESTION_ID: 8c74c12d-d2c4-4632-b63a-1daa33a2de56
QUESTION_KEY: ctx_eng_importance_05_match
BASE_QUESTION_KEYS: ctx_eng_importance_05
QUESTION_TEXT: Match each context engineering technique in List I with its description in List II. List I: A. Writing Context, B. Selecting Context, C. Compressing Context, D. Isolating Context. List II: 1. Saving information outside the context window, 2. Retrieving exactly the right information when needed, 3. Reducing context size while preserving important information, 4. Splitting work across specialized agents
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: justify_context_engineering_priority
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f9f12f1b-643c-4aa5-811e-8c2d1ae0ce8b
OPTION_1: A-1, B-2, C-3, D-4
OPTION_2_ID: 74c9caf6-9d87-4ff5-80e4-5215d636a0b6
OPTION_2: A-2, B-1, C-4, D-3
OPTION_3_ID: 81801f57-ef3a-450b-9680-feaf51a5980d
OPTION_3: A-3, B-4, C-1, D-2
OPTION_4_ID: 571b126a-c293-472b-8ad6-f9702a9cfe2c
OPTION_4: A-4, B-3, C-2, D-1
CORRECT_OPTION: OPTION_1
EXPLANATION: A-1, B-2, C-3, D-4 is correct because Writing saves info outside the context window, Selecting retrieves the right information, Compressing reduces size while preserving meaning, and Isolating splits work across agents.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
