TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Model Limitations vs Agent Capabilities
CONCEPT: understanding_agent_vs_model_limits
QUESTION_ID: f17ad53f-89dd-4dd9-b332-bb6683a19cad
QUESTION_KEY: agent_vs_model_limits_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A fine-tuned fraud detection model outputs "Risk Level: HIGH" for a transaction. Why is this output insufficient for fully handling the transaction?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_agent_vs_model_limits
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 721d5351-e569-4e44-ae1e-099470125314
OPTION_1: The model lacks access to the transaction amount and balance fields needed to compute risk
OPTION_2_ID: 1f1c7212-70b0-4282-a4e4-319fc269d729
OPTION_2: The model can classify risk but cannot decide what to do next, take multiple steps, or use other data sources
OPTION_3_ID: 563e0bb6-719b-4c16-8795-b554d4ea732c
OPTION_3: The model produces a risk level but cannot format the output as structured JSON for downstream systems
OPTION_4_ID: c20bd5ab-8768-41fc-b143-97ec2ec392fa
OPTION_4: The model requires a larger parameter count before it can reason about transaction context
CORRECT_OPTION: OPTION_2
EXPLANATION: A fine-tuned model can analyze a transaction and output a risk level, but it cannot decide what to do next, take multiple steps, or use other data sources — those capabilities require an agent.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Steps to Build the Agent
CONCEPT: understanding_build_steps_overview
QUESTION_ID: 7d2f8bb9-4b04-422a-b443-678232a16a35
QUESTION_KEY: build_steps_overview_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A developer has loaded the fine-tuned fraud model but has not yet made it accessible to the agent. Which two remaining steps must be completed, in the correct order, to produce a fully operational agent?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_build_steps_overview
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d70c891c-753b-44bd-91bd-0dca4bbc6e01
OPTION_1: Initialize the LLM, then invoke the agent with a test message
OPTION_2_ID: e03f6f60-665c-4493-978a-7c2a0134b525
OPTION_2: Wrap the model as a tool, then connect the tool to the agent
OPTION_3_ID: f33d4914-0ed3-4900-b52c-592ab29a05b1
OPTION_3: Install required packages, then create the agent with an empty tools list
OPTION_4_ID: 8c5e5db7-974b-41af-84e5-864f05418e85
OPTION_4: Upgrade torchao, then reload the fine-tuned model from the repository
CORRECT_OPTION: OPTION_2
EXPLANATION: After loading the model, the prescribed build sequence requires wrapping the model as a tool and then connecting that tool to the agent — the final two steps before testing.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Real-World Pattern Usage
CONCEPT: recognizing_real_world_pattern_usage
QUESTION_ID: b96c1e32-1ce8-484d-896d-b4a53c3d2f6b
QUESTION_KEY: real_world_pattern_usage_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: NVIDIA's published guidance on agent design concludes that small orchestrators directing specialized models outperform single large models. Which architectural decision in this fraud detection system directly reflects that finding?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognizing_real_world_pattern_usage
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 58db25da-6316-4af7-aa3c-fc33bdaf5cd1
OPTION_1: Using Groq as the inference provider to reduce latency for the large reasoning model
OPTION_2_ID: fdd9885b-11bc-4cec-9e63-bb1568acab8f
OPTION_2: Storing the GROQ_API_KEY in Colab Secrets rather than hard-coding it in the notebook
OPTION_3_ID: 0266beac-41e6-4e7b-b905-7bfdd5e02856
OPTION_3: Pairing a smaller fine-tuned fraud specialist with a larger general-purpose reasoning model
OPTION_4_ID: fe2890e5-d64e-48c1-a463-52a14a2d1552
OPTION_4: Upgrading torchao before loading the fine-tuned model to ensure compatibility
CORRECT_OPTION: OPTION_3
EXPLANATION: The system pairs a small fine-tuned specialist (Qwen 1.5B) with a larger general-purpose reasoning model (Llama 3.1 8B), directly embodying the pattern that small orchestrators directing specialized models outperform a single large model.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Wrapping the Model as a Tool
CONCEPT: wrapping_model_as_tool
QUESTION_ID: 902e0e17-1798-4f4f-8c24-b5560d69d74c
QUESTION_KEY: wrapping_model_as_tool_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: The `analyze_transaction` function formats transaction details into a prompt before calling `generator`. Why is this formatting step necessary rather than passing the raw parameter values directly?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: wrapping_model_as_tool
CODE: |
  prompt = f"""Analyze this transaction for fraud risk:
  - Type: {transaction_type}
  - Amount: ${amount:,.2f}
  - Sender Balance Before: ${sender_balance_before:,.2f}
  - Sender Balance After: ${sender_balance_after:,.2f}
  - Recipient Balance Before: ${recipient_balance_before:,.2f}
  - Recipient Balance After: ${recipient_balance_after:,.2f}"""
  messages = [{"role": "user", "content": prompt}]
  output = generator(messages, max_new_tokens=150, return_full_text=False)[0]
