TOPIC: Building Multi Agent Systems
SUB_TOPIC: Frameworks
CONCEPT: comparing_multiagent_frameworks
QUESTION_ID: 899658b4-5ee5-4bb8-be5b-4a5199e7187e
QUESTION_KEY: mas_framework_comparison_01
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which framework is built for AI agents that communicate directly with each other, as opposed to working within a defined team structure?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: comparing_multiagent_frameworks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6acc82ab-acbe-46ff-913f-a3c96c191f64
OPTION_1: LangChain
OPTION_2_ID: e8d6b11c-d8be-4062-8ca5-54a2525dfd14
OPTION_2: AutoGen
OPTION_3_ID: 422e3ff3-9355-4263-9401-c6f1e916fa33
OPTION_3: CrewAI
OPTION_4_ID: 0cc37c9f-e4aa-4347-a1c3-3b32721f137e
OPTION_4: OpenAI Swarm
CORRECT_OPTION: OPTION_2
EXPLANATION: AutoGen is described as enabling AI agents that talk to each other, while CrewAI focuses on team-based collaboration, OpenAI Swarm uses graph-based multi-step workflows, and LangChain is used for building LLM-powered applications.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Using CrewAI
CONCEPT: identifying_crewai_core_components
QUESTION_ID: 6ee7d039-a61c-4598-8a4e-34118aac81ad
QUESTION_KEY: mas_crewai_core_components_01
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A system defines individual AI specialists with their own roles, assigns them specific jobs with an expected output, and organizes the whole team under a coordination process. Which three `CrewAI` components correspond to these three elements, in order?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: map_crewai_components_to_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4d6fa800-6c9e-4386-9ae6-bc378a0b34a8
OPTION_1: Agents, Tasks, Crew
OPTION_2_ID: 66b984a0-0f65-4add-9889-be60f1958d51
OPTION_2: Tools, Roles, Process
OPTION_3_ID: a7e93c9d-647a-4ddc-8369-a42005c69869
OPTION_3: Roles, Goals, Backstories
OPTION_4_ID: 2eb723c1-d734-4527-ac6f-6196ec674957
OPTION_4: Sequential, Hierarchical, Parallel
CORRECT_OPTION: OPTION_1
EXPLANATION: Agents are the AI specialists carrying out roles, Tasks are the specific jobs with expected outputs assigned to them, and Crew is the overall team organized under a defined process, so Agents, Tasks, Crew correctly matches the three elements described.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Agents
CONCEPT: defining_crewai_agent_attributes
QUESTION_ID: 8b41174b-2dd4-454b-bed9-de32b12b2896
QUESTION_KEY: mas_crewai_agent_attributes_01
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A content writer agent is equipped with a web search capability and a document creation capability. Which agent attribute do these capabilities represent?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_crewai_agent_attributes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0f298964-f526-495a-b726-2cb29cf1fd34
OPTION_1: Goal
OPTION_2_ID: d325d579-0ce9-4981-a9e0-82e1ad0ce6ba
OPTION_2: Backstory
OPTION_3_ID: 10c8c340-ab8e-40db-9f1b-117c3c7956bf
OPTION_3: Tools
OPTION_4_ID: ed850561-9ebb-432b-9df8-41946938914f
OPTION_4: Role
CORRECT_OPTION: OPTION_3
EXPLANATION: Tools are the capabilities an agent can use, such as web search and document creation, and are distinct from its role, goal, and backstory.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Tasks
CONCEPT: structuring_crewai_tasks
QUESTION_ID: 16568544-7683-442b-8cd3-32ff9b83941a
QUESTION_KEY: mas_crewai_task_structure_01
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A task tells an agent to use a research report to craft a blog post but never states what form the final result should take. Which element of the task definition is missing?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: structuring_crewai_tasks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a0907807-0275-4418-9747-282730b64132
OPTION_1: Expected output
OPTION_2_ID: 70c19b24-706d-48ec-9b98-058741049a1e
OPTION_2: Task description
OPTION_3_ID: 613a0d2d-a0e1-4b55-9468-82816611c443
OPTION_3: Assigned agent
OPTION_4_ID: b3bfc3d1-b854-483e-bc6f-17c49763a076
OPTION_4: Tools required
CORRECT_OPTION: OPTION_1
EXPLANATION: A properly structured task needs a clear description, an assigned agent, and an expected output, so leaving out the form of the final result means the expected output is missing.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Crew
CONCEPT: understanding_crew_process_types
QUESTION_ID: 35073d58-1eca-4929-885d-7178757375db
QUESTION_KEY: mas_crew_process_types_01
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: In a crew where one agent oversees and manages the work carried out by the other agents, which process type is in use?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_crew_process_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 38092fad-0c21-4d33-981f-1d05a7dd3e66
OPTION_1: Sequential
OPTION_2_ID: e63fc4cb-e87f-4e43-bd68-b3db936c71f0
OPTION_2: Parallel
OPTION_3_ID: 265d6935-c737-4bf6-90a0-5884444702af
OPTION_3: Hierarchical
OPTION_4_ID: 35b7d1da-093f-4da4-b1b3-5491460656da
OPTION_4: Autonomous
CORRECT_OPTION: OPTION_3
EXPLANATION: A hierarchical process has one agent managing others, unlike a sequential process where agents work one after another or a parallel process where agents work simultaneously.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Frameworks for Multi-Agent Systems
CONCEPT: Framework capabilities and use-case fit
QUESTION_ID: f6f60486-67a2-44e6-9243-8d3899d8dd1d
QUESTION_KEY: mas_framework_comparison_01_v2
BASE_QUESTION_KEYS: mas_framework_comparison_01
QUESTION_TEXT: A team wants agents to pass through a sequence of steps organized as a graph, with each step handled by a different agent. Which framework best fits this need?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: comparing_multiagent_frameworks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6ea8a997-45b5-4d53-9e06-48cab3b67205
OPTION_1: CrewAI
OPTION_2_ID: e0f8d4e1-104e-4cca-8daf-15e4b33daf22
OPTION_2: AutoGen
OPTION_3_ID: 29a00716-a935-4432-9c7c-c7cab0def2be
OPTION_3: LangChain
OPTION_4_ID: 0d505a5c-28ae-45ef-bc1f-bf35f137db56
OPTION_4: OpenAI Swarm
CORRECT_OPTION: OPTION_4
EXPLANATION: OpenAI Swarm fits this need since it supports graph-based multi-step agent workflows, while CrewAI focuses on team collaboration, AutoGen on agent-to-agent conversation, and LangChain on building general LLM-powered applications
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Frameworks
CONCEPT: comparing_multiagent_frameworks
QUESTION_ID: b8926527-564d-416a-807f-f0eb7264f34f
QUESTION_KEY: mas_framework_comparison_01_fill
BASE_QUESTION_KEYS: mas_framework_comparison_01
QUESTION_TEXT: \_\_\_\_\_\_\_ is the framework described for building LLM-powered applications
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: comparing_multiagent_frameworks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c6d11dad-ac08-402e-aae0-1457e33f50d8
OPTION_1: LangChain
OPTION_2_ID: 71637e75-f467-4cc0-9179-4a223bbc4839
OPTION_2: CrewAI
OPTION_3_ID: 723454e1-a275-48d7-ae89-b998d86f7194
OPTION_3: AutoGen
OPTION_4_ID: df4377e0-fc6d-4d60-aa07-c19d85008ecb
OPTION_4: OpenAI Swarm
CORRECT_OPTION: OPTION_1
EXPLANATION: LangChain is the framework described for building LLM-powered applications, distinct from CrewAI, AutoGen, and OpenAI Swarm which focus on team collaboration, agent communication, and workflow graphs respectively
BLOOM_LEVEL: REMEMBER
TOUGHNESS: EASY
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Frameworks
CONCEPT: comparing_multiagent_frameworks
QUESTION_ID: 8a1d1c72-0d60-4712-b594-e7d575baf14a
QUESTION_KEY: mas_framework_comparison_01_tf_true
BASE_QUESTION_KEYS: mas_framework_comparison_01
QUESTION_TEXT: CrewAI is described as enabling team-based AI agents working together
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: comparing_multiagent_frameworks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bf14cec7-89b8-4231-bed9-41f0fdd2c5a0
OPTION_1: True
OPTION_2_ID: 1ff5f0c6-7ac2-46eb-a7fb-7fe99253d3af
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This is true because CrewAI is described as team-based AI agents working together, unlike AutoGen, OpenAI Swarm, or LangChain
BLOOM_LEVEL: REMEMBER
TOUGHNESS: EASY
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Frameworks
CONCEPT: comparing_multiagent_frameworks
QUESTION_ID: 518ff564-3940-474e-88d3-a944e4e726ca
QUESTION_KEY: mas_framework_comparison_01_tf_false
BASE_QUESTION_KEYS: mas_framework_comparison_01
QUESTION_TEXT: AutoGen is described as the framework offering graph-based multi-step agent workflows
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: comparing_multiagent_frameworks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8cc59765-41bd-4de1-b55a-9709c12a2779
OPTION_1: True
OPTION_2_ID: bbeb2ee7-e420-4df6-92ce-d4eb089ba000
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This is false because graph-based multi-step agent workflows describe OpenAI Swarm, while AutoGen is described as AI agents that talk to each other
BLOOM_LEVEL: REMEMBER
TOUGHNESS: EASY
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Frameworks for Multi-Agent Systems
CONCEPT: Framework capabilities and use-case fit
QUESTION_ID: 27f7df5e-ab73-4403-9c85-c046ccf155c7
QUESTION_KEY: mas_framework_comparison_01_sb_two
BASE_QUESTION_KEYS: mas_framework_comparison_01
QUESTION_TEXT: Statement I: A team building a system where two agents exchange messages back and forth to refine an answer would choose AutoGen. Statement II: A team building a general LLM-powered application without needing multiple specialized agents would choose OpenAI Swarm. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: comparing_multiagent_frameworks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d5189b6f-8e16-4f71-a7aa-5d2283364646
OPTION_1: Only Statement I
OPTION_2_ID: 6e303fea-00ca-46d8-a342-a8afb4540892
OPTION_2: Only Statement II
OPTION_3_ID: 57efd723-c65d-42e2-8994-1541d19bf9c3
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: a01caf8c-d986-4f99-8f52-9307c3390585
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because AutoGen fits back-and-forth agent conversation, while a general LLM-powered application without multiple specialized agents fits LangChain, not OpenAI Swarm
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Frameworks for Multi-Agent Systems
CONCEPT: Framework capabilities and use-case fit
QUESTION_ID: 50a97e99-ed5e-46a7-9edf-b1a600dab2e0
QUESTION_KEY: mas_framework_comparison_01_multi
BASE_QUESTION_KEYS: mas_framework_comparison_01
QUESTION_TEXT: Which of the following frameworks are explicitly described as agents working together or communicating directly with each other?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: comparing_multiagent_frameworks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9e2ff0a3-5317-4334-ad28-26b44402689f
OPTION_1: CrewAI
OPTION_2_ID: 6cef6bd0-e490-40e1-b3cb-58107739022f
OPTION_2: AutoGen
OPTION_3_ID: 389096c6-45f7-4599-8f02-af3e04e00928
OPTION_3: OpenAI Swarm
OPTION_4_ID: 4223853e-8523-4769-a016-deae4d7ab40b
OPTION_4: LangChain
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: CrewAI and AutoGen are correct because CrewAI is described as team-based agents working together and AutoGen as agents that talk to each other, both explicitly indicating direct interaction, while OpenAI Swarm is described only as graph-based multi-step workflows and LangChain as building LLM-powered applications, neither mentioning direct agent interaction
BLOOM_LEVEL: ANALYZE
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Frameworks
CONCEPT: comparing_multiagent_frameworks
QUESTION_ID: a8f445a4-b10a-4b3d-965f-088557015f51
QUESTION_KEY: mas_framework_comparison_01_all
BASE_QUESTION_KEYS: mas_framework_comparison_01
QUESTION_TEXT: Which of the following statements about multi-agent frameworks is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: comparing_multiagent_frameworks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 82d24bba-bb0b-466d-b4e6-2631f980a2c5
OPTION_1: CrewAI is described as team-based AI agents working together
OPTION_2_ID: 5a512b90-0739-44b4-9e34-65ecb2979750
OPTION_2: AutoGen is described as AI agents that talk to each other
OPTION_3_ID: 75433c18-6fb6-4c44-a73a-8241d53c5606
OPTION_3: OpenAI Swarm is described as graph-based multi-step agent workflows
OPTION_4_ID: 076e3c22-2263-4bbc-aa8b-454116f8ebba
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct since CrewAI, AutoGen, and OpenAI Swarm are each accurately described by their respective statements
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Frameworks
CONCEPT: comparing_multiagent_frameworks
QUESTION_ID: 10968e48-ab56-4115-923f-721c358f2a4a
QUESTION_KEY: mas_framework_comparison_01_none
BASE_QUESTION_KEYS: mas_framework_comparison_01
QUESTION_TEXT: Which statement correctly matches a framework with its description?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: comparing_multiagent_frameworks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 68e78cbc-7123-4834-8471-e09cf2bafd0e
OPTION_1: AutoGen is described as team-based AI agents working together
OPTION_2_ID: b4b5479d-c70b-4b84-a7ef-bcebf48b2896
OPTION_2: LangChain is described as AI agents that talk to each other
OPTION_3_ID: 5e842eef-a01d-45ba-82ce-3a5e70bf9785
OPTION_3: CrewAI is described as graph-based multi-step agent workflows
OPTION_4_ID: 8a52c820-da5a-41e5-a6d8-e379e7a7e04b
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because team-based agents describes CrewAI, agents talking to each other describes AutoGen, and graph-based multi-step workflows describes OpenAI Swarm, not the pairings listed
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Frameworks for Multi-Agent Systems
CONCEPT: Framework capabilities and use-case fit
QUESTION_ID: 4183bbdd-b822-4907-850d-00bb975479eb
QUESTION_KEY: mas_framework_comparison_01_match
BASE_QUESTION_KEYS: mas_framework_comparison_01
QUESTION_TEXT: Match the framework in List I with its description in List II. List I: A. CrewAI, B. AutoGen, C. OpenAI Swarm, D. LangChain. List II: 1. Team-based AI agents working together, 2. AI agents that talk to each other, 3. Graph-based multi-step agent workflows, 4. Building LLM-powered applications
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: comparing_multiagent_frameworks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d407f872-d104-4140-b626-9f036e06b9df
OPTION_1: CrewAI - Team-based AI agents working together, AutoGen - AI agents that talk to each other, OpenAI Swarm - Graph-based multi-step agent workflows, LangChain - Building LLM-powered applications
OPTION_2_ID: 8682206a-c502-47a9-9c04-b35037eaf963
OPTION_2: CrewAI - AI agents that talk to each other, AutoGen - Team-based AI agents working together, OpenAI Swarm - Building LLM-powered applications, LangChain - Graph-based multi-step agent workflows
OPTION_3_ID: f016a1d4-3faf-4d95-9ead-34db323c281b
OPTION_3: CrewAI - Graph-based multi-step agent workflows, AutoGen - Building LLM-powered applications, OpenAI Swarm - Team-based AI agents working together, LangChain - AI agents that talk to each other
OPTION_4_ID: a7f60c4d-f3ff-4dcc-a02e-07fa69e96a0b
OPTION_4: CrewAI - Building LLM-powered applications, AutoGen - Graph-based multi-step agent workflows, OpenAI Swarm - AI agents that talk to each other, LangChain - Team-based AI agents working together
CORRECT_OPTION: OPTION_1
EXPLANATION: The correct pairing is CrewAI with team-based agents working together,
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: UNSPECIFIED
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Using CrewAI
CONCEPT: identifying_crewai_core_components
QUESTION_ID: c6fb78f7-8dc7-45ac-8596-e1a017fb851c
QUESTION_KEY: mas_crewai_core_components_01_v2
BASE_QUESTION_KEYS: mas_crewai_core_components_01
QUESTION_TEXT: Which CrewAI component is defined by a role, a goal, a backstory, and tools?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: map_crewai_components_to_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fa05ebdd-e43c-40f5-810a-9fd57672a228
OPTION_1: Agent
OPTION_2_ID: 6c57eba9-c0a5-4082-a89a-86a2654f48c5
OPTION_2: Task
OPTION_3_ID: 0a4c0ebb-959b-4770-90a9-8437b8dfab55
OPTION_3: Crew
OPTION_4_ID: afd6afee-0423-4e34-ac01-ee750be5b2ac
OPTION_4: Process
CORRECT_OPTION: OPTION_1
EXPLANATION: An Agent in CrewAI is defined by a role, a goal, a backstory, and tools, making Agent the correct answer.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Using CrewAI
CONCEPT: identifying_crewai_core_components
QUESTION_ID: c021b912-7c44-4bd0-a50e-8b8fde8d935f
QUESTION_KEY: mas_crewai_core_components_01_fill
BASE_QUESTION_KEYS: mas_crewai_core_components_01
QUESTION_TEXT: In CrewAI, the \_\_\_\_\_\_\_ is the complete team of agents working together under a defined process.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: map_crewai_components_to_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6f4b5a8f-9b73-4b0b-89b3-322b00ce4462
OPTION_1: Crew
OPTION_2_ID: e0fd05a6-d3e5-4e57-bf25-5915284512c9
OPTION_2: Agent
OPTION_3_ID: f7e05c93-bbcd-439f-914b-241f51ec8020
OPTION_3: Task
OPTION_4_ID: 62825caf-3550-4fc5-b9e8-f8eb302989f7
OPTION_4: Tool
CORRECT_OPTION: OPTION_1
EXPLANATION: The Crew is the complete team of agents working together under a defined process such as sequential, hierarchical, or parallel.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Using CrewAI
CONCEPT: identifying_crewai_core_components
QUESTION_ID: 22c0ee18-915c-4f34-ad53-366e1bc88eb9
QUESTION_KEY: mas_crewai_core_components_01_tf_true
BASE_QUESTION_KEYS: mas_crewai_core_components_01
QUESTION_TEXT: In CrewAI, a Task includes a clear description, the agent assigned to it, and an expected output format.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: map_crewai_components_to_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 70362bc1-8018-4ede-893b-49563dfca7bb
OPTION_1: True
OPTION_2_ID: dbff26b8-77e4-4755-8fd9-bbe55f63fd84
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: True, since a Task is described as having a clear description, an assigned agent, and an expected output format.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Using CrewAI
CONCEPT: identifying_crewai_core_components
QUESTION_ID: 599096a0-ccb6-4f5c-810b-6ca88ee53bd3
QUESTION_KEY: mas_crewai_core_components_01_tf_false
BASE_QUESTION_KEYS: mas_crewai_core_components_01
QUESTION_TEXT: In CrewAI, an Agent's definition includes an expected output format for its work.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: map_crewai_components_to_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2a4d2c38-18e4-4560-95bf-fa5549569f2a
OPTION_1: True
OPTION_2_ID: 660f2379-5245-4efc-9e60-55f5cba31099
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: False, an Agent is defined by a role, goal, backstory, and tools, while the expected output format belongs to a Task.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Using CrewAI
CONCEPT: identifying_crewai_core_components
QUESTION_ID: b33082cd-7f1e-4474-b37a-4d3b171d6c7d
QUESTION_KEY: mas_crewai_core_components_01_sb_two
BASE_QUESTION_KEYS: mas_crewai_core_components_01
QUESTION_TEXT: Statement I: Agents in CrewAI have a role, a goal, a backstory, and tools. Statement II: Tasks in CrewAI decide whether the crew works sequentially, hierarchically, or in parallel. Which statement(s) are true?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: map_crewai_components_to_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9d395c19-16bf-4e8d-93cc-0eb4a27a2723
OPTION_1: Only Statement I
OPTION_2_ID: 48a9859e-5e87-4ade-909a-bda39f602996
OPTION_2: Only Statement II
OPTION_3_ID: ce6dfc62-0545-4a8d-ab03-c2b916085716
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 6a1561af-d8df-45cf-81b3-541293e4e41a
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is true because Agents are defined by role, goal, backstory, and tools, while deciding sequential, hierarchical, or parallel working is the Crew's process, not a Task's job.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Using CrewAI
CONCEPT: identifying_crewai_core_components
QUESTION_ID: 22dc3140-fc19-4fd6-915d-673858e8c7ab
QUESTION_KEY: mas_crewai_core_components_01_multi
BASE_QUESTION_KEYS: mas_crewai_core_components_01
QUESTION_TEXT: Which of the following are core components of CrewAI?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: map_crewai_components_to_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c6dc0ea6-b605-4647-8572-79764605476b
OPTION_1: Agents
OPTION_2_ID: 95ab7af8-096a-4197-ac07-a3c3a1fe6689
OPTION_2: Tasks
OPTION_3_ID: 29a51a85-2331-4e18-b456-cd34eda4038f
OPTION_3: Crew
OPTION_4_ID: 0cda2929-7ab5-48ef-80bc-da2d59272f75
OPTION_4: Tools
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Agents, Tasks, and Crew are the three core components of CrewAI, while Tools are merely a capability assigned to an Agent rather than a core component itself.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Using CrewAI
CONCEPT: identifying_crewai_core_components
QUESTION_ID: be4a6751-4166-4646-9f5e-e3658d3d8012
QUESTION_KEY: mas_crewai_core_components_01_all
BASE_QUESTION_KEYS: mas_crewai_core_components_01
QUESTION_TEXT: Which of the following statements about CrewAI's core components is true?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: map_crewai_components_to_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: dafde4e6-5735-4eff-a5a1-bced9dbe3f83
OPTION_1: Agents are AI specialists with a role, goal, backstory, and tools
OPTION_2_ID: a94d07f1-6d12-4aae-9dba-8463f12902ad
OPTION_2: Tasks specify a description, an assigned agent, and an expected output
OPTION_3_ID: ea3a4423-d213-4623-9c42-432aff137391
OPTION_3: Crew organizes agents under a sequential, hierarchical, or parallel process
OPTION_4_ID: 792770ee-8ec0-4288-b93a-8143319dd2bb
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three statements are true, since Agents, Tasks, and Crew are each accurately described, making All of the given options correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Using CrewAI
CONCEPT: identifying_crewai_core_components
QUESTION_ID: e81f081e-8a1a-4957-bc13-cc84defb8f6c
QUESTION_KEY: mas_crewai_core_components_01_none
BASE_QUESTION_KEYS: mas_crewai_core_components_01
QUESTION_TEXT: Which of the following statements about CrewAI's core components is true?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: map_crewai_components_to_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 80eb61c3-d081-445b-9cf3-727cfb97b550
OPTION_1: Tasks define an agent's personality and expertise
OPTION_2_ID: 354f4108-0de9-4eef-805a-defe222b0e07
OPTION_2: Crew assigns tools to each individual agent
OPTION_3_ID: b0bb24e7-4f18-42b5-a346-2b0d00d5071e
OPTION_3: Agents specify the expected output format for a task
OPTION_4_ID: 0beed832-9f24-49f8-b2fa-15724932a4fc
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three statements are false, since backstory (part of an Agent) defines personality and expertise, tools are part of an Agent's own definition, and expected output format is set within a Task, making None of the given options correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Using CrewAI
CONCEPT: identifying_crewai_core_components
QUESTION_ID: a5426a34-282a-41b5-be55-e7b9af874e79
QUESTION_KEY: mas_crewai_core_components_01_match
BASE_QUESTION_KEYS: mas_crewai_core_components_01
QUESTION_TEXT: Match each CrewAI component in List I with its description in List II. List I: A. Agent, B. Task, C. Crew. List II: 1. An AI specialist with a role, a goal, a backstory, and tools, 2. A specific job with a description, an assigned agent, and an expected output, 3. The complete team organized under a defined process
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: map_crewai_components_to_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9f5cdd84-04ae-4072-a9dd-8c5f2e0e7432
OPTION_1: A-1, B-2, C-3
OPTION_2_ID: c44d5be8-68d6-4aa0-910d-1965b69c9a20
OPTION_2: A-2, B-1, C-3
OPTION_3_ID: e5926d5c-2e0f-4411-b994-8dcaacce7644
OPTION_3: A-1, B-3, C-2
OPTION_4_ID: 2e27a79c-afb6-4ae3-b2ba-0d82f4fc4455
OPTION_4: A-3, B-2, C-1
CORRECT_OPTION: OPTION_1
EXPLANATION: Agent matches the specialist with a role, goal, backstory, and tools, Task matches the specific job with a description, assigned agent, and expected output, and Crew matches the complete team under a defined process, so A-1, B-2, C-3 is correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Agents
CONCEPT: defining_crewai_agent_attributes
QUESTION_ID: ef776b96-1488-4c13-9837-791ac5160dbf
QUESTION_KEY: mas_crewai_agent_attributes_01_v2
BASE_QUESTION_KEYS: mas_crewai_agent_attributes_01
QUESTION_TEXT: In CrewAI, which agent attribute describes an agent's expertise and personality?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_crewai_agent_attributes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 69ef62ea-a3e1-4823-b341-bc422148fb79
OPTION_1: Goal
OPTION_2_ID: e5b8ebc9-e355-4e52-ad7e-f2d3f2ca9342
OPTION_2: Backstory
OPTION_3_ID: 91dd88d2-6996-46af-bb54-e89f1e3bfec2
OPTION_3: Tools
OPTION_4_ID: 573961e3-a86d-4d03-a92d-879a99db16d0
OPTION_4: Role
CORRECT_OPTION: OPTION_2
EXPLANATION: Backstory describes an agent's expertise and personality, distinguishing it from role, goal, and tools.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Agents
CONCEPT: defining_crewai_agent_attributes
QUESTION_ID: 3fdb6c5d-275c-4307-880b-21755e881841
QUESTION_KEY: mas_crewai_agent_attributes_01_fill
BASE_QUESTION_KEYS: mas_crewai_agent_attributes_01
QUESTION_TEXT: A CrewAI agent's \_\_\_\_\_\_\_ defines what it aims to achieve.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_crewai_agent_attributes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 04a88be7-14ea-4ebd-9f0a-ddf85af6f56f
OPTION_1: Role
OPTION_2_ID: f408ecb1-df24-4716-a8dc-faa67207ec9e
OPTION_2: Goal
OPTION_3_ID: 573e39eb-3f6f-4862-9e89-ddc22e88cca3
OPTION_3: Backstory
OPTION_4_ID: 9c670a08-bd9c-4a51-876d-bfd01b68d50e
OPTION_4: Tools
CORRECT_OPTION: OPTION_2
EXPLANATION: The goal is the attribute that defines what an agent aims to achieve, separate from its role, backstory, and tools.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Agents
CONCEPT: defining_crewai_agent_attributes
QUESTION_ID: 1f4d8df9-b58b-4c0c-ad3c-72113e751bb0
QUESTION_KEY: mas_crewai_agent_attributes_01_tf_true
BASE_QUESTION_KEYS: mas_crewai_agent_attributes_01
QUESTION_TEXT: In CrewAI, an agent's tools represent the capabilities it can use to complete tasks.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_crewai_agent_attributes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ac41f94a-fcbe-402b-aa21-f170045b320c
OPTION_1: True
OPTION_2_ID: 6b93ec55-bf30-4019-af8e-3e77314f3312
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: Tools are explicitly defined as the capabilities an agent can use to complete its tasks.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Agents
CONCEPT: defining_crewai_agent_attributes
QUESTION_ID: 31ad3347-1989-4ab5-84ad-52180c1f4d0f
QUESTION_KEY: mas_crewai_agent_attributes_01_tf_false
BASE_QUESTION_KEYS: mas_crewai_agent_attributes_01
QUESTION_TEXT: In CrewAI, an agent's backstory attribute represents the capabilities it can use to complete tasks.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_crewai_agent_attributes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ee48be9c-6e87-4adc-9245-b07b3b5b8107
OPTION_1: True
OPTION_2_ID: 8923f5c2-5c03-46da-8bb1-575f23a5c0e4
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: The capabilities an agent can use are called tools, not backstory, which instead describes its expertise and personality.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Agents
CONCEPT: defining_crewai_agent_attributes
QUESTION_ID: 9fa734d8-09b9-4ca8-ab4c-fbe90c8b6118
QUESTION_KEY: mas_crewai_agent_attributes_01_sb_two
BASE_QUESTION_KEYS: mas_crewai_agent_attributes_01
QUESTION_TEXT: Statement I: A CrewAI agent's role defines what it does. Statement II: A CrewAI agent's tools define its expertise and personality.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_crewai_agent_attributes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 70b7a00d-dfdd-4054-be95-a74c1efd9b8e
OPTION_1: Only Statement I
OPTION_2_ID: 2434b400-e828-4cb6-a6ef-868cafa9910c
OPTION_2: Only Statement II
OPTION_3_ID: 73e77f8e-54f0-44b9-9041-7275a744df8d
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 36c6519a-0720-4e9b-bdfe-7eeca94e7349
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Statement I is correct because role defines what an agent does, while Statement II is incorrect since expertise and personality are described by backstory, not tools.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Agents
CONCEPT: defining_crewai_agent_attributes
QUESTION_ID: ca93560f-3d08-4025-90fc-5b3357de1bb1
QUESTION_KEY: mas_crewai_agent_attributes_01_multi
BASE_QUESTION_KEYS: mas_crewai_agent_attributes_01
QUESTION_TEXT: Which of the following are attributes of a CrewAI agent?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_crewai_agent_attributes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: dbc1b1f4-ea5c-45b8-b024-5939c4814cf2
OPTION_1: Role
OPTION_2_ID: 441640b2-cd9f-465a-acc0-c4772909a2e9
OPTION_2: Backstory
OPTION_3_ID: 7bd5a79d-4ada-4ec9-83b9-5d9c8f154013
OPTION_3: Tools
OPTION_4_ID: ae5eede0-1823-49b4-ab6a-713553a52b6c
OPTION_4: Sequential process
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Role, backstory, and tools are all defined agent attributes, while sequential process describes how a crew coordinates agents rather than an agent attribute.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Agents
CONCEPT: defining_crewai_agent_attributes
QUESTION_ID: c78aa905-6620-43ff-be9e-efd8015de291
QUESTION_KEY: mas_crewai_agent_attributes_01_all
BASE_QUESTION_KEYS: mas_crewai_agent_attributes_01
QUESTION_TEXT: Which of the following are attributes of a CrewAI agent?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_crewai_agent_attributes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b2ba44c6-a1bb-4f81-961b-cb9d28df21d4
OPTION_1: Role
OPTION_2_ID: 3f613cd3-9a8e-47e7-9d13-7fa5e3f63713
OPTION_2: Goal
OPTION_3_ID: e294d02d-70a1-4745-a56f-2a05a8d5cee9
OPTION_3: Backstory
OPTION_4_ID: 1d943ca9-ba59-4855-bb06-4d0749f68e64
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: Role, goal, and backstory are all attributes of a CrewAI agent, so all of the given options are correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Agents
CONCEPT: defining_crewai_agent_attributes
QUESTION_ID: 5080e1c8-2aba-48b7-b3f2-d9af4f53fb9c
QUESTION_KEY: mas_crewai_agent_attributes_01_none
BASE_QUESTION_KEYS: mas_crewai_agent_attributes_01
QUESTION_TEXT: Which of the following is a CrewAI agent attribute?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_crewai_agent_attributes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d29de2cb-f033-4979-9eac-9b60c940319b
OPTION_1: Memory
OPTION_2_ID: 3ba4308c-5f1e-4b3a-9bb5-ea73f89c0cc7
OPTION_2: Budget
OPTION_3_ID: ceeabf1b-cdda-4cd1-90cd-d0e7ba50790c
OPTION_3: Deadline
OPTION_4_ID: 34c062e7-a3c9-4491-a61c-d489624c92e5
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: A CrewAI agent's attributes are role, goal, backstory, and tools, so memory, budget, and deadline are not agent attributes.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Agents
CONCEPT: defining_crewai_agent_attributes
QUESTION_ID: eb1c2072-4e60-44af-9038-b81518a81b94
QUESTION_KEY: mas_crewai_agent_attributes_01_match
BASE_QUESTION_KEYS: mas_crewai_agent_attributes_01
QUESTION_TEXT: Match each CrewAI agent attribute in List I with its description in List II.
List I
A. Role
B. Goal
C. Backstory
D. Tools
List II
1. What the agent aims to achieve
2. What the agent does
3. Capabilities the agent can use
4. The agent's expertise and personality
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_crewai_agent_attributes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c34b557f-c629-44c9-be3a-5451c9ed4fce
OPTION_1: A-2, B-1, C-4, D-3
OPTION_2_ID: a07a2e05-4582-4bd6-b473-aa3a11f84f39
OPTION_2: A-1, B-2, C-3, D-4
OPTION_3_ID: 78325af9-e450-4f54-a0fd-b9916c279c5e
OPTION_3: A-2, B-4, C-1, D-3
OPTION_4_ID: 5d792817-7a9b-4761-a30e-5bc613b4a526
OPTION_4: A-3, B-1, C-4, D-2
CORRECT_OPTION: OPTION_1
EXPLANATION: Role is what the agent does, goal is what it aims to achieve, backstory is its expertise and personality, and tools are the capabilities it can use.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Tasks
CONCEPT: structuring_crewai_tasks
QUESTION_ID: bfa345c5-f96c-4c36-bc2b-3af69a8ca2cd
QUESTION_KEY: mas_crewai_task_structure_01_v2
BASE_QUESTION_KEYS: mas_crewai_task_structure_01
QUESTION_TEXT: A task specifies the assigned agent and the expected output format but not what needs to be done. Which element is missing?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: structuring_crewai_tasks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 68c69508-c735-4a63-8c84-cd191e84aa63
OPTION_1: Task description
OPTION_2_ID: b85f7722-9891-4ab9-a211-b8c64e379011
OPTION_2: Assigned agent
OPTION_3_ID: ac836640-2065-46cf-8a23-d56909de1615
OPTION_3: Expected output
OPTION_4_ID: 9c430d8d-652a-44b0-8532-c3a0cc626ec9
OPTION_4: Tools required
CORRECT_OPTION: OPTION_1
EXPLANATION: Task description is missing here because it is the clear statement of what needs to be done, and without it the agent has no instruction to act on
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Tasks
CONCEPT: structuring_crewai_tasks
QUESTION_ID: 2648f9f6-bb21-468f-8ea7-7b20f606b5ce
QUESTION_KEY: mas_crewai_task_structure_01_fill
BASE_QUESTION_KEYS: mas_crewai_task_structure_01
QUESTION_TEXT: Every task definition should include a clear description, an assigned agent, and \_\_\_\_\_\_\_.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: structuring_crewai_tasks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 32e8da49-3dcf-4f96-a33f-c0bb7145c912
OPTION_1: Expected output format
OPTION_2_ID: 96b09864-6a13-4ce6-b4bc-1de53127fb4d
OPTION_2: Backstory of the agent
OPTION_3_ID: 6e6747d0-c4d9-4432-ba5d-57336b5e5d0e
OPTION_3: List of available tools
OPTION_4_ID: eb353517-e7b2-42d5-8a3a-bff58bc097e4
OPTION_4: Process type for the crew
CORRECT_OPTION: OPTION_1
EXPLANATION: Expected output format completes the trio of required task elements alongside description and assigned agent
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Tasks
CONCEPT: structuring_crewai_tasks
QUESTION_ID: 5b094025-f095-4078-b505-624b3393ffdc
QUESTION_KEY: mas_crewai_task_structure_01_tf_true
BASE_QUESTION_KEYS: mas_crewai_task_structure_01
QUESTION_TEXT: A task definition should state which agent should handle it.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: structuring_crewai_tasks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: abd54ecc-cc12-4e96-ae38-0c8f23fd9058
OPTION_1: True
OPTION_2_ID: 52cef56d-8901-4285-ae4e-991c68f0522d
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: True is correct because a task definition should specify which agent is assigned to handle it
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Tasks
CONCEPT: structuring_crewai_tasks
QUESTION_ID: d436da53-d34c-40f7-910d-c13c3a5aa83a
QUESTION_KEY: mas_crewai_task_structure_01_tf_false
BASE_QUESTION_KEYS: mas_crewai_task_structure_01
QUESTION_TEXT: A task definition must include the backstory of the assigned agent.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: structuring_crewai_tasks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 889af019-67de-4db7-b028-957702b9cf00
OPTION_1: True
OPTION_2_ID: 5d73fa93-0850-4e15-af21-6bcb04053ddb
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: False is correct because backstory belongs to the agent definition, while a task only needs a description, an assigned agent, and expected output
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Tasks
CONCEPT: structuring_crewai_tasks
QUESTION_ID: 2d796386-8635-4ee0-bb36-8c635945d47c
QUESTION_KEY: mas_crewai_task_structure_01_sb_two
BASE_QUESTION_KEYS: mas_crewai_task_structure_01
QUESTION_TEXT: Statement I: A task definition should include a clear description of what needs to be done. Statement II: A task definition should include the backstory of the assigned agent. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: structuring_crewai_tasks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: faa4e017-3a1f-49dd-8e08-0307af2a05fb
OPTION_1: Only Statement I
OPTION_2_ID: 3ee3bfd1-5a91-4779-9cc2-4779a36a857f
OPTION_2: Only Statement II
OPTION_3_ID: 003ca9b0-3206-48b7-bbc5-fe580a75c84a
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 718ad30a-0eb7-4f09-a20f-95f1ddc33b49
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because a task needs a clear description of what needs to be done, while backstory is a property of the agent, not the task
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Tasks
CONCEPT: structuring_crewai_tasks
QUESTION_ID: 03da9601-a1ef-4a17-bedf-b44b08393f1f
QUESTION_KEY: mas_crewai_task_structure_01_multi
BASE_QUESTION_KEYS: mas_crewai_task_structure_01
QUESTION_TEXT: Which of the following are elements that a task definition should have?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: structuring_crewai_tasks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ee117875-01b9-429d-a7fc-80ff00df096f
OPTION_1: Clear description of what needs to be done
OPTION_2_ID: d8d4ea8e-2940-4cdc-936e-edf8e460d076
OPTION_2: Which agent should handle it
OPTION_3_ID: ffbf7334-9594-4c16-b242-6664e5cc0f11
OPTION_3: Expected output format
OPTION_4_ID: 6e89fd54-d030-4dc8-a6d9-290953606fc0
OPTION_4: Backstory of the assigned agent
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: A task definition should have a clear description, an assigned agent, and an expected output format, while backstory belongs to the agent definition
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Tasks
CONCEPT: structuring_crewai_tasks
QUESTION_ID: 0b0e015a-c266-4435-a4d5-52ef5a68ca73
QUESTION_KEY: mas_crewai_task_structure_01_all
BASE_QUESTION_KEYS: mas_crewai_task_structure_01
QUESTION_TEXT: Which of the following are elements that a task definition should have?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: structuring_crewai_tasks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5e4a1fc3-832a-42bf-84b3-05cf1c2d9110
OPTION_1: A clear description of what needs to be done
OPTION_2_ID: ed1719c5-aaa4-4310-a92d-b4567d43eca4
OPTION_2: The agent who should handle it
OPTION_3_ID: f0b7a76a-8c2e-4f4c-b221-3c5cb4343217
OPTION_3: The expected output format
OPTION_4_ID: 31fd3cc6-e476-464e-9f12-b27619fbed00
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options is correct because a task definition should have a clear description, an assigned agent, and an expected output format
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Tasks
CONCEPT: structuring_crewai_tasks
QUESTION_ID: e09b1e96-02ba-4837-8637-c86c43f864b8
QUESTION_KEY: mas_crewai_task_structure_01_none
BASE_QUESTION_KEYS: mas_crewai_task_structure_01
QUESTION_TEXT: Which of the following is a required element of a task definition?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: structuring_crewai_tasks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3be8450b-3f7d-4ea2-9472-c9de418170cc
OPTION_1: The backstory of the assigned agent
OPTION_2_ID: 502a7ce4-f15d-4547-b716-c79813833593
OPTION_2: The role of the assigned agent
OPTION_3_ID: 66e7cf7b-4cfb-4019-b8e1-365dbf81a530
OPTION_3: The tools available to the assigned agent
OPTION_4_ID: 3dfa8b31-1b6c-49c3-a7d2-a4f8f3853815
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because backstory, role, and tools are all properties of the agent, not required elements of a task definition
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Tasks
CONCEPT: structuring_crewai_tasks
QUESTION_ID: 43731e6e-dea5-4837-8466-473bbabcaed4
QUESTION_KEY: mas_crewai_task_structure_01_match
BASE_QUESTION_KEYS: mas_crewai_task_structure_01
QUESTION_TEXT: Match the task element in List I with its description in List II.
List I
A. Task description
B. Assigned agent
C. Expected output
List II
1. What needs to be done
2. Which agent should handle the task
3. The format of the final result
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: structuring_crewai_tasks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cd332724-43dc-497c-bc1a-869e2f133a86
OPTION_1: A-1, B-2, C-3
OPTION_2_ID: ace19541-5f47-4850-acec-29f2468758e7
OPTION_2: A-2, B-1, C-3
OPTION_3_ID: 9b5dfc4f-ad7a-44d1-b850-4c91e3ccb02c
OPTION_3: A-1, B-3, C-2
OPTION_4_ID: a030256b-19aa-4bc8-9a36-02fc96e32e5b
OPTION_4: A-3, B-2, C-1
CORRECT_OPTION: OPTION_1
EXPLANATION: A-1, B-2, C-3 is correct because the task description states what needs to be done, the assigned agent identifies who handles it, and the expected output defines the final result format
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Crew
CONCEPT: understanding_crew_process_types
QUESTION_ID: 9eb616d5-385d-4de2-b5ec-8b3f97b0b261
QUESTION_KEY: mas_crew_process_types_01_v2
BASE_QUESTION_KEYS: mas_crew_process_types_01
QUESTION_TEXT: In which crew process type do agents work one after another?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_crew_process_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 01c1956b-5f6b-4f4a-83b2-bdda08457db5
OPTION_1: Sequential
OPTION_2_ID: 031477f6-d90f-4f40-9291-6289ab498bf9
OPTION_2: Hierarchical
OPTION_3_ID: cb526213-a5cd-4dfa-a636-ab336d913181
OPTION_3: Parallel
OPTION_4_ID: cdaf63ed-02e6-4cb3-8aee-1bbfa28908c0
OPTION_4: Autonomous
CORRECT_OPTION: OPTION_1
EXPLANATION: Sequential is correct because in this process agents work one after another, unlike hierarchical (one agent manages others) or parallel (agents work simultaneously)
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: HARD
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Crew
CONCEPT: understanding_crew_process_types
QUESTION_ID: 4422c4d3-63fb-4b3e-b051-339f02abafae
QUESTION_KEY: mas_crew_process_types_01_fill
BASE_QUESTION_KEYS: mas_crew_process_types_01
QUESTION_TEXT: In a \_\_\_\_\_\_\_ process, agents work simultaneously.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_crew_process_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: eaee0b6c-2279-4565-ae90-fb4f5ad8e44d
OPTION_1: Parallel
OPTION_2_ID: a5c5718b-f494-4d34-872a-ad3c624e29f4
OPTION_2: Sequential
OPTION_3_ID: c1dd3232-1f56-4c86-901d-134098691e25
OPTION_3: Hierarchical
OPTION_4_ID: 8ebdc949-1e39-4c55-9bf4-5d463358b0b7
OPTION_4: Autonomous
CORRECT_OPTION: OPTION_1
EXPLANATION: Parallel is correct because in this process agents work simultaneously rather than one after another or under a manager
BLOOM_LEVEL: REMEMBER
TOUGHNESS: HARD
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Crew
CONCEPT: understanding_crew_process_types
QUESTION_ID: e3860073-3d4d-49f5-ac10-dd5c861b1f56
QUESTION_KEY: mas_crew_process_types_01_tf_true
BASE_QUESTION_KEYS: mas_crew_process_types_01
QUESTION_TEXT: In a hierarchical process, one agent manages the work of the other agents.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_crew_process_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c8d6120d-1020-4daa-a8e2-002a1ef185f1
OPTION_1: True
OPTION_2_ID: 71b6b514-df0d-4055-aa74-69e8b8f0aecb
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: True is correct because a hierarchical process is defined as one agent managing the others
BLOOM_LEVEL: REMEMBER
TOUGHNESS: HARD
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Crew
CONCEPT: understanding_crew_process_types
QUESTION_ID: 57c31421-d004-4c2b-aec7-480527ec51a7
QUESTION_KEY: mas_crew_process_types_01_tf_false
BASE_QUESTION_KEYS: mas_crew_process_types_01
QUESTION_TEXT: In a sequential process, agents work simultaneously rather than one after another.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_crew_process_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9b0c8cb0-27b1-41ff-916e-aa050641fde2
OPTION_1: True
OPTION_2_ID: 0d75a770-5602-45d8-b63d-b58bc2076931
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: False is correct because a sequential process has agents working one after another, not simultaneously
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: HARD
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Crew
CONCEPT: understanding_crew_process_types
QUESTION_ID: 49eb90b2-c671-42e8-b117-d2a7d37fbbf6
QUESTION_KEY: mas_crew_process_types_01_sb_two
BASE_QUESTION_KEYS: mas_crew_process_types_01
QUESTION_TEXT: Statement I: In a sequential process, agents work one after another. Statement II: In a parallel process, one agent manages the others. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_crew_process_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 409909ad-4eb8-4855-b8b8-3f926ad72f66
OPTION_1: Only Statement I
OPTION_2_ID: 01ae1c03-1e9e-4b8f-88a3-fbffe432a9ff
OPTION_2: Only Statement II
OPTION_3_ID: 2bbfafd9-06d6-4f84-a1d2-650874f7bdd0
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: e9821710-608e-47ae-b864-897f84e7d582
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because sequential agents work one after another, while parallel agents work simultaneously rather than one agent managing others
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: HARD
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Crew
CONCEPT: understanding_crew_process_types
QUESTION_ID: 08957801-9027-4f0c-bdbd-2dc7844749e3
QUESTION_KEY: mas_crew_process_types_01_multi
BASE_QUESTION_KEYS: mas_crew_process_types_01
QUESTION_TEXT: Which of the following correctly describe a crew process type?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_crew_process_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 285eea17-d2d9-469a-8139-c94ab3afefb8
OPTION_1: Sequential process has agents working one after another
OPTION_2_ID: f85a712c-4d8b-4658-93f3-9231b3b35d70
OPTION_2: Hierarchical process has one agent managing the others
OPTION_3_ID: 5ce1d906-a8fc-46bd-89ba-36765f3698dd
OPTION_3: Parallel process has agents working simultaneously
OPTION_4_ID: 761ddc00-ce1b-4f76-aec2-fcfbdf7f68e5
OPTION_4: Autonomous process has agents working independently without coordination
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Sequential, Hierarchical, and Parallel correctly describe their respective processes, while Autonomous is not a defined crew process type
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: HARD
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Crew
CONCEPT: understanding_crew_process_types
QUESTION_ID: 473fa659-d0e7-46e8-aee2-9b0eb310c1b1
QUESTION_KEY: mas_crew_process_types_01_all
BASE_QUESTION_KEYS: mas_crew_process_types_01
QUESTION_TEXT: Which of the following statements about crew process types is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_crew_process_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8b992868-8438-45c7-9817-387417e6be80
OPTION_1: Sequential process has agents working one after another
OPTION_2_ID: ad4577b3-3e92-4a1d-9db3-6cb7b113d53e
OPTION_2: Hierarchical process has one agent managing the others
OPTION_3_ID: add25818-30a1-4889-9443-c7f18f527865
OPTION_3: Parallel process has agents working simultaneously
OPTION_4_ID: fcd116fb-09c0-4de2-aa89-34c608757748
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options is correct because sequential, hierarchical, and parallel processes are each described accurately
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: HARD
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Crew
CONCEPT: understanding_crew_process_types
QUESTION_ID: 5be7929a-6288-4106-a0a0-b221c27ab294
QUESTION_KEY: mas_crew_process_types_01_none
BASE_QUESTION_KEYS: mas_crew_process_types_01
QUESTION_TEXT: Which of the following statements about crew process types is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_crew_process_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9a6cc01d-8357-40b4-8ff7-17db918066fb
OPTION_1: Sequential process has one agent managing the others
OPTION_2_ID: 32d2c1e1-4606-4964-914d-27bd39175a2a
OPTION_2: Hierarchical process has agents working simultaneously
OPTION_3_ID: f7b3b58d-734f-4ea0-8d27-3a1aee37b3c8
OPTION_3: Parallel process has agents working one after another
OPTION_4_ID: 21e49397-41f1-498d-891b-c53cd865ca43
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because each statement swaps the actual behavior of that process type with another one
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: Building Multi Agent Systems
SUB_TOPIC: Crew
CONCEPT: understanding_crew_process_types
QUESTION_ID: 335757a6-d4bc-4615-9b6f-e4b6f3fe4965
QUESTION_KEY: mas_crew_process_types_01_match
BASE_QUESTION_KEYS: mas_crew_process_types_01
QUESTION_TEXT: Match the crew process type in List I with its behavior in List II.\n\nList I\nA. Sequential\nB. Hierarchical\nC. Parallel\n\nList II\n1. Agents work one after another\n2. One agent manages the other agents\n3. Agents work simultaneously
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_crew_process_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 23220275-a0fc-4d6d-bb4b-59745e5349ab
OPTION_1: A-1, B-2, C-3
OPTION_2_ID: f958bbfa-5483-4f43-b34e-a42aa842a829
OPTION_2: A-2, B-1, C-3
OPTION_3_ID: 111c9441-def3-458f-9482-3d9565846540
OPTION_3: A-3, B-2, C-1
OPTION_4_ID: a0337d8c-ee8e-49fd-bd37-2207be29ccdd
OPTION_4: A-1, B-3, C-2
CORRECT_OPTION: OPTION_1
EXPLANATION: A-1, B-2, C-3 is correct because sequential agents work one after another, hierarchical has one agent managing others, and parallel agents work simultaneously
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: HARD
-END-
