TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Short-Term vs Long-Term Memory
CONCEPT: distinguishing_short_vs_long_term_memory
QUESTION_ID: 84c4953b-e8c8-406b-8219-60886dcb573c
QUESTION_KEY: mem_agent_q1_short_vs_long_term
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: An agent uses the result of a tool call it made earlier in the same ongoing conversation to answer a follow-up question. Which type of memory does this rely on?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_short_term_memory_use
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cf729986-9de9-4b4a-babf-f6763a9c5133
OPTION_1: Long-term memory, since it stores learned behaviors across sessions
OPTION_2_ID: 2f059374-1760-42f2-906f-bf333ca03e14
OPTION_2: Short-term memory, since it tracks context within a session
OPTION_3_ID: 01af88b7-ac8a-4bc9-80fa-8fcc588bdb06
OPTION_3: Episodic memory, since it retains user preferences over time
OPTION_4_ID: 029c0c8c-e87f-4ecd-b9e5-ebe7e5823155
OPTION_4: Semantic memory, since it stores interaction data permanently
CORRECT_OPTION: OPTION_2
EXPLANATION: Short-term memory is correct because it covers recent messages, results from tool calls, and task context relevant to the current conversation, whereas long-term memory retains information such as user preferences and learned behaviors across separate sessions.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Types of Long-Term Memory
CONCEPT: types_of_long_term_memory
QUESTION_ID: 1d7388a0-1b76-4753-85db-e57f6ad7a5e5
QUESTION_KEY: mem_agent_q2_types_of_long_term_memory
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: An agent recalls a specific past conversation, automatically applies a learned skill, and retrieves a general fact about the user. Which three types of long-term memory correspond to these three actions, in that order?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: map_long_term_memory_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bc83ff48-9e2c-458c-87f4-f7524efeab3a
OPTION_1: Episodic memory, procedural memory, and semantic memory
OPTION_2_ID: c4db2759-9d33-43c2-885a-ca9c69b7a554
OPTION_2: Semantic memory, procedural memory, and episodic memory
OPTION_3_ID: c391d4de-b489-4ca8-852d-38ae2bfa67fd
OPTION_3: Procedural memory, episodic memory, and semantic memory
OPTION_4_ID: 4e33379e-0aa0-482f-8977-e721a85d0863
OPTION_4: Episodic memory, semantic memory, and procedural memory
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because episodic memory corresponds to recalling a specific past conversation, procedural memory corresponds to automatically applying a learned skill, and semantic memory corresponds to retrieving a general fact, matching the three subtypes of long-term memory in the correct order.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Why Agents Forget
CONCEPT: understanding_why_agents_forget
QUESTION_ID: 2ca12ca6-49d0-4cb6-a118-b5599d39bc84
QUESTION_KEY: mem_agent_q3_why_agents_forget
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why does the SkillMap Agent fail to recall a job listing it showed just one turn earlier in the same conversation?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_agent_invoke_statelessness
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 157357a7-cd5c-46f3-8558-c9327ee901ae
OPTION_1: Each `agent.invoke()` call runs independently as a new session
OPTION_2_ID: fbd13de7-9674-4928-b138-8eac89f1b0b5
OPTION_2: The agent's long-term memory was never populated with job data
OPTION_3_ID: f316fc8f-8acb-44d7-bf75-c20881a0477c
OPTION_3: The agent's short-term memory discarded the earlier response
OPTION_4_ID: 58ff0c18-2a9a-4d66-9b98-215de85e3ea4
OPTION_4: The agent lacks access to an external memory service like Zep
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because each `agent.invoke()` call is completely independent by default, so there is no connection between calls, and every call behaves as a brand-new session with no memory of previous conversation turns.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Persistence Options for Agent Memory
CONCEPT: need_for_persistence_options
QUESTION_ID: 9e9132ff-f7e1-4b55-9e1f-e5e93287f3d9
QUESTION_KEY: mem_agent_q4_persistence_options
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which persistence option keeps conversation state within the same framework that already handles agent orchestration, without adding a separate vector database or external memory service?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_langgraph_persistence_option
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ec6e2083-b7e1-4172-84e6-9d16ef4bc235
OPTION_1: Custom Vector Database Integration for storing conversations
OPTION_2_ID: 0201f8b0-5923-46a6-802a-ba8db003329a
OPTION_2: External Memory Services such as Mem0.ai or Zep
OPTION_3_ID: 6736437f-2298-4e4c-aeb7-cca1168e69c6
OPTION_3: LangGraph Built-in Persistence using Checkpointers
OPTION_4_ID: 25b24bb6-4273-41bd-a960-6b651714dc07
OPTION_4: LangChain's RunnableWithMessageHistory utility
CORRECT_OPTION: OPTION_3
EXPLANATION: LangGraph Built-in Persistence using Checkpointers is correct because it provides persistence directly within the same orchestration framework that manages state and memory, unlike a custom vector database or an external service, which both require separate integration.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Short-Term vs Long-Term Memory
CONCEPT: distinguishing_short_vs_long_term_memory
QUESTION_ID: aad238ac-e592-4876-a78f-23f148a1c200
QUESTION_KEY: mem_agent_q1_short_vs_long_term_v2
BASE_QUESTION_KEYS: mem_agent_q1_short_vs_long_term
QUESTION_TEXT: An agent recalls a user's saved preferences from a conversation held several sessions ago. Which type of memory does this rely on?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_short_term_memory_use
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 502bdec3-2ee2-4c41-a8f3-740dd9e51f64
OPTION_1: Short-term memory, since it tracks context within a session
OPTION_2_ID: ffbbe567-0aa1-4ce0-9cc3-d1ff8b98f5a4
OPTION_2: Long-term memory, since it retains information across sessions
OPTION_3_ID: 37b89cc9-a109-4516-92aa-44c02128aba6
OPTION_3: Episodic memory, since it stores results from tool calls
OPTION_4_ID: a6df33c8-e373-4015-a03e-6807e8de4af2
OPTION_4: Semantic memory, since it tracks the current conversation
CORRECT_OPTION: OPTION_2
EXPLANATION: Long-term memory is correct because it retains information such as user preferences across multiple sessions, unlike short-term memory which only covers the current session.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Short-Term vs Long-Term Memory
CONCEPT: distinguishing_short_vs_long_term_memory
QUESTION_ID: fde690ed-cb7f-4b06-a277-f6d1e68bb058
QUESTION_KEY: mem_agent_q1_short_vs_long_term_fill
BASE_QUESTION_KEYS: mem_agent_q1_short_vs_long_term
QUESTION_TEXT: \_\_\_\_\_\_\_ memory refers to the model's ability to remember information relevant to the current conversation or session.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_short_term_memory_use
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7a4f6062-b787-4966-91f9-0ec65f3d9202
OPTION_1: Short-term
OPTION_2_ID: 84702361-e471-47e2-a3bf-d795b787d309
OPTION_2: Long-term
OPTION_3_ID: 82bf41b5-49c7-461d-bd3b-de409c458a64
OPTION_3: Episodic
OPTION_4_ID: 75f32a19-1936-4389-bb8f-02fc9fcda251
OPTION_4: Procedural
CORRECT_OPTION: OPTION_1
EXPLANATION: Short-term is correct because short-term memory refers to remembering information relevant to the current conversation or session, unlike long-term memory which spans multiple sessions.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Short-Term vs Long-Term Memory
CONCEPT: distinguishing_short_vs_long_term_memory
QUESTION_ID: 86932fb6-b4b9-4285-8c99-2e3cb9d5275c
QUESTION_KEY: mem_agent_q1_short_vs_long_term_tf_true
BASE_QUESTION_KEYS: mem_agent_q1_short_vs_long_term
QUESTION_TEXT: Short-term memory includes recent messages, results from tool calls, and task context.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_short_term_memory_use
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 39094b3a-ebfd-4ea3-aeb3-bc176982473a
OPTION_1: True
OPTION_2_ID: 0b6e5ba5-0ec9-4a93-99bd-132ebaec8987
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This is true because short-term memory covers recent messages, results from tool calls, and task context relevant to the current conversation.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Short-Term vs Long-Term Memory
CONCEPT: distinguishing_short_vs_long_term_memory
QUESTION_ID: ed24995e-080e-434d-acd6-7f600e9f96e5
QUESTION_KEY: mem_agent_q1_short_vs_long_term_tf_false
BASE_QUESTION_KEYS: mem_agent_q1_short_vs_long_term
QUESTION_TEXT: Long-term memory only stores information within the current conversation session.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_short_term_memory_use
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5b4a3d0c-31cb-46e7-9941-206ae593deef
OPTION_1: True
OPTION_2_ID: fca575ac-3852-40f5-ba35-83bc7251e3f4
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This is false because long-term memory retains information such as user preferences and learned behaviors across multiple sessions, not just within a single session.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Short-Term vs Long-Term Memory
CONCEPT: distinguishing_short_vs_long_term_memory
QUESTION_ID: d56e3e69-d9ff-40d8-a666-d2fa2206838e
QUESTION_KEY: mem_agent_q1_short_vs_long_term_sb_two
BASE_QUESTION_KEYS: mem_agent_q1_short_vs_long_term
QUESTION_TEXT: Statement I: Short-term memory tracks multi-turn conversations within a session. Statement II: Long-term memory stores user-specific data across conversations.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_short_term_memory_use
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f9d7a7cc-cb25-4c3d-b53a-cd626d6195ca
OPTION_1: Only Statement I
OPTION_2_ID: ba4935f6-757b-419d-af5f-c50527fd70d9
OPTION_2: Only Statement II
OPTION_3_ID: 7f266e20-bc0b-426b-b2a5-9b0f189b09a8
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: c1c9516d-4a12-4d2b-9935-f11f58b89bd2
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct because short-term memory enables tracking multi-turn conversations within a session, while long-term memory stores user-specific or application-specific data across conversations.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Short-Term vs Long-Term Memory
CONCEPT: distinguishing_short_vs_long_term_memory
QUESTION_ID: 6ad33d5c-4fb5-474c-bc82-7dd077bbcd24
QUESTION_KEY: mem_agent_q1_short_vs_long_term_multi
BASE_QUESTION_KEYS: mem_agent_q1_short_vs_long_term
QUESTION_TEXT: Which of the following are covered by short-term memory?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_short_term_memory_use
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cd5aa37e-2f01-4494-9851-bc420743c692
OPTION_1: Recent messages
OPTION_2_ID: 873ad9f4-f0fd-4518-a35b-2ce9c1092a12
OPTION_2: Results from tool calls
OPTION_3_ID: b8ac0d1c-7515-408b-b93c-fa9d7603d815
OPTION_3: Task context
OPTION_4_ID: 5efb3bb5-2595-469e-b80c-7bbef36215bd
OPTION_4: User preferences
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Recent messages, results from tool calls, and task context are correct because short-term memory covers information relevant to the current conversation, while user preferences belong to long-term memory.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Short-Term vs Long-Term Memory
CONCEPT: distinguishing_short_vs_long_term_memory
QUESTION_ID: 90b960c0-78f3-4927-8e8e-86ed9530d78f
QUESTION_KEY: mem_agent_q1_short_vs_long_term_all
BASE_QUESTION_KEYS: mem_agent_q1_short_vs_long_term
QUESTION_TEXT: Which of the following are part of short-term memory in an agent?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_short_term_memory_use
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a16fe681-7a7a-480e-aa98-8cdad112dd00
OPTION_1: Recent messages
OPTION_2_ID: 176dd35f-35a2-415b-90c2-0e9c0a75c900
OPTION_2: Results from tool calls
OPTION_3_ID: 2a25f264-c3e6-4186-a389-08c457d2efa9
OPTION_3: Task context
OPTION_4_ID: ae3bbe9c-8b38-46c6-88db-572462b8e849
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options is correct because short-term memory covers recent messages, results from tool calls, and task context relevant to the current conversation.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Short-Term vs Long-Term Memory
CONCEPT: distinguishing_short_vs_long_term_memory
QUESTION_ID: 19ff54cb-9164-4003-8e16-9970b8d132fa
QUESTION_KEY: mem_agent_q1_short_vs_long_term_none
BASE_QUESTION_KEYS: mem_agent_q1_short_vs_long_term
QUESTION_TEXT: Which of the following correctly describes short-term memory?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_short_term_memory_use
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2921d226-cc95-45f7-8c98-a86b1fa0f26c
OPTION_1: It stores user preferences across sessions
OPTION_2_ID: dad49ca6-8065-460e-9504-0cddea0c8704
OPTION_2: It retains learned behaviors permanently
OPTION_3_ID: 974781a6-7704-41cc-b9cc-0fbb852cb45e
OPTION_3: It stores interaction data across multiple sessions
OPTION_4_ID: 64e1ad36-1972-4b0e-9954-8d6a3fa9f649
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because user preferences, learned behaviors, and interaction data across sessions all belong to long-term memory, not short-term memory.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Short-Term vs Long-Term Memory
CONCEPT: distinguishing_short_vs_long_term_memory
QUESTION_ID: 864a2168-f304-4148-92af-4621d079abf0
QUESTION_KEY: mem_agent_q1_short_vs_long_term_match
BASE_QUESTION_KEYS: mem_agent_q1_short_vs_long_term
QUESTION_TEXT: Match the memory type in List I with its correct description in List II.\n\nList I\nA. Short-Term Memory\nB. Long-Term Memory\nC. Episodic Memory\n\nList II\n1. Tracks recent messages and tool call results within a session\n2. Retains user preferences and learned behaviors across sessions\n3. A type of long-term memory listed alongside procedural and semantic memory
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_short_term_memory_use
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 25477fb8-13ac-42b5-8575-10d00b4c82ae
OPTION_1: A-1, B-2, C-3
OPTION_2_ID: ed589e05-54ba-4495-a3d7-adaa046ae885
OPTION_2: A-2, B-1, C-3
OPTION_3_ID: 985808d5-a728-4287-b224-08c029dc871b
OPTION_3: A-1, B-3, C-2
OPTION_4_ID: 3980c49d-9aa8-4101-855b-2bf86783e75a
OPTION_4: A-3, B-2, C-1
CORRECT_OPTION: OPTION_1
EXPLANATION: A-1, B-2, C-3 is correct because short-term memory tracks recent messages and tool call results, long-term memory retains preferences and learned behaviors across sessions, and episodic memory is one of the three types of long-term memory.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Types of Long-Term Memory
CONCEPT: types_of_long_term_memory
QUESTION_ID: b5220d29-7aa5-4e67-952f-64413f22f8ca
QUESTION_KEY: mem_agent_q2_types_of_long_term_memory_v2
BASE_QUESTION_KEYS: mem_agent_q2_types_of_long_term_memory
QUESTION_TEXT: Which type of long-term memory lets an agent automatically apply a skill it has learned, without recalling a specific event?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: map_long_term_memory_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 053834a1-068f-4b37-b682-10705c23bcf2
OPTION_1: Procedural memory
OPTION_2_ID: 4fc53bc0-551a-4b50-935d-912bc6a63cc2
OPTION_2: Episodic memory
OPTION_3_ID: 73506f98-b00e-4a96-a343-ab0230b03b79
OPTION_3: Semantic memory
OPTION_4_ID: e9c1bee2-41a0-4d85-96a5-1feb5cdd60cc
OPTION_4: Short-term memory
CORRECT_OPTION: OPTION_1
EXPLANATION: Procedural memory is correct because it stores learned behaviors and skills that get applied automatically, unlike episodic memory (specific past events), semantic memory (general facts), or short-term memory (current session only).
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Types of Long-Term Memory
CONCEPT: types_of_long_term_memory
QUESTION_ID: d8a6cfa7-d17a-4d38-a2f9-14df8de513e3
QUESTION_KEY: mem_agent_q2_types_of_long_term_memory_fill
BASE_QUESTION_KEYS: mem_agent_q2_types_of_long_term_memory
QUESTION_TEXT: Long-term memory can further be divided into episodic memory, \_\_\_\_\_\_\_, and semantic memory.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: map_long_term_memory_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0608534b-022f-4499-b6a5-1157e05d5c3a
OPTION_1: Procedural memory
OPTION_2_ID: e29c0a2a-eb86-4f15-90ab-483b78095b92
OPTION_2: Short-term memory
OPTION_3_ID: 5020cb37-0f3c-4c1e-ae10-f36b84cb86ae
OPTION_3: Working memory
OPTION_4_ID: de2c7edc-630d-4bec-a0f5-83b50386d10f
OPTION_4: Contextual memory
CORRECT_OPTION: OPTION_1
EXPLANATION: Procedural memory is correct because long-term memory is divided into episodic, procedural, and semantic memory as its three subtypes.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Types of Long-Term Memory
CONCEPT: types_of_long_term_memory
QUESTION_ID: 9a2de27c-d0d9-46c4-8b31-97dd90fa708e
QUESTION_KEY: mem_agent_q2_types_of_long_term_memory_tf_true
BASE_QUESTION_KEYS: mem_agent_q2_types_of_long_term_memory
QUESTION_TEXT: Long-term memory is further divided into episodic memory, procedural memory, and semantic memory.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: map_long_term_memory_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 90c85c6c-b4eb-4664-ab02-d110c6a86f44
OPTION_1: True
OPTION_2_ID: 36e90e0d-1e12-459d-8092-b782a4fc9df8
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: True is correct because episodic memory, procedural memory, and semantic memory are the three subtypes of long-term memory.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Types of Long-Term Memory
CONCEPT: types_of_long_term_memory
QUESTION_ID: da098162-22fc-4e20-9b71-f34d29e1ef5d
QUESTION_KEY: mem_agent_q2_types_of_long_term_memory_tf_false
BASE_QUESTION_KEYS: mem_agent_q2_types_of_long_term_memory
QUESTION_TEXT: Short-term memory is divided into episodic memory, procedural memory, and semantic memory.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: map_long_term_memory_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 88e6aea2-efec-418c-a54d-636e3ca36d3f
OPTION_1: True
OPTION_2_ID: 4380ffe2-f4e5-4467-b020-89e205b6d206
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: False is correct because episodic, procedural, and semantic memory are subtypes of long-term memory, not short-term memory.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Types of Long-Term Memory
CONCEPT: types_of_long_term_memory
QUESTION_ID: 119c5891-1e80-43ef-a942-f00a0b1e67d8
QUESTION_KEY: mem_agent_q2_types_of_long_term_memory_sb_two
BASE_QUESTION_KEYS: mem_agent_q2_types_of_long_term_memory
QUESTION_TEXT: Statement I: Episodic memory is a type of long-term memory that retains specific past experiences. Statement II: Procedural memory is a type of short-term memory that stores recent messages.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: map_long_term_memory_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a75a79f9-8fb1-4d43-9cf8-387c087f6252
OPTION_1: Only Statement I is correct
OPTION_2_ID: 7b6da4ea-3bb8-4a3d-b350-406d9a5ada34
OPTION_2: Only Statement II is correct
OPTION_3_ID: 2518d1bf-ecba-439d-a1cd-b091955e5520
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: 82eec7d9-f875-4f8e-b144-f381fcc74e68
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because episodic memory is indeed a long-term memory type for past experiences, while procedural memory is a long-term memory type, not a short-term one, making Statement II false.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Types of Long-Term Memory
CONCEPT: types_of_long_term_memory
QUESTION_ID: 0565e6ff-912d-4624-aa9c-6b4b000c26b9
QUESTION_KEY: mem_agent_q2_types_of_long_term_memory_multi
BASE_QUESTION_KEYS: mem_agent_q2_types_of_long_term_memory
QUESTION_TEXT: Which of the following are types of long-term memory?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: map_long_term_memory_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 82a63a10-9b3a-4aaf-b135-fef2ccb7ddc8
OPTION_1: Episodic memory
OPTION_2_ID: ef5e05a6-99ca-4df8-b135-778c0acb7ae7
OPTION_2: Procedural memory
OPTION_3_ID: d737bbe9-44d5-47a4-ac67-de1a91f8f313
OPTION_3: Semantic memory
OPTION_4_ID: 1cb8c155-5919-42cc-957e-c7f5b6ecd843
OPTION_4: Short-term memory
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Episodic memory, procedural memory, and semantic memory are correct because long-term memory is divided into exactly these three subtypes, while short-term memory is a separate memory category.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Types of Long-Term Memory
CONCEPT: types_of_long_term_memory
QUESTION_ID: 5cb1137a-7dfb-4374-9314-2dfddf1b4270
QUESTION_KEY: mem_agent_q2_types_of_long_term_memory_all
BASE_QUESTION_KEYS: mem_agent_q2_types_of_long_term_memory
QUESTION_TEXT: Which of the following are examples of long-term memory subtypes?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: map_long_term_memory_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5929a95a-7ceb-4b4f-94c5-593efec155b8
OPTION_1: Episodic memory
OPTION_2_ID: 13c22263-ccb5-49ae-94ec-7489b68b62fe
OPTION_2: Procedural memory
OPTION_3_ID: ceebd90f-da7f-4e53-9152-09f0b82074c0
OPTION_3: Semantic memory
OPTION_4_ID: f6275304-217e-43ea-be2f-36b14bfdee72
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options is correct because episodic memory, procedural memory, and semantic memory are all valid subtypes of long-term memory.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Types of Long-Term Memory
CONCEPT: types_of_long_term_memory
QUESTION_ID: 6c15bfac-0692-4680-845c-435e762044da
QUESTION_KEY: mem_agent_q2_types_of_long_term_memory_none
BASE_QUESTION_KEYS: mem_agent_q2_types_of_long_term_memory
QUESTION_TEXT: Which of the following is a type of long-term memory?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: map_long_term_memory_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3d0c2777-0fb7-4dbe-85ae-8ac9dc9488cc
OPTION_1: Contextual memory
OPTION_2_ID: 47d86741-d097-4f9b-8569-4296993148e3
OPTION_2: Working memory
OPTION_3_ID: ce802cbf-f4cb-448d-83c5-1ca118e66e1d
OPTION_3: Sensory memory
OPTION_4_ID: 8aaff3ce-7665-4b6f-831d-075d6247ff97
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because the recognized subtypes of long-term memory are episodic, procedural, and semantic memory, not contextual, working, or sensory memory.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Types of Long-Term Memory
CONCEPT: types_of_long_term_memory
QUESTION_ID: dd36e664-daaf-4665-8f07-59cf5b4a0f9f
QUESTION_KEY: mem_agent_q2_types_of_long_term_memory_match
BASE_QUESTION_KEYS: mem_agent_q2_types_of_long_term_memory
QUESTION_TEXT: Match the type of long-term memory in List I with its description in List II.
List I
A. Episodic memory
B. Procedural memory
C. Semantic memory
List II
1. Recalls a specific past experience
2. Applies a learned skill automatically
3. Retrieves a general fact
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: map_long_term_memory_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 066fe4c4-8879-4ea3-b4b0-0dee562385fb
OPTION_1: A-1, B-2, C-3
OPTION_2_ID: bebe1a52-56ae-4638-8a72-64e4ce5fb98b
OPTION_2: A-2, B-1, C-3
OPTION_3_ID: a6c2c555-32c0-4999-a462-4b6a5396965d
OPTION_3: A-3, B-2, C-1
OPTION_4_ID: 1832e907-4f1b-4c95-9acd-21058a410f22
OPTION_4: A-1, B-3, C-2
CORRECT_OPTION: OPTION_1
EXPLANATION: A-1, B-2, C-3 is correct because episodic memory recalls specific past experiences, procedural memory applies learned skills automatically, and semantic memory retrieves general facts.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Why Agents Forget
CONCEPT: understanding_why_agents_forget
QUESTION_ID: a52aee35-83d3-4242-93d1-789cee9faded
QUESTION_KEY: mem_agent_q3_why_agents_forget_v2
BASE_QUESTION_KEYS: mem_agent_q3_why_agents_forget
QUESTION_TEXT: What is the default relationship between successive `agent.invoke()` calls made during a conversation?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_agent_invoke_statelessness
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8330fd64-a664-4d70-9ba5-5af2b4e99922
OPTION_1: Each call is completely independent with no connection to prior calls
OPTION_2_ID: f4f1cc2a-3a28-4c9b-8c11-85252607a84e
OPTION_2: Each call automatically resumes from the previous call's saved state
OPTION_3_ID: 2a1fadf5-a2d5-4757-8338-fb63a1c967dc
OPTION_3: Each call shares long-term memory with all prior calls automatically
OPTION_4_ID: f9dcadca-6ff5-4218-92fc-d961fea1ea70
OPTION_4: Each call retrieves prior messages from an external memory service by default
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because by default there is no connection between successive `agent.invoke()` calls, so each one behaves as a completely new session with no memory of prior turns.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Why Agents Forget
CONCEPT: understanding_why_agents_forget
QUESTION_ID: 819a8285-adcb-4d56-9bd3-429b9289cdad
QUESTION_KEY: mem_agent_q3_why_agents_forget_fill
BASE_QUESTION_KEYS: mem_agent_q3_why_agents_forget
QUESTION_TEXT: By default, each `agent.invoke()` call behaves as a \_\_\_\_\_\_\_ session with no memory of prior turns.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_agent_invoke_statelessness
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ec211a19-653c-4296-8e39-f4fa6d397989
OPTION_1: new
OPTION_2_ID: e39a42f2-a5d9-46b8-a88d-fb4cbb13ecf0
OPTION_2: continuing
OPTION_3_ID: 781ff4a6-089a-4c52-814f-703281affc99
OPTION_3: cached
OPTION_4_ID: 9d89a0d4-df94-4392-b074-c317a70386c4
OPTION_4: shared
CORRECT_OPTION: OPTION_1
EXPLANATION: "New" is correct because every `agent.invoke()` call is completely independent by default, so it is treated as a brand-new session rather than continuing from a prior one.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Why Agents Forget
CONCEPT: understanding_why_agents_forget
QUESTION_ID: dd37a0c1-e630-4b65-95f6-51331b63ba69
QUESTION_KEY: mem_agent_q3_why_agents_forget_tf_true
BASE_QUESTION_KEYS: mem_agent_q3_why_agents_forget
QUESTION_TEXT: By default, calling `agent.invoke()` multiple times creates independent sessions with no shared memory between them.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_agent_invoke_statelessness
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c971445a-033e-44e1-ab52-3fa9d1db40db
OPTION_1: True
OPTION_2_ID: 7fc6c7c3-94c1-4347-9abb-e64ed1250034
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This is True because each `agent.invoke()` call is completely independent by default, with no connection between calls, so memory is not shared unless persistence is explicitly added.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Why Agents Forget
CONCEPT: understanding_why_agents_forget
QUESTION_ID: 2745ac3d-cb14-4069-9a26-2f0a86459e2b
QUESTION_KEY: mem_agent_q3_why_agents_forget_tf_false
BASE_QUESTION_KEYS: mem_agent_q3_why_agents_forget
QUESTION_TEXT: By default, the agent automatically retains memory of job listings shown in previous `agent.invoke()` calls.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_agent_invoke_statelessness
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ab16075a-f8e6-432e-b749-878e506405eb
OPTION_1: True
OPTION_2_ID: 443900e6-e06b-4886-8bef-2f51e2c84b69
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This is False because each `agent.invoke()` call is completely independent by default, so the agent has no access to information from previous calls unless persistence is added.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Why Agents Forget
CONCEPT: understanding_why_agents_forget
QUESTION_ID: 1f7f2f27-91c8-4d41-ab10-e3496c076eef
QUESTION_KEY: mem_agent_q3_why_agents_forget_sb_two
BASE_QUESTION_KEYS: mem_agent_q3_why_agents_forget
QUESTION_TEXT: Statement I: Each `agent.invoke()` call is completely independent by default. Statement II: The agent automatically stores conversation history in long-term memory without any additional setup. Which statement is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_agent_invoke_statelessness
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: be221345-5014-4413-a46d-e3f439de20be
OPTION_1: Only Statement I
OPTION_2_ID: a562e972-8412-42f9-a0b5-eb511b605452
OPTION_2: Only Statement II
OPTION_3_ID: 46306824-7714-438a-ae81-2e8751591e82
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 05904bf2-313b-4078-9ff3-aafc6d2895b7
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because each `agent.invoke()` call is indeed independent by default; Statement II is false since no memory is stored automatically, which is why the agent forgets prior conversation.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Why Agents Forget
CONCEPT: understanding_why_agents_forget
QUESTION_ID: 3721819a-cfa1-4072-a332-0ebb22640224
QUESTION_KEY: mem_agent_q3_why_agents_forget_multi
BASE_QUESTION_KEYS: mem_agent_q3_why_agents_forget
QUESTION_TEXT: Which of the following correctly describe the default behavior of `agent.invoke()` calls?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_agent_invoke_statelessness
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3852fcd9-e33a-4545-a91e-0f9083f74ad7
OPTION_1: Each `agent.invoke()` call is completely independent by default
OPTION_2_ID: 2a4413de-f7e5-499d-939e-58bdd8096465
OPTION_2: There is no connection between successive invoke calls unless memory is added
OPTION_3_ID: 29eb65f5-d1ef-4ff6-b84f-3a631ae1a78a
OPTION_3: Every invoke call behaves as a brand-new session with no prior context
OPTION_4_ID: 036bd1af-6c56-4369-aacc-5c51bfb44725
OPTION_4: The agent's long-term memory automatically supplies conversation history each turn
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Options 1, 2 and 3 are correct because by default each `agent.invoke()` call runs independently, has no connection to prior calls, and starts as a new session; Option 4 is wrong since long-term memory is not populated automatically.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Why Agents Forget
CONCEPT: understanding_why_agents_forget
QUESTION_ID: bd21d607-38e2-4f61-929b-fef37e73fcf5
QUESTION_KEY: mem_agent_q3_why_agents_forget_none
BASE_QUESTION_KEYS: mem_agent_q3_why_agents_forget
QUESTION_TEXT: Which of the following correctly explains why the agent retains job listing details across `agent.invoke()` calls by default?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_agent_invoke_statelessness
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6fad844c-9b23-477f-94f9-9561052d0047
OPTION_1: The agent's long-term memory automatically retains job listings between invoke calls
OPTION_2_ID: 74fb69f1-e955-420e-a71d-e0db7cd165da
OPTION_2: The agent's short-term memory persists across independent invoke calls by default
OPTION_3_ID: 669286ce-642e-476a-9858-b9e5d66d3bdb
OPTION_3: External memory services are enabled automatically without any setup
OPTION_4_ID: aad3692e-0fd7-4f7c-837f-f6ab3741166c
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because by default the agent has no persistence at all — long-term memory is not auto-populated, short-term memory does not carry over between independent invoke calls, and external memory services require deliberate setup rather than being enabled automatically.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Persistence Options for Agent Memory
CONCEPT: need_for_persistence_options
QUESTION_ID: fbe3dc72-11fc-4a1a-a0c2-3f90021ce2ad
QUESTION_KEY: mem_agent_q4_persistence_options_v2
BASE_QUESTION_KEYS: mem_agent_q4_persistence_options
QUESTION_TEXT: Which persistence option is a LangChain utility, separate from LangGraph's built-in checkpointers?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_langgraph_persistence_option
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ebb1e04c-f576-4d54-9b30-311b9928a3f8
OPTION_1: LangChain's RunnableWithMessageHistory utility
OPTION_2_ID: 726d4689-5120-4dfb-ae42-d27aca83ff6b
OPTION_2: Custom Vector Database Integration for storing conversations
OPTION_3_ID: d879ddb8-e0f8-4f98-97e6-d3b56780cdd5
OPTION_3: External Memory Services such as Mem0.ai or Zep
OPTION_4_ID: 55f0c8b4-c931-435c-ae45-dcf3175b534e
OPTION_4: LangGraph Built-in Persistence using Checkpointers
CORRECT_OPTION: OPTION_1
EXPLANATION: LangChain's RunnableWithMessageHistory utility is correct because it is a LangChain-provided persistence mechanism, distinct from LangGraph's own built-in checkpointers
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Persistence Options for Agent Memory
CONCEPT: need_for_persistence_options
QUESTION_ID: d2f433c6-70ea-4faf-b24f-184632983e1f
QUESTION_KEY: mem_agent_q4_persistence_options_fill
BASE_QUESTION_KEYS: mem_agent_q4_persistence_options
QUESTION_TEXT: The persistence option that saves agent state using the orchestration framework's native checkpointing mechanism is called \_\_\_\_\_\_\_.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_langgraph_persistence_option
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 886aa6e7-2797-4523-8361-f6dc69e87c04
OPTION_1: LangGraph Built-in Persistence using Checkpointers
OPTION_2_ID: b3d0b2c0-5ed9-47a0-80bb-d83c4a1d319c
OPTION_2: LangChain's RunnableWithMessageHistory utility
OPTION_3_ID: 206670eb-0a26-4f4d-8e33-eca9e7ba99e5
OPTION_3: Custom Vector Database Integration
OPTION_4_ID: 4d2ed25a-c043-445f-ad51-0fe30faa9b9d
OPTION_4: External Memory Services such as Mem0.ai or Zep
CORRECT_OPTION: OPTION_1
EXPLANATION: LangGraph Built-in Persistence using Checkpointers is correct because checkpointers are the native mechanism LangGraph provides for saving state
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Persistence Options for Agent Memory
CONCEPT: need_for_persistence_options
QUESTION_ID: fcad236b-d77d-4507-ae68-ffcbebfe02b7
QUESTION_KEY: mem_agent_q4_persistence_options_tf_true
BASE_QUESTION_KEYS: mem_agent_q4_persistence_options
QUESTION_TEXT: LangGraph Built-in Persistence using Checkpointers keeps conversation state within the same framework that orchestrates the agent.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_langgraph_persistence_option
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 28e671c1-2cd7-45e2-88a1-d4c0bf044b93
OPTION_1: True
OPTION_2_ID: cc5b3b3d-2f3e-415b-9d53-ad16e01f1eba
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This is true because checkpointers are a native feature of LangGraph, the same framework that manages agent state and orchestration
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Persistence Options for Agent Memory
CONCEPT: need_for_persistence_options
QUESTION_ID: a57031c1-5eb5-4cf6-97a5-484857f976b7
QUESTION_KEY: mem_agent_q4_persistence_options_tf_false
BASE_QUESTION_KEYS: mem_agent_q4_persistence_options
QUESTION_TEXT: External Memory Services such as Mem0.ai or Zep store conversation state directly inside LangGraph's orchestration framework without any external integration.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_langgraph_persistence_option
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9f3f5cc5-7d96-4c43-91bd-95159ece293c
OPTION_1: True
OPTION_2_ID: ca5eebf7-c7b8-490a-92f3-73b828e52f9a
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This is false because Mem0.ai and Zep are external memory services that require separate integration, unlike LangGraph's built-in checkpointers
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Persistence Options for Agent Memory
CONCEPT: need_for_persistence_options
QUESTION_ID: b5810bb7-f8cb-4376-8147-6790a169ef59
QUESTION_KEY: mem_agent_q4_persistence_options_sb_two
BASE_QUESTION_KEYS: mem_agent_q4_persistence_options
QUESTION_TEXT: Statement I: LangGraph Built-in Persistence uses Checkpointers to save conversation state. Statement II: External Memory Services such as Mem0.ai or Zep are part of LangGraph's built-in persistence framework.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_langgraph_persistence_option
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8990a500-8be4-4f3b-ad42-77e3ec0a7450
OPTION_1: Only Statement I
OPTION_2_ID: f66148af-fc50-4c46-87b2-6f38a479b860
OPTION_2: Only Statement II
OPTION_3_ID: 7cdaf06f-c504-4d62-a82f-2282bbc95140
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: d73fc8d3-becb-4f43-93f8-e26b37b4bb00
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because Checkpointers are LangGraph's built-in persistence mechanism, while Mem0.ai and Zep are separate external services, not part of LangGraph
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Persistence Options for Agent Memory
CONCEPT: need_for_persistence_options
QUESTION_ID: 01aabb50-142f-44a4-a2d6-1ab73ef16af3
QUESTION_KEY: mem_agent_q4_persistence_options_multi
BASE_QUESTION_KEYS: mem_agent_q4_persistence_options
QUESTION_TEXT: Which of the following are options for persisting agent conversation state?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_langgraph_persistence_option
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6998ecb0-7f7f-46bb-895f-a98cd2ccb878
OPTION_1: LangGraph Built-in Persistence using Checkpointers
OPTION_2_ID: 9935adea-070c-4bae-a56b-570857c7aee4
OPTION_2: LangChain's RunnableWithMessageHistory utility
OPTION_3_ID: dfe3b0dd-584b-4d51-b0f0-529ec21d676c
OPTION_3: External Memory Services such as Mem0.ai or Zep
OPTION_4_ID: bdd81aaa-d975-4ca0-9645-3b2219665c0d
OPTION_4: Increasing the language model's context window size
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: LangGraph Built-in Persistence, RunnableWithMessageHistory, and External Memory Services are all correct because they are the listed options for persisting agent conversation state, unlike increasing context window size
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Persistence Options for Agent Memory
CONCEPT: need_for_persistence_options
QUESTION_ID: e532e703-3bbc-49eb-8c6e-3fae7807f583
QUESTION_KEY: mem_agent_q4_persistence_options_all
BASE_QUESTION_KEYS: mem_agent_q4_persistence_options
QUESTION_TEXT: Which of the following are valid options for persisting agent conversation state across sessions?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_langgraph_persistence_option
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c6865789-17b4-4172-a2e3-cdf9cf9d915a
OPTION_1: LangGraph Built-in Persistence using Checkpointers
OPTION_2_ID: 4c9457e0-26be-42f2-8f4d-d7f5e144b8c6
OPTION_2: LangChain's RunnableWithMessageHistory utility
OPTION_3_ID: d9681d21-6aea-44a2-a9ab-e2b429420476
OPTION_3: External Memory Services such as Mem0.ai or Zep
OPTION_4_ID: 4550fd02-e353-4194-8b4a-4e2f7f66661e
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options is correct because Checkpointers, RunnableWithMessageHistory, and External Memory Services are each valid ways to persist agent conversation state
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Persistence Options for Agent Memory
CONCEPT: need_for_persistence_options
QUESTION_ID: d4316fb4-1a97-447e-b1c9-06d68e1c166c
QUESTION_KEY: mem_agent_q4_persistence_options_none
BASE_QUESTION_KEYS: mem_agent_q4_persistence_options
QUESTION_TEXT: Which statement correctly describes how a persistence option relates to its framework?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_langgraph_persistence_option
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 63ea9fda-a636-4957-b0ad-d08485dcf9c3
OPTION_1: RunnableWithMessageHistory is built directly into LangGraph's checkpointing system
OPTION_2_ID: 56a79fc8-a135-4248-924f-b614a3961ea6
OPTION_2: External Memory Services such as Mem0.ai or Zep are part of LangChain's core utilities
OPTION_3_ID: 61f6dd75-1046-4361-927b-bcfe3c16f024
OPTION_3: Custom Vector Database Integration is automatically included in LangGraph's checkpointer system
OPTION_4_ID: 1f75825a-9dc9-4183-a32b-a36617bd0cf4
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because RunnableWithMessageHistory belongs to LangChain, external services like Mem0.ai/Zep are separate integrations, and vector database integration is a custom addition, not part of LangGraph's checkpointers
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Memory Agent using LangChain
SUB_TOPIC: Persistence Options for Agent Memory
CONCEPT: need_for_persistence_options
QUESTION_ID: c3631b6f-1623-4ba4-857e-7ddc5b44d83f
QUESTION_KEY: mem_agent_q4_persistence_options_match
BASE_QUESTION_KEYS: mem_agent_q4_persistence_options
QUESTION_TEXT: Match the persistence option in List I with its correct description in List II.
List I
A. LangGraph Built-in Persistence
B. LangChain's RunnableWithMessageHistory
C. Custom Vector Database Integration
D. External Memory Services
List II
1. Uses checkpointers within the orchestration framework itself
2. A LangChain utility for maintaining conversation history
3. Requires setting up a separate database for storing conversations
4. Relies on third-party platforms such as Mem0.ai or Zep
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_langgraph_persistence_option
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: de666a5f-75cf-455b-82be-8c0443064765
OPTION_1: A-1, B-2, C-3, D-4
OPTION_2_ID: 2843650f-0f72-41bc-9dde-66cacc7125a1
OPTION_2: A-2, B-1, C-4, D-3
OPTION_3_ID: 2af2339e-92fc-4c51-9c2c-4e2068a64e35
OPTION_3: A-3, B-4, C-1, D-2
OPTION_4_ID: 450b8b99-8491-4155-97f0-e5fccfcdf531
OPTION_4: A-4, B-3, C-2, D-1
CORRECT_OPTION: OPTION_1
EXPLANATION: A-1, B-2, C-3, D-4 is correct because LangGraph uses checkpointers internally, RunnableWithMessageHistory is a LangChain utility, Custom Vector Database Integration needs a separate database, and External Memory Services rely on platforms like Mem0.ai or Zep
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