CODE_LANGUAGE: PYTHON
OPTION_1_ID: d183e1d3-fe47-44cd-bf93-58ac617a59a3
OPTION_1: The generator API only accepts a single string argument, so all parameters must be concatenated before being passed
OPTION_2_ID: 8320545d-66ed-4661-85b6-917e7236f232
OPTION_2: The fine-tuned model expects input in the same prompt structure used during training, so matching that format is required for correct predictions
OPTION_3_ID: 143f148a-2913-4c08-997a-00c7c5b30d6d
OPTION_3: LangChain's tool interface serializes function arguments to JSON, and the prompt step deserializes them back into readable text
OPTION_4_ID: 8cd831db-ba85-4847-99bc-f99482f1feab
OPTION_4: The `max_new_tokens` parameter requires the input length to be known in advance, so the prompt is built first to measure its token count
CORRECT_OPTION: OPTION_2
EXPLANATION: The function formats transaction details into the same prompt structure used during training so that the fine-tuned model receives input in the form it learned to process, ensuring its fraud detection patterns apply correctly.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Using the Tool Decorator
CONCEPT: using_tool_decorator
QUESTION_ID: 566b20fe-e52a-4614-a132-7992b0ca60f2
QUESTION_KEY: using_tool_decorator_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What two elements of the `analyze_transaction` definition work together to make the agent capable of deciding when to call this tool?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: using_tool_decorator
CODE: |
  from langchain.tools import tool
  @tool
  def analyze_transaction(...) -> str:
      """Analyze a financial transaction for fraud risk.
      Returns risk level (HIGH/LOW) with reasoning."""
      ...
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 0ecbd64e-3519-4d3e-9a4d-9a24b212d493
OPTION_1: The `-> str` return type annotation and the parameter type hints, which let LangChain validate inputs and outputs at runtime
OPTION_2_ID: 7d497b47-f2db-45d8-ab59-9001211fd12a
OPTION_2: The `@tool` decorator, which registers the function as a LangChain tool, and the docstring, which tells the agent when and why to use it
OPTION_3_ID: 70690491-59cc-4dd9-b66b-dc5895c9a7bd
OPTION_3: The `from langchain.tools import tool` import and the function name, which LangChain uses as the tool's unique identifier in its registry
OPTION_4_ID: d8c4945e-1226-4b5f-868d-a5723f10e4f3
OPTION_4: The `@tool` decorator, which serializes the function signature to JSON schema, and the `-> str` annotation, which defines the response format
CORRECT_OPTION: OPTION_2
EXPLANATION: The `@tool` decorator registers the function as a LangChain tool, and the docstring communicates to the agent when and why it should call this tool — both elements are required for the agent to use it correctly.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Connecting the Tool to the Agent
CONCEPT: connecting_tool_to_agent
QUESTION_ID: 21058e5d-2a57-415f-a9de-c5b291045be3
QUESTION_KEY: connecting_tool_to_agent_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: When the agent is rebuilt with `tools=[analyze_transaction]`, the system prompt is also updated. What does the updated system prompt add that the initial system prompt lacked?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: connecting_tool_to_agent
CODE: |
  system_prompt = """You are a fraud detection assistant.
  When asked about a transaction, use the analyze_transaction tool to check for fraud risk.
  Based on the analysis:
  - If HIGH risk: Recommend blocking the transaction
  - If LOW risk: Recommend approving the transaction
  Always explain your reasoning clearly."""
  agent = create_agent(
      model=llm,
      tools=[analyze_transaction],
      system_prompt=system_prompt,
  )
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 86a3abbc-e6e6-4c2d-baf8-59f8470d8f3a
OPTION_1: It increases the agent's context window so it can process longer transaction descriptions without truncation
OPTION_2_ID: 0eb0f79b-3ab6-48a5-be6b-55311976ca7a
OPTION_2: It instructs the agent to call the analyze_transaction tool and specifies what action to recommend based on the risk level returned
OPTION_3_ID: 406a221a-f638-4e7c-883d-5521e94b92fe
OPTION_3: It grants the agent permission to access external data sources beyond the fraud tool when additional context is needed
OPTION_4_ID: 289d3548-5acb-40c3-a949-faae5dea73a4
OPTION_4: It sets the agent's output format to structured JSON so downstream systems can parse the recommendation automatically
CORRECT_OPTION: OPTION_2
EXPLANATION: The updated system prompt explicitly instructs the agent to use the `analyze_transaction` tool and defines the decision logic — recommend blocking for HIGH risk and approving for LOW risk — which the initial prompt did not include.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Agent vs Model Capabilities
CONCEPT: Capabilities of agents versus standalone fine-tuned models
QUESTION_ID: d17707d0-f1f7-456e-9622-9847cf1135ca
QUESTION_KEY: agent_vs_model_limits_001_v2
BASE_QUESTION_KEYS: agent_vs_model_limits_001
QUESTION_TEXT: Which capability does an agent have that a standalone fine-tuned fraud detection model does NOT have?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Distinguish between what a standalone fine-tuned model can do versus what an agent can do
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 03ea5c52-21cd-4ded-93b0-2920a8cdb0ba
OPTION_1: Taking multiple steps and using tools to gather additional information
OPTION_2_ID: 60cbf433-3bdf-4c89-88a6-1965f80210e9
OPTION_2: Analyzing a transaction and outputting a risk level
OPTION_3_ID: 83c85d31-f6d6-4e91-8e7d-2dd4c15b409c
OPTION_3: Accepting transaction type and amount as structured input fields
OPTION_4_ID: c8ad8014-cb1e-4386-8588-6dd4fbad29b6
OPTION_4: Returning a fixed response without any further decision-making
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because an agent can take multiple steps and use tools to gather information, whereas a standalone fine-tuned model can only analyze a transaction and output a risk level — it cannot decide what to do next or access other data sources. OPTION_2 and OPTION_3 describe capabilities the model already has, and OPTION_4 describes a limitation, not a capability gap between agent and model.
BLOOM_LEVEL: Understanding
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Model Limitations vs Agent Capabilities
CONCEPT: understanding_agent_vs_model_limits
QUESTION_ID: a2ee8503-5ed5-4d8a-b9cf-a48c71de882d
QUESTION_KEY: agent_vs_model_limits_001_tf_true
BASE_QUESTION_KEYS: agent_vs_model_limits_001
QUESTION_TEXT: A fine-tuned fraud detection model can output a risk level for a transaction, but it cannot decide what action to take next or access other data sources.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_agent_vs_model_limits
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: aee38d9b-c5f1-4545-9537-b836d89a1a9a
OPTION_1: True
OPTION_2_ID: a19b3261-6ea2-43d9-859c-5d34cf585c73
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. The reading material explicitly states that while the model can analyze a transaction and output a risk level, it cannot decide what to do next or use other data sources — those capabilities belong to an agent.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Model Limitations vs Agent Capabilities
CONCEPT: understanding_agent_vs_model_limits
QUESTION_ID: fe23ef32-a04a-4bce-9bbe-2bb9276c3184
QUESTION_KEY: agent_vs_model_limits_001_tf_false
BASE_QUESTION_KEYS: agent_vs_model_limits_001
QUESTION_TEXT: A fine-tuned fraud detection model can take multiple steps and decide whether to block a transaction after outputting a risk level.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_agent_vs_model_limits
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f374d835-0d29-424b-86ed-5c34316d0ef2
OPTION_1: True
OPTION_2_ID: bd8f35e9-1270-4102-9039-a6a99eb08fab
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. The reading material states that a fine-tuned model cannot take multiple steps or decide what to do next — it can only analyze a transaction and output a risk level. Deciding to block a transaction requires an agent.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Model Limitations vs Agent Capabilities
CONCEPT: understanding_agent_vs_model_limits
QUESTION_ID: 8d27f6c6-db07-4fbe-8c4b-d8978947e37e
QUESTION_KEY: agent_vs_model_limits_001_sb_two
BASE_QUESTION_KEYS: agent_vs_model_limits_001
QUESTION_TEXT: **Statement I:** A fine-tuned fraud detection model can provide reasoning alongside its risk level output.\n\n**Statement II:** A fine-tuned fraud detection model can use other data sources to enrich its fraud analysis.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_agent_vs_model_limits
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cd1743eb-38ec-4c25-b9f6-e14b6303eb8c
OPTION_1: Only Statement I
OPTION_2_ID: cfa2d6df-ed06-4d86-8d57-4abbc9229a2f
OPTION_2: Only Statement II
OPTION_3_ID: 5aa7b4c7-d97b-408c-bec0-02a897a611ff
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 59c9addb-036e-4871-b3da-3b9141cb0505
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The reading material lists "provide reasoning" as something the model CAN do, making Statement I true. However, "use other data sources" is listed as something the model CANNOT do, making Statement II false.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Model Limitations vs Agent Capabilities
CONCEPT: understanding_agent_vs_model_limits
QUESTION_ID: fdff2e1e-21eb-4385-9b23-e2d747385937
QUESTION_KEY: agent_vs_model_limits_001_multi
BASE_QUESTION_KEYS: agent_vs_model_limits_001
QUESTION_TEXT: Which of the following are capabilities that an agent has but a standalone fine-tuned fraud detection model does NOT have? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_agent_vs_model_limits
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6daaa141-4e14-4304-877c-4200171cc385
OPTION_1: Deciding what action to take after receiving a risk level
OPTION_2_ID: ec15ad81-d83d-499a-8615-12db4cca5884
OPTION_2: Taking multiple steps to work through a problem
OPTION_3_ID: 38d08ad2-7a37-43d1-ba45-4ef169a1205d
OPTION_3: Outputting a HIGH or LOW risk classification for a transaction
OPTION_4_ID: 2de14248-bc73-47e0-a2e8-cd44aa207e9c
OPTION_4: Using other data sources beyond the transaction itself
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are correct. The reading material explicitly lists deciding what to do next, taking multiple steps, and using other data sources as things the model cannot do — these are agent-only capabilities. OPTION_3 is incorrect because outputting a risk classification is precisely what the fine-tuned model CAN do.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Model Limitations vs Agent Capabilities
CONCEPT: understanding_agent_vs_model_limits
QUESTION_ID: 7c99049c-38f9-4bcf-ba76-787eea2e13cf
QUESTION_KEY: agent_vs_model_limits_001_all
BASE_QUESTION_KEYS: agent_vs_model_limits_001
QUESTION_TEXT: Which of the following are things a fine-tuned fraud detection model CAN do, according to the reading material?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_agent_vs_model_limits
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c510ff49-9e66-4275-80cd-ae2619eefa90
OPTION_1: Analyze a transaction and produce a result
OPTION_2_ID: 938b78c4-da01-4db6-8ae0-e6bcd310a40f
OPTION_2: Output a risk level such as HIGH or LOW
OPTION_3_ID: 6515088c-7437-4d76-a4d0-48095144dca0
OPTION_3: Provide reasoning about the transaction
OPTION_4_ID: 57194e78-a481-4887-a757-76f1d51901f9
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. The reading material's table explicitly lists all three as things the model CAN do: analyze a transaction, output a risk level, and provide reasoning.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Agent vs Model Capabilities
CONCEPT: Mapping capabilities to agent versus fine-tuned model components
QUESTION_ID: bc052676-089f-495d-a5a9-6f3d0f42b71d
QUESTION_KEY: agent_vs_model_limits_001_match
BASE_QUESTION_KEYS: agent_vs_model_limits_001
QUESTION_TEXT: Match each capability in **List I** with the correct component in **List II** that possesses it.\n\n**List I**\nA. Analyze a transaction and output a risk level\nB. Decide what to do next after receiving analysis results\nC. Use tools to gather information from multiple sources\n\n**List II**\n1. Fine-tuned model only\n2. Agent only\n3. Agent only
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Distinguish between what a standalone fine-tuned model can do versus what an agent can do
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3433452d-445e-4675-8bcd-84f4c9eebf42
OPTION_1: A → Fine-tuned model only, B → Agent only, C → Agent only
OPTION_2_ID: f26ef6b3-6a74-4181-9abd-4a72a30e7383
OPTION_2: A → Agent only, B → Fine-tuned model only, C → Agent only
OPTION_3_ID: 02d7565d-a3cd-4938-9ebc-93f159c923a9
OPTION_3: A → Fine-tuned model only, B → Agent only, C → Fine-tuned model only
OPTION_4_ID: b0a23646-60f2-463e-9a26-52e86ac70894
OPTION_4: A → Agent only, B → Agent only, C → Fine-tuned model only
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Analyzing a transaction and outputting a risk level is what the fine-tuned model does. Deciding what to do next and using tools to gather information from multiple sources are both agent-only capabilities, as the model cannot take multiple steps or access other data sources on its own.
BLOOM_LEVEL: Understanding
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Steps to Build the Agent
CONCEPT: Four-step build sequence for the fraud detection agent
QUESTION_ID: 721125d4-6f59-4109-ada1-a00bf6a1656d
QUESTION_KEY: build_steps_overview_001_fill
BASE_QUESTION_KEYS: build_steps_overview_001
QUESTION_TEXT: After loading the fine-tuned model and wrapping it as a tool, the final step to produce a fully operational fraud detection agent is \_\_\_\_\_\_\_.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Recall the four steps required to build the fraud detection agent
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a7d6e35f-1513-4060-960e-6983df3b3acb
OPTION_1: Connecting the tool to the agent and testing it with a transaction
OPTION_2_ID: 7a5d9afe-cbab-4fa6-b773-91adc3652a3e
OPTION_2: Upgrading torchao and restarting the Colab runtime
OPTION_3_ID: 5960ec4b-30d8-49ab-8b92-8cf237e9a303
OPTION_3: Initializing the Groq LLM with an empty tools list
OPTION_4_ID: e1ae51c8-998b-48c3-8101-eb086190d4ee
OPTION_4: Installing the langchain and langchain-groq packages
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The fourth and final build step is connecting the tool to the agent and testing it — this involves rebuilding the agent with the fraud tool attached and invoking it with a test transaction message. The other options describe earlier setup tasks that occur before the tool is wrapped.
BLOOM_LEVEL: Remembering
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Steps to Build the Agent
CONCEPT: understanding_build_steps_overview
QUESTION_ID: 52dab6c3-d5fc-4619-a2db-09e0699bd300
QUESTION_KEY: build_steps_overview_001_tf_true
BASE_QUESTION_KEYS: build_steps_overview_001
QUESTION_TEXT: The four-step build sequence requires that the fine-tuned model be loaded before it can be wrapped as a tool for the agent.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_build_steps_overview
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 38618ed4-10a7-419c-a046-6ff9313e8466
OPTION_1: True
OPTION_2_ID: d475a26f-0020-4284-b4eb-05a4b9e97056
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true. Step 2 (Loading the Model) must precede Step 3 (Wrapping the Model as a Tool) because the `analyze_transaction` tool function calls the `generator` pipeline, which is only available after the model is loaded in Step 2.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Steps to Build the Agent
CONCEPT: understanding_build_steps_overview
QUESTION_ID: 714225f3-18a8-4bbf-aa6d-5a895297eb11
QUESTION_KEY: build_steps_overview_001_sb_two
BASE_QUESTION_KEYS: build_steps_overview_001
QUESTION_TEXT: **Statement I:** The agent is initially created in Step 1 without any tools attached to it.\n\n**Statement II:** Connecting the tool to the agent and testing it occurs before wrapping the model as a tool in the build sequence.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_build_steps_overview
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0f1ec23c-9cab-454f-9778-cfdbd07431ae
OPTION_1: Only Statement I
OPTION_2_ID: 3641d4da-2e39-4b05-aff1-f75c5ffe953f
OPTION_2: Only Statement II
OPTION_3_ID: 8f8475ba-51d2-4c6e-9b87-b810f550af22
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 7764e1c2-ae43-4552-9c64-4ca5620f615d
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct. The Step 1 code explicitly passes `tools=[]`, confirming the agent starts with no tools. Statement II is false because wrapping the model as a tool (Step 3) must happen before connecting it to the agent (Step 4).
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Steps to Build the Agent
CONCEPT: understanding_build_steps_overview
QUESTION_ID: da8b9835-587e-49ac-8660-bed23506f9d5
QUESTION_KEY: build_steps_overview_001_multi
BASE_QUESTION_KEYS: build_steps_overview_001
QUESTION_TEXT: Which of the following actions are explicitly part of the four-step build sequence for the fraud detection agent? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_build_steps_overview
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 148c8a26-d65c-417d-be9d-9ae0be298156
OPTION_1: Creating the agent with an empty tools list in Step 1
OPTION_2_ID: 43245e7b-865b-4f36-9761-3bc864bac89a
OPTION_2: Loading the fine-tuned fraud model using a pipeline in Step 2
OPTION_3_ID: f986d351-4d87-4bca-9287-afe76d000efb
OPTION_3: Wrapping the fine-tuned model as a LangChain tool in Step 3
OPTION_4_ID: d248e951-a589-42ed-b1b5-7bcff4dd759e
OPTION_4: Replacing the Groq LLM with the fine-tuned model as the agent brain
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Options 1, 2, and 3 correspond directly to Steps 1, 2, and 3 of the build sequence. Option 4 is incorrect — the fine-tuned model is never used as the agent brain; the Groq Llama 3.1 8B model remains the agent's reasoning component throughout.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Steps to Build the Agent
CONCEPT: understanding_build_steps_overview
QUESTION_ID: 24664cc5-6a76-4e31-8fb4-5b9470573843
QUESTION_KEY: build_steps_overview_001_all
BASE_QUESTION_KEYS: build_steps_overview_001
QUESTION_TEXT: Which of the following statements accurately describe what happens during Step 4 (Connecting the Tool & Testing) of the build sequence?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_build_steps_overview
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 51538566-1d74-4746-bce6-05b467bd6589
OPTION_1: The agent is rebuilt with the analyze_transaction tool passed in the tools list
OPTION_2_ID: bf7d2bf8-e12c-4bd0-9361-eba324cd8950
OPTION_2: A system prompt instructs the agent to recommend blocking or approving transactions
OPTION_3_ID: 1696b3a7-ee8c-4c3b-b990-aac1863a67b4
OPTION_3: The agent is invoked with a sample transaction message to verify it works
OPTION_4_ID: b5d472fc-df28-4f5a-8209-de6617d02585
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three preceding options are correct. Step 4 rebuilds the agent with `tools=[analyze_transaction]`, updates the system prompt with block/approve instructions, and invokes the agent with a test PAYMENT transaction to confirm end-to-end operation.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Wrapping the Model as a Tool
CONCEPT: Registering a function as a LangChain tool using the @tool decorator
QUESTION_ID: f3de1e9a-9900-4533-8064-2143cda06dba
QUESTION_KEY: wrapping_model_as_tool_001_cerr
BASE_QUESTION_KEYS: wrapping_model_as_tool_001
QUESTION_TEXT: The given code attempts to wrap a fraud analysis function as a LangChain tool, but contains one error related to how the tool is registered. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: Identify the role of the @tool decorator in registering a function as a LangChain tool
CODE: from langchain.tools import tool
def analyze_transaction(
    transaction_type: str,
    amount: float,
    sender_balance_before: float,
    sender_balance_after: float
) -> str:
    """Analyze a financial transaction for fraud risk.
    Returns risk level (HIGH/LOW) with reasoning."""
    prompt = f"""Analyze this transaction for fraud risk:
- Type: {transaction_type}
- Amount: ${amount:,.2f}
- Sender Balance Before: ${sender_balance_before:,.2f}
- Sender Balance After: ${sender_balance_after:,.2f}"""
    messages = [{"role": "user", "content": prompt}]
    output = generator(messages, max_new_tokens=150, return_full_text=False)[0]
    return output["generated_text"]
