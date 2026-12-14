TOPIC: Tool Use and Function Calling in LLMs
SUB_TOPIC: What is a Tool?
CONCEPT: understanding_tool_definition
QUESTION_ID: f2473dcb-eec2-4e7e-8de6-31ba8f055865
QUESTION_KEY: tool_def_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why does an LLM not use a tool for every response it generates?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_tool_definition
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9c1606df-04e7-487a-bf6a-52c831d6041a
OPTION_1: The LLM lacks the schema definitions needed to identify available tools
OPTION_2_ID: e7fe839f-70d2-4fb1-8c33-637033323ede
OPTION_2: The LLM evaluates each user message and calls a tool only when it determines one is needed to complete the task
OPTION_3_ID: 811888fb-7302-4af3-9858-95a6b57098be
OPTION_3: Tools are invoked only when the tool_choice parameter is set to a specific function name
OPTION_4_ID: 621f7940-4ceb-4cd0-a2e9-40a707680d9c
OPTION_4: The LLM defers all tool decisions to the developer's application code before generating any reply
CORRECT_OPTION: OPTION_2
EXPLANATION: A tool is functionality explicitly given to the model, and the model decides during response generation whether it needs information from a tool — simple questions are answered directly without unnecessary external calls.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use and Function Calling in LLMs
SUB_TOPIC: Tool Definition Structure
CONCEPT: tool_definition_structure
QUESTION_ID: 6e16cfd0-27d6-4470-85a9-1e4549bfc639
QUESTION_KEY: tool_struct_002
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which field in a tool definition tells the LLM what a function does, as opposed to what it is called?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: tool_definition_structure
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ca42d22d-2c34-4b2a-984e-a5b30a892fdb
OPTION_1: name
OPTION_2_ID: c4966ebf-5ee4-4691-ab3d-72e112791bf8
OPTION_2: required
OPTION_3_ID: b658cb16-69dc-47af-a737-a410279f2722
OPTION_3: description
OPTION_4_ID: c27e0661-73d2-4b3f-a28b-7298a24f04b7
OPTION_4: properties
CORRECT_OPTION: OPTION_3
EXPLANATION: In the tool definition structure, the name field holds the function name the LLM will call, while the description field conveys what the function does.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Defining a Tool for the LLM
CONCEPT: tool_definition_parameters
QUESTION_ID: d53cdebe-cc27-4601-88ac-5a75abb57a5c
QUESTION_KEY: tool_params_003
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: In the tool definition structure used to describe a function to an LLM, what is the role of the `required` field?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_tool_definition_fields
CODE: tools = [
  {
    "type": "function",
    "function": {
      "name": "get_weather",
      "description": "Get current weather for a city",
      "parameters": {
        "type": "object",
        "properties": {
          "location": {
            "type": "string",
            "description": "City name like Mumbai, London"
          }
        },
        "required": ["location"]
      }
    }
  }
]
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 76a4a78f-fef2-4f17-9953-7e58756c9dad
OPTION_1: It lists the parameters the LLM is allowed to omit when forming a tool call
OPTION_2_ID: c536b015-1e67-4b81-8d1d-8090ff9be22a
OPTION_2: It specifies which parameters must be included when calling the function
OPTION_3_ID: b859af31-c81a-480c-9195-2644242e43d1
OPTION_3: It defines the data types that each parameter must conform to
OPTION_4_ID: c3dc260e-439a-4040-9e1c-df59d351e21e
OPTION_4: It enumerates the properties that describe each parameter in detail
CORRECT_OPTION: OPTION_2
EXPLANATION: The `required` field specifies which parameters are mandatory — in this case, `location` must be provided for the `get_weather` function to be called correctly. Without it being listed under `required`, the LLM might omit that parameter when forming a tool call.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use and Function Calling in LLMs
SUB_TOPIC: Sending the Tool Definition to the Model
CONCEPT: sending_tool_to_model
QUESTION_ID: f07cfc0e-a258-4a33-bd3a-8d54f4ada436
QUESTION_KEY: send_tool_004
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What does setting tool_choice to "auto" control in a Chat Completion request?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: sending_tool_to_model
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c3f1e6fa-2bba-4e89-a447-b80f58ee76de
OPTION_1: It forces the model to call every tool in the tools list for each user message
OPTION_2_ID: 4614310f-f1f3-4612-8caa-a7cce24cd420
OPTION_2: It lets the model automatically decide whether a tool call is needed, rather than requiring a specific tool to be invoked
OPTION_3_ID: 3b38df20-5898-471a-8f22-2cb32e513b72
OPTION_3: It disables tool calling so the model always returns a plain text response
OPTION_4_ID: d39d61ad-5849-4db0-b2c6-85cc9eae62fe
OPTION_4: It instructs the model to select the tool whose name matches the user's query most closely
CORRECT_OPTION: OPTION_2
EXPLANATION: The tool_choice parameter determines whether the model decides automatically ("auto") when to call a tool, or whether a specific tool call is forced.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use and Function Calling in LLMs
SUB_TOPIC: What is a Tool?
CONCEPT: understanding_tool_definition
QUESTION_ID: 8d1cc248-4d09-4ac6-b358-3f1f0155eff1
QUESTION_KEY: tool_def_001_v2
BASE_QUESTION_KEYS: tool_def_001
QUESTION_TEXT: What format does an LLM use to understand a tool's name, description, and required parameters?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_tool_definition
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e239e3d0-6470-4d30-9113-2ccc46199a38
OPTION_1: A JSON schema structure containing function metadata and parameter specifications
OPTION_2_ID: 5d31a580-df5f-4820-b86c-1f34d32144b1
OPTION_2: A plain text paragraph describing the function's purpose and inputs
OPTION_3_ID: 125b9ee5-a754-4151-b157-85dec210f1e9
OPTION_3: A Python class definition with typed method signatures and docstrings
OPTION_4_ID: 48619675-6e9e-4207-994c-67041e18b677
OPTION_4: A YAML configuration file listing function names and their return types
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct — to describe a function in a format an LLM understands, a JSON schema structure is used, which contains function metadata and parameter specifications including name, description, properties, and required fields.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use and Function Calling in LLMs
SUB_TOPIC: What is a Tool?
CONCEPT: understanding_tool_definition
QUESTION_ID: f5c42eaa-cfc6-4ddb-a15b-3da7a9939946
QUESTION_KEY: tool_def_001_fill
BASE_QUESTION_KEYS: tool_def_001
QUESTION_TEXT: When the LLM decides a tool is needed, it returns a structured response called a \_\_\_\_\_\_\_, which specifies the function name and parameters to use.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_tool_definition
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 023d7f9a-bc98-4b7e-b04d-c8b0095e6268
OPTION_1: tool call
OPTION_2_ID: 3546efc3-7979-48ee-b21f-9b0d03c65bec
OPTION_2: chat completion
OPTION_3_ID: 430a1792-8fbd-49c0-b26c-db605f40a21c
OPTION_3: parameter schema
OPTION_4_ID: 0e7babf5-e86a-4438-b0af-beb0675568ca
OPTION_4: system message
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct — when the LLM decides to use a tool, it returns a structured response called a tool call, which always includes the function name to call and the parameters to use.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use and Function Calling in LLMs
SUB_TOPIC: What is a Tool?
CONCEPT: understanding_tool_definition
QUESTION_ID: 5a9d37ba-760d-4755-a816-899e1d32f178
QUESTION_KEY: tool_def_001_tf_true
BASE_QUESTION_KEYS: tool_def_001
QUESTION_TEXT: The LLM decides which tool to use and with what inputs, but the actual execution of the tool is performed outside the LLM by the developer's code.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_tool_definition
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a6c4739a-ae19-474a-bc2f-a26a7de383b5
OPTION_1: True
OPTION_2_ID: 58e12445-e6a9-496e-9dea-70e6feaeb5e8
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct — the LLM does not execute the tool; it only decides which tool to use and with what inputs. The developer's code catches the tool call and runs the actual function.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use and Function Calling in LLMs
SUB_TOPIC: What is a Tool?
CONCEPT: understanding_tool_definition
QUESTION_ID: 7ab1e6fc-2dbd-4e3e-b4e6-180aa0486dc3
QUESTION_KEY: tool_def_001_tf_false
BASE_QUESTION_KEYS: tool_def_001
QUESTION_TEXT: The LLM automatically executes the tool function and returns the final result directly to the user without any involvement from the developer's code.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_tool_definition
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5481cbac-71b7-40b6-a664-2d1bc0b08a35
OPTION_1: True
OPTION_2_ID: 932a7a63-e4e5-4916-a22a-903a5b26bbd4
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct — the LLM does not execute tools itself. It returns a tool call specifying which function to run and with what parameters; the developer's code must execute the function and send the result back to the LLM.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Defining Tools for LLMs
CONCEPT: Tool Definition Schema Fields
QUESTION_ID: e0ccb532-30c1-4fd6-9b11-50895008ed56
QUESTION_KEY: tool_def_001_sb_two
BASE_QUESTION_KEYS: tool_def_001
QUESTION_TEXT: **Statement I:** The `required` field in a tool definition specifies which parameters are mandatory for the function call.
**Statement II:** The `description` field in a tool definition specifies the function name the LLM will call.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_tool_definition
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f63e653e-c0c1-4dc8-b6d4-9c8d86d58b5f
OPTION_1: Only Statement I is correct
OPTION_2_ID: 96d49d26-ecf4-4eb7-b59f-61c4ff703c99
OPTION_2: Only Statement II is correct
OPTION_3_ID: b0288cc2-09ea-4932-b4ff-c534dda5cc13
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: f128eef9-9dd2-441b-9890-c98bf06848fd
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct — Statement I is true because the `required` field identifies which parameters are mandatory. Statement II is false because the `description` field explains what the function does, while the `name` field holds the function name the LLM will call.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Defining Tools for LLMs
CONCEPT: Tool Definition Schema Fields
QUESTION_ID: 8d756b90-c7a0-4c7b-8322-71bf595c18ad
QUESTION_KEY: tool_def_001_multi
BASE_QUESTION_KEYS: tool_def_001
QUESTION_TEXT: A developer is writing a JSON schema to describe a function to an LLM. Which of the following fields must be included in the tool definition structure?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_tool_definition
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0a75a553-1380-4546-8a46-71589a2ab855
OPTION_1: `name` — the function name the LLM will call
OPTION_2_ID: aea391d9-696d-4f3f-b65a-e4ea0c96d73d
OPTION_2: `required` — which parameters are mandatory
OPTION_3_ID: 7bdb095e-179c-401c-876c-13007131f732
OPTION_3: `return_type` — the data type the function returns
OPTION_4_ID: 44fa464e-0f71-49d7-8a02-ded52063dcb2
OPTION_4: `properties` — details about each parameter
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are correct — the tool definition schema includes `name` (function name the LLM will call), `required` (which parameters are mandatory), and `properties` (details about each parameter). `return_type` is not a field in the tool definition structure.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Defining Tools for LLMs
CONCEPT: Tools Extending LLM Capabilities
QUESTION_ID: 2ce792df-276a-42ec-a8f7-0f1e6caa2101
QUESTION_KEY: tool_def_001_all
BASE_QUESTION_KEYS: tool_def_001
QUESTION_TEXT: A developer wants to extend an LLM's capabilities beyond its training data by giving it access to real-world actions. Which of the following statements about tools is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_tool_definition
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7c47cf4b-be28-46ab-8423-2519dac6552c
OPTION_1: Tools allow the LLM to perform actions like fetching live data or sending emails that its training data cannot provide
OPTION_2_ID: fd657c53-3b01-4343-bf93-f490bc09eee6
OPTION_2: Tools are only useful when the LLM lacks sufficient training data to answer any question
OPTION_3_ID: ea6cd420-559d-4925-aa64-2428abbb1012
OPTION_3: Tools replace the LLM's need for a tool definition schema when calling external APIs
OPTION_4_ID: e65f55ae-25ef-49d2-acfa-2e216029f799
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct — tools give the LLM capabilities beyond its training data by enabling actions such as fetching live weather, sending emails, or scheduling events. OPTION_2 is incorrect because tools are used for tasks requiring real-time or external data, not simply when training data is insufficient for any question. OPTION_3 is incorrect because a tool definition schema is always required to describe the function to the LLM.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Sending Tool Definitions to the LLM
CONCEPT: Chat Completion API Parameters
QUESTION_ID: 0606d8be-4774-467a-b35e-a2d8bebd8c82
QUESTION_KEY: tool_def_001_none
BASE_QUESTION_KEYS: tool_def_001
QUESTION_TEXT: A developer sets `tool_choice` to `"auto"` in a Chat Completion API call. Which of the following correctly describes the effect of this setting?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_tool_definition
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 69b98852-9992-4969-a00c-7fb8437844f2
OPTION_1: The model is forced to call a specific tool regardless of the user message
OPTION_2_ID: 8b5a9512-9384-450a-b01f-eff29fdfe231
OPTION_2: The model selects which language model version to use for the request
OPTION_3_ID: 7faa24f3-47a2-4a53-b3f0-8f2e62b1b0a0
OPTION_3: The model uses the full conversation history to generate a response
OPTION_4_ID: 44ca69b6-c37f-4a5f-87f4-730f92a7498d
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct — `tool_choice` set to `"auto"` means the model automatically decides whether a tool call is needed based on the user message. OPTION_1 describes forcing a specific tool call, not `"auto"` behavior. OPTION_2 describes the `model` parameter. OPTION_3 describes the role of the `messages` parameter.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Defining Tools for LLMs
CONCEPT: Tool Definition Schema Fields
QUESTION_ID: 2e7d4ef3-304b-4f10-840d-b69d992504c2
QUESTION_KEY: tool_def_001_match
BASE_QUESTION_KEYS: tool_def_001
QUESTION_TEXT: Match each tool definition field in **List I** with its correct purpose in **List II**.
**List I**
A. `name`
B. `description`
C. `required`
D. `properties`
**List II**
1. Details about each individual parameter
2. Which parameters are mandatory
3. What the function does
4. Function name the LLM will call
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_tool_definition
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d0d5ae39-8bcf-4d99-932f-fb90d9f3d766
OPTION_1: A → 4, B → 3, C → 2, D → 1
OPTION_2_ID: ff7c7300-8db3-4967-87f1-824a913e37d6
OPTION_2: A → 3, B → 4, C → 1, D → 2
OPTION_3_ID: 561dba6c-539d-4879-9721-880962092df0
OPTION_3: A → 4, B → 1, C → 3, D → 2
OPTION_4_ID: 2fa0b895-491e-47d8-9c62-583f25286c1c
OPTION_4: A → 2, B → 3, C → 4, D → 1
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct — `name` maps to "Function name the LLM will call" (4), `description` maps to "What the function does" (3), `required` maps to "Which parameters are mandatory" (2), and `properties` maps to "Details about each individual parameter" (1), as defined in the tool definition structure.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use and Function Calling in LLMs
SUB_TOPIC: Tool Definition Structure
CONCEPT: tool_definition_structure
QUESTION_ID: da1535a6-bfde-4f08-bfcd-9d58344ccf9a
QUESTION_KEY: tool_struct_002_v2
BASE_QUESTION_KEYS: tool_struct_002
QUESTION_TEXT: Which field in a tool definition specifies which parameters the LLM must always provide when calling a function?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: tool_definition_structure
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7c782ef4-deb0-43fb-b172-20b028c0e262
OPTION_1: description
OPTION_2_ID: e0e28b42-5138-4870-92f9-22e2aaf9ede0
OPTION_2: properties
OPTION_3_ID: d150d439-cfec-4c80-bcac-75c65b517848
OPTION_3: required
OPTION_4_ID: 1b3fafc9-a11d-48a7-953b-429a741ff5d8
OPTION_4: name
CORRECT_OPTION: OPTION_3
EXPLANATION: The `required` field lists which parameters are mandatory — it tells the LLM which inputs must always be provided when calling the function.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use and Function Calling in LLMs
SUB_TOPIC: Tool Definition Structure
CONCEPT: tool_definition_structure
QUESTION_ID: aadb1054-54b6-4053-8550-b3c8ea7ad023
QUESTION_KEY: tool_struct_002_fill
BASE_QUESTION_KEYS: tool_struct_002
QUESTION_TEXT: In a tool definition JSON schema, the \_\_\_\_\_\_\_ field provides details about each individual parameter of the function.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: tool_definition_structure
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c36f5189-c061-4106-a0bb-c8d463eee660
OPTION_1: description
OPTION_2_ID: 2f8f49df-268d-4d98-82e7-430843b411bd
OPTION_2: properties
OPTION_3_ID: c9505715-4028-4981-bf2e-66131c1b1efe
OPTION_3: required
OPTION_4_ID: d5e42fa1-f5e0-4e61-9900-4e282b0438f3
OPTION_4: name
CORRECT_OPTION: OPTION_2
EXPLANATION: The `properties` field provides details about each parameter, such as its type and description, as defined in the tool definition structure.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use and Function Calling in LLMs
SUB_TOPIC: Tool Definition Structure
CONCEPT: tool_definition_structure
QUESTION_ID: e29dc6f3-8256-4f4b-9369-9154ec09c52f
QUESTION_KEY: tool_struct_002_tf_true
BASE_QUESTION_KEYS: tool_struct_002
QUESTION_TEXT: The `name` field in a tool definition holds the function name that the LLM will call.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: tool_definition_structure
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 06220e4b-fbee-4154-af09-29dbef015491
OPTION_1: True
OPTION_2_ID: c763d132-99de-43a9-8989-2a5271ffec5a
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: True — the `name` field in a tool definition holds the function name the LLM will call, as specified in the tool definition structure table.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use and Function Calling in LLMs
SUB_TOPIC: Tool Definition Structure
CONCEPT: tool_definition_structure
QUESTION_ID: b6686a0b-d22c-40eb-8369-4e34b96d66a5
QUESTION_KEY: tool_struct_002_tf_false
BASE_QUESTION_KEYS: tool_struct_002
QUESTION_TEXT: The `parameters` field in a tool definition provides details about each individual parameter, such as its type and description.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: tool_definition_structure
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ab76ce1f-c557-474e-9d98-6a4adb1618e1
OPTION_1: True
OPTION_2_ID: a33ebf11-e1b0-4268-9fbf-7bae3e4249fa
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: False — it is the `properties` field that provides details about each parameter. The `parameters` field specifies what inputs the function needs overall.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use and Function Calling in LLMs
SUB_TOPIC: Tool Definition Structure
CONCEPT: tool_definition_structure
QUESTION_ID: 2f92c4a9-0228-43dc-8d8e-53ec9ebe06d8
QUESTION_KEY: tool_struct_002_sb_two
BASE_QUESTION_KEYS: tool_struct_002
QUESTION_TEXT: **Statement I:** The `description` field in a tool definition tells the LLM what the function does.\n\n**Statement II:** The `required` field in a tool definition specifies the function name the LLM will call.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: tool_definition_structure
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c119e607-a3cc-4d5e-854d-5ef2ae27cff6
OPTION_1: Only Statement I
OPTION_2_ID: eda63c5e-1255-4989-9494-2cd62bee98f4
OPTION_2: Only Statement II
OPTION_3_ID: c7a06548-6409-473d-8af6-20a2b2916dc7
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 0520fe13-98dc-49b8-b41a-c821c2a40fd0
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct — `description` conveys what the function does. Statement II is false because `required` lists mandatory parameters, not the function name; `name` holds the function name.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Defining Tools for LLMs
CONCEPT: Tool Definition Schema Fields
QUESTION_ID: 1c738deb-f8a0-464f-8768-218b85422fd9
QUESTION_KEY: tool_struct_002_multi
BASE_QUESTION_KEYS: tool_struct_002
QUESTION_TEXT: A developer is constructing a JSON schema to describe a function to an LLM. Which of the following are fields defined within the tool definition structure itself?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: tool_definition_structure
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f96be1d3-a656-43b0-8f13-f1139f1cead2
OPTION_1: `name` — the function name the LLM will call
OPTION_2_ID: ee640769-10c5-454c-b0a7-d1fa35ab6f55
OPTION_2: `description` — what the function does
OPTION_3_ID: 10aeb6c9-6f29-4395-b6da-0495ff820792
OPTION_3: `required` — which parameters are mandatory
OPTION_4_ID: 2a5936aa-5b37-45a9-8a69-1e0b2b4de88c
OPTION_4: `model` — the language model version to use
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are correct — `name`, `description`, and `required` are all explicitly defined fields within the tool definition schema. `model` is a parameter of the Chat Completion API call, not a field inside the tool definition structure.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Defining Tools for LLMs
CONCEPT: Tool Definition Schema Fields
QUESTION_ID: 74c2c7dd-3295-44ad-97bc-e6350a33849d
QUESTION_KEY: tool_struct_002_all
BASE_QUESTION_KEYS: tool_struct_002
QUESTION_TEXT: Which of the following statements about the tool definition structure used to describe a function to an LLM are correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: tool_definition_structure
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 89dd305d-6093-4af9-8db1-a96513ab9b12
OPTION_1: The `name` field holds the function identifier the LLM will call
OPTION_2_ID: e005af6f-1c57-483f-be00-c6cca5b86e04
OPTION_2: The `description` field explains what the function does
OPTION_3_ID: 163de41e-cc7f-4813-87cf-7496283e2f10
OPTION_3: The `required` field lists which parameters must always be provided
OPTION_4_ID: 53e2c789-53df-42c7-a2a2-7bb0cd34f87c
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct — all three statements are individually accurate. The `name` field holds the function identifier the LLM will call, the `description` field explains what the function does, and the `required` field lists which parameters must always be provided, as defined in the tool definition structure.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Defining Tools for LLMs
CONCEPT: Tool Definition vs API Call Parameters
QUESTION_ID: 9ff4944b-d429-4ca8-a7cc-dd003fc0005d
QUESTION_KEY: tool_struct_002_none
BASE_QUESTION_KEYS: tool_struct_002
QUESTION_TEXT: A developer reviews the fields in the tool definition schema. Which of the following is a field defined within the tool definition structure for describing a function to an LLM?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: tool_definition_structure
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 994f8d67-a1bb-4827-ab21-7a05075ad87e
OPTION_1: `tool_choice` — determines when the model calls a tool
OPTION_2_ID: 83b5fc7e-68a9-4e52-971b-620362f6b1b4
OPTION_2: `model` — specifies which language model version to use
OPTION_3_ID: ccb620c9-ecee-41a6-853f-77aa86577ea3
OPTION_3: `messages` — the list of conversation history messages
OPTION_4_ID: 3d7a8a3e-020c-43d6-a0fe-f5036690bc40
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct — `tool_choice`, `model`, and `messages` are all Chat Completion API call parameters, not fields within the tool definition schema. The tool definition schema fields are `name`, `description`, `parameters`, `properties`, and `required`.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Defining Tools for LLMs
CONCEPT: Tool Definition Schema Fields
QUESTION_ID: d3842999-c33a-446a-a9a8-72fdef3c1e58
QUESTION_KEY: tool_struct_002_match
BASE_QUESTION_KEYS: tool_struct_002
QUESTION_TEXT: Match each tool definition field in **List I** with its correct purpose in **List II**.
**List I**
A. `name`
B. `description`
C. `properties`
D. `required`
**List II**
1. Lists which parameters must always be provided
2. Provides details about each individual parameter
3. States what the function does
4. Holds the function name the LLM will call
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: tool_definition_structure
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 80985c22-7eb5-4e74-936c-05333a47da68
OPTION_1: A → 4, B → 3, C → 2, D → 1
OPTION_2_ID: 1a2bc16f-90d5-4353-8090-b0f17764f606
OPTION_2: A → 3, B → 4, C → 1, D → 2
OPTION_3_ID: 1e0b2252-5355-48dd-8566-bea317c8f1f3
OPTION_3: A → 4, B → 2, C → 3, D → 1
OPTION_4_ID: 14c1786c-d72e-4985-b109-27d66a87560b
OPTION_4: A → 1, B → 3, C → 4, D → 2
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct — `name` maps to "Holds the function name the LLM will call" (4), `description` maps to "States what the function does" (3), `properties` maps to "Provides details about each individual parameter" (2), and `required` maps to "Lists which parameters must always be provided" (1), as defined in the tool definition structure.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Defining a Tool for the LLM
CONCEPT: tool_definition_parameters
QUESTION_ID: be347ec0-f5f4-4dc1-96ba-193270415617
QUESTION_KEY: tool_params_003_v2
BASE_QUESTION_KEYS: tool_params_003
QUESTION_TEXT: In a tool definition JSON schema, what is the purpose of the `description` field?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_tool_definition_fields
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5209621c-16bb-4201-9117-aa8e8fc71b5c
OPTION_1: It specifies which parameters must be provided when calling the function
OPTION_2_ID: 19ee2e5c-bf1a-424b-9423-f2a8f51e9752
OPTION_2: It tells the LLM what the function does so it can decide when to use it
OPTION_3_ID: 3c3c6888-da43-4a30-a3ea-d261f0a5b212
OPTION_3: It lists the data type and structure of each parameter's value
OPTION_4_ID: 2e6f9f97-abe7-48e7-8934-7115878689ce
OPTION_4: It defines the name the LLM will use to invoke the function
CORRECT_OPTION: OPTION_2
EXPLANATION: The `description` field tells the LLM what the function does — for example, "Get current weather for a city" — enabling the model to decide whether that tool is appropriate for a given user request.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Defining a Tool for the LLM
CONCEPT: tool_definition_parameters
QUESTION_ID: b94e7849-1cb2-42bc-82b6-43e650c6e896
QUESTION_KEY: tool_params_003_fill
BASE_QUESTION_KEYS: tool_params_003
QUESTION_TEXT: In a tool definition schema, the `\_\_\_\_\_\_\_` field specifies which parameters are mandatory when the LLM forms a tool call.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_tool_definition_fields
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 38d5946a-464b-4ea4-bec2-1235d9edb5c4
OPTION_1: required
OPTION_2_ID: 05330573-b836-4c89-a734-3fdf61d3d0bc
OPTION_2: properties
OPTION_3_ID: 3baf26b5-a0ce-4d0b-9b93-b1f5cb5e3924
OPTION_3: description
OPTION_4_ID: 299a5668-3e8a-49b6-b7bd-6a22c0251eaa
OPTION_4: parameters
CORRECT_OPTION: OPTION_1
EXPLANATION: The `required` field specifies which parameters are mandatory. In the `get_weather` example, `"required": ["location"]` ensures the LLM always includes the `location` parameter when forming a tool call.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Defining a Tool for the LLM
CONCEPT: tool_definition_parameters
QUESTION_ID: f09e3e7a-3191-4521-a103-619bbbcfa43a
QUESTION_KEY: tool_params_003_tf_true
BASE_QUESTION_KEYS: tool_params_003
QUESTION_TEXT: The `name` field in a tool definition specifies the function name the LLM will call when invoking the tool.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_tool_definition_fields
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 44676049-78d6-4219-a3b4-b4bad525739f
OPTION_1: True
OPTION_2_ID: a5aede37-4267-4422-b0e0-8129c9abf409
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: True. The `name` field holds the function name the LLM will call — for example, `"name": "get_weather"` — as defined in the tool definition structure table.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Defining a Tool for the LLM
CONCEPT: tool_definition_parameters
QUESTION_ID: 7b660f59-84d6-4d36-88fc-6ad0f61cf822
QUESTION_KEY: tool_params_003_tf_false
BASE_QUESTION_KEYS: tool_params_003
QUESTION_TEXT: The `properties` field in a tool definition specifies which parameters are mandatory when calling the function.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_tool_definition_fields
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e446278f-72d7-4981-b934-7e82790900d1
OPTION_1: True
OPTION_2_ID: f051f847-0200-43ac-9f07-c93234b960d2
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: False. The `properties` field provides details about each parameter (such as type and description), not which parameters are mandatory. It is the `required` field that specifies which parameters must be included.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Defining a Tool for the LLM
CONCEPT: tool_definition_parameters
QUESTION_ID: 45b0df1c-da51-4186-9040-63fac94decdc
QUESTION_KEY: tool_params_003_sb_two
BASE_QUESTION_KEYS: tool_params_003
QUESTION_TEXT: **Statement I:** The `parameters` field in a tool definition specifies what inputs the function needs.\n\n**Statement II:** The `properties` field in a tool definition provides details about each individual parameter.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_tool_definition_fields
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e34a17bb-9374-418e-824a-6705f07b51bf
OPTION_1: Only Statement I
OPTION_2_ID: 345f0e68-d1f6-4bb7-b6ca-cc6aa8964022
OPTION_2: Only Statement II
OPTION_3_ID: e069dca2-9718-473e-9061-9e8264f48813
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 38bbc973-a844-4495-80c2-ecc48fde9303
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct. According to the tool definition structure, `parameters` specifies what inputs the function needs, and `properties` provides details about each parameter — such as its type and description.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Defining a Tool for the LLM
CONCEPT: tool_definition_parameters
QUESTION_ID: f14f0d13-ae29-4fd4-b73b-c96fe22382ea
QUESTION_KEY: tool_params_003_multi
BASE_QUESTION_KEYS: tool_params_003
QUESTION_TEXT: Which of the following fields are part of the tool definition structure used to describe a function to an LLM? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_tool_definition_fields
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c0a38cd2-76c7-4867-b397-f4c24cfed936
OPTION_1: name
OPTION_2_ID: 28bc94e8-08cf-4c90-9d9e-f504e7ea7935
OPTION_2: required
OPTION_3_ID: 68b88d8c-658c-49fe-a35d-039e936ae155
OPTION_3: tool_choice
OPTION_4_ID: b96c62db-8031-4968-bed2-33140de3edb5
OPTION_4: properties
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: `name`, `required`, and `properties` are all defined fields in the tool definition structure — `name` identifies the function, `required` lists mandatory parameters, and `properties` details each parameter. `tool_choice` is an API call parameter, not a field within the tool definition schema.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Defining Tools for LLMs
CONCEPT: Tool Definition Schema Fields
QUESTION_ID: f9f49b85-93ad-47d7-a365-b71ddeda74a8
QUESTION_KEY: tool_params_003_all
BASE_QUESTION_KEYS: tool_params_003
QUESTION_TEXT: A developer is explaining the tool definition schema to a colleague. Which of the following statements correctly describe how the schema fields work together to communicate a function to the LLM?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_tool_definition_fields
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 787b07ec-5a7e-4005-bb09-9f5a2e801424
OPTION_1: The `name` field identifies the function; `description` tells the LLM when to use it
OPTION_2_ID: f0ac937a-28a8-4c93-affd-8f9f25e0af86
OPTION_2: The `required` field forces the LLM to always call the function regardless of the user query
OPTION_3_ID: 2a7d7836-10cc-463b-8ca5-91273b9abc0b
OPTION_3: The `properties` field replaces the need for a `description` field in the schema
OPTION_4_ID: a51a13b5-2717-4ba9-a95d-8696291cbdd3
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct — the `name` field identifies the function the LLM will call, and the `description` field tells the LLM what the function does, helping it decide when to invoke it. OPTION_2 is incorrect because `required` lists mandatory parameters, not a trigger for the LLM to call the function. OPTION_3 is incorrect because `properties` provides parameter details and does not replace `description`.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Defining Tools for LLMs
CONCEPT: Tool Definition Schema Fields
QUESTION_ID: c9c627d1-dc33-418a-ad18-33a23f16b8f4
QUESTION_KEY: tool_params_003_none
BASE_QUESTION_KEYS: tool_params_003
QUESTION_TEXT: A developer adds a `required` field to a tool definition schema. A colleague claims this field tells the LLM what the function does. Which option correctly identifies what the `required` field actually does and why the colleague's claim is wrong?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_tool_definition_fields
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 409a554d-dc42-4be0-9105-4b2e79fd8c06
OPTION_1: The colleague is wrong — `required` lists mandatory parameters, not the function's purpose
OPTION_2_ID: a9966ba4-1838-4a79-aa82-1585731c2078
OPTION_2: The colleague is correct — `required` and `description` serve the same purpose
OPTION_3_ID: 9d4bf7d0-b0e5-440f-8f9c-fb0f1f8c6fa4
OPTION_3: The colleague is wrong — `required` specifies the function name the LLM will call
OPTION_4_ID: abc1eb18-de99-4e35-8bd6-6012871df837
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct — the `required` field specifies which parameters must always be provided when calling the function. The `description` field explains what the function does, not `required`. OPTION_2 is incorrect because they serve distinct purposes. OPTION_3 is incorrect because the `name` field holds the function identifier.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Defining Tools for LLMs
CONCEPT: Tool Definition Schema Fields
QUESTION_ID: 44a1e3ab-aa92-4b15-8c86-22711dab73be
QUESTION_KEY: tool_params_003_match
BASE_QUESTION_KEYS: tool_params_003
QUESTION_TEXT: A developer is reviewing a tool definition schema. Match each field in **List I** with its correct purpose in **List II**.
**List I**
A. `name`
B. `description`
C. `required`
D. `properties`
**List II**
1. Details about each individual parameter
2. Which parameters must be included in every call
3. What the function does
4. The function identifier the LLM will invoke
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_tool_definition_fields
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f42cafa9-224c-4553-9089-a34d4decabff
OPTION_1: A → 4, B → 3, C → 2, D → 1
OPTION_2_ID: 25594519-ca8b-4cdf-b39c-74e0b2fd61f4
OPTION_2: A → 3, B → 4, C → 1, D → 2
OPTION_3_ID: 15a14b57-f1f5-4c69-9b73-c692013ed5cd
OPTION_3: A → 4, B → 1, C → 3, D → 2
OPTION_4_ID: 7a69782a-a632-42eb-a4c7-b5ddd4878a92
OPTION_4: A → 2, B → 3, C → 4, D → 1
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct — `name` maps to "The function identifier the LLM will invoke" (4), `description` maps to "What the function does" (3), `required` maps to "Which parameters must be included in every call" (2), and `properties` maps to "Details about each individual parameter" (1), as defined in the tool definition structure.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Sending Tool Definitions to the LLM
CONCEPT: tool_choice Parameter Behavior
QUESTION_ID: 253dce90-f3e6-4102-b966-18151ee7db52
QUESTION_KEY: send_tool_004_co
BASE_QUESTION_KEYS: send_tool_004
QUESTION_TEXT: What is printed when the following code runs?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: sending_tool_to_model
CODE: tool_choice = "auto"
if tool_choice == "auto":
    behavior = "Model decides automatically whether to call a tool"
