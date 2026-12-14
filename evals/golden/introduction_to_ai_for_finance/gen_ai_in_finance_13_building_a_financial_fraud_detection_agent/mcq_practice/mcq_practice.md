TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Limitations of Fine-Tuned Models
CONCEPT: understanding_model_limitations
QUESTION_ID: 3e4afd53-602d-4edb-a205-ac596d5227dc
QUESTION_KEY: q01_v2
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A fine-tuned fraud detection model outputs "Risk Level: HIGH" for a large transfer. Why is this output insufficient for fully handling the transaction?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_specialist_model_limitations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 07adc3fd-262b-4198-915f-810ed4ee1f91
OPTION_1: It can only output a risk level, not decide what action to take next
OPTION_2_ID: 6fb82aaf-2304-4dec-9043-c34beba0c045
OPTION_2: It cannot parse the numerical amount embedded in the transaction
OPTION_3_ID: 6b499880-aee3-4ceb-a173-aa5bcc2fa19f
OPTION_3: Its output format is incompatible with all downstream systems
OPTION_4_ID: 1c46d783-7f37-482d-8f40-c4b39d3abe86
OPTION_4: It requires additional GPU memory to produce a complete response
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because a fine-tuned specialist model is limited to analyzing a transaction and outputting a risk level — it cannot decide what to do next, take multiple reasoning steps, or consult other data sources.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Agent Capabilities
CONCEPT: recognizing_agent_capabilities
QUESTION_ID: 2c3436fe-3b11-4753-9503-10466cfa8650
QUESTION_KEY: q02_tf_true
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: An agent improves on a standalone model by thinking about what to do, using tools to gather information, and making decisions based on the results of those tools.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognizing_agent_capabilities
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f09301b4-b10f-4377-bcfb-e52df3ddc36d
OPTION_1: True
OPTION_2_ID: b2f0c2ff-7422-4460-ae23-592c05c43051
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: An agent is defined by its ability to think through a problem step by step, invoke tools to gather information, and make decisions based on the results — capabilities that go beyond what a standalone model provides.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Specialist vs Generalist Roles
CONCEPT: distinguishing_specialist_generalist_roles
QUESTION_ID: d2b4f51e-a52f-4673-ba73-728c49a3ae8e
QUESTION_KEY: q03_sb_two
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Consider the following statements about the roles of models in the fraud detection agent system:
Statement I: The fine-tuned Qwen 1.5B model serves as the agent's brain because it has deeply learned fraud patterns.
Statement II: The Llama 3.1 8B model via Groq acts as the agent's brain because it provides general reasoning, tool selection, and interpretation of results.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguishing_specialist_generalist_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8433eb67-15c7-40e5-8526-3dc6a5799a9e
OPTION_1: Only Statement I
OPTION_2_ID: 05eb2a54-39cc-4246-b32d-32d8860b493e
OPTION_2: Only Statement II
OPTION_3_ID: 1200128d-b98d-4334-a312-ce7503aa52ee
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 61b473c5-7e2c-4b95-b900-c66d9714d5dc
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_2
EXPLANATION: The fine-tuned Qwen 1.5B is a specialist tool for fraud detection, while the larger Llama 3.1 8B model serves as the agent's brain because it has the general reasoning ability needed to understand user requests, select tools, and interpret results.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Agent Architecture
CONCEPT: applying_brain_tool_pattern
QUESTION_ID: c071f2c0-8eae-485f-a720-3dad12809903
QUESTION_KEY: q05_match
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Match each component in **Column A** to its correct description in **Column B**.
| Column A | Column B |
|---|---|
| A. Agent brain | 1. Performs transaction analysis using learned fraud patterns |
| B. Fraud tool | 2. Handles general reasoning and decides which tool to call |
| C. Tool selection | 3. The decision made when fraud analysis is needed |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_agent_component_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ca05aedb-9017-4aea-b6ee-9696ceca559b
OPTION_1: A → General reasoning, B → Transaction analysis, C → Fraud-need decision
OPTION_2_ID: 2e67b61a-89e3-43c5-a300-927ddda2aec4
OPTION_2: A → Transaction analysis, B → Fraud-need decision, C → General reasoning
OPTION_3_ID: 1e7bdbb9-f83b-4201-8940-8e2106d72cfc
OPTION_3: A → Fraud-need decision, B → General reasoning, C → Transaction analysis
OPTION_4_ID: 23991206-0d8d-4b53-b533-d175c39a9c16
OPTION_4: A → General reasoning, B → Fraud-need decision, C → Transaction analysis
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because the agent brain (Llama 3.1 8B) handles general reasoning, the fraud tool (fine-tuned Qwen 1.5B) performs transaction analysis, and tool selection is the decision the agent brain makes when fraud analysis is required.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Creating the Agent
CONCEPT: creating_basic_agent
QUESTION_ID: 823dcdda-aa96-4594-bcd1-a4ee247bb728
QUESTION_KEY: q07_cerr
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: The code below attempts to create a basic agent but contains one error. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_basic_agent
CODE: from langchain.agents import create_agent
from langchain.chat_models import init_chat_model
llm = init_chat_model("groq:llama-3.1-8b-instant")
system_prompt = """You are a fraud detection assistant."""
agent = create_agent(
    model=llm,
    system_prompt=system_prompt
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 2135175b-4ac5-44f4-a4c2-732d2265bcfe
OPTION_1: `init_chat_model` should be imported from `langchain.llms` instead of `langchain.chat_models`
OPTION_2_ID: b9e02d82-8e4c-44ef-b0f2-d8a18de56f05
OPTION_2: The `tools` parameter is missing from the `create_agent` call
OPTION_3_ID: 82346c1c-867a-4acf-ba4a-f8a99556e7d9
OPTION_3: The `system_prompt` variable must be passed as a list, not a string
OPTION_4_ID: aee505bc-34dc-4356-938c-89820de40a51
OPTION_4: `create_agent` should be imported from `langchain.chat_models`
CORRECT_OPTION: OPTION_2
EXPLANATION: `create_agent` requires a `tools` argument — even when no tools are attached yet, the parameter must be provided (e.g., `tools=[]`), as shown in the session's agent creation code.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Using the Tool Decorator
CONCEPT: using_tool_decorator
QUESTION_ID: 0aa4253d-a444-4bb3-8ba1-7db28bbbad72
QUESTION_KEY: q10_tf_false
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: The `@tool` decorator from LangChain is optional when wrapping a function for agent use — the agent can discover and call any plain Python function without it.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: using_tool_decorator
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e3749bb2-b2f6-46f2-9e30-25d4636b7dbf
OPTION_1: True
OPTION_2_ID: 2768e8e8-7f4a-403a-83db-9e1245f8d374
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: The `@tool` decorator is required — it explicitly registers the function as a LangChain tool, which is what tells the agent that this function exists and can be called for fraud analysis.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Wrapping the Model as a Tool
CONCEPT: writing_tool_docstrings
QUESTION_ID: 0dae39bc-6f36-4449-9f05-06af91b1a5f9
QUESTION_KEY: q11_v2
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why is the docstring inside a `@tool`-decorated function critically important for agent behavior?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_tool_docstring_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 189828ea-f5f1-4114-93e3-4dcb2c938794
OPTION_1: It tells the agent when and why to call this tool during reasoning
OPTION_2_ID: 6037f741-366c-4869-a8d8-219be2765db1
OPTION_2: It sets the maximum number of tokens the generator will produce
OPTION_3_ID: 232f8e77-886a-4615-b7b7-5ae714083a67
OPTION_3: It defines the prompt template passed to the fine-tuned model
OPTION_4_ID: 9752fe6d-6149-4453-9372-aa999ba04e46
OPTION_4: It registers the tool's name in the LangChain tool registry
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because the docstring communicates the tool's purpose to the agent — it tells the agent when and why to call the function, enabling correct tool-selection decisions during reasoning.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Connecting the Tool to the Agent
CONCEPT: connecting_tool_to_agent
QUESTION_ID: 47808988-75c5-4c74-bce8-4b894f346c78
QUESTION_KEY: q12_cfix
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: The code below attempts to rebuild the agent with the fraud tool attached, but contains one error. What is the minimal fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: connecting_tool_to_agent
CODE: from langchain.agents import create_agent
system_prompt = """You are a fraud detection assistant.
When asked about a transaction, use the analyze_transaction tool to check for fraud risk."""
agent = create_agent(
    model=llm,
    tools=analyze_transaction,
    system_prompt=system_prompt,
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 791b0666-e6bb-4fe2-bac6-bada7063dccc
OPTION_1: Replace `tools=analyze_transaction` with `tools=[analyze_transaction]`
OPTION_2_ID: d3bafccd-2b29-43ab-8bca-9f1d0932546d
OPTION_2: Replace `system_prompt=system_prompt` with `prompt=system_prompt`
OPTION_3_ID: 9d700bfe-16a9-49ac-8f7a-ce2996ff4d06
OPTION_3: Import `analyze_transaction` from `langchain.tools` instead of defining it separately
OPTION_4_ID: 83ebd057-1e1a-46d7-997f-abf737224615
OPTION_4: Add `device="cuda"` as an additional argument to `create_agent`
CORRECT_OPTION: OPTION_1
EXPLANATION: The `tools` parameter expects a list of tool objects, so `analyze_transaction` must be wrapped in a list as `tools=[analyze_transaction]` — passing the function directly without a list is the error.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Configuring System Prompts
CONCEPT: configuring_system_prompts
QUESTION_ID: 40254ce8-0a94-4b6a-b57a-bcd709e81857
QUESTION_KEY: q13_multi
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which of the following are responsibilities assigned to the agent through the system prompt in the fraud detection agent?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: configuring_system_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 29ead8ad-42e0-4f4f-893c-2372000d996d
OPTION_1: Instructing the agent to use the `analyze_transaction` tool when a transaction is presented
OPTION_2_ID: 3c1bdfa1-0f12-415e-8193-2940745e026b
OPTION_2: Directing the agent to recommend blocking a transaction when the risk is HIGH
OPTION_3_ID: bb844ff2-aad3-42eb-b5a6-c774925f63ae
OPTION_3: Configuring the fine-tuned model's maximum token output length
OPTION_4_ID: 92f558fc-5cfb-4156-ba42-60130891306d
OPTION_4: Directing the agent to recommend approving a transaction when the risk is LOW
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: The system prompt explicitly instructs the agent to call `analyze_transaction` for any transaction query, recommend blocking on HIGH risk, and recommend approving on LOW risk — the model's token limit is not controlled by the system prompt.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Connecting the Tool and Testing
CONCEPT: interpreting_risk_recommendations
QUESTION_ID: 888e3b08-9b91-4542-aa99-3b30eb9edb67
QUESTION_KEY: q15_all
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A developer rebuilds the agent with the `analyze_transaction` tool attached. The system prompt instructs the agent to recommend blocking on HIGH risk and approving on LOW risk. What is the agent's role in this setup that the fine-tuned model alone could NOT perform?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_agent_vs_model_role
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 95528639-a79a-4afb-9017-ed8f8bd56aa6
OPTION_1: Interpreting the tool's risk output and deciding the appropriate action to recommend
OPTION_2_ID: bc20dff4-ad33-4e45-9737-2e937241f267
OPTION_2: Generating the risk level classification from raw transaction data
OPTION_3_ID: 43710a6f-1312-45b0-88bd-14624e489084
OPTION_3: Loading the fine-tuned model weights from the Hugging Face repository
OPTION_4_ID: 64c5e73b-021a-41fe-8133-16643b746d2b
OPTION_4: Formatting transaction parameters into the prompt structure used during training
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because the fine-tuned model can only output a risk level — the agent interprets that result, applies the decision rules from the system prompt, and recommends a concrete action, which is a multi-step reasoning capability the specialist model lacks.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Specialist vs Generalist Roles
CONCEPT: justifying_generalist_brain_choice
QUESTION_ID: 04d3ebbf-dfbc-4d85-9d79-e5872c773eec
QUESTION_KEY: q16_v2
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why is the fine-tuned Qwen 1.5B fraud model NOT used as the agent's brain, even though it is highly accurate at detecting fraud?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: justifying_generalist_brain_choice
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 40f3dd80-29de-4a55-bad0-8571b58c9417
OPTION_1: It is a narrow specialist that only classifies transaction risk; it lacks the general reasoning needed to plan steps, choose tools, and interpret results
OPTION_2_ID: 5a135c9c-b5cd-4cb4-8e01-a735794cf5b2
OPTION_2: It is too large and slow to run as the reasoning engine of an agent
OPTION_3_ID: 9337e541-8a67-44e2-9d86-6d96b99a25c5
OPTION_3: It cannot be wrapped as a tool because it was fine-tuned
OPTION_4_ID: 974224be-05a7-484d-ac3c-c8e8a34afabc
OPTION_4: It produces outputs in a format that agents cannot read at all
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because the fine-tuned model is a specialist — it does one job (risk classification) extremely well but cannot reason across steps, decide which tool to use, or interpret results. That general reasoning is precisely what the Llama 3.1 8B brain provides, so the specialist is used as a tool rather than the brain.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: The Brain Plus Specialist Tool Pattern
CONCEPT: recognizing_brain_specialist_pattern
QUESTION_ID: f50cd4f8-1d44-476c-b100-9c5e3dfad132
QUESTION_KEY: q17_v2
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: In the "brain plus specialist tool" pattern used to build the fraud detection agent, how are the two models combined?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognizing_brain_specialist_pattern
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 86ab84c1-d572-40de-a3d0-6a8a41f6270d
OPTION_1: A general-purpose model acts as the reasoning brain and calls a fine-tuned specialist model, exposed as a tool, for the narrow expert task
OPTION_2_ID: 02bab4ec-b0cb-43e7-a12c-26bb4e4ee079
OPTION_2: Two general-purpose models vote on every decision to improve accuracy
OPTION_3_ID: 8eafc878-6e18-40cb-a6ce-08add5b1d0a0
OPTION_3: The specialist model runs first and the general model only formats its output for display
OPTION_4_ID: fe810932-1d8b-4fea-8c0a-329b77a91d50
OPTION_4: The two models are merged into a single fine-tuned model before deployment
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because the pattern pairs a generalist brain (Llama 3.1 8B) that reasons and decides which tools to call with a fine-tuned specialist (Qwen 1.5B) wrapped as a tool for the narrow fraud task — the same brain-plus-specialist approach used by platforms like AWS, Microsoft Azure, OpenAI, and NVIDIA.
BLOOM_LEVEL: UNDERSTAND
-END-