CODE_LANGUAGE: PYTHON
OPTION_1_ID: b66ba5c8-6815-4d33-9f96-4e8f7ddd14d4
OPTION_1: The `@tool` decorator is missing, so LangChain cannot register it as a callable tool
OPTION_2_ID: 8070c0ab-0e1b-41b2-87dc-59eed0c65ec9
OPTION_2: The docstring must be removed; LangChain infers tool description from return type alone
OPTION_3_ID: 6f16b301-efa7-4e5b-b249-6fc99f44dedc
OPTION_3: The `"content"` key must be replaced with `"text"` for the pipeline to accept input
OPTION_4_ID: 46121f2a-334a-425f-ac47-f1ff62dc5953
OPTION_4: The `return_full_text=False` argument is unsupported and must be removed
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The `@tool` decorator is what registers a Python function as a LangChain tool and makes it discoverable by the agent. Without it, the function is a plain Python function and the agent has no mechanism to call it, regardless of the docstring or parameter definitions. The other options describe changes that are either incorrect or irrelevant to tool registration.
BLOOM_LEVEL: Applying
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Wrapping the Model as a Tool
CONCEPT: wrapping_model_as_tool
QUESTION_ID: e400be60-844b-4236-b55d-31649589e9bb
QUESTION_KEY: wrapping_model_as_tool_001_cfix
BASE_QUESTION_KEYS: wrapping_model_as_tool_001
QUESTION_TEXT: The given code intends to wrap the fraud analysis function as a LangChain tool so the agent can call it, but it contains one error. What is the minimal fix that corrects the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: wrapping_model_as_tool
CODE: from langchain.tools import tool
def analyze_transaction(
    transaction_type: str,
    amount: float,
    sender_balance_before: float,
    sender_balance_after: float
) -> str:
    """Analyze a financial transaction for fraud risk.
    Returns risk level (HIGH/LOW) with reasoning."""
    prompt = f"""Analyze this transaction for fraud risk:
- Type: {transaction_type}
- Amount: ${amount:,.2f}
- Sender Balance Before: ${sender_balance_before:,.2f}
- Sender Balance After: ${sender_balance_after:,.2f}"""
    messages = [{"role": "user", "content": prompt}]
    output = generator(messages, max_new_tokens=150, return_full_text=False)[0]
    return output["generated_text"]