else:
    behavior = "A specific tool call is being forced"
print(behavior)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 4adac7a5-9b62-454f-961b-e05e3292b23d
OPTION_1: A specific tool call is being forced
OPTION_2_ID: 83329ad1-de42-4d77-884f-023f3dfcb04f
OPTION_2: Model decides automatically whether to call a tool
OPTION_3_ID: fc942106-1e2b-4aa2-8153-c7cc21c70ffa
OPTION_3: Model decides automatically whether to call a tool — forced
OPTION_4_ID: 8234f564-888e-4447-a14d-86e2ccd84a51
OPTION_4: None
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct — `tool_choice` is set to `"auto"`, so the condition `tool_choice == "auto"` evaluates to `True`, assigning `"Model decides automatically whether to call a tool"` to `behavior`, which is then printed. This reflects the `"auto"` setting described in the Chat Completion API parameters.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Tool Use and Function Calling in LLMs
SUB_TOPIC: Sending the Tool Definition to the Model
CONCEPT: sending_tool_to_model
QUESTION_ID: fc88d979-4d20-4a1a-97e6-568423a60440
QUESTION_KEY: send_tool_004_cotf
BASE_QUESTION_KEYS: send_tool_004
QUESTION_TEXT: The given code prints "tool_choice is: force" to the console. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: sending_tool_to_model
CODE: tool_choice = "auto"
if tool_choice == "auto":
    print("tool_choice is: auto")
