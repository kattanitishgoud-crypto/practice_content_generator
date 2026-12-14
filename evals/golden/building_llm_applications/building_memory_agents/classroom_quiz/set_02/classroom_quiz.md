TOPIC: LangGraph Agents
SUB_TOPIC: Checkpointer and Short-term Memory
CONCEPT: understanding_checkpointer_role
QUESTION_ID: a6da847e-a439-4636-a8cf-c64950c3e7ee
QUESTION_KEY: checkpointer_role_q1
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why is a `checkpointer` needed for an agent to correctly resolve a follow-up question like "tell me about job 2" after listing several jobs?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_checkpointer_role
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4d1c77b1-5af1-49b5-9869-f2a80f7f1c67
OPTION_1: It automatically saves the conversation state after every message exchanged
OPTION_2_ID: b4eec9ee-4224-4a76-8ae0-6bc3ae1d9e4c
OPTION_2: It compresses earlier messages into a short summary before each new turn
OPTION_3_ID: cb06cdbb-0dc8-464c-987c-f9675382527c
OPTION_3: It assigns a fresh `thread_id` to every incoming user query received
OPTION_4_ID: d00a5c92-4914-4dfa-a3ca-1cf9df78bd37
OPTION_4: It filters out tool call messages so only user turns are stored
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because a checkpointer automatically saves the conversation state after each message, and each checkpoint holds the complete history up to that point, which lets the agent resolve references to earlier items such as "job 2"
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Checkpointer Implementation
CONCEPT: implementing_inmemorysaver_setup
QUESTION_ID: a3756976-5e97-4d30-8065-277f7e98d0e0
QUESTION_KEY: inmemorysaver_setup_q2
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Given the code below, what happens when the agent is invoked across multiple turns?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_checkpointer_activation
CODE: from langgraph.checkpoint.memory import InMemorySaver
checkpointer = InMemorySaver()
agent = create_agent(
    model=model,
    system_prompt=SYSTEM_PROMPT,
    tools=[skill_demand_tool, search_jobs],
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 4ab1fe9e-a812-4426-aa20-d6dc74aa845e
OPTION_1: The agent stores messages in RAM regardless of whether `checkpointer` was passed to `create_agent`
OPTION_2_ID: 5cd70560-2a79-4a46-af75-bc56c3fbb6c4
OPTION_2: The agent will not save any state because `checkpointer` was never passed into `create_agent`
OPTION_3_ID: eb6774a7-dd01-42c4-9796-94a93728ec58
OPTION_3: The agent raises an error since `InMemorySaver` requires a `thread_id` at instantiation time
OPTION_4_ID: 5c594a0e-3ddd-4e0e-8be5-e5c2519dfb1e
OPTION_4: The agent switches to a persistent saver automatically since none was explicitly configured
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 is correct because passing checkpointer=checkpointer into create_agent is what enables persistence; since the checkpointer instance is created but never passed into create_agent in this code, the agent will not save any state
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Thread Identification
CONCEPT: configuring_thread_id_conversations
QUESTION_ID: db7910db-4c01-4d06-85ad-7e4dd4390cc3
QUESTION_KEY: thread_id_config_q3
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What happens when an agent is invoked twice using two different `thread_id` values in the `config` dictionary?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: differentiate_conversation_threads
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: eded8712-ece3-4342-a15b-9abefb50b955
OPTION_1: Both invocations share the same history because `InMemorySaver` merges all threads together
OPTION_2_ID: 8db50708-4ae8-4369-9777-7174f08312fc
OPTION_2: Each `thread_id` represents a separate conversation inaccessible from the other thread
OPTION_3_ID: 2128e549-85a0-476a-a44c-b7370eecb2eb
OPTION_3: The second `thread_id` overwrites and permanently deletes the first checkpoint saved
OPTION_4_ID: 3bae264d-227b-4648-b6a9-d5b1315e6118
OPTION_4: The agent combines messages from both `thread_id` values into one single checkpoint
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 is correct because the thread_id tells the checkpointer which conversation thread to use, so a different thread_id starts a separate conversation and the agent cannot access messages saved under another thread_id
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Context Overflow Strategies
CONCEPT: managing_context_overflow
QUESTION_ID: c55f10ec-6a1e-4225-95f1-48e78870612b
QUESTION_KEY: context_overflow_q4
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What problem arises for an agent as the number of messages saved in a conversation keeps growing?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_context_overflow_problem
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5562b8bc-0828-4b87-ae0b-b789db3afc88
OPTION_1: The conversation can exceed the context window and distract the model with old messages
OPTION_2_ID: 6200a10c-2513-4f37-960b-8ba828eef1b1
OPTION_2: The checkpointer automatically stops saving new messages once a set limit is reached
OPTION_3_ID: 84f8cf5d-aa3f-42b6-bef7-efff17e6a044
OPTION_3: The `thread_id` is regenerated so the agent always starts a brand new conversation
OPTION_4_ID: 25d6408e-c00c-41f0-b5ba-2d6773779a46
OPTION_4: The agent permanently loses access to its tools until the session gets restarted
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because as a conversation grows it can exceed the LLM's context window and cause the model to get distracted by old messages, leading to slower responses and higher costs
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Short-term Memory for Agents
SUB_TOPIC: Overflow Strategies
CONCEPT: applying_overflow_strategies
QUESTION_ID: d05c7248-920a-44d9-a020-c0a0993a65ee
QUESTION_KEY: overflow_strategies_q5
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A conversation has grown very long, and the team wants to preserve the gist of the earliest exchanges without keeping their exact original wording. Which strategy fits this goal?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_overflow_strategies
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a8c8f4b4-8803-4294-a82b-83dec26c1742
OPTION_1: Trim Messages, since it removes the first few messages while retaining the last N
OPTION_2_ID: df1b8d47-3f61-428f-9e02-c296056a7ed0
OPTION_2: Summarize Messages, since it condenses earlier messages and replaces them with a summary
OPTION_3_ID: 68b81e0d-b979-429a-8385-332566edff37
OPTION_3: Delete Messages, since it removes messages from the LangGraph state permanently
OPTION_4_ID: 67f570a3-9218-4b63-ad7b-d091fc229428
OPTION_4: Custom Strategies, since they rely purely on filtering messages by type
CORRECT_OPTION: OPTION_2
EXPLANATION: Summarizing messages condenses earlier messages and replaces them with a summary, which preserves their key content without keeping the exact original wording, unlike trimming or deleting which discard the older messages entirely.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Checkpointer and Short-term Memory
CONCEPT: understanding_checkpointer_role
QUESTION_ID: 8a61937c-38d4-4bca-a981-1f1ef935bf68
QUESTION_KEY: checkpointer_role_q1_v2
BASE_QUESTION_KEYS: checkpointer_role_q1
QUESTION_TEXT: What does each checkpoint created by a checkpointer contain?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_checkpointer_role
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 63638c54-ca95-45b2-afd0-e33b50cab113
OPTION_1: The complete conversation history up to that point
OPTION_2_ID: 0995e67d-c629-47f3-a1bd-c965a5f92b98
OPTION_2: Only the single most recent user message received
OPTION_3_ID: 29292ed6-b269-443c-bca3-4c161870c0f3
OPTION_3: A compressed summary covering only earlier messages
OPTION_4_ID: 50bea58e-5fd6-4612-97d2-fb00c1424aaa
OPTION_4: The thread_id value along with the system prompt
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because a checkpointer saves the full conversation history up to that point in each checkpoint, allowing earlier references to be resolved
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Checkpointer and Short-term Memory
CONCEPT: understanding_checkpointer_role
QUESTION_ID: edf78ff8-73ce-4cbe-ba7d-5d63695da857
QUESTION_KEY: checkpointer_role_q1_fill
BASE_QUESTION_KEYS: checkpointer_role_q1
QUESTION_TEXT: A checkpointer automatically saves the \_\_\_\_\_\_\_ after each message exchanged.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_checkpointer_role
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5e17fd40-6db1-4218-bf2a-506a872342f3
OPTION_1: conversation state
OPTION_2_ID: e5921976-127a-4591-a79a-e5a4ec92c780
OPTION_2: system prompt text
OPTION_3_ID: f44c0b4c-1b51-4462-b893-1d88f9040cd0
OPTION_3: tool definitions used
OPTION_4_ID: b80b12e9-66a1-46b2-b845-eb29a93bcefa
OPTION_4: model temperature setting
CORRECT_OPTION: OPTION_1
EXPLANATION: Conversation state is correct because a checkpointer is a mechanism that automatically saves the conversation state after each message
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Checkpointer and Short-term Memory
CONCEPT: understanding_checkpointer_role
QUESTION_ID: 2654c6b6-4dfe-4da6-8f76-f2eaea0ea727
QUESTION_KEY: checkpointer_role_q1_tf_true
BASE_QUESTION_KEYS: checkpointer_role_q1
QUESTION_TEXT: A checkpointer automatically saves the conversation state after each message exchanged.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_checkpointer_role
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e3b65584-da3f-4b43-b0df-67b55db7d784
OPTION_1: True
OPTION_2_ID: b4696767-f320-42cb-924f-8d51547df65f
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: True is correct because a checkpointer is defined as a mechanism that automatically saves the conversation state after each message
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Checkpointer and Short-term Memory
CONCEPT: understanding_checkpointer_role
QUESTION_ID: ebd1b70a-65b3-488b-833e-880528b2df33
QUESTION_KEY: checkpointer_role_q1_tf_false
BASE_QUESTION_KEYS: checkpointer_role_q1
QUESTION_TEXT: InMemorySaver permanently stores conversation checkpoints on disk for production use.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_checkpointer_role
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 221b350d-d9cc-4ef0-ad0f-4a12ecfbf587
OPTION_1: True
OPTION_2_ID: 840f101d-432a-4882-99ce-b0be1a05d316
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: False is correct because InMemorySaver saves conversations temporarily in RAM and is meant for development only, not production
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Checkpointer and Short-term Memory
CONCEPT: understanding_checkpointer_role
QUESTION_ID: 787652ce-cfcd-4e52-b6a6-fd1ee30a7fbf
QUESTION_KEY: checkpointer_role_q1_sb_two
BASE_QUESTION_KEYS: checkpointer_role_q1
QUESTION_TEXT: Statement I: A checkpointer automatically saves conversation state after each message exchanged. Statement II: A checkpointer requires the developer to manually save each message to retain conversation history.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_checkpointer_role
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 07d1ede7-8cbc-45c9-a76d-57e1464d047c
OPTION_1: Only Statement I
OPTION_2_ID: f4128bb9-dafc-4170-8df4-7ea4e089eb1e
OPTION_2: Only Statement II
OPTION_3_ID: 083c5c15-7fac-4593-8a2b-3f2dc28e8bdb
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 2949d8d4-2395-4361-b19d-f6a67b54a6c7
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because the checkpointer performs saving automatically, without requiring any manual action from the developer
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Checkpointer and Short-term Memory
CONCEPT: understanding_checkpointer_role
QUESTION_ID: 703f0804-21a7-4e0e-bead-c504bb57c5cd
QUESTION_KEY: checkpointer_role_q1_multi
BASE_QUESTION_KEYS: checkpointer_role_q1
QUESTION_TEXT: Which of the following correctly describe a checkpointer's function? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_checkpointer_role
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b034ecfd-4997-4cf1-baa4-7df203791a54
OPTION_1: It automatically saves conversation state after every message
OPTION_2_ID: ce56a454-fe3f-43f5-a8c5-6674f267cfa1
OPTION_2: Each checkpoint holds the complete conversation history up to that point
OPTION_3_ID: a05b8196-c63a-49c5-8910-1265d5649905
OPTION_3: It compresses old messages into a summary before saving
OPTION_4_ID: 9bcf984a-ac03-40e4-954b-b87ef4f7e344
OPTION_4: It deletes the previous checkpoint before creating a new one
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: Options 1 and 2 are correct because a checkpointer saves conversation state after each message and each checkpoint stores the complete history up to that point
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Checkpointer and Short-term Memory
CONCEPT: understanding_checkpointer_role
QUESTION_ID: e7159594-4bcb-4a12-8059-aacbb63059ce
QUESTION_KEY: checkpointer_role_q1_all
BASE_QUESTION_KEYS: checkpointer_role_q1
QUESTION_TEXT: Which of the following correctly describes how a checkpointer supports conversation continuity?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_checkpointer_role
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3780811b-dcaf-4d04-a9eb-33afa3306a80
OPTION_1: It automatically saves conversation state after each message exchanged
OPTION_2_ID: 4fb286d7-449b-47c9-82ff-5ee56982cf64
OPTION_2: Each checkpoint contains the complete conversation history up to that point
OPTION_3_ID: eb494df0-594b-496a-994f-a80eadaa4730
OPTION_3: Using the same thread_id lets the agent access previous messages in that conversation
OPTION_4_ID: 265ae0c4-c7e7-4e7f-b1ca-83245e194442
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct because a checkpointer saves state after each message, each checkpoint stores the full history, and matching thread_id lets the agent reuse that saved history
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Checkpointer and Short-term Memory
CONCEPT: understanding_checkpointer_role
QUESTION_ID: 7d4cccd8-d123-4643-830b-19ac6d0f9a36
QUESTION_KEY: checkpointer_role_q1_none
BASE_QUESTION_KEYS: checkpointer_role_q1
QUESTION_TEXT: Which of the following correctly describes how a checkpointer works?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_checkpointer_role
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f4a712a9-ffa7-45d9-8c13-bb04828b1039
OPTION_1: It requires the developer to manually resend the full conversation each time
OPTION_2_ID: 48855403-58ec-4c09-9fab-9b1bee46f2bc
OPTION_2: It stores conversation data only within the system prompt text
OPTION_3_ID: 5241f9cd-c81e-4e11-b774-7eb7465d6258
OPTION_3: It assigns a new thread_id automatically after every user message
OPTION_4_ID: f2e82efb-3410-4a57-bdd4-62b147d53e62
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because a checkpointer saves state automatically without manual resending, stores data separately from the system prompt, and does not assign new thread_ids on its own
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Checkpointer and Short-term Memory
CONCEPT: understanding_checkpointer_role
QUESTION_ID: f8ebf350-8b05-456d-8a09-f7a20249f7fa
QUESTION_KEY: checkpointer_role_q1_match
BASE_QUESTION_KEYS: checkpointer_role_q1
QUESTION_TEXT: Match each item in List I with its correct function in List II. List I: A. Checkpointer B. thread_id C. InMemorySaver List II: 1. Automatically saves conversation state after each message 2. Identifies which conversation thread to continue 3. Saves conversation temporarily in RAM
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_checkpointer_role
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a2c0d213-be47-4fc8-9e62-56c0872f4841
OPTION_1: A-1, B-2, C-3
OPTION_2_ID: 4d9a0e6d-68c5-4521-a6b2-3bef0d8064dc
OPTION_2: A-2, B-1, C-3
OPTION_3_ID: c486b960-c506-4c6e-ae16-e6790def900f
OPTION_3: A-3, B-2, C-1
OPTION_4_ID: 54b4b038-ab95-4716-81e2-34522d936309
OPTION_4: A-1, B-3, C-2
CORRECT_OPTION: OPTION_1
EXPLANATION: A-1, B-2, C-3 is correct because a checkpointer saves state after each message, thread_id identifies which conversation to continue, and InMemorySaver saves conversations temporarily in RAM
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Checkpointer Implementation
CONCEPT: implementing_inmemorysaver_setup
QUESTION_ID: 9a1db922-82c0-4575-a6cc-ea006c161ece
QUESTION_KEY: inmemorysaver_setup_q2_co
BASE_QUESTION_KEYS: inmemorysaver_setup_q2
QUESTION_TEXT: What does the given code print when executed?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_checkpointer_activation
CODE: class InMemorySaver:
    def __init__(self):
        self.history = []
    def save(self, message):
        self.history.append(message)
class Agent:
    def __init__(self, checkpointer=None):
        self.checkpointer = checkpointer
    def invoke(self, message):
        if self.checkpointer:
            self.checkpointer.save(message)
            return f"Saved. History size: {len(self.checkpointer.history)}"
        return "No state saved"
checkpointer = InMemorySaver()
agent = Agent()
print(agent.invoke("Show me GenAI jobs"))
CODE_LANGUAGE: PYTHON
OPTION_1_ID: c689580b-aab5-40ee-98d2-876bbd30ad3a
OPTION_1: No state saved
OPTION_2_ID: ca7b8f3d-1461-4d72-a6d8-6cef8ccb6134
OPTION_2: Saved. History size: 1
OPTION_3_ID: a692a8c8-3767-4522-8173-15341ed8a02e
OPTION_3: Saved. History size: 0
OPTION_4_ID: 60625996-1067-4ff4-83b1-d38c18c16d58
OPTION_4: An error is raised because checkpointer was never created
CORRECT_OPTION: OPTION_1
EXPLANATION: Since checkpointer is never passed into the Agent constructor, self.checkpointer remains None, so the if condition inside invoke is falsy and the method returns "No state saved" without saving anything.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Checkpointer Implementation
CONCEPT: implementing_inmemorysaver_setup
QUESTION_ID: 69de74ff-3831-488d-8962-313c7f94ff34
QUESTION_KEY: inmemorysaver_setup_q2_cotf
BASE_QUESTION_KEYS: inmemorysaver_setup_q2
QUESTION_TEXT: The given code prints "Saved. History size: 1" to the console. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_checkpointer_activation
CODE: class InMemorySaver:
    def __init__(self):
        self.history = []
    def save(self, message):
        self.history.append(message)
class Agent:
    def __init__(self, checkpointer=None):
        self.checkpointer = checkpointer
    def invoke(self, message):
        if self.checkpointer:
            self.checkpointer.save(message)
            return f"Saved. History size: {len(self.checkpointer.history)}"
        return "No state saved"
checkpointer = InMemorySaver()
agent = Agent()
print(agent.invoke("Show me GenAI jobs"))
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 8d0381a6-c1a0-4204-8746-283838a4d72b
OPTION_1: True
OPTION_2_ID: 333badf4-1f64-4d31-a716-75dbdf88adc5
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: The checkpointer instance is created but never passed to the Agent constructor, so self.checkpointer stays None and the code prints "No state saved" instead of a saved history message.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Checkpointer Implementation
CONCEPT: implementing_inmemorysaver_setup
QUESTION_ID: ebed524e-3697-4bbd-870a-489c3e3f0497
QUESTION_KEY: inmemorysaver_setup_q2_cerr
BASE_QUESTION_KEYS: inmemorysaver_setup_q2
QUESTION_TEXT: The given code is meant to save each invoked message to conversation history. What is the error in the code?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_checkpointer_activation
CODE: class InMemorySaver:
    def __init__(self):
        self.history = []
    def save(self, message):
        self.history.append(message)
class Agent:
    def __init__(self, checkpointer=None):
        self.checkpointer = checkpointer
    def invoke(self, message):
        self.checkpointer.save(message)
        return f"History size: {len(self.checkpointer.history)}"
checkpointer = InMemorySaver()
agent = Agent()
print(agent.invoke("Show me GenAI jobs"))
CODE_LANGUAGE: PYTHON
OPTION_1_ID: a1914548-fcc0-484a-965b-d93ab79cf680
OPTION_1: An AttributeError is raised because checkpointer was never passed into the Agent constructor, leaving self.checkpointer as None
OPTION_2_ID: 71299528-d040-4347-b9c9-15b852b1333b
OPTION_2: A KeyError is raised because thread_id was not provided when creating the Agent
OPTION_3_ID: dbaf7d70-9699-4aa5-aba9-5e89dd8b8bb3
OPTION_3: A TypeError is raised because InMemorySaver requires a message argument at instantiation
OPTION_4_ID: d3a696ef-a71c-485a-9c9c-872706e433eb
OPTION_4: The code runs successfully because Agent automatically falls back to a default InMemorySaver instance
CORRECT_OPTION: OPTION_1
EXPLANATION: Since Agent() is called without a checkpointer argument, self.checkpointer defaults to None; calling self.checkpointer.save(message) then fails with an AttributeError because None has no save method.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Checkpointer Implementation
CONCEPT: implementing_inmemorysaver_setup
QUESTION_ID: 462460bc-0b17-4c82-8581-af21e412fee1
QUESTION_KEY: inmemorysaver_setup_q2_cfix
BASE_QUESTION_KEYS: inmemorysaver_setup_q2
QUESTION_TEXT: The given code raises an error because the agent cannot save conversation history. What is the minimal fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_checkpointer_activation
CODE: class InMemorySaver:
    def __init__(self):
        self.history = []
    def save(self, message):
        self.history.append(message)
class Agent:
    def __init__(self, checkpointer=None):
        self.checkpointer = checkpointer
    def invoke(self, message):
        self.checkpointer.save(message)
        return f"History size: {len(self.checkpointer.history)}"
checkpointer = InMemorySaver()
agent = Agent()
print(agent.invoke("Show me GenAI jobs"))
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 9e0fb618-8413-4fb1-ae92-30d1881262a4
OPTION_1: Change agent = Agent() to agent = Agent(checkpointer=checkpointer)
OPTION_2_ID: d5bcc422-39df-4ed2-afa5-82860444addf
OPTION_2: Change self.checkpointer.save(message) to checkpointer.save(message)
OPTION_3_ID: 0c842774-cc6b-40b5-9baa-76c0a29d2e1a
OPTION_3: Add a thread_id parameter to the invoke method call
OPTION_4_ID: c6bbc318-93e9-4939-ab63-1ff4a6fbb91b
OPTION_4: Replace InMemorySaver with a persistent saver such as SqliteSaver
CORRECT_OPTION: OPTION_1
EXPLANATION: Passing the checkpointer instance into the Agent constructor sets self.checkpointer to the actual InMemorySaver object, enabling save() to be called successfully and persistence to be enabled.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Checkpointer Implementation
CONCEPT: implementing_inmemorysaver_setup
QUESTION_ID: d8d81f93-b05f-40d9-869c-a04046e712b2
QUESTION_KEY: inmemorysaver_setup_q2_cfun
BASE_QUESTION_KEYS: inmemorysaver_setup_q2
QUESTION_TEXT: What does the given code snippet accomplish overall?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_checkpointer_activation
CODE: class InMemorySaver:
    def __init__(self):
        self.history = []
    def save(self, message):
        self.history.append(message)
class Agent:
    def __init__(self, checkpointer=None):
        self.checkpointer = checkpointer
    def invoke(self, message, config=None):
        if self.checkpointer:
            self.checkpointer.save(message)
        return f"History size: {len(self.checkpointer.history) if self.checkpointer else 0}"
checkpointer = InMemorySaver()
agent = Agent(checkpointer=checkpointer)
config = {"configurable": {"thread_id": "1"}}
print(agent.invoke("Show me GenAI jobs", config=config))
print(agent.invoke("Tell me about Job 2", config=config))
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 79d88b16-ff3e-4b83-af5f-a99c3c6de06d
OPTION_1: It demonstrates that passing a checkpointer into the agent enables conversation history to accumulate across multiple invoke calls under the same thread_id
OPTION_2_ID: ee861c58-7d6b-499d-babe-c19eb9d93a47
OPTION_2: It demonstrates that thread_id must change between calls for the checkpointer to save messages
OPTION_3_ID: a9e3b91f-b5eb-44de-b6ab-2bdfe158f617
OPTION_3: It demonstrates that InMemorySaver keeps conversation history permanently even after the program stops
OPTION_4_ID: e77152f3-0268-4d11-b557-0e44869984e5
OPTION_4: It demonstrates that config is only required when no checkpointer is supplied
CORRECT_OPTION: OPTION_1
EXPLANATION: Because checkpointer=checkpointer is passed into Agent, self.checkpointer is set to the InMemorySaver instance, so each invoke call under the same thread_id appends to the shared history rather than starting a new conversation.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Checkpointer Implementation
CONCEPT: implementing_inmemorysaver_setup
QUESTION_ID: b82a50c4-d3df-4f3c-8bc4-2c49403a60af
QUESTION_KEY: inmemorysaver_setup_q2_clogic
BASE_QUESTION_KEYS: inmemorysaver_setup_q2
QUESTION_TEXT: What does the conditional "if self.checkpointer:" inside the invoke method control?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_checkpointer_activation
CODE: class InMemorySaver:
    def __init__(self):
        self.history = []
    def save(self, message):
        self.history.append(message)
class Agent:
    def __init__(self, checkpointer=None):
        self.checkpointer = checkpointer
    def invoke(self, message, config=None):
        if self.checkpointer:
            self.checkpointer.save(message)
        return f"History size: {len(self.checkpointer.history) if self.checkpointer else 0}"
checkpointer = InMemorySaver()
agent = Agent(checkpointer=checkpointer)
config = {"configurable": {"thread_id": "1"}}
print(agent.invoke("Show me GenAI jobs", config=config))
print(agent.invoke("Tell me about Job 2", config=config))
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 31c2f6cd-05ac-4cdb-b98a-f3b6fd4d2c65
OPTION_1: It determines whether to save the message to history, only saving when a checkpointer instance was actually passed to the agent
OPTION_2_ID: c02cd058-112f-4345-93be-753dfaee660d
OPTION_2: It checks whether the thread_id matches the previous conversation before saving
OPTION_3_ID: 7df82b87-410e-4de2-bf8a-82ad2c1babdd
OPTION_3: It verifies that the checkpointer already has at least one saved message before allowing further saves
OPTION_4_ID: a1fe9c10-0406-466e-8462-058b3c057ee8
OPTION_4: It decides whether to switch from InMemorySaver to a persistent saver
CORRECT_OPTION: OPTION_1
EXPLANATION: The condition evaluates truthy only when self.checkpointer holds an actual InMemorySaver object rather than None, so the save call only executes when a checkpointer was supplied to the agent.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Thread Identification
CONCEPT: configuring_thread_id_conversations
QUESTION_ID: ff1b98b2-32e7-4488-883e-3918c7425a61
QUESTION_KEY: thread_id_config_q3_co
BASE_QUESTION_KEYS: thread_id_config_q3
QUESTION_TEXT: What does the given code print to the console?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: differentiate_conversation_threads
CODE: store = {}
def invoke(config, message):
    thread_id = config["configurable"]["thread_id"]
    store.setdefault(thread_id, []).append(message)
    return store[thread_id]
config_1 = {"configurable": {"thread_id": "1"}}
config_2 = {"configurable": {"thread_id": "2"}}
invoke(config_1, "Show me GenAI jobs")
invoke(config_1, "Tell me about Job 2")
result = invoke(config_2, "Tell me about Job 2")
print(len(result))
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 351c76ff-045b-41ce-976d-18d07e19fee4
OPTION_1: 1
OPTION_2_ID: b74c202c-9d27-4c79-aaa1-add5a45f48f0
OPTION_2: 2
OPTION_3_ID: ac1d3a77-d625-41df-a811-eb95166a1efa
OPTION_3: 3
OPTION_4_ID: cf5e0606-984d-442e-8db1-dd577d5af494
OPTION_4: 0
CORRECT_OPTION: OPTION_1
EXPLANATION: config_2 uses a different thread_id than config_1, so it starts a fresh conversation with its own empty history. The single message passed under config_2 makes result a list of length 1.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Thread Identification
CONCEPT: configuring_thread_id_conversations
QUESTION_ID: 08298d91-797d-4a7e-aff2-5fae8a831a19
QUESTION_KEY: thread_id_config_q3_cotf
BASE_QUESTION_KEYS: thread_id_config_q3
QUESTION_TEXT: The given code prints 2 to the console. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: differentiate_conversation_threads
CODE: store = {}
def invoke(config, message):
    thread_id = config["configurable"]["thread_id"]
    store.setdefault(thread_id, []).append(message)
    return store[thread_id]
config_1 = {"configurable": {"thread_id": "1"}}
config_2 = {"configurable": {"thread_id": "2"}}
invoke(config_1, "Show me GenAI jobs")
invoke(config_1, "Tell me about Job 2")
result = invoke(config_2, "Tell me about Job 2")
print(len(result))
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 19cc47e8-9340-4138-91de-ec076911fdcc
OPTION_1: True
OPTION_2_ID: 873055aa-f654-43fd-968b-337894bf7988
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: config_2 carries a different thread_id, so it is treated as a brand-new conversation with an empty history. Only one message is stored under it, so the printed length is 1, not 2.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Thread Identification
CONCEPT: configuring_thread_id_conversations
QUESTION_ID: f870beb6-17b2-4e7f-a9d7-c86dd2a27fe1
QUESTION_KEY: thread_id_config_q3_cerr
BASE_QUESTION_KEYS: thread_id_config_q3
QUESTION_TEXT: The given code is meant to keep two separate conversations, one greeting-style and one weather-style, isolated from each other. What is the error in the code?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: differentiate_conversation_threads
CODE: store = {}
def invoke(config, message):
    thread_id = config["configurable"]["thread_id"]
    store.setdefault(thread_id, []).append(message)
    return store[thread_id]
config = {"configurable": {"thread_id": "1"}}
invoke(config, "Show me GenAI jobs")
invoke(config, "What's the weather today?")
result = invoke(config, "Tell me about Job 2")
print(len(result))
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 8b6be72f-51f7-4fb1-aadb-32fd1810e65d
OPTION_1: Both intended conversations use the same thread_id, so all three messages are merged into a single conversation history instead of two isolated ones
OPTION_2_ID: 5c1f3ab0-f621-4212-aa9b-655066b7271c
OPTION_2: The invoke function is missing a checkpointer argument, so no messages are stored at all
OPTION_3_ID: fcbe2251-5d54-4468-b560-a5e3fbb9f99e
OPTION_3: The store dictionary should be a list instead of a dictionary to hold conversation messages
OPTION_4_ID: c94c5a17-6928-445e-8023-d646cde55b4e
OPTION_4: The config dictionary needs a model field before it can be used to invoke the agent
CORRECT_OPTION: OPTION_1
EXPLANATION: Since both calls reuse the same thread_id "1", the checkpointer treats every message as part of one continuous conversation, so the greeting-style and weather-style messages end up sharing the same history rather than staying separate.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Thread Identification
CONCEPT: configuring_thread_id_conversations
QUESTION_ID: e63a06c9-ddb5-44e7-a55d-b794d981b654
QUESTION_KEY: thread_id_config_q3_cfix
BASE_QUESTION_KEYS: thread_id_config_q3
QUESTION_TEXT: The given code is meant to keep two separate conversations, one greeting-style and one weather-style, isolated from each other, but they end up merged into one history. What is the minimal fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: differentiate_conversation_threads
CODE: store = {}
def invoke(config, message):
    thread_id = config["configurable"]["thread_id"]
    store.setdefault(thread_id, []).append(message)
    return store[thread_id]
config = {"configurable": {"thread_id": "1"}}
invoke(config, "Show me GenAI jobs")
invoke(config, "What's the weather today?")
result = invoke(config, "Tell me about Job 2")
print(len(result))
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 83c20911-4a5d-4d62-becd-7ed29ebb549c
OPTION_1: Create a second config dictionary with a different thread_id and use it for the weather-style message
OPTION_2_ID: 1ca1f90f-830b-4257-8139-023882ea7a3d
OPTION_2: Replace the store dictionary with a plain list so messages are appended without any key
OPTION_3_ID: cc13bdd9-96f0-43a2-a96c-7ab8c8b690fe
OPTION_3: Remove the "configurable" key from the config dictionary entirely
OPTION_4_ID: 233ddbff-09c8-4070-b224-f8df864371ac
OPTION_4: Call invoke three times using the exact same message text each time
CORRECT_OPTION: OPTION_1
EXPLANATION: Giving the weather-style message its own config with a distinct thread_id makes the checkpointer start a separate conversation for it, keeping it isolated from the greeting-style history saved under thread_id "1".
BLOOM_LEVEL: ANALYZE
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Thread Identification
CONCEPT: configuring_thread_id_conversations
QUESTION_ID: c3956b57-c122-4226-ac67-a1e6dee7ff33
QUESTION_KEY: thread_id_config_q3_cfun
BASE_QUESTION_KEYS: thread_id_config_q3
QUESTION_TEXT: What does the given code accomplish overall?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: differentiate_conversation_threads
CODE: store = {}
def invoke(config, message):
    thread_id = config["configurable"]["thread_id"]
    store.setdefault(thread_id, []).append(message)
    return store[thread_id]
config_1 = {"configurable": {"thread_id": "1"}}
config_2 = {"configurable": {"thread_id": "2"}}
invoke(config_1, "Show me GenAI jobs")
invoke(config_2, "Search AI jobs")
invoke(config_1, "Tell me about Job 2")
print(store)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 4403a4ad-2e6e-4b9d-8008-0ba8f22a8731
OPTION_1: It keeps each thread_id's messages in its own separate list, mimicking how a checkpointer isolates one conversation from another
OPTION_2_ID: 1da399ff-c959-4a13-a271-4faa45bddb09
OPTION_2: It deletes older messages from every thread_id once a new message arrives
OPTION_3_ID: ef7222a8-e898-40a6-acec-e15bc4a89df4
OPTION_3: It combines all messages from every thread_id into a single shared conversation list
OPTION_4_ID: d87ca6f4-70cd-4332-9d56-1e30f01482ed
OPTION_4: It sends every message to a persistent database such as SqliteSaver or PostgresSaver
CORRECT_OPTION: OPTION_1
EXPLANATION: The store dictionary keys messages by thread_id, so each thread_id accumulates only its own messages, mirroring how a checkpointer uses thread_id to keep conversations separate.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Thread Identification
CONCEPT: configuring_thread_id_conversations
QUESTION_ID: 92ded8cb-73e4-4b4f-baa5-c08c8d3756b5
QUESTION_KEY: thread_id_config_q3_clogic
BASE_QUESTION_KEYS: thread_id_config_q3
QUESTION_TEXT: What does the if statement inside the invoke function accomplish?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: differentiate_conversation_threads
CODE: store = {}
def invoke(config, message):
    thread_id = config["configurable"]["thread_id"]
    if thread_id not in store:
        store[thread_id] = []
    store[thread_id].append(message)
    return store[thread_id]
config_1 = {"configurable": {"thread_id": "1"}}
config_2 = {"configurable": {"thread_id": "2"}}
invoke(config_1, "Show me GenAI jobs")
invoke(config_2, "Search for AI Engineer roles")
invoke(config_1, "Tell me about Job 2")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: c8f92efa-8c62-40ab-b6f5-0a8a37186644
OPTION_1: It creates a new empty message list only the first time a thread_id is seen, so each thread_id keeps building its own separate history afterward
OPTION_2_ID: 69328fae-8cd3-499b-8024-fcb52533ec7e
OPTION_2: It merges the histories of all thread_id values into one combined list every time invoke runs
OPTION_3_ID: df8a5092-83b0-4024-b404-0c39c4511e2b
OPTION_3: It deletes the existing history for a thread_id every time invoke is called, starting a fresh list each call
OPTION_4_ID: a68f6b08-8ee7-4508-a4d3-cdcbe3da5a7f
OPTION_4: It checks whether a checkpointer object has been passed into the config dictionary
CORRECT_OPTION: OPTION_1
EXPLANATION: The condition only initializes a fresh list the first time a given thread_id appears; on later calls with the same thread_id, the existing list is reused and appended to, keeping each thread's history separate and growing correctly.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Context Overflow Strategies
CONCEPT: managing_context_overflow
QUESTION_ID: 3c3b68c0-a41a-40d3-821a-dc0eea28f402
QUESTION_KEY: context_overflow_q4_v2
BASE_QUESTION_KEYS: context_overflow_q4
QUESTION_TEXT: Which consequence occurs when a conversation's message history becomes too large for the LLM's context window?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_context_overflow_problem
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1f006164-8310-4b80-bbc0-9dd533c3da4c
OPTION_1: The model gets distracted by old messages and responses slow down
OPTION_2_ID: 800a8901-c7d9-4436-8333-f5048b7c7753
OPTION_2: The checkpointer automatically switches from RAM to a database
OPTION_3_ID: a1c6823e-197b-45d3-815c-bd446d569186
OPTION_3: The thread_id changes so a brand new conversation begins
OPTION_4_ID: 5fc98f50-ecb1-47e0-83a4-5fb44fa5c07b
OPTION_4: The agent stops calling its tools until history is trimmed
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because an overgrown conversation exceeds the LLM's context window, distracting the model and causing slower, costlier responses
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Context Overflow Strategies
CONCEPT: managing_context_overflow
QUESTION_ID: 45771940-4184-459e-b256-65b6a9ae4941
QUESTION_KEY: context_overflow_q4_fill
BASE_QUESTION_KEYS: context_overflow_q4
QUESTION_TEXT: As a conversation grows too large, it can exceed the LLM's \_\_\_\_\_\_\_, causing distraction and slower responses.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_context_overflow_problem
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 87bd7951-a1f6-465b-8729-0c5aeb359415
OPTION_1: context window
OPTION_2_ID: 35b80a21-df06-4842-a5d4-6a786eb8aa33
OPTION_2: thread_id
OPTION_3_ID: 8e63da65-62b3-4278-b25a-d52c23db355b
OPTION_3: checkpointer
OPTION_4_ID: 31a1f4c7-4bba-43f8-8368-d804a837a1d7
OPTION_4: system prompt
CORRECT_OPTION: OPTION_1
EXPLANATION: The correct fill-in is context window because a growing conversation can exceed the LLM's context window and distract it with old messages
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Context Overflow Strategies
CONCEPT: managing_context_overflow
QUESTION_ID: a92311c5-93bf-488b-ac5c-a47f1b05a9d9
QUESTION_KEY: context_overflow_q4_tf_true
BASE_QUESTION_KEYS: context_overflow_q4
QUESTION_TEXT: A growing conversation history can lead to slower responses and higher costs.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_context_overflow_problem
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1e45b398-bfe8-4784-8891-15cba4987cc8
OPTION_1: True
OPTION_2_ID: 14124975-12f0-4928-9a48-9a70b28e8cbd
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This is true because as conversations grow they can exceed the context window, distract the model, and cause slower, costlier responses
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Context Overflow Strategies
CONCEPT: managing_context_overflow
QUESTION_ID: a1709766-dd49-42a5-8a88-517afca2a12b
QUESTION_KEY: context_overflow_q4_tf_false
BASE_QUESTION_KEYS: context_overflow_q4
QUESTION_TEXT: A growing conversation history has no impact on response speed or cost.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_context_overflow_problem
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8ec56ee9-e29b-4751-886f-54660e5647de
OPTION_1: True
OPTION_2_ID: 1ea94fe6-93d2-4466-865d-2345c8f53549
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 is correct because a growing conversation history exceeds the context window and does slow responses while raising costs
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Context Overflow Strategies
CONCEPT: managing_context_overflow
QUESTION_ID: 94fdaecf-dc05-4890-8d8d-d89690523df6
QUESTION_KEY: context_overflow_q4_sb_two
BASE_QUESTION_KEYS: context_overflow_q4
QUESTION_TEXT: Statement I: A growing conversation history can exceed the LLM's context window. Statement II: A growing conversation history can distract the model with old messages. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_context_overflow_problem
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 89287aec-4d92-4f23-b6bb-e1ca108e7bb3
OPTION_1: Only Statement I
OPTION_2_ID: d25c610a-dfdd-4512-bf25-7d3e4746b23e
OPTION_2: Only Statement II
OPTION_3_ID: c6a350cd-1068-42de-a3d3-bd6e54f1f708
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 5e84b474-5ce8-402f-b43b-d5520a929ef9
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct because a growing conversation can exceed the context window and distract the model with old messages
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Context Overflow Strategies
CONCEPT: managing_context_overflow
QUESTION_ID: f141a485-fe7d-4d3c-a2be-9fc238ce1cd3
QUESTION_KEY: context_overflow_q4_multi
BASE_QUESTION_KEYS: context_overflow_q4
QUESTION_TEXT: Which problems arise as a conversation's saved messages keep growing?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_context_overflow_problem
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1faf90f9-f886-4eec-a362-9b75ffaea92e
OPTION_1: Exceeding the LLM's context window
OPTION_2_ID: f6fc0e0c-b385-429c-9dce-ccac1714d9b9
OPTION_2: The model getting distracted by old messages
OPTION_3_ID: 75c8de08-0f07-40e5-a238-e7fe4aebd41d
OPTION_3: Slower responses and higher costs
OPTION_4_ID: 56ef4cae-3f3d-4f8b-8ab1-7c34c2e8cf80
OPTION_4: The checkpointer permanently stopping message saving
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Options 1, 2 and 3 are correct because a growing conversation can exceed the context window, distract the model, and cause slower, costlier responses
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Context Overflow Strategies
CONCEPT: managing_context_overflow
QUESTION_ID: 68ab7699-ce47-461e-93ee-a29ba14557bf
QUESTION_KEY: context_overflow_q4_all
BASE_QUESTION_KEYS: context_overflow_q4
QUESTION_TEXT: Which of these are problems caused by a growing conversation history?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_context_overflow_problem
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1a4e1328-56c6-4f5f-bfb6-bb1130f46b75
OPTION_1: Exceeding the LLM's context window
OPTION_2_ID: aad99f57-6b56-4ab4-a318-4d7df3ebdea8
OPTION_2: The model getting distracted by old messages
OPTION_3_ID: f4a5cb54-89d7-4585-a5ca-a79013e5ebc1
OPTION_3: Slower responses and higher costs
OPTION_4_ID: 20f564ed-ad09-4bbf-9b7e-43923cfe4775
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct because a growing conversation can exceed the context window, distract the model, and cause slower, costlier responses
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Context Overflow Strategies
CONCEPT: managing_context_overflow
QUESTION_ID: 4542a5a2-240c-415a-91c2-d4ce901db29a
QUESTION_KEY: context_overflow_q4_none
BASE_QUESTION_KEYS: context_overflow_q4
QUESTION_TEXT: Which of these correctly describes a problem caused by a growing conversation history?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_context_overflow_problem
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ddf0c201-906e-4303-92f9-ab8e40036a34
OPTION_1: The checkpointer stops saving messages automatically
OPTION_2_ID: c5a8002c-ba88-4402-a3b1-dd11da8c8d82
OPTION_2: The thread_id changes to start a new conversation
OPTION_3_ID: ce334ab6-ea31-43d8-bf48-00c9dd478656
OPTION_3: The agent permanently loses access to its tools
OPTION_4_ID: bba601fd-100e-4840-861a-57f801949ebd
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options are correct because growing history actually causes context window overflow, model distraction, and slower costlier responses, not these listed effects
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LangGraph Agents
SUB_TOPIC: Context Overflow Strategies
CONCEPT: managing_context_overflow
QUESTION_ID: 11e2e7ac-7d87-4a6d-bc85-7981d497596c
QUESTION_KEY: context_overflow_q4_match
BASE_QUESTION_KEYS: context_overflow_q4
QUESTION_TEXT: Match the context overflow strategy in List I with its description in List II. List I: A. Trim Messages, B. Delete Messages, C. Summarize Messages. List II: 1. Remove first few messages and retain last N messages, 2. Delete messages from state permanently, 3. Replace earlier messages with a summary.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_context_overflow_problem
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0a05b465-7d4d-4673-8dd0-94f788bda947
OPTION_1: A-1, B-2, C-3
OPTION_2_ID: a5096174-f252-4d9b-9318-ed51017232c3
OPTION_2: A-2, B-1, C-3
OPTION_3_ID: 5ed54896-194d-4690-8212-b3ebb7f8af01
OPTION_3: A-3, B-1, C-2
OPTION_4_ID: 6a97bea1-72bf-4e7e-a31e-e189cc9407a2
OPTION_4: A-1, B-3, C-2
CORRECT_OPTION: OPTION_1
EXPLANATION: A-1, B-2, C-3 is correct because Trim Messages retains last N messages, Delete Messages removes them permanently, and Summarize Messages replaces earlier ones with a summary
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Short-term Memory for Agents
SUB_TOPIC: Overflow Strategies
CONCEPT: applying_overflow_strategies
QUESTION_ID: 01c3ff26-b97c-4007-987f-f3842e51e2e8
QUESTION_KEY: overflow_strategies_q5_v2
BASE_QUESTION_KEYS: overflow_strategies_q5
QUESTION_TEXT: A team wants to permanently discard old messages from the agent's saved state, not just hide them from context. Which strategy achieves this?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_overflow_strategies
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ae62e4ef-99b8-41f4-a248-1428c317cfe3
OPTION_1: Trim Messages, since it keeps only the last N messages
OPTION_2_ID: 76d9f76f-d0f4-4b28-b20c-a9a1ec7936b2
OPTION_2: Delete Messages, since it removes messages permanently from state
OPTION_3_ID: 5d76b91b-905c-4a42-9726-d034459cba17
OPTION_3: Summarize Messages, since it condenses messages into a summary
OPTION_4_ID: 2a101550-3ad7-4588-9c14-390e54bff699
OPTION_4: Custom Strategies, since they filter messages based on type
CORRECT_OPTION: OPTION_2
EXPLANATION: Delete Messages permanently removes messages from the LangGraph state, unlike Trim Messages which just excludes older messages from context or Summarize Messages which replaces them with a condensed version.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Short-term Memory for Agents
SUB_TOPIC: Overflow Strategies
CONCEPT: applying_overflow_strategies
QUESTION_ID: d2d7d120-2c1e-4544-a6a0-17078cbb6970
QUESTION_KEY: overflow_strategies_q5_fill
BASE_QUESTION_KEYS: overflow_strategies_q5
QUESTION_TEXT: Removing the first few messages while retaining only the last N messages is called \_\_\_\_\_\_\_.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_overflow_strategies
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 01776bd9-9603-4d3d-9b6e-6d476599adea
OPTION_1: Trim Messages
OPTION_2_ID: b7ac5a4a-8cab-4325-90fb-0ac01c2b05c1
OPTION_2: Delete Messages
OPTION_3_ID: 0ec4114a-1158-4b30-95e7-7eb26c3a336b
OPTION_3: Summarize Messages
OPTION_4_ID: cb0e1a33-a808-4189-9d71-4f2bbb459c5e
OPTION_4: Custom Strategies
CORRECT_OPTION: OPTION_1
EXPLANATION: Trim Messages removes the first few messages and retains only the last N messages to keep the context window within limits.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Short-term Memory for Agents
SUB_TOPIC: Overflow Strategies
CONCEPT: applying_overflow_strategies
QUESTION_ID: 78084fb6-9420-4182-a714-3e2e5dfc191b
QUESTION_KEY: overflow_strategies_q5_tf_true
BASE_QUESTION_KEYS: overflow_strategies_q5
QUESTION_TEXT: Delete Messages removes messages from the LangGraph state permanently.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_overflow_strategies
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0685630a-4e74-4b41-b388-50bc8d57beea
OPTION_1: True
OPTION_2_ID: ab4e3b49-153f-4b86-9bf8-a68653cee8d4
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This is true — Delete Messages removes messages from the LangGraph state permanently, unlike trimming or summarizing which retain some form of the content.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Short-term Memory for Agents
SUB_TOPIC: Overflow Strategies
CONCEPT: applying_overflow_strategies
QUESTION_ID: 0632f19a-2f98-46cd-a36e-42726237d7b1
QUESTION_KEY: overflow_strategies_q5_tf_false
BASE_QUESTION_KEYS: overflow_strategies_q5
QUESTION_TEXT: Summarize Messages retains the exact original wording of earlier messages.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_overflow_strategies
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7735aa25-9482-4611-9abd-e2f4af562b8f
OPTION_1: True
OPTION_2_ID: 7b5e47a3-80dd-42f9-9112-c076ae4b999a
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This is false — Summarize Messages replaces earlier messages with a condensed summary, so the exact original wording is not retained.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Short-term Memory for Agents
SUB_TOPIC: Overflow Strategies
CONCEPT: applying_overflow_strategies
QUESTION_ID: 0a6b5a59-7ef2-466b-93dd-d1a8d58da62e
QUESTION_KEY: overflow_strategies_q5_sb_two
BASE_QUESTION_KEYS: overflow_strategies_q5
QUESTION_TEXT: Statement I: Trim Messages removes the first few messages while retaining the last N messages. Statement II: Summarize Messages condenses earlier messages and replaces them with a summary. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_overflow_strategies
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6303bbd9-ccd2-4069-acd3-d249eea2d8f3
OPTION_1: Only Statement I
OPTION_2_ID: 4f14717e-be00-47fb-a79e-5d61ddaf8d5b
OPTION_2: Only Statement II
OPTION_3_ID: 1cf5de6a-75d1-4ba9-9dac-c8a53ab27c18
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 05ba4cc2-ffca-4fbc-aabf-6b98be8df893
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct — Trim Messages retains the last N messages by removing the earliest ones, and Summarize Messages condenses earlier messages into a summary.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Short-term Memory for Agents
SUB_TOPIC: Overflow Strategies
CONCEPT: applying_overflow_strategies
QUESTION_ID: 31420ecd-2148-48ad-956d-90a9716ebb84
QUESTION_KEY: overflow_strategies_q5_multi
BASE_QUESTION_KEYS: overflow_strategies_q5
QUESTION_TEXT: Which of the following are strategies for handling context overflow in short-term memory?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_overflow_strategies
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c9d5940b-53b7-4360-b14a-47efd3d5ef96
OPTION_1: Trim Messages
OPTION_2_ID: c1535408-c1fb-4db7-9ea8-0c3862225f9e
OPTION_2: Delete Messages
OPTION_3_ID: 42246717-a91c-4b32-a51d-59ed32aa2697
OPTION_3: Summarize Messages
OPTION_4_ID: 39750c4f-d579-4b8f-bf56-1d3e374e73a7
OPTION_4: Persistent Checkpointers
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Trim Messages, Delete Messages, and Summarize Messages are all strategies for handling context overflow, whereas Persistent Checkpointers refers to saving conversation state, not managing overflow.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Short-term Memory for Agents
SUB_TOPIC: Overflow Strategies
CONCEPT: applying_overflow_strategies
QUESTION_ID: 5d9b66ce-6637-46a6-abb5-7bd6379f35c3
QUESTION_KEY: overflow_strategies_q5_all
BASE_QUESTION_KEYS: overflow_strategies_q5
QUESTION_TEXT: Which of the following correctly describes a context overflow strategy?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_overflow_strategies
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 95a3b78b-a92b-4593-8c56-c929859f67db
OPTION_1: Trim Messages removes the first few messages and retains the last N
OPTION_2_ID: 06baf3a8-4a7b-4666-8d77-ec90a0404d0a
OPTION_2: Delete Messages removes messages from the LangGraph state permanently
OPTION_3_ID: 9a377015-cce2-4276-a67e-e45b837d4442
OPTION_3: Summarize Messages condenses earlier messages into a summary
OPTION_4_ID: cf8ae5a0-3f41-4368-bec1-34e84049617b
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three statements are correct — Trim Messages retains only the last N messages, Delete Messages permanently removes messages from state, and Summarize Messages condenses earlier messages into a summary, making All of the given options correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Short-term Memory for Agents
SUB_TOPIC: Overflow Strategies
CONCEPT: applying_overflow_strategies
QUESTION_ID: 4944be14-5c2e-404a-8030-6b16601a41bd
QUESTION_KEY: overflow_strategies_q5_none
BASE_QUESTION_KEYS: overflow_strategies_q5
QUESTION_TEXT: Which of the following correctly describes a context overflow strategy?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_overflow_strategies
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cfcdf2ed-dc2f-464a-a7db-7be1096c27ac
OPTION_1: Trim Messages permanently deletes messages from the LangGraph state
OPTION_2_ID: 86afac0f-c9c1-423d-9b3f-2ebe9d4e9a44
OPTION_2: Delete Messages condenses earlier messages into a summary
OPTION_3_ID: 75b46968-61f0-4c6f-902d-1ac1f72f6f9a
OPTION_3: Summarize Messages retains the last N messages by removing the earliest ones
OPTION_4_ID: 213c01b5-b71f-47fa-95b7-df1dcdaa09d3
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the statements is correct — Trim Messages only excludes older messages from context rather than deleting them from state, Delete Messages removes messages rather than summarizing them, and Summarize Messages condenses messages rather than retaining the last N, so None of the given options is correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Short-term Memory for Agents
SUB_TOPIC: Overflow Strategies
CONCEPT: applying_overflow_strategies
QUESTION_ID: 9d7fd2ef-bbe6-40eb-9dc3-88c9808072fa
QUESTION_KEY: overflow_strategies_q5_match
BASE_QUESTION_KEYS: overflow_strategies_q5
QUESTION_TEXT: List I shows overflow strategies and List II shows their descriptions. Match each strategy with its description.
List I
A. Trim Messages
B. Delete Messages
C. Summarize Messages
List II
1. Removes messages from the LangGraph state permanently
2. Removes the first few messages while retaining the last N
3. Condenses earlier messages and replaces them with a summary
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_overflow_strategies
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f98ac10b-f8db-4ddf-8b87-50db90fbce1a
OPTION_1: A-2, B-1, C-3
OPTION_2_ID: bb376952-a6fc-45f4-b36b-af4125000ff7
OPTION_2: A-1, B-2, C-3
OPTION_3_ID: 55fba406-0514-4d83-9c80-147664717bf3
OPTION_3: A-3, B-1, C-2
OPTION_4_ID: ba6a6f27-e92e-4400-b610-367c417d39fb
OPTION_4: A-2, B-3, C-1
CORRECT_OPTION: OPTION_1
EXPLANATION: Trim Messages matches removing the first few messages while retaining the last N (A-2), Delete Messages matches permanently removing messages from state (B-1), and Summarize Messages matches condensing earlier messages into a summary (C-3).
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