CODE_LANGUAGE: PYTHON
OPTION_1_ID: f48bb03f-b2e4-4423-b026-63fcbcf14f8a
OPTION_1: Add `@tool` on the line immediately before `def analyze_transaction`
OPTION_2_ID: bb99a08e-9eb2-4ca9-b963-00c36e62e927
OPTION_2: Replace `from langchain.tools import tool` with `from langchain.agents import tool`
OPTION_3_ID: 71c64a1c-ec40-4236-829c-834d4c38d243
OPTION_3: Add a `return_type: str` annotation after the closing parenthesis of the parameter list
OPTION_4_ID: 3682184b-2292-4f8c-a1c0-e754e5ee899f
OPTION_4: Wrap the function body in a `try/except` block so the agent can handle errors from the generator
CORRECT_OPTION: OPTION_1
EXPLANATION: The only missing element is the `@tool` decorator directly above the function definition. Adding `@tool` registers the function with LangChain so the agent recognises it as a callable tool. No other changes to the function body, imports, or annotations are needed.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Wrapping the Model as a Tool
CONCEPT: Purpose of wrapping the fine-tuned model as a LangChain tool
QUESTION_ID: e1810326-6d29-40b4-8e22-0908457d1e6e
QUESTION_KEY: wrapping_model_as_tool_001_cfun
BASE_QUESTION_KEYS: wrapping_model_as_tool_001
QUESTION_TEXT: What is the primary purpose of the given code snippet as a whole?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain how wrapping the fine-tuned model as a LangChain tool connects it to the agent
CODE: from langchain.tools import tool
@tool
def analyze_transaction(
    transaction_type: str,
    amount: float,
    sender_balance_before: float,
    sender_balance_after: float,
    recipient_balance_before: float,
    recipient_balance_after: float
) -> str:
    """Analyze a financial transaction for fraud risk.
    Returns risk level (HIGH/LOW) with reasoning."""
    prompt = f"""Analyze this transaction for fraud risk:
- Type: {transaction_type}
- Amount: ${amount:,.2f}
- Sender Balance Before: ${sender_balance_before:,.2f}
- Sender Balance After: ${sender_balance_after:,.2f}
- Recipient Balance Before: ${recipient_balance_before:,.2f}
- Recipient Balance After: ${recipient_balance_after:,.2f}"""
    messages = [{"role": "user", "content": prompt}]
    output = generator(messages, max_new_tokens=150, return_full_text=False)[0]
    return output["generated_text"]