else:
    print("tool_choice is: force")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: d862ae6a-7757-462d-af92-a69b9188234a
OPTION_1: True
OPTION_2_ID: acb14b6f-4d24-4da3-a690-448786e4c4a8
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: The variable tool_choice is set to "auto", so the condition tool_choice == "auto" evaluates to True and the code prints "tool_choice is: auto", not "tool_choice is: force".
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Sending Tool Definitions to the LLM
CONCEPT: Chat Completion API Parameters
QUESTION_ID: 30448f1e-edf3-4c18-965d-3c597cf4a051
QUESTION_KEY: send_tool_004_cerr
BASE_QUESTION_KEYS: send_tool_004
QUESTION_TEXT: The given code intends to configure a Chat Completion request so the model automatically decides whether to use a tool. What is the error in the code?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: sending_tool_to_model
CODE: tools = [
  {
    "type": "function",
    "function": {
      "name": "get_weather",
      "description": "Get current weather for a city",
      "parameters": {
        "type": "object",
        "properties": {
          "location": {
            "type": "string",
            "description": "City name like Mumbai, London"
          }
        },
        "required": ["location"]
      }
    }
  }
]
llm_messages = [
  {"role": "system", "content": "You are a weather assistant."},
  {"role": "user", "content": "What's the weather in Mumbai?"}
]
request_params = {
    "model": "llama-3.3-70b-versatile",
    "messages": llm_messages,
    "tools": tools,
    "tool_choice": "forced"
}
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 6ef67cee-c762-4be5-bc21-4d556ba440f3
OPTION_1: The `tools` list is missing the `"type": "function"` field at the top level
OPTION_2_ID: 21ff2b8f-8b6e-4a4b-8ee7-fee68fe6d8a5
OPTION_2: `tool_choice` is set to `"forced"` instead of `"auto"`, so the model cannot decide on its own
OPTION_3_ID: f4b2adc8-5865-4b1d-8faf-347474087eac
OPTION_3: The `model` field must be removed from `request_params` before sending the request
OPTION_4_ID: 424780dc-d37f-4cd5-9fc7-2d4c7840a65e
OPTION_4: The `messages` list must contain only a single user message, not a system message
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct — the reading material states that `tool_choice` set to `"auto"` allows the model to automatically decide whether to call a tool. The value `"forced"` is not a valid setting described in the material, so the correct fix is to change it to `"auto"`. OPTION_1 is incorrect because the `"type": "function"` field is already present. OPTION_3 and OPTION_4 are incorrect as both `model` and a system message are shown in the material's example.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Sending Tool Definitions to the LLM
CONCEPT: Chat Completion API Parameters
QUESTION_ID: 5eec2e1e-2150-470f-8807-7b17bf17f334
QUESTION_KEY: send_tool_004_cfix
BASE_QUESTION_KEYS: send_tool_004
QUESTION_TEXT: The given code intends to configure a Chat Completion request so the model automatically decides whether to invoke a tool. What is the minimal fix to correct the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: sending_tool_to_model
CODE: tools = [
  {
    "type": "function",
    "function": {
      "name": "get_weather",
      "description": "Get current weather for a city",
      "parameters": {
        "type": "object",
        "properties": {
          "location": {
            "type": "string",
            "description": "City name like Mumbai, London"
          }
        },
        "required": ["location"]
      }
    }
  }
]
llm_messages = [
  {"role": "system", "content": "You are a weather assistant."},
  {"role": "user", "content": "What's the weather in Mumbai?"}
]
request_params = {
    "model": "llama-3.3-70b-versatile",
    "messages": llm_messages,
    "tools": tools,
    "tool_choice": "forced"
}
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 2092c6f9-f994-469b-be82-ee77193f21f3
OPTION_1: Change `"tool_choice": "forced"` to `"tool_choice": "auto"`
OPTION_2_ID: 13a7ef4d-664b-4c68-b447-2bf97b4c483a
OPTION_2: Change `"tool_choice": "forced"` to `"tool_choice": True`
OPTION_3_ID: 6a2a44c2-fbd6-4848-aef5-3f74683b615a
OPTION_3: Replace the `tools` list with an empty list `[]`
OPTION_4_ID: d53491f3-8821-40de-88f0-9dce6333d76a
OPTION_4: Change `"tool_choice": "forced"` to `"tool_choice": "enabled"`
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct — the reading material states that `tool_choice` set to `"auto"` allows the model to automatically decide whether a tool call is needed. The value `"forced"` is not a valid setting described in the material, so changing it to `"auto"` is the minimal and correct fix. OPTION_2 and OPTION_4 use values not described in the material. OPTION_3 would remove the tool definitions entirely, preventing any tool use.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Sending Tool Definitions to the LLM
CONCEPT: Chat Completion API Parameters
QUESTION_ID: 431b2713-68df-45ae-b3e5-283044cdae2b
QUESTION_KEY: send_tool_004_cfun
BASE_QUESTION_KEYS: send_tool_004
QUESTION_TEXT: What does the given code snippet accomplish?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: sending_tool_to_model
CODE: tools = [
  {
    "type": "function",
    "function": {
      "name": "get_weather",
      "description": "Get current weather for a city",
      "parameters": {
        "type": "object",
        "properties": {
          "location": {
            "type": "string",
            "description": "City name like Mumbai, London"
          }
        },
        "required": ["location"]
      }
    }
  }
]
llm_messages = [
  {
    "role": "system",
    "content": "You are a weather assistant."
  },
  {
    "role": "user",
    "content": "What's the weather in Mumbai?"
  }
]
request_payload = {
    "model": "llama-3.3-70b-versatile",
    "messages": llm_messages,
    "tools": tools,
    "tool_choice": "auto"
}
print(request_payload["tool_choice"])
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 38abf8ac-3156-4ae7-9140-55b06f62b503
OPTION_1: Executes `get_weather` and prints the live weather result for Mumbai
OPTION_2_ID: 4866ea49-ec9d-4f89-a64b-76b4992d3187
OPTION_2: Sends the payload to the LLM API and prints the model's text response
OPTION_3_ID: a4deccc0-63b6-4bb8-8209-27eefe932eec
OPTION_3: Builds a Chat Completion request payload and prints the `tool_choice` value
OPTION_4_ID: 02760044-3c03-489b-b552-deadfa100cc4
OPTION_4: Validates the tool schema and prints whether `location` is marked as required
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct — the code constructs a dictionary representing a Chat Completion request with the model, conversation history, tool definitions, and `tool_choice` set to `"auto"`, then prints the value of `tool_choice`. No API call is made and `get_weather` is never executed. OPTION_1 and OPTION_2 are incorrect because no function or API call occurs. OPTION_4 is incorrect because no schema validation is performed.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Sending Tool Definitions to the LLM
CONCEPT: tool_choice Parameter Behavior
QUESTION_ID: 8caac30b-de2c-4daa-a814-2ce5cb995380
QUESTION_KEY: send_tool_004_clogic
BASE_QUESTION_KEYS: send_tool_004
QUESTION_TEXT: What does the conditional block in the given code determine?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: sending_tool_to_model
CODE: tool_choice = "auto"
if tool_choice == "auto":
    decision = "Model decides automatically whether to call a tool"
else:
    decision = "A specific tool call is being forced"
print(decision)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: b6752402-fbc8-4180-ba24-35a9276dae84
OPTION_1: Whether the tools list contains at least one valid tool definition
OPTION_2_ID: 5bad70cd-acf3-4b50-8911-4e3fde74bd8c
OPTION_2: Whether the model name in the request is supported by the API
OPTION_3_ID: 3eaf88d4-f494-4f60-9c9c-a8f1517e4892
OPTION_3: Whether `tool_choice` lets the model decide on its own or forces a call
OPTION_4_ID: b5326d4d-4c7b-41cd-9890-98c0ca827c91
OPTION_4: Whether the user message contains a location matching a tool parameter
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct — the conditional checks the value of `tool_choice`. When it equals `"auto"`, the model is permitted to automatically decide whether a tool call is needed. Any other value would indicate that a specific tool call is being forced, rather than leaving the decision to the model. OPTION_1, OPTION_2, and OPTION_4 describe checks that are not present in the code.
BLOOM_LEVEL: ANALYZE
-END-
