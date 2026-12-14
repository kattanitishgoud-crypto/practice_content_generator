TOPIC: Context Engineering
SUB_TOPIC: Introduction to Context Engineering
CONCEPT: understanding_context_engineering_definition
QUESTION_ID: 6847cce0-9660-4bca-890f-48a4c92caaca
QUESTION_KEY: ce_definition_q1
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A team builds an assistant that pulls in `system instructions`, `conversation history`, and `retrieved documents` before every response, choosing what to include and when. Which term best describes this practice?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_context_engineering_concept
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bca0ac1b-e881-46f9-83b0-a6fc92020a54
OPTION_1: Crafting perfectly worded instructions for a single input
OPTION_2_ID: 31bb736e-f18d-47fd-bef8-336643808eb0
OPTION_2: Assembling the right information, format, and timing for the model
OPTION_3_ID: 0c8a53fa-1184-498b-aba0-708acebad574
OPTION_3: Increasing the context window size to store more history
OPTION_4_ID: 6ab65a89-8234-4196-b3f5-029c5b2e268b
OPTION_4: Designing the tools and functions an agent can call
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 is correct because context engineering means filling the LLM's context window with the right information, in the right format, at the right time to accomplish a task, which is exactly what the team is doing by assembling instructions, history, and documents together.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Components of Context Engineering
CONCEPT: identifying_context_engineering_components
QUESTION_ID: 5f8b8156-f370-4956-892e-fd6494935778
QUESTION_KEY: ce_components_q2
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which pair of components would give an AI system both memory of earlier conversation turns and facts pulled from uploaded documents?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: context_engineering_components
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0a99291a-1b66-474e-8c0e-843119469d79
OPTION_1: System Instructions and Tool Descriptions
OPTION_2_ID: 312b4cfc-e6a3-4d18-af7d-e02ce194f10b
OPTION_2: Current State and User Prompt
OPTION_3_ID: 4f57c9d7-0526-4f84-8aae-7c10d887e1a5
OPTION_3: Conversation History/Memory and Retrieved Knowledge
OPTION_4_ID: 95eec54e-952e-4ca3-af15-f68a6a76419f
OPTION_4: Tool Descriptions and Retrieved Knowledge
CORRECT_OPTION: OPTION_3
EXPLANATION: Conversation History/Memory preserves what happened earlier in a conversation, while Retrieved Knowledge supplies facts pulled from external sources such as uploaded documents, matching both needs described.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Context vs Prompt Engineering
CONCEPT: differentiating_context_vs_prompt_engineering
QUESTION_ID: b34f8458-d20d-4b01-a9d9-672e21add5ba
QUESTION_KEY: ce_vs_pe_q3
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: How does the scope of context engineering differ from that of prompt engineering?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: context_vs_prompt_scope
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 95853188-b02f-4506-938e-04c08e4841ec
OPTION_1: Context engineering covers everything the model sees before responding, while prompt engineering focuses only on the words, tone, and formatting of the input
OPTION_2_ID: 404360a8-215b-457e-add9-bf76708f2aa4
OPTION_2: Prompt engineering covers everything the model sees before responding, while context engineering focuses only on the wording of the input
OPTION_3_ID: 8f33aece-0bd0-4fd8-a2f2-502465de0c57
OPTION_3: Context engineering only concerns retrieved documents, while prompt engineering handles memory and tools
OPTION_4_ID: 1197dc01-c904-4298-b046-8e7e3edc1a64
OPTION_4: Both focus equally on system instructions, and neither considers the user's input wording
CORRECT_OPTION: OPTION_1
EXPLANATION: Prompt engineering focuses on how a question is asked, while context engineering includes prompts, system instructions, retrieved documents, memory, tools, and state as everything the model sees before responding.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Context vs Prompt Engineering
CONCEPT: choosing_context_engineering_use_cases
QUESTION_ID: 80ebf5b9-fb0f-432a-9d9e-e44625f421b8
QUESTION_KEY: ce_use_case_q4
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: For which situation is context engineering necessary rather than prompt engineering alone?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_context_prompt_use_cases
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0890abb0-3d98-49c6-8834-f6f17a766ab2
OPTION_1: Translating a short paragraph into another language
OPTION_2_ID: 44417d9c-4ec9-440d-b9fd-f990e296ef1b
OPTION_2: Answering a single factual question with no follow-up
OPTION_3_ID: 6e07620f-fb52-4dc1-aa62-fdbf26a05e4c
OPTION_3: Building an agent that retains memory and uses external tools
OPTION_4_ID: 5d250038-c890-4844-af11-1ceb538b57ec
OPTION_4: Summarizing a single document into three bullet points
CORRECT_OPTION: OPTION_3
EXPLANATION: Option 3 is correct because context engineering is needed for building AI agents that must retain memory across conversations and access external tools, while translation, one-shot factual answers, and summarization are simple tasks handled well by prompt engineering alone.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Enhanced System Instructions
CONCEPT: applying_enhanced_system_instructions
QUESTION_ID: 160efe8a-9ff7-42d3-9a61-cbb9e78b198f
QUESTION_KEY: ce_enhanced_sysinstr_q5
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: An academic assistant's system instructions state it has access to the student's exam schedule, course materials, grades, and syllabus weightage. What is the main benefit of embedding this directly in the system instructions?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_enhanced_system_instructions
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: feab9496-1064-4f60-a14f-d30e1c8165fa
OPTION_1: It removes the need for the student to type any question into the chat
OPTION_2_ID: dfc6790b-be68-4998-85ae-e3165b654d89
OPTION_2: It lets the assistant give responses grounded in the student's actual academic context instead of generic advice
OPTION_3_ID: 7fe3132d-6ba4-45a7-bb14-9c0f89eeff87
OPTION_3: It replaces the need for conversation history or memory in future turns
OPTION_4_ID: 73573b8e-5772-4c5d-bec5-db1b0ba941fb
OPTION_4: It reduces the total number of components needed for context engineering
CORRECT_OPTION: OPTION_2
EXPLANATION: Embedding the student's exam schedule, materials, grades, and syllabus into the system instructions lets the assistant produce an enhanced, personalized response grounded in that specific academic context rather than a generic answer.
BLOOM_LEVEL: APPLY
TOUGHNESS: HARD
-END-
TOPIC: Context Engineering
SUB_TOPIC: Introduction to Context Engineering
CONCEPT: understanding_context_engineering_definition
QUESTION_ID: 4741d73d-aaad-4a4f-924c-3aa7bf7f9e57
QUESTION_KEY: ce_definition_q1_v2
BASE_QUESTION_KEYS: ce_definition_q1
QUESTION_TEXT: What does context engineering primarily involve when building an AI application?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_context_engineering_concept
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d64053f5-80e1-4f18-98d0-144b1bb6b27a
OPTION_1: Filling the context window with the right information, format, and timing
OPTION_2_ID: b443cd1a-a50a-4aa9-9b0d-43f26054fdb9
OPTION_2: Writing precisely worded prompts for single-turn questions
OPTION_3_ID: 8e0967cf-03b3-45cb-9fbc-46e9517f0de5
OPTION_3: Expanding the context window to hold more tokens
OPTION_4_ID: 82abb2c4-ac77-4471-9d5f-de1112643c12
OPTION_4: Choosing which large language model to deploy for a task
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because context engineering is the art and science of filling the LLM's context window with the right information, in the right format, at the right time, to accomplish a task.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Introduction to Context Engineering
CONCEPT: understanding_context_engineering_definition
QUESTION_ID: 0a8f18cd-d8b1-438c-893d-99e4d368f51f
QUESTION_KEY: ce_definition_q1_fill
BASE_QUESTION_KEYS: ce_definition_q1
QUESTION_TEXT: Context engineering fills the LLM's context window with the right information, in the right \_\_\_\_\_\_\_, at the right time to accomplish a task.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_context_engineering_concept
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e97262d3-77df-4fbb-8b76-779bf20a22e9
OPTION_1: format
OPTION_2_ID: 801cb098-849d-425d-83b0-8df6197863de
OPTION_2: length
OPTION_3_ID: 5c4d5b3f-c63f-4302-a59c-514766cea03a
OPTION_3: language
OPTION_4_ID: c5f2e292-68a5-429b-b6bc-0d74dcffd099
OPTION_4: temperature
CORRECT_OPTION: OPTION_1
EXPLANATION: The correct fill-in is "format" because the definition states the right information must be delivered in the right format, at the right time.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Introduction to Context Engineering
CONCEPT: understanding_context_engineering_definition
QUESTION_ID: fd3d5a47-8088-40d7-aca5-22ab1580e795
QUESTION_KEY: ce_definition_q1_tf_true
BASE_QUESTION_KEYS: ce_definition_q1
QUESTION_TEXT: Context engineering focuses on everything the model sees before responding, not just the wording of the prompt.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_context_engineering_concept
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4d22613d-9d2f-4b2d-83d0-b3bb2ab7afb5
OPTION_1: True
OPTION_2_ID: 21e46762-4ae1-4cbd-b19e-9996420a403a
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This is true because context engineering includes prompts, system instructions, retrieved documents, memory, tools, and state, unlike prompt engineering which focuses only on wording.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Introduction to Context Engineering
CONCEPT: understanding_context_engineering_definition
QUESTION_ID: 21b294c6-414e-4585-b4df-7c1085c3ce5d
QUESTION_KEY: ce_definition_q1_tf_false
BASE_QUESTION_KEYS: ce_definition_q1
QUESTION_TEXT: Context engineering is mainly about crafting the perfect wording for a single input prompt.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_context_engineering_concept
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d2d2faf4-665f-4648-83c8-9a3c7be67d98
OPTION_1: True
OPTION_2_ID: 9224ad00-fad9-49e8-98dc-ac7f25385b93
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This is false because crafting perfectly worded instructions describes prompt engineering, while context engineering manages everything the model sees before responding.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Introduction to Context Engineering
CONCEPT: understanding_context_engineering_definition
QUESTION_ID: 77256d21-adee-4b2f-b32e-f8a55c9c449d
QUESTION_KEY: ce_definition_q1_sb_two
BASE_QUESTION_KEYS: ce_definition_q1
QUESTION_TEXT: Statement I: Context engineering includes system instructions, conversation history, retrieved knowledge, tool descriptions, current state, and user prompt. Statement II: Context engineering focuses only on the wording, tone, and formatting of the input. Which statement is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_context_engineering_concept
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 03dbb9dd-0bba-4b08-ac35-245154ff3d54
OPTION_1: Only Statement I
OPTION_2_ID: 75dab989-fa23-49c0-984d-b2858a8289ea
OPTION_2: Only Statement II
OPTION_3_ID: c3443531-d3fa-48f2-b24f-8a65a7620736
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 0a498d17-c516-4c8f-99b0-e3ecf5136cbb
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because those six elements are the listed components of context engineering, while Statement II actually describes prompt engineering's narrower scope.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Introduction to Context Engineering
CONCEPT: understanding_context_engineering_definition
QUESTION_ID: 756139e0-65b3-4c14-933b-fb9c4bbfa9b0
QUESTION_KEY: ce_definition_q1_multi
BASE_QUESTION_KEYS: ce_definition_q1
QUESTION_TEXT: Which of these are listed components of context engineering?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_context_engineering_concept
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7a8f6756-b45e-4f91-b43b-673d0aa3ffed
OPTION_1: System instructions
OPTION_2_ID: d7f7c161-bd10-4636-9bea-03b65a48bf3c
OPTION_2: Conversation history/memory
OPTION_3_ID: e41c1065-be81-464f-b48c-5e7bb50853a1
OPTION_3: Retrieved knowledge
OPTION_4_ID: 358668fd-5275-4822-9112-b270ca377e0e
OPTION_4: Model temperature setting
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: System instructions, conversation history/memory, and retrieved knowledge are all listed components of context engineering, while model temperature is not mentioned as one.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Introduction to Context Engineering
CONCEPT: understanding_context_engineering_definition
QUESTION_ID: 067c0adb-04ca-476b-861b-74ee6304932f
QUESTION_KEY: ce_definition_q1_all
BASE_QUESTION_KEYS: ce_definition_q1
QUESTION_TEXT: Which of the following are components of context engineering?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_context_engineering_concept
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a4785252-4e70-4cfc-bb48-914cc2730570
OPTION_1: System instructions
OPTION_2_ID: 23ebe52a-8fef-472a-a549-33ccfe6c0c82
OPTION_2: Conversation history/memory
OPTION_3_ID: 0f0965e2-f709-440f-8178-a70ea357f63c
OPTION_3: Retrieved knowledge
OPTION_4_ID: 25eef185-921b-4653-8a12-20937e7cd9c3
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct because system instructions, conversation history/memory, and retrieved knowledge are all listed components of context engineering.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Introduction to Context Engineering
CONCEPT: understanding_context_engineering_definition
QUESTION_ID: 0cafc251-92b8-41ea-adca-c6b587b11c23
QUESTION_KEY: ce_definition_q1_none
BASE_QUESTION_KEYS: ce_definition_q1
QUESTION_TEXT: Which of the following correctly describes context engineering?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_context_engineering_concept
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0fb44e07-2f7b-407e-bea6-d07ecf408a78
OPTION_1: Writing perfectly worded single prompts for one-shot answers
OPTION_2_ID: 4c0d9c44-4044-4564-bdb8-dd931cf0cfde
OPTION_2: Increasing the context window size to store more tokens
OPTION_3_ID: 407109c0-1c5c-40a7-b648-a670d384e06b
OPTION_3: Choosing a faster large language model to reduce latency
OPTION_4_ID: 8359a7ac-0fff-4688-a035-d60692ea44f8
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because context engineering means assembling the right information, format, and timing for the model, not wording prompts, resizing windows, or picking faster models.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Introduction to Context Engineering
CONCEPT: understanding_context_engineering_definition
QUESTION_ID: 80831051-a788-4d3c-8544-d6cd73721980
QUESTION_KEY: ce_definition_q1_match
BASE_QUESTION_KEYS: ce_definition_q1
QUESTION_TEXT: Match List I (analogy component) with List II (its equivalent). List I: A. CPU, B. RAM (Limited), C. OS. List II: 1. Context Engineering, 2. LLM, 3. Context Window (Limited)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_context_engineering_concept
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5796337e-5b35-49a8-bcc1-e0c64f21d252
OPTION_1: A-2, B-3, C-1
OPTION_2_ID: 51c5fa8f-309b-4a1d-ac9a-3ecea7c3ce2c
OPTION_2: A-1, B-2, C-3
OPTION_3_ID: 4204691c-360a-49d8-b0af-114a38c79601
OPTION_3: A-3, B-1, C-2
OPTION_4_ID: 63922b95-1a94-40e6-8e04-232abb3ecd0c
OPTION_4: A-2, B-1, C-3
CORRECT_OPTION: OPTION_1
EXPLANATION: A-2, B-3, C-1 is correct because CPU maps to LLM, RAM (Limited) maps to Context Window (Limited), and OS maps to Context Engineering.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Components of Context Engineering
CONCEPT: identifying_context_engineering_components
QUESTION_ID: 03a3dc62-79c2-4cae-9586-00cbbbea8e2a
QUESTION_KEY: ce_components_q2_v2
BASE_QUESTION_KEYS: ce_components_q2
QUESTION_TEXT: Which component of Context Engineering describes the external tools an AI system can invoke?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: context_engineering_components
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f2e3f0fb-ba00-42c6-a4b1-8365eb8f272d
OPTION_1: Tool Descriptions
OPTION_2_ID: 54730427-071e-4aef-89b3-a62d53e199f7
OPTION_2: Current State
OPTION_3_ID: b10a178e-a691-4642-bc30-5970aa9fe300
OPTION_3: User Prompt
OPTION_4_ID: 00e066cf-dc90-42f6-a896-fa140db5071f
OPTION_4: System Instructions
CORRECT_OPTION: OPTION_1
EXPLANATION: Tool Descriptions is the component that describes the external tools available for the AI system to invoke, distinct from state, prompt, or instruction components.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Components of Context Engineering
CONCEPT: identifying_context_engineering_components
QUESTION_ID: 56ec85ef-ca76-43ec-bc11-28e33d9f6a1f
QUESTION_KEY: ce_components_q2_fill
BASE_QUESTION_KEYS: ce_components_q2
QUESTION_TEXT: The component that preserves what was said earlier in a conversation is \_\_\_\_\_\_\_.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: context_engineering_components
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2c8fd0c7-0726-4f12-8949-c0dd86858a7f
OPTION_1: Conversation History/Memory
OPTION_2_ID: c18bb6a6-83cf-4d92-8a20-6319e75b5f58
OPTION_2: Retrieved Knowledge
OPTION_3_ID: 759f622c-4538-420a-a7b8-4e01fa72f643
OPTION_3: Tool Descriptions
OPTION_4_ID: 0385e369-32c9-49d7-91a8-ec0d23548165
OPTION_4: Current State
CORRECT_OPTION: OPTION_1
EXPLANATION: Conversation History/Memory is the component that preserves what was said earlier in a conversation, unlike knowledge, tools, or state components.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Components of Context Engineering
CONCEPT: identifying_context_engineering_components
QUESTION_ID: aff2bcc3-0087-46da-bd0c-eb83440198cd
QUESTION_KEY: ce_components_q2_tf_true
BASE_QUESTION_KEYS: ce_components_q2
QUESTION_TEXT: Retrieved Knowledge is the component that supplies facts pulled from external sources such as uploaded documents.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: context_engineering_components
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: aab6c0a9-f4c9-4652-bdcf-a35c5135988d
OPTION_1: True
OPTION_2_ID: fcf642be-d95b-4b56-a0a5-5f23458e3ece
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: Retrieved Knowledge is listed as the component that supplies facts pulled from external sources such as uploaded documents, making this statement true.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Components of Context Engineering
CONCEPT: identifying_context_engineering_components
QUESTION_ID: f872a245-8870-4602-a174-a4690c162cb6
QUESTION_KEY: ce_components_q2_tf_false
BASE_QUESTION_KEYS: ce_components_q2
QUESTION_TEXT: Tool Descriptions is the component that preserves what happened earlier in a conversation.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: context_engineering_components
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 58c5ab2f-9001-4594-860f-2feff843a780
OPTION_1: True
OPTION_2_ID: d4f6c78a-ac79-48e2-a625-61e231f76f5a
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: Conversation History/Memory, not Tool Descriptions, preserves what happened earlier in a conversation, so this statement is false.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Components of Context Engineering
CONCEPT: identifying_context_engineering_components
QUESTION_ID: 5a3cddbc-b3ed-4c7a-921b-3bc41e672589
QUESTION_KEY: ce_components_q2_sb_two
BASE_QUESTION_KEYS: ce_components_q2
QUESTION_TEXT: Statement I: Conversation History/Memory preserves earlier conversation turns. Statement II: Retrieved Knowledge supplies facts pulled from external sources such as uploaded documents. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: context_engineering_components
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bdc88f4b-1cfc-406a-b48e-bfcf649d238c
OPTION_1: Only Statement I
OPTION_2_ID: 3a689b0c-1503-464e-98c9-2c47cdbde756
OPTION_2: Only Statement II
OPTION_3_ID: 96d8a95c-fbc7-4826-abce-0740251701b0
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: a193bfb6-d86a-440e-ada7-948cb9401166
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct since Conversation History/Memory preserves earlier turns and Retrieved Knowledge supplies facts from external sources like uploaded documents.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Components of Context Engineering
CONCEPT: identifying_context_engineering_components
QUESTION_ID: 6e5ab7b2-6bfa-4ac2-9c13-2bc54c4dc568
QUESTION_KEY: ce_components_q2_multi
BASE_QUESTION_KEYS: ce_components_q2
QUESTION_TEXT: Which of the following are listed as components of Context Engineering?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: context_engineering_components
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9df9a0f2-4ff2-4e02-9029-433e70df059b
OPTION_1: System Instructions
OPTION_2_ID: 3551376f-6517-4282-b4d4-7b6e380c9025
OPTION_2: Conversation History/Memory
OPTION_3_ID: a2d9a22d-0b6d-4c0e-bdbc-815f7382ff9d
OPTION_3: Retrieved Knowledge
OPTION_4_ID: 789fd0bf-b69d-4990-8a3f-e0416adc2398
OPTION_4: Cost Optimization
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: System Instructions, Conversation History/Memory, and Retrieved Knowledge are all listed components of Context Engineering, while Cost Optimization is not one of them.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Components of Context Engineering
CONCEPT: identifying_context_engineering_components
QUESTION_ID: 0561083f-7c1a-4de3-8bc1-5ef1d965df51
QUESTION_KEY: ce_components_q2_all
BASE_QUESTION_KEYS: ce_components_q2
QUESTION_TEXT: Which statement correctly describes a component of Context Engineering?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: context_engineering_components
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c965fd12-1125-4a46-bd8b-2c662638db39
OPTION_1: Conversation History/Memory preserves earlier conversation turns
OPTION_2_ID: a423a09b-aee7-40be-a546-b8db14782796
OPTION_2: Retrieved Knowledge supplies facts pulled from external sources
OPTION_3_ID: ea419e1d-621c-4303-850c-1eebd47aed78
OPTION_3: Tool Descriptions describe the tools available to the AI
OPTION_4_ID: 52d1ef69-c438-4ed4-bcbb-f927a3453906
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three statements correctly describe their respective components, so All of the given options is correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Components of Context Engineering
CONCEPT: identifying_context_engineering_components
QUESTION_ID: a291d719-7884-4a59-861a-4e6af2744f28
QUESTION_KEY: ce_components_q2_none
BASE_QUESTION_KEYS: ce_components_q2
QUESTION_TEXT: Which statement correctly describes a component of Context Engineering?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: context_engineering_components
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 969dcd50-395c-4dbd-96a1-2ae246cb5313
OPTION_1: Tool Descriptions preserve earlier conversation turns
OPTION_2_ID: d8248d97-9ee9-4bde-a446-405f11283342
OPTION_2: Current State supplies facts pulled from uploaded documents
OPTION_3_ID: 8fdad1c6-bdb9-4b24-af29-57d6757e2b49
OPTION_3: User Prompt describes the tools available to the AI
OPTION_4_ID: 669b40c2-42d0-4bf0-b36b-292e6ed69129
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: Each statement misattributes a role belonging to a different component, so None of the given options is correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Components of Context Engineering
CONCEPT: identifying_context_engineering_components
QUESTION_ID: 2e247c75-0fa3-46bc-b544-4683f8362dfc
QUESTION_KEY: ce_components_q2_match
BASE_QUESTION_KEYS: ce_components_q2
QUESTION_TEXT: Match the components in List I with their functions in List II. List I: A. Conversation History/Memory, B. Retrieved Knowledge, C. Tool Descriptions. List II: 1. Preserves earlier conversation turns, 2. Supplies facts pulled from external sources, 3. Describes the tools available to the AI
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: context_engineering_components
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bf97827e-0745-49ca-b1da-a8b16f3e0916
OPTION_1: A-1, B-2, C-3
OPTION_2_ID: bc24740f-6878-40eb-ba05-d0bcda1a97fb
OPTION_2: A-2, B-1, C-3
OPTION_3_ID: 8b73ff91-3246-4015-8d58-1fda84484735
OPTION_3: A-1, B-3, C-2
OPTION_4_ID: 3b716f87-edae-4b62-9fe3-1e79669a2639
OPTION_4: A-3, B-2, C-1
CORRECT_OPTION: OPTION_1
EXPLANATION: Conversation History/Memory preserves earlier turns, Retrieved Knowledge supplies facts from external sources, and Tool Descriptions describes available tools, matching A-1, B-2, C-3.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Context vs Prompt Engineering
CONCEPT: differentiating_context_vs_prompt_engineering
QUESTION_ID: df96047e-3b28-408a-9c5b-fb503368822f
QUESTION_KEY: ce_vs_pe_q3_v2
BASE_QUESTION_KEYS: ce_vs_pe_q3
QUESTION_TEXT: Which statement correctly contrasts the focus of prompt engineering with that of context engineering?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: context_vs_prompt_scope
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 77ac4c7a-bf94-4f32-b7d0-ca5eab402161
OPTION_1: Prompt engineering covers input wording, context engineering covers everything the model sees
OPTION_2_ID: b30dfc87-ad20-419d-ac06-bbb2356ce7d0
OPTION_2: Context engineering covers input wording, prompt engineering covers everything the model sees
OPTION_3_ID: f1eff97f-ef23-4122-af1e-eaaed346d1ac
OPTION_3: Both prompt and context engineering focus only on retrieved documents and memory
OPTION_4_ID: fbe991f4-757f-4eeb-ba0b-9902e28c3d2b
OPTION_4: Context engineering only manages tools, prompt engineering only manages system instructions
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because prompt engineering focuses on how a question is worded, while context engineering covers everything the model sees before responding, including system instructions, retrieved documents, memory, tools, and state.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Context vs Prompt Engineering
CONCEPT: differentiating_context_vs_prompt_engineering
QUESTION_ID: 127fdeb5-4f36-402c-8d48-e9d53415bd61
QUESTION_KEY: ce_vs_pe_q3_fill
BASE_QUESTION_KEYS: ce_vs_pe_q3
QUESTION_TEXT: Context engineering covers \_\_\_\_\_\_\_ the model sees before responding, while prompt engineering covers only the input wording.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: context_vs_prompt_scope
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 934325a6-14cf-4ada-92f6-0bce01236809
OPTION_1: everything
OPTION_2_ID: 94a7233d-df4d-460b-a8e9-6ac3e638695e
OPTION_2: only the retrieved documents
OPTION_3_ID: 5f0cb988-c1cd-4a97-acc5-4b696d951ff1
OPTION_3: only the system instructions
OPTION_4_ID: 77a71f31-ad7a-46b2-9564-e562f832d60d
OPTION_4: only the conversation history
CORRECT_OPTION: OPTION_1
EXPLANATION: The correct fill-in is everything, since context engineering includes prompts, system instructions, retrieved documents, memory, tools, and state as everything the model sees before responding.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Context Engineering
SUB_TOPIC: Context vs Prompt Engineering
CONCEPT: differentiating_context_vs_prompt_engineering
QUESTION_ID: 749a59a4-dcb3-444f-aab2-c4a427cbbbb3
QUESTION_KEY: ce_vs_pe_q3_tf_true
BASE_QUESTION_KEYS: ce_vs_pe_q3
QUESTION_TEXT: Context engineering includes prompts, system instructions, retrieved documents, memory, tools, and state.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: context_vs_prompt_scope
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 88576b8a-c146-4832-8e5f-9534076150e2
OPTION_1: True
OPTION_2_ID: 7143ad68-c5fc-47e9-892b-39d3da68f917
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: True is correct because context engineering's scope explicitly includes prompts, system instructions, retrieved documents, memory, tools, and state.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: EASY
-END-
TOPIC: Context Engineering
SUB_TOPIC: Context vs Prompt Engineering
CONCEPT: differentiating_context_vs_prompt_engineering
QUESTION_ID: 88f68302-346c-43e9-82ef-7cf3f1be7fe9
QUESTION_KEY: ce_vs_pe_q3_tf_false
BASE_QUESTION_KEYS: ce_vs_pe_q3
QUESTION_TEXT: Prompt engineering covers everything the model sees before responding, including memory and tools.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: context_vs_prompt_scope
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 75b1dc97-e1db-47d2-a023-47dfe405aabb
OPTION_1: True
OPTION_2_ID: 9e2b5ff3-6541-4b99-be8b-0844b8ea9991
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: False is correct because prompt engineering only covers the words, tone, and formatting of the input, while context engineering covers everything the model sees, including memory and tools.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Context Engineering
SUB_TOPIC: Context vs Prompt Engineering
CONCEPT: differentiating_context_vs_prompt_engineering
QUESTION_ID: 31dcebfd-ade8-41c0-9042-d98e1c3ab0f1
QUESTION_KEY: ce_vs_pe_q3_sb_two
BASE_QUESTION_KEYS: ce_vs_pe_q3
QUESTION_TEXT: Statement I: Prompt engineering focuses on the words, tone, and formatting of the input. Statement II: Context engineering covers everything the model sees before responding, including memory and tools. Which statement(s) are correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: context_vs_prompt_scope
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3a5a5709-422b-414c-a463-fe57ce775d42
OPTION_1: Only Statement I
OPTION_2_ID: d7b5b48d-4c30-4208-a132-511fb426ec55
OPTION_2: Only Statement II
OPTION_3_ID: acdd24cb-2dc7-4609-b059-0d4a21ac27bb
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: e1bb4918-9113-4fed-b8b7-bdfbf6bb3caa
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct because prompt engineering's scope is limited to input wording, while context engineering's scope covers everything the model sees, including memory and tools.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Context vs Prompt Engineering
CONCEPT: differentiating_context_vs_prompt_engineering
QUESTION_ID: 801276dc-d1c2-4c53-8d35-a2ceba69e9af
QUESTION_KEY: ce_vs_pe_q3_multi
BASE_QUESTION_KEYS: ce_vs_pe_q3
QUESTION_TEXT: Which of the following fall within the scope of context engineering as everything the model sees before responding?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: context_vs_prompt_scope
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 24d7b7af-26d4-435b-a8fe-eafe9f03cf68
OPTION_1: System instructions
OPTION_2_ID: c8cf9c35-1412-4808-9b7c-289f9563ea60
OPTION_2: Retrieved documents
OPTION_3_ID: c4699adf-d644-430f-a45e-47dbd3039c43
OPTION_3: Only the wording of the input
OPTION_4_ID: 65526559-5313-4488-b331-d5c058c230e5
OPTION_4: Memory and tools
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: System instructions, retrieved documents, and memory and tools are all correct because context engineering's scope includes prompts, system instructions, retrieved documents, memory, tools, and state, unlike prompt engineering which covers only input wording.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Context vs Prompt Engineering
CONCEPT: differentiating_context_vs_prompt_engineering
QUESTION_ID: 1d055208-d4ca-4d24-a8fe-2910fb9e5d43
QUESTION_KEY: ce_vs_pe_q3_all
BASE_QUESTION_KEYS: ce_vs_pe_q3
QUESTION_TEXT: Which of the following correctly describes something included in context engineering's scope?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: context_vs_prompt_scope
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 46289827-6f0e-43dc-8c6e-5e9d0f893a0c
OPTION_1: Context engineering's scope includes system instructions
OPTION_2_ID: 3ec19357-f303-43b2-8278-9bad27fb3205
OPTION_2: Context engineering's scope includes retrieved documents
OPTION_3_ID: 86b1a8be-c8a1-42ee-86bd-2cc68ec41024
OPTION_3: Context engineering's scope includes memory and tools
OPTION_4_ID: a747e401-b6fa-4570-9627-f7fda73daa2a
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct because context engineering's scope covers everything the model sees before responding, including system instructions, retrieved documents, memory, and tools.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Context vs Prompt Engineering
CONCEPT: differentiating_context_vs_prompt_engineering
QUESTION_ID: d6fe3ab8-ed6d-4dab-a820-0fae1657f5cc
QUESTION_KEY: ce_vs_pe_q3_none
BASE_QUESTION_KEYS: ce_vs_pe_q3
QUESTION_TEXT: Which of the following correctly describes something included in prompt engineering's scope?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: context_vs_prompt_scope
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f1e90ba7-e7b9-4f5f-974f-7151fad3c90e
OPTION_1: Prompt engineering's scope includes retrieved documents
OPTION_2_ID: 44754609-06fb-466f-b2f5-5e19a9bbfe25
OPTION_2: Prompt engineering's scope includes memory across conversations
OPTION_3_ID: 906623c9-55ca-490d-80d7-6860fb706d08
OPTION_3: Prompt engineering's scope includes access to external tools
OPTION_4_ID: c9704c08-7518-4a3b-86bb-5f2472895120
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options are correct because prompt engineering's scope covers only the words, tone, and formatting of the input, not retrieved documents, memory, or tools.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Context vs Prompt Engineering
CONCEPT: differentiating_context_vs_prompt_engineering
QUESTION_ID: dd204233-7e1a-4481-9c45-248008bf1c23
QUESTION_KEY: ce_vs_pe_q3_match
BASE_QUESTION_KEYS: ce_vs_pe_q3
QUESTION_TEXT: Match each engineering approach in List I with its correct scope described in List II. List I: A. Prompt Engineering, B. Context Engineering. List II: 1. Focuses only on the words, tone, and formatting of the input, 2. Covers everything the model sees before responding, including system instructions, retrieved documents, memory, tools, and state.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: context_vs_prompt_scope
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a1d7922d-0b72-4b60-b7bd-ff87e2233d4e
OPTION_1: A-1, B-2
OPTION_2_ID: c7d125e1-a302-48a8-bf33-ccb2aecc5978
OPTION_2: A-2, B-1
OPTION_3_ID: 85f99c6f-18ff-40b1-8f71-6b27037016cc
OPTION_3: A-1, B-1
OPTION_4_ID: 678deeaf-7fbf-4fe7-937d-9e8169fc5375
OPTION_4: A-2, B-2
CORRECT_OPTION: OPTION_1
EXPLANATION: A-1, B-2 is correct because prompt engineering focuses only on input wording, tone, and formatting, while context engineering covers everything the model sees, including instructions, documents, memory, tools, and state.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Context vs Prompt Engineering
CONCEPT: choosing_context_engineering_use_cases
QUESTION_ID: 4f22e2cc-4749-46af-bee1-4787aa39ff55
QUESTION_KEY: ce_use_case_q4_v2
BASE_QUESTION_KEYS: ce_use_case_q4
QUESTION_TEXT: Which application scenario requires context engineering rather than prompt engineering alone?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_context_prompt_use_cases
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 85d4da90-46ad-41e8-83a9-00dd5630961a
OPTION_1: A production application with external tools and multi-step workflows
OPTION_2_ID: 6ebe43e6-1263-416b-91af-4b49bc3d40a3
OPTION_2: A one-shot question-answering chatbot
OPTION_3_ID: a200e61e-cbe5-4f3a-8903-f6edc1d87668
OPTION_3: A quick factual query bot
OPTION_4_ID: 884829d6-f2d4-4f01-8a01-ea96b84b7a70
OPTION_4: A simple text summarization task
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because production applications with multi-step workflows and external tool access need context engineering, while the other scenarios are simple tasks suited to prompt engineering alone.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Context vs Prompt Engineering
CONCEPT: choosing_context_engineering_use_cases
QUESTION_ID: 019a4eb2-f319-46e8-a011-9330b6817564
QUESTION_KEY: ce_use_case_q4_fill
BASE_QUESTION_KEYS: ce_use_case_q4
QUESTION_TEXT: Context engineering is required for complex, multi-step \_\_\_\_\_\_\_, while prompt engineering suffices for simple one-shot tasks.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_context_prompt_use_cases
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e96ba386-3b37-466f-a544-7b3bef349da9
OPTION_1: workflows
OPTION_2_ID: 007cbaa3-7542-4460-afb5-8f92a70efb59
OPTION_2: translations
OPTION_3_ID: 997b275d-5bcd-45c7-a77b-f918873a0b4c
OPTION_3: summaries
OPTION_4_ID: 656e3064-34da-4502-b524-4ba87d33ae93
OPTION_4: factual queries
CORRECT_OPTION: OPTION_1
EXPLANATION: "Workflows" is correct because complex, multi-step workflows are listed as a situation requiring context engineering, unlike translations, summaries, or factual queries which suit prompt engineering.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Context vs Prompt Engineering
CONCEPT: choosing_context_engineering_use_cases
QUESTION_ID: 9385a8a6-a9b1-4a8a-a233-644054ee5b1d
QUESTION_KEY: ce_use_case_q4_tf_true
BASE_QUESTION_KEYS: ce_use_case_q4
QUESTION_TEXT: Context engineering is needed for AI agents that must retain memory across conversations.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_context_prompt_use_cases
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 74ef5da6-fd0b-4d92-b519-cb113aea84b0
OPTION_1: True
OPTION_2_ID: 0662b771-ee8c-4634-8b5f-ce0c74c77e7d
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: True is correct because tasks requiring memory across conversations are explicitly listed as a situation where context engineering is needed.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Context vs Prompt Engineering
CONCEPT: choosing_context_engineering_use_cases
QUESTION_ID: 3a5c8c0a-7376-4b87-b3d3-c70feb220019
QUESTION_KEY: ce_use_case_q4_tf_false
BASE_QUESTION_KEYS: ce_use_case_q4
QUESTION_TEXT: Prompt engineering alone is sufficient for building production applications that access external tools and databases.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_context_prompt_use_cases
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3bceffaf-783e-43d2-8db6-b35df5479e3b
OPTION_1: True
OPTION_2_ID: 49f45af3-756d-4521-96fe-f508fe59ef3d
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: False is correct because production applications and systems needing external tools or databases require context engineering, not prompt engineering alone.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Context vs Prompt Engineering
CONCEPT: choosing_context_engineering_use_cases
QUESTION_ID: 9da4aae5-b987-4c57-9792-af0022b31d34
QUESTION_KEY: ce_use_case_q4_sb_two
BASE_QUESTION_KEYS: ce_use_case_q4
QUESTION_TEXT: Statement I: Context engineering is necessary for systems that need to access external tools or databases. Statement II: Prompt engineering is sufficient for one-shot Q&A tasks. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_context_prompt_use_cases
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c86e8f11-6312-4376-ba55-489337de1fa1
OPTION_1: Only Statement I
OPTION_2_ID: b8e2acf2-44e2-4793-a2b8-d72722f53302
OPTION_2: Only Statement II
OPTION_3_ID: f813ed94-2e7e-41a2-881c-f9f81096cdd6
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 59550f77-c760-4a8c-823e-04278e0ef8f0
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct because external tool or database access requires context engineering, and one-shot Q&A tasks are handled well by prompt engineering alone.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Context vs Prompt Engineering
CONCEPT: choosing_context_engineering_use_cases
QUESTION_ID: 3656c8df-8b1d-45af-ac66-4b3c952d7f9e
QUESTION_KEY: ce_use_case_q4_multi
BASE_QUESTION_KEYS: ce_use_case_q4
QUESTION_TEXT: Select the scenarios that require context engineering rather than prompt engineering alone.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_context_prompt_use_cases
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a9835d9d-0c50-41c2-bf27-1d828c3658e2
OPTION_1: Building AI agents or applications
OPTION_2_ID: 152c8813-956b-4744-9f22-bf5a1965a579
OPTION_2: Tasks requiring memory across conversations
OPTION_3_ID: f3e7986a-5c57-4f8d-af67-5626c8a41448
OPTION_3: Simple chatbot conversations
OPTION_4_ID: 8994be68-3458-4130-8009-84d15984d3ff
OPTION_4: Text summarization or translation
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: Options 1 and 2 are correct because building AI agents and tasks needing memory across conversations require context engineering, while simple chatbots and summarization/translation are handled by prompt engineering.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Context vs Prompt Engineering
CONCEPT: choosing_context_engineering_use_cases
QUESTION_ID: dc364656-202b-498a-bbc6-bcbace862c75
QUESTION_KEY: ce_use_case_q4_all
BASE_QUESTION_KEYS: ce_use_case_q4
QUESTION_TEXT: Which of the following are situations where context engineering is necessary rather than prompt engineering alone?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_context_prompt_use_cases
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 49dfe99e-1b47-4624-8d11-d5f7cea5ca2b
OPTION_1: Building AI agents or applications
OPTION_2_ID: 3b90ab17-e4cf-41ec-a295-a2e1843eff16
OPTION_2: Tasks requiring memory across conversations
OPTION_3_ID: e09b9fd7-7187-4c55-8f0c-f30d4f0b69f8
OPTION_3: Systems that need external tools or databases
OPTION_4_ID: 1c764494-2313-40e2-a09d-36059d7526c6
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options is correct because building agents, tasks needing memory, and systems needing external tools or databases are all listed situations requiring context engineering.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Context vs Prompt Engineering
CONCEPT: choosing_context_engineering_use_cases
QUESTION_ID: 6050f644-f277-45b0-a3fa-1797269ffe83
QUESTION_KEY: ce_use_case_q4_none
BASE_QUESTION_KEYS: ce_use_case_q4
QUESTION_TEXT: Which of the following requires context engineering rather than prompt engineering alone?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_context_prompt_use_cases
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e95d3587-5ecb-4701-95bd-179b68519dbe
OPTION_1: Simple chatbot conversations
OPTION_2_ID: 807b3e03-3934-41b1-9b3e-beb7d0679a9f
OPTION_2: One-shot Q&A tasks
OPTION_3_ID: 6af3dab0-08b4-4f52-b27b-a966a45ffb4a
OPTION_3: Text summarization or translation
OPTION_4_ID: 019d49f6-ebdb-4fa8-b439-c918bb7a21ae
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because simple chatbot conversations, one-shot Q&A, and summarization or translation are all listed as suited to prompt engineering, not context engineering.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Context vs Prompt Engineering
CONCEPT: choosing_context_engineering_use_cases
QUESTION_ID: b5dbc724-8266-4ebd-9d5b-76592703bb8f
QUESTION_KEY: ce_use_case_q4_match
BASE_QUESTION_KEYS: ce_use_case_q4
QUESTION_TEXT: Match each scenario in List I with the approach in List II that suits it. List I: A. Building an AI agent with memory and external tool access, B. Translating a short paragraph into another language, C. Complex, multi-step production workflow, D. One-shot factual question answering. List II: 1. Context Engineering, 2. Prompt Engineering
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_context_prompt_use_cases
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: dfe08b5e-c207-48aa-b4cb-7ae37f6863a0
OPTION_1: A-1, B-2, C-1, D-2
OPTION_2_ID: 7ce351fa-6e5c-428e-ad0f-3f62f444d724
OPTION_2: A-2, B-1, C-2, D-1
OPTION_3_ID: c247bd99-33a2-4bea-8373-114327228a00
OPTION_3: A-1, B-1, C-2, D-2
OPTION_4_ID: 4d464804-2d8e-4d4b-bf5a-3719b44366d1
OPTION_4: A-2, B-2, C-1, D-1
CORRECT_OPTION: OPTION_1
EXPLANATION: A-1, B-2, C-1, D-2 is correct because agents with memory and tool access and multi-step production workflows need context engineering, while translation and one-shot factual answers suit prompt engineering.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Context Engineering
SUB_TOPIC: Enhanced System Instructions
CONCEPT: applying_enhanced_system_instructions
QUESTION_ID: 8ec27479-6846-47de-9256-efd2d172ae59
QUESTION_KEY: ce_enhanced_sysinstr_q5_v2
BASE_QUESTION_KEYS: ce_enhanced_sysinstr_q5
QUESTION_TEXT: Which enhanced system instruction component lets the assistant tailor exam-prep advice using syllabus weightage?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_enhanced_system_instructions
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 258dc4b4-03d1-4030-b5d9-2881a869805f
OPTION_1: Syllabus with weightage embedded in the system instructions
OPTION_2_ID: 9c9e4525-aec2-4275-88cd-0adac6cf4bfe
OPTION_2: The wording style used in the student's question
OPTION_3_ID: d9ed81f7-bf04-4412-8163-e3b5a2e391fa
OPTION_3: Generic study tips unrelated to the syllabus
OPTION_4_ID: 3f54a20e-35a4-4aaf-83ba-e61e3e249bfe
OPTION_4: The chat interface's font settings
CORRECT_OPTION: OPTION_1
EXPLANATION: The system instructions embed the syllabus with weightage, so the assistant can prioritize exam prep advice using that specific detail rather than generic tips
BLOOM_LEVEL: APPLY
TOUGHNESS: HARD
-END-
TOPIC: Context Engineering
SUB_TOPIC: Enhanced System Instructions
CONCEPT: applying_enhanced_system_instructions
QUESTION_ID: 346ea1d9-3029-458b-b57f-685b78b7a7a2
QUESTION_KEY: ce_enhanced_sysinstr_q5_fill
BASE_QUESTION_KEYS: ce_enhanced_sysinstr_q5
QUESTION_TEXT: Embedding a student's exam schedule, grades, and syllabus weightage directly in the system instructions lets the assistant give \_\_\_\_\_\_\_ responses instead of generic ones.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_enhanced_system_instructions
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f8e69837-6e4a-4267-be2d-72f7643bda52
OPTION_1: grounded and personalized
OPTION_2_ID: c0742150-17bc-4642-99c2-b362c6040023
OPTION_2: randomly generated
OPTION_3_ID: 49600fa5-3f63-40f0-8a29-739eafc26c90
OPTION_3: purely theoretical
OPTION_4_ID: a019da01-b81e-45a2-899d-faf88f6853ad
OPTION_4: identical for every student
CORRECT_OPTION: OPTION_1
EXPLANATION: Embedding the student's academic details lets the assistant produce grounded and personalized responses instead of generic advice
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: HARD
-END-
TOPIC: Context Engineering
SUB_TOPIC: Enhanced System Instructions
CONCEPT: applying_enhanced_system_instructions
QUESTION_ID: 2e164b24-4822-4c69-b053-9207aab1eeac
QUESTION_KEY: ce_enhanced_sysinstr_q5_tf_true
BASE_QUESTION_KEYS: ce_enhanced_sysinstr_q5
QUESTION_TEXT: Enhanced system instructions can include a student's exam schedule, course materials, grades, and syllabus weightage.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_enhanced_system_instructions
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2a12126d-199b-4f31-a2d7-b58514bf90e3
OPTION_1: True
OPTION_2_ID: fd4fc7d9-dc20-47d5-b1a7-60c87f236ab4
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: The example system instructions explicitly state access to the student's exam schedule, course materials, grades, and syllabus weightage, making this statement true
BLOOM_LEVEL: REMEMBER
TOUGHNESS: HARD
-END-
TOPIC: Context Engineering
SUB_TOPIC: Enhanced System Instructions
CONCEPT: applying_enhanced_system_instructions
QUESTION_ID: cc2ac08d-0396-4a5c-8993-354c0ecc7f92
QUESTION_KEY: ce_enhanced_sysinstr_q5_tf_false
BASE_QUESTION_KEYS: ce_enhanced_sysinstr_q5
QUESTION_TEXT: Embedding academic details in system instructions removes the need for retrieved knowledge or memory components in context engineering.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_enhanced_system_instructions
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ec0f9fa2-fc43-417a-9f17-360472d959a3
OPTION_1: True
OPTION_2_ID: e3064e3f-a56a-4184-af4a-ae098ce3d28a
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: System instructions are only one component of context engineering alongside retrieved knowledge and memory, so embedding details in them does not remove the need for those other components, making this statement false
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: HARD
-END-
TOPIC: Context Engineering
SUB_TOPIC: Enhanced System Instructions
CONCEPT: applying_enhanced_system_instructions
QUESTION_ID: 71549ecd-a569-4db0-8be3-1a9a199763a3
QUESTION_KEY: ce_enhanced_sysinstr_q5_sb_two
BASE_QUESTION_KEYS: ce_enhanced_sysinstr_q5
QUESTION_TEXT: Statement I: Embedding a student's academic details in system instructions lets the assistant give grounded, personalized responses instead of generic advice. Statement II: The example system instructions require uploading only the syllabus and nothing else.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_enhanced_system_instructions
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 375da759-1dbf-4ab2-ab9b-f45b99996240
OPTION_1: Only Statement I
OPTION_2_ID: 2f4cd743-687f-410a-a59a-a069e1cfa45c
OPTION_2: Only Statement II
OPTION_3_ID: 89746a29-cd0c-4d1c-8f85-a0daafde1d15
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 279ddfe7-f752-4b9c-b60f-f6ca64997dca
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Statement I is correct because embedding academic details grounds the assistant's response, while Statement II is false since uploads also include the timetable, course materials, and grades, not just the syllabus
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: HARD
-END-
TOPIC: Context Engineering
SUB_TOPIC: Enhanced System Instructions
CONCEPT: applying_enhanced_system_instructions
QUESTION_ID: 3572db17-1125-46b1-bee7-0312ce1fe66d
QUESTION_KEY: ce_enhanced_sysinstr_q5_multi
BASE_QUESTION_KEYS: ce_enhanced_sysinstr_q5
QUESTION_TEXT: Which of these are explicitly listed as information the assistant has access to in the enhanced system instructions?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_enhanced_system_instructions
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 47154587-f699-4b19-867c-789cbf534bec
OPTION_1: Current semester subjects and exam schedule
OPTION_2_ID: 565f2b90-5157-4f89-8079-041970c9c083
OPTION_2: Current course materials
OPTION_3_ID: bb9cdf31-b55e-428d-abab-30bd0f88ffdf
OPTION_3: Grades and assignment feedback
OPTION_4_ID: 8e7997bf-4c2f-4de5-a04e-c536353c6649
OPTION_4: Available AI agent tool descriptions
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: The system instructions state access to current semester subjects and exam schedule, current course materials, and grades and assignment feedback, but not tool descriptions
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: HARD
-END-
TOPIC: Context Engineering
SUB_TOPIC: Enhanced System Instructions
CONCEPT: applying_enhanced_system_instructions
QUESTION_ID: 68a3f62b-93ce-4f4f-a2a7-32211d5c0521
QUESTION_KEY: ce_enhanced_sysinstr_q5_none
BASE_QUESTION_KEYS: ce_enhanced_sysinstr_q5
QUESTION_TEXT: What is the main benefit of embedding a student's exam schedule, course materials, grades, and syllabus weightage directly in the system instructions?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_enhanced_system_instructions
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b657a4ea-990f-4f4c-aaf6-2b95017eafec
OPTION_1: It removes the need for the student to type any question into the chat
OPTION_2_ID: 38e1be2f-2880-45c3-8132-9a25f343713e
OPTION_2: It replaces the need for conversation history or memory in future turns
OPTION_3_ID: 4df11f13-7bcb-405d-a373-dcb0c1d9fa50
OPTION_3: It reduces the total number of components needed for context engineering
OPTION_4_ID: 40e11bb4-3b1f-40a1-9e29-9d29a156c882
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: The actual benefit is that the assistant gives responses grounded in the student's real academic context, which none of the listed options describes
BLOOM_LEVEL: APPLY
TOUGHNESS: HARD
-END-
TOPIC: Context Engineering
SUB_TOPIC: Enhanced System Instructions
CONCEPT: applying_enhanced_system_instructions
QUESTION_ID: 571a8928-1736-4e1b-ae61-6a5cf5d9d6f8
QUESTION_KEY: ce_enhanced_sysinstr_q5_match
BASE_QUESTION_KEYS: ce_enhanced_sysinstr_q5
QUESTION_TEXT: Match the uploaded item in List I with its corresponding category stated in the enhanced system instructions in List II. List I: A. Semester timetable and exam schedule, B. Previous assignment grades and feedback, C. Syllabus and weightage details. List II: 1. Student's current semester subjects and exam schedule, 2. Grades and assignment feedback, 3. Syllabus with weightage
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_enhanced_system_instructions
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5dc50e95-9101-403d-870a-675946fee344
OPTION_1: A-1, B-2, C-3
OPTION_2_ID: 4f464867-4a31-49ae-ae85-647afbb7b5be
OPTION_2: A-2, B-1, C-3
OPTION_3_ID: b428f6ff-7efe-4900-af10-af9d700e4de5
OPTION_3: A-3, B-2, C-1
OPTION_4_ID: 311ee260-2361-4671-a237-08ba2b8f04dd
OPTION_4: A-1, B-3, C-2
CORRECT_OPTION: OPTION_1
EXPLANATION: The timetable and exam schedule map to subjects and exam schedule, previous grades and feedback map to grades and assignment feedback, and syllabus details map to syllabus with weightage, so A-1, B-2, C-3 is correct
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: HARD
-END-