CODE_LANGUAGE: PYTHON
OPTION_1_ID: b7746f5a-0213-4d57-8871-c0846688be28
OPTION_1: To register the fine-tuned model as a LangChain tool by decorating a function that formats inputs into a prompt and returns the model's output
OPTION_2_ID: 41490dac-3492-4daa-a07d-de6ed7c70f14
OPTION_2: To initialize the agent with a system prompt and set the fraud model as its reasoning brain
OPTION_3_ID: 9066bd37-ad00-4d97-b7cf-86cc372fc5d0
OPTION_3: To load the fine-tuned model from Hugging Face and create a text-generation pipeline
OPTION_4_ID: edaa2f02-0569-498f-9b76-2e41dc80a7a2
OPTION_4: To define the transaction field schema used by the agent's system prompt for risk descriptions
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The `@tool` decorator registers `analyze_transaction` as a LangChain tool. The function body formats the transaction parameters into the same prompt structure used during training and passes it to `generator` (the fine-tuned model), returning the model's raw output to the agent. This bridges the specialist model and the agent framework.
BLOOM_LEVEL: Understanding
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Wrapping the Model as a Tool
CONCEPT: wrapping_model_as_tool
QUESTION_ID: aafde75d-0a16-4f6b-b46e-80d9ec3787f2
QUESTION_KEY: wrapping_model_as_tool_001_clogic
BASE_QUESTION_KEYS: wrapping_model_as_tool_001
QUESTION_TEXT: In the given code, what is the role of the docstring inside the `analyze_transaction` function?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: wrapping_model_as_tool
CODE: from langchain.tools import tool
@tool
def analyze_transaction(
    transaction_type: str,
    amount: float,
    sender_balance_before: float,
    sender_balance_after: float,
    recipient_balance_before: float,
    recipient_balance_after: float
) -> str:
    """Analyze a financial transaction for fraud risk.
    Returns risk level (HIGH/LOW) with reasoning."""
    prompt = f"""Analyze this transaction for fraud risk:
- Type: {transaction_type}
- Amount: ${amount:,.2f}
- Sender Balance Before: ${sender_balance_before:,.2f}
- Sender Balance After: ${sender_balance_after:,.2f}
- Recipient Balance Before: ${recipient_balance_before:,.2f}
- Recipient Balance After: ${recipient_balance_after:,.2f}"""
    messages = [{"role": "user", "content": prompt}]
    output = generator(messages, max_new_tokens=150, return_full_text=False)[0]
    return output["generated_text"]
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 7cad0cad-50e0-42ff-ac06-20b2ba911912
OPTION_1: It tells the agent when and why to call this tool, so the agent can decide to invoke it at the right moment
OPTION_2_ID: 5265c666-7fa7-40d0-b39d-cbd614245226
OPTION_2: It sets the maximum number of tokens the generator is allowed to produce when the tool is called
OPTION_3_ID: cd60b57a-b7da-4869-824f-7cc3511c5e74
OPTION_3: It defines the expected JSON schema for the tool's input parameters so LangChain can validate arguments before calling the function
OPTION_4_ID: 78307616-8539-4ce0-929f-71a903d6a0d5
OPTION_4: It configures the system prompt that the agent uses when presenting the tool's result to the user
CORRECT_OPTION: OPTION_1
EXPLANATION: In LangChain, the docstring of a `@tool`-decorated function serves as the tool's description. The agent reads this description to understand when and why it should call the tool. A clear docstring is therefore essential for the agent to make correct tool-selection decisions.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Using the Tool Decorator
CONCEPT: using_tool_decorator
QUESTION_ID: 2ea3ff12-f54a-47d1-af2d-d038e7a97e37
QUESTION_KEY: using_tool_decorator_001_cerr
BASE_QUESTION_KEYS: using_tool_decorator_001
QUESTION_TEXT: The given code contains one error related to registering a function as a LangChain tool. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: using_tool_decorator
CODE: from langchain.tools import tool
def analyze_transaction(amount: float) -> str:
    """Analyze a financial transaction for fraud risk.
    Returns risk level (HIGH/LOW) with reasoning."""
    return f"Analyzing ${amount:,.2f}"
agent_tools = [analyze_transaction]
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 3a3b01f0-d3d3-47f9-a357-8c52e50269c9
OPTION_1: The function is missing the `@tool` decorator, so it is never registered as a LangChain tool and the agent cannot call it.
OPTION_2_ID: 34dd17bc-8956-4e9b-a8ce-a311a4ddda83
OPTION_2: The docstring is too long; LangChain only reads the first line when determining when to call a tool.
OPTION_3_ID: 26197af4-e09d-43c9-a192-45a52aedca86
OPTION_3: The return type annotation `-> str` is incorrect; LangChain tools must return a dictionary.
OPTION_4_ID: 1d700007-a2f2-4f09-9e61-55b8c639319d
OPTION_4: The `from langchain.tools import tool` import is unused and will raise an `ImportError` at runtime.
CORRECT_OPTION: OPTION_1
EXPLANATION: Without the `@tool` decorator, the function is a plain Python function and is never registered as a LangChain tool. The decorator is what transforms the function so the agent knows it exists and can decide when to call it. The unused import does not raise an error in Python.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Using the Tool Decorator
CONCEPT: using_tool_decorator
QUESTION_ID: 71e25ec4-1a8a-4660-9b69-da1e612b37bc
QUESTION_KEY: using_tool_decorator_001_cfun
BASE_QUESTION_KEYS: using_tool_decorator_001
QUESTION_TEXT: What does the given code accomplish as a whole?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: using_tool_decorator
CODE: from langchain.tools import tool
@tool
def analyze_transaction(
    transaction_type: str,
    amount: float,
    sender_balance_before: float,
    sender_balance_after: float
) -> str:
    """Analyze a financial transaction for fraud risk.
    Returns risk level (HIGH/LOW) with reasoning."""
    prompt = f"""Analyze this transaction for fraud risk:
- Type: {transaction_type}
- Amount: ${amount:,.2f}
- Sender Balance Before: ${sender_balance_before:,.2f}
- Sender Balance After: ${sender_balance_after:,.2f}"""
    return prompt
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 3b0f4af8-76f0-4b98-8a8f-b078b207a490
OPTION_1: It defines a plain Python function that formats transaction details into a prompt string for direct use in scripts.
OPTION_2_ID: e2bd9740-4d01-477e-ab96-4e03944c3784
OPTION_2: It registers a LangChain tool that the agent can call for fraud analysis, with a docstring that tells the agent when and why to use it.
OPTION_3_ID: c0170054-4839-4ad6-85a6-7600651d935e
OPTION_3: It creates a LangChain agent with a built-in fraud detection system prompt and attaches it to a language model.
OPTION_4_ID: 2b2a6c53-402f-4d82-9dd2-1825686a44fa
OPTION_4: It fine-tunes a fraud detection model by passing formatted transaction prompts as training examples.
CORRECT_OPTION: OPTION_2
EXPLANATION: The `@tool` decorator registers `analyze_transaction` as a LangChain tool, and the docstring communicates to the agent when and why it should call this function. Together they make the function available to an agent as a callable tool for fraud analysis, which is distinct from a plain function, an agent definition, or a training procedure.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Using the Tool Decorator
CONCEPT: using_tool_decorator
QUESTION_ID: 92bbf473-5fd7-41b4-8308-c282da5f2c4e
QUESTION_KEY: using_tool_decorator_001_clogic
BASE_QUESTION_KEYS: using_tool_decorator_001
QUESTION_TEXT: In the given code, what is the role of the f-string block assigned to `prompt`?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: using_tool_decorator
CODE: from langchain.tools import tool
@tool
def analyze_transaction(
    transaction_type: str,
    amount: float,
    sender_balance_before: float,
    sender_balance_after: float
) -> str:
    """Analyze a financial transaction for fraud risk.
    Returns risk level (HIGH/LOW) with reasoning."""
    prompt = f"""Analyze this transaction for fraud risk:
- Type: {transaction_type}
- Amount: ${amount:,.2f}
- Sender Balance Before: ${sender_balance_before:,.2f}
- Sender Balance After: ${sender_balance_after:,.2f}"""
    return prompt
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 05bf3a53-f9a4-4906-9fe4-73bf3f8fcf25
OPTION_1: It validates that the transaction parameters are within acceptable ranges before passing them to the model.
OPTION_2_ID: e91073d3-9bf5-4332-9ec2-edb82eadf782
OPTION_2: It formats the individual transaction parameters into a structured text prompt using the same structure used during model training.
OPTION_3_ID: 7f7c03e0-139f-4d40-a01f-ee122f6f23fb
OPTION_3: It serializes the transaction parameters to JSON so LangChain can pass them between the agent and the tool safely.
OPTION_4_ID: 52476b6d-722d-490b-b7ad-9503e7a177e0
OPTION_4: It constructs the tool's docstring dynamically at runtime so the agent always has up-to-date usage instructions.
CORRECT_OPTION: OPTION_2
EXPLANATION: The f-string block takes the individual transaction parameters passed into the tool function and formats them into a structured text prompt. This matches the prompt structure used during training, ensuring the fine-tuned model receives input in the expected format. It performs no validation, JSON serialization, or docstring generation.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Connecting the Tool to the Agent
CONCEPT: connecting_tool_to_agent
QUESTION_ID: 2d91eaf3-cc2b-4324-a79f-5396dc28bc8a
QUESTION_KEY: connecting_tool_to_agent_001_cotf
BASE_QUESTION_KEYS: connecting_tool_to_agent_001
QUESTION_TEXT: The given code prints `tools_count=1, has_prompt_logic=True` to the console. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: connecting_tool_to_agent
CODE: def analyze_transaction():
    pass
tools = [analyze_transaction]
system_prompt = """You are a fraud detection assistant.
When asked about a transaction, use the analyze_transaction tool to check for fraud risk.
Based on the analysis:
- If HIGH risk: Recommend blocking the transaction
- If LOW risk: Recommend approving the transaction
Always explain your reasoning clearly."""
tools_count = len(tools)
has_prompt_logic = "HIGH risk" in system_prompt and "LOW risk" in system_prompt
print(f"tools_count={tools_count}, has_prompt_logic={has_prompt_logic}")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: d9cc08aa-604d-4f40-ab7c-4bc4daf751e1
OPTION_1: True
OPTION_2_ID: 3123353f-c936-41d3-b270-ef6ee92fa404
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: `len(tools)` is 1 because the list contains exactly one element, `analyze_transaction`. Both "HIGH risk" and "LOW risk" appear in the system prompt string, so `has_prompt_logic` evaluates to True. The output is therefore `tools_count=1, has_prompt_logic=True`.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Connecting the Tool and Testing
CONCEPT: Connecting the fraud tool to the agent via the tools argument
QUESTION_ID: 3055ccd0-aabe-45d0-9a93-3c85a631c013
QUESTION_KEY: connecting_tool_to_agent_001_cerr
BASE_QUESTION_KEYS: connecting_tool_to_agent_001
QUESTION_TEXT: The given code attempts to rebuild the agent with the fraud tool attached and a decision-aware system prompt, but it contains one error related to connecting the tool to the agent. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: Identify how to correctly attach a tool to an agent using the tools argument in create_agent
CODE: from langchain.agents import create_agent
@tool
def analyze_transaction(transaction_type, amount):
    return "Risk Level: HIGH"
llm = init_chat_model("groq:llama-3.1-8b-instant")
system_prompt = """You are a fraud detection assistant.
When asked about a transaction, use the analyze_transaction tool to check for fraud risk.
Based on the analysis:
- If HIGH risk: Recommend blocking the transaction
- If LOW risk: Recommend approving the transaction
Always explain your reasoning clearly."""
agent = create_agent(
    model=llm,
    tools=[],
    system_prompt=system_prompt,
)
print("Agent ready with the fraud tool attached.")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 7e59f706-6423-4baa-b59a-9644a8408910
OPTION_1: The `tools` argument passes an empty list instead of `[analyze_transaction]`
OPTION_2_ID: 748359cd-fef0-4df6-a2b5-6bb1536a0777
OPTION_2: The `system_prompt` keyword should be `prompt` in the `create_agent` call
OPTION_3_ID: 0b34e955-cd8d-4568-944c-80edd93fd85f
OPTION_3: The `@tool` decorator must be removed before passing the function to `create_agent`
OPTION_4_ID: 8d69b409-1b52-4d27-8338-66aa583caea6
OPTION_4: The `model` argument must reference the fine-tuned pipeline instead of `llm`
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The purpose of rebuilding the agent in Step 4 is to attach the fraud tool by passing `tools=[analyze_transaction]`. Passing `tools=[]` means no tool is connected, directly contradicting the print statement that claims the tool is attached. The system prompt, keyword name, and model assignment are all consistent with the material's instructions.
BLOOM_LEVEL: Applying
-END-
TOPIC: Building a Financial Fraud Detection Agent
SUB_TOPIC: Connecting the Tool to the Agent
CONCEPT: connecting_tool_to_agent
QUESTION_ID: 9e638ccb-4db2-4c60-8472-d9b81da82057
QUESTION_KEY: connecting_tool_to_agent_001_cfix
BASE_QUESTION_KEYS: connecting_tool_to_agent_001
QUESTION_TEXT: The given code intends to rebuild the agent with the fraud tool attached, but one line prevents the tool from being connected. What is the minimal fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: connecting_tool_to_agent
CODE: from langchain.agents import create_agent
def analyze_transaction(transaction_type, amount):
    return "Risk Level: HIGH"
system_prompt = """You are a fraud detection assistant.
When asked about a transaction, use the analyze_transaction tool to check for fraud risk.
Based on the analysis:
- If HIGH risk: Recommend blocking the transaction
- If LOW risk: Recommend approving the transaction
Always explain your reasoning clearly."""
agent = create_agent(
    model=llm,
    tools=[],
    system_prompt=system_prompt,
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 291329ca-bf60-4da9-a20d-ff00f568e12a
OPTION_1: Replace `tools=[]` with `tools=[analyze_transaction]`
OPTION_2_ID: 1b71a25c-5f89-4a8e-93df-5d1a319e00c7
OPTION_2: Replace `system_prompt=system_prompt` with `system_prompt=""`
OPTION_3_ID: d4915dec-1c24-436a-a288-921f54f3909d
OPTION_3: Add a second `create_agent` call after the first one that passes `tools=[analyze_transaction]`
OPTION_4_ID: 0f7203f0-b2b5-450c-8d92-216052e7ac02
OPTION_4: Remove the `tools` argument entirely from the `create_agent` call
CORRECT_OPTION: OPTION_1
EXPLANATION: The only change needed is to replace the empty list `[]` with `[analyze_transaction]` in the `tools` argument. This is exactly how the reading material connects the fraud tool to the agent — no other modifications are required.
BLOOM_LEVEL: ANALYZE
-END-
