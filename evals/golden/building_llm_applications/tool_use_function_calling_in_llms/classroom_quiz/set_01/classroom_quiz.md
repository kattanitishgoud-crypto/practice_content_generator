TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: LLM Knowledge Limitations
CONCEPT: llm_knowledge_cutoff_limitation
QUESTION_ID: 2d66f646-bde9-4505-999f-d96b80a1f38b
QUESTION_KEY: llm_knowledge_cutoff_q1
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why can an LLM not provide accurate answers about events that happened recently?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: llm_knowledge_cutoff_limitation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2a8230d2-1108-4c42-b643-932d55e6d209
OPTION_1: LLMs compress their training data, discarding low-frequency events
OPTION_2_ID: bec614a8-493a-4840-b609-4e10ea56dd61
OPTION_2: LLM knowledge is static and does not include information from after the training cutoff date
OPTION_3_ID: 31beda6d-4597-4013-b561-ba365759de62
OPTION_3: LLMs require a paid subscription tier to access information beyond a certain date
OPTION_4_ID: 9f4f01f3-2324-444a-a7e3-5fec4aba8f2b
OPTION_4: LLMs filter out unverified information before storing it during training
CORRECT_OPTION: OPTION_2
EXPLANATION: LLMs are trained on fixed datasets, so their knowledge has a cutoff date and they have no access to information or events that occurred after training was completed.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Function Calling vs No-Code Platforms
CONCEPT: tool_calling_definition
QUESTION_ID: 389e99a1-20f6-4cbb-a229-9c51e26f4e8e
QUESTION_KEY: tool_calling_definition_q1
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: How does tool management in `n8n` differ from function calling implemented directly in Python?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: compare_tool_management_approaches
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e5c7dc9a-0a53-4a70-943f-6d1d246383a4
OPTION_1: In `n8n`, the developer writes Python code to coordinate tools, whereas function calling uses a visual interface for tool management
OPTION_2_ID: 27e6555f-a2d6-4ff4-a6f7-39a975140a14
OPTION_2: In `n8n`, the LLM itself manages tool connections, whereas function calling delegates tool coordination to an external platform
OPTION_3_ID: 278cea7e-c38b-49a9-9c12-f281b74e3b9b
OPTION_3: In `n8n`, the platform manages tool connections and coordinates between the LLM and tools, whereas function calling integrates tools directly in Python
OPTION_4_ID: b6633dae-6a52-45b5-aabb-acc51c65cae6
OPTION_4: In `n8n`, function calling is natively unsupported, whereas Python requires manual formatting of every tool input and output
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct because in `n8n` the platform itself manages tool connections, formats tool inputs/outputs, and coordinates between the LLM and tools, whereas function calling involves integrating tools with LLMs directly in Python code.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Platform Support for Function Calling
CONCEPT: platform_support_function_calling
QUESTION_ID: 2e397e7d-de2d-4a18-b48b-dc3ced92fd26
QUESTION_KEY: platform_support_q1
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which of the following correctly describes how Groq enables function calling?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: platform_support_function_calling
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d87d1ce7-2845-411e-a63b-55cff695965e
OPTION_1: Groq executes the tool functions server-side and returns the final answer directly to the user
OPTION_2_ID: 0da4e4ab-50f2-41ba-9fa1-6d3a2a22d011
OPTION_2: Groq accepts a list of tools and returns structured JSON arguments from supported models
OPTION_3_ID: 66b06c66-cb21-4b31-8a2e-a1135f07487c
OPTION_3: Groq translates natural language queries into REST API calls without requiring a tool definition
OPTION_4_ID: 0c46238f-46a5-458c-bc6b-4beac07bae12
OPTION_4: Groq embeds tool outputs into the model weights at inference time to produce responses
CORRECT_OPTION: OPTION_2
EXPLANATION: Groq enables function calling by accepting a list of functions (tools) and returning structured JSON arguments from supported models such as llama-3.3-70b-versatile.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Step 1 — Create the Weather Function
CONCEPT: creating_weather_api_function
QUESTION_ID: c63ae9a0-7f3a-463a-9361-0433a5c8eeb3
QUESTION_KEY: weather_api_function_q1
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What does the `get_weather` function return when the OpenWeatherMap API responds with a status code of 200?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_weather_api_function
CODE: import json
import requests
from google.colab import userdata
def get_weather(location):
  api_key = userdata.get('WEATHER_API_KEY')
  url = f"http://api.openweathermap.org/data/2.5/weather?q={location}&units=metric&appid={api_key}"
  response = requests.get(url)
  data = response.json()
  if data.get("cod") == 200:
    return json.dumps({
      "location": location,
      "temperature": data["main"]["temp"],
      "description": data["weather"][0]["description"]
    })
  else:
    return json.dumps({"Oops! Something went wrong."})
CODE_LANGUAGE: PYTHON
OPTION_1_ID: e980b649-619b-4181-a0ca-e317968a2186
OPTION_1: A raw JSON string containing the full API response payload including all available weather fields
OPTION_2_ID: 914883e6-e2a5-482c-9ddc-b8e430bc34d3
OPTION_2: A JSON string containing the location, temperature in metric units, and weather description
OPTION_3_ID: 5b35b0c4-b2ab-4ded-b9dd-4416df6c4cfd
OPTION_3: A Python dictionary containing the location, humidity, and wind speed retrieved from the API
OPTION_4_ID: 9789edb8-e1bf-4b96-977b-a10c08151509
OPTION_4: A JSON string containing the API key, endpoint URL, and HTTP status code of the response
CORRECT_OPTION: OPTION_2
EXPLANATION: When the API returns status code 200, the function uses `json.dumps` to return a JSON string with only three fields: location, temperature (in metric units), and weather description.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: LLM Knowledge Limitations
CONCEPT: llm_knowledge_cutoff_limitation
QUESTION_ID: 6c357029-a862-4674-bd88-f1496e28bd70
QUESTION_KEY: llm_knowledge_cutoff_q1_v2
BASE_QUESTION_KEYS: llm_knowledge_cutoff_q1
QUESTION_TEXT: Which of the following scenarios is an LLM unable to handle accurately due to its knowledge cutoff?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: llm_knowledge_cutoff_limitation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fe13cbf2-5417-4244-9121-c708fb7c5d24
OPTION_1: Explaining a programming concept documented before training ended
OPTION_2_ID: 5d8b4638-49f0-428b-a470-07c646d445e6
OPTION_2: Providing today's live stock prices for a publicly traded company
OPTION_3_ID: 7a6d63aa-3b3f-4f2a-80a5-1a6a97bf7ab7
OPTION_3: Summarising a historical event that occurred decades ago
OPTION_4_ID: 7c72c3b0-da6d-45bd-9cb8-2cbac17c86f2
OPTION_4: Answering a math question using logic rather than factual recall
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct because LLM knowledge is static and frozen at the training cutoff date, making real-time data such as live stock prices inaccessible without external tools.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: LLM Knowledge Limitations
CONCEPT: Static Nature of LLM Knowledge
QUESTION_ID: da73e248-abde-4888-a585-2c98882b24a4
QUESTION_KEY: llm_knowledge_cutoff_q1_fill
BASE_QUESTION_KEYS: llm_knowledge_cutoff_q1
QUESTION_TEXT: A developer asks an LLM for today's stock price without connecting it to any external tool. The LLM responds with a price from several months ago. Which characteristic of LLMs best explains this behaviour?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: llm_knowledge_cutoff_limitation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0e8d5b6c-d00e-4d7a-a360-14cf22540b21
OPTION_1: LLM knowledge is fixed at training time and does not update after deployment
OPTION_2_ID: 19f4b91f-be00-4dca-8f2d-b110c09863d6
OPTION_2: LLMs deliberately withhold financial data for regulatory compliance
OPTION_3_ID: 2bd0132b-3feb-4bbd-b9b0-4de60b78999b
OPTION_3: The LLM requires a paid subscription tier to access live market feeds
OPTION_4_ID: c3a47a60-0255-4a7c-a39c-c97335624535
OPTION_4: LLMs compress financial data to reduce response latency
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because LLM knowledge is static — it is frozen at the point when training data was collected. After deployment, the model has no mechanism to fetch or update information, so it can only report values that existed in its training data, not current real-world values.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: LLM Knowledge Limitations
CONCEPT: Static Nature of LLM Knowledge
QUESTION_ID: 403f6a8b-f97e-42e4-b36a-844ace5a6ecc
QUESTION_KEY: llm_knowledge_cutoff_q1_tf_true
BASE_QUESTION_KEYS: llm_knowledge_cutoff_q1
QUESTION_TEXT: A user asks an LLM about today's weather without any external tool connected. The LLM is unable to give an accurate answer. This outcome is expected because LLMs have a knowledge cutoff and no built-in mechanism to fetch live data.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: llm_knowledge_cutoff_limitation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b0f1c10b-b080-4c6f-83e1-584cd52c535f
OPTION_1: True
OPTION_2_ID: 771404fa-a06c-4604-9d68-b1f418d34083
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct because LLMs are trained on fixed datasets and their knowledge stops at the training cutoff date. Without an external tool to fetch live data, the model has no way to retrieve current weather conditions, making the described outcome entirely expected.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: LLM Knowledge Limitations
CONCEPT: Static Nature of LLM Knowledge
QUESTION_ID: d1334b63-2017-4c09-81b4-07c7a2fb9e0c
QUESTION_KEY: llm_knowledge_cutoff_q1_tf_false
BASE_QUESTION_KEYS: llm_knowledge_cutoff_q1
QUESTION_TEXT: Connecting an LLM to an external weather API is unnecessary because the model can infer current conditions from patterns in its training data.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: llm_knowledge_cutoff_limitation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 249cc3a9-75e3-4418-ab39-398be2a6396a
OPTION_1: True
OPTION_2_ID: dea5408f-6f40-4ff0-9b81-3084dfc0a932
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct because LLM knowledge is static and frozen at the training cutoff date. Inferring current real-world conditions from historical training patterns is not possible — the model needs an external tool such as a weather API to access live data.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: LLM Knowledge Limitations
CONCEPT: Static Nature of LLM Knowledge
QUESTION_ID: 86a9c395-04fe-420e-96e8-15abca3e6a55
QUESTION_KEY: llm_knowledge_cutoff_q1_sb_two
BASE_QUESTION_KEYS: llm_knowledge_cutoff_q1
QUESTION_TEXT: Statement I: An LLM's inability to report current stock prices is a direct consequence of its knowledge being fixed at training time.\nStatement II: Tool calling addresses LLM knowledge limitations by enabling the model to interact with external resources that provide live data.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: llm_knowledge_cutoff_limitation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5174554e-7496-44bb-99c8-1a2172c1c436
OPTION_1: Only Statement I
OPTION_2_ID: e14e8a26-f3cd-4741-874c-89e7a6ad785c
OPTION_2: Only Statement II
OPTION_3_ID: 44e033cd-00d9-462c-8469-d2c1df7203b4
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 8765151b-528a-453b-8d54-e31bba5ae03c
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct because both statements are accurate and independently verifiable. Statement I correctly identifies that static training-time knowledge prevents LLMs from reporting live stock prices. Statement II correctly identifies that tool calling solves this by connecting the LLM to external resources — a distinct claim about the solution rather than the problem.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: LLM Knowledge Limitations
CONCEPT: llm_knowledge_cutoff_limitation
QUESTION_ID: 238e88f1-feec-4ee9-9979-3e1925f94e85
QUESTION_KEY: llm_knowledge_cutoff_q1_multi
BASE_QUESTION_KEYS: llm_knowledge_cutoff_q1
QUESTION_TEXT: Which of the following are examples of real-time information that an LLM cannot provide accurately without external tools?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: llm_knowledge_cutoff_limitation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7bf10a8a-7285-4b87-b171-ff12fa3ee1b7
OPTION_1: Current weather conditions for a city
OPTION_2_ID: 30c421ed-6165-4155-9ea5-e5b848283958
OPTION_2: Today's live stock prices for a company
OPTION_3_ID: 80b47d4d-47ba-4455-8db9-168825c1d9bb
OPTION_3: The definition of a programming term from a textbook
OPTION_4_ID: acf7310c-8947-40c9-ba61-1c29ed7d2f67
OPTION_4: Real-time sports scores from an ongoing match
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are correct because current weather, live stock prices, and real-time sports scores are all dynamic data that change after an LLM's training cutoff and require external tools to access. OPTION_3 is incorrect because a static textbook definition does not change and falls within the LLM's training knowledge.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: LLM Knowledge Limitations
CONCEPT: Static Nature of LLM Knowledge
QUESTION_ID: db8d7a74-6c12-4090-b1de-09d571ce4795
QUESTION_KEY: llm_knowledge_cutoff_q1_all
BASE_QUESTION_KEYS: llm_knowledge_cutoff_q1
QUESTION_TEXT: A developer is deciding whether to use tool calling in their application. Which of the following are independent reasons why an LLM alone cannot serve use cases that require up-to-date information?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: llm_knowledge_cutoff_limitation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 934a632f-63f9-42a2-82ed-70063aad1f98
OPTION_1: LLM training data has a fixed cutoff, so post-training events are unknown to the model
OPTION_2_ID: 83af1c36-ebcf-462d-bec1-5f2cb94a2ae5
OPTION_2: LLMs have no built-in network access to query live external systems during inference
OPTION_3_ID: 33658e4b-52ed-4946-9421-b3e5211f21c5
OPTION_3: LLM responses are generated from learned parameters, not from real-time data retrieval
OPTION_4_ID: 5a7bd12e-5e32-4295-8034-24bea6e0b79a
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. Each option identifies a distinct, independently valid reason: the training cutoff excludes recent events (OPTION_1), the model has no native network access to live systems (OPTION_2), and responses are generated from static learned parameters rather than real-time retrieval (OPTION_3). Together they form a complete picture of why tool calling is necessary.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: LLM Knowledge Limitations
CONCEPT: Static Nature of LLM Knowledge
QUESTION_ID: 433e2286-cf12-4b97-8192-9d698e140ab7
QUESTION_KEY: llm_knowledge_cutoff_q1_none
BASE_QUESTION_KEYS: llm_knowledge_cutoff_q1
QUESTION_TEXT: Which of the following correctly describes a limitation that makes tool calling necessary when building applications with LLMs?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: llm_knowledge_cutoff_limitation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a2568b65-fe5e-4d2a-89fa-a2c16386c18c
OPTION_1: LLMs can only process text inputs, so they cannot handle numeric data from APIs
OPTION_2_ID: 1e278981-ab71-49e6-b84a-94178369b43b
OPTION_2: LLMs generate responses too slowly to be useful in production applications
OPTION_3_ID: 24a02e84-0da2-4ca5-836e-b18ba12e5519
OPTION_3: LLMs require a separate fine-tuning step before they can answer any question
OPTION_4_ID: 4d71baed-bdaa-4980-922c-d71d7e0ce555
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct because none of the preceding options accurately describe why tool calling is necessary. The actual limitation is that LLM knowledge is static with a training cutoff date, preventing access to real-time information — not text-only processing, response speed, or fine-tuning requirements.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: LLM Knowledge Limitations
CONCEPT: Real-Time Data Categories Inaccessible to LLMs
QUESTION_ID: f999812c-7a39-4e07-a3c3-596ca8670957
QUESTION_KEY: llm_knowledge_cutoff_q1_match
BASE_QUESTION_KEYS: llm_knowledge_cutoff_q1
QUESTION_TEXT: An LLM without external tools cannot provide accurate answers for any of the real-time data categories listed below. Match each category in Column A with the correct description of why tool calling is required for it in Column B.\n\n**Column A**\nA. Current weather conditions\nB. Live stock prices\nC. Real-time sports scores\n\n**Column B**\n1. Match outcomes change moment to moment during play and cannot be predicted from historical data\n2. Atmospheric conditions fluctuate continuously and are not captured in static training data\n3. Market values shift with every trade and require a live feed to reflect the present state
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: llm_knowledge_cutoff_limitation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 66ad3838-3373-486d-af5b-94e07b427370
OPTION_1: A matches 2, B matches 3, C matches 1
OPTION_2_ID: 641e220b-8736-43e7-9873-a6a07f0be70c
OPTION_2: A matches 1, B matches 2, C matches 3
OPTION_3_ID: 0ea52bc8-1f07-4e75-b7be-69d3a80a57fd
OPTION_3: A matches 3, B matches 1, C matches 2
OPTION_4_ID: 8df45731-3269-4e0f-8fe3-bd2d357b90d0
OPTION_4: A matches 2, B matches 1, C matches 3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Current weather conditions require a tool because atmospheric data fluctuates continuously and is absent from static training data (A–2). Live stock prices require a tool because market values change with every trade and need a live feed (B–3). Real-time sports scores require a tool because match outcomes evolve moment to moment during play and cannot be derived from historical patterns (C–1).
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Function Calling vs No-Code Platforms
CONCEPT: tool_calling_definition
QUESTION_ID: af57201c-301e-4593-a45a-9d82aa0bebbf
QUESTION_KEY: tool_calling_definition_q1_v2
BASE_QUESTION_KEYS: tool_calling_definition_q1
QUESTION_TEXT: Which responsibility does the n8n platform handle that a developer must handle manually when implementing function calling in Python?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: compare_tool_management_approaches
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5eb04df5-37af-4238-aa7f-c942346aa831
OPTION_1: Formatting tool inputs and outputs between the LLM and tools
OPTION_2_ID: 55c1ac25-3c36-487d-a890-ecc083921aad
OPTION_2: Writing the Python functions that call external APIs
OPTION_3_ID: 8af6d4e1-e724-48c8-816c-a312130f6e26
OPTION_3: Generating the API keys required for external services
OPTION_4_ID: cc888b16-0fbe-4419-b4f7-3aca10a45a41
OPTION_4: Selecting which LLM model to use for a given task
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because n8n formats tool inputs and outputs as part of its platform-managed coordination, whereas in Python function calling the developer must handle this formatting directly in code.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Tool/Function Calling Concept
CONCEPT: n8n vs Python Function Calling
QUESTION_ID: 9f715625-5373-4429-93ea-8498272569fe
QUESTION_KEY: tool_calling_definition_q1_fill
BASE_QUESTION_KEYS: tool_calling_definition_q1
QUESTION_TEXT: When a developer moves from building LLM-tool integrations in n8n to implementing them in Python, the responsibility for managing tool connections and formatting tool inputs/outputs shifts from the \_\_\_\_\_\_\_ to the developer.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: compare_tool_management_approaches
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c51365d9-11fa-4007-aad1-7543c909946c
OPTION_1: platform itself
OPTION_2_ID: 5209a681-3abb-455e-90cf-dae6026b0399
OPTION_2: LLM model weights
OPTION_3_ID: 46a63531-bd84-4e95-b68b-2fd44b1acb06
OPTION_3: external API provider
OPTION_4_ID: b6e2222b-2d83-4a83-b8cb-f74b48d4524f
OPTION_4: cloud infrastructure layer
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because in n8n the platform itself manages tool connections and formats tool inputs/outputs on behalf of the developer. When switching to Python, those responsibilities move to the developer, who must handle them explicitly in code.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Tool/Function Calling Concept
CONCEPT: n8n vs Python Function Calling
QUESTION_ID: 8904325e-cb39-4ac1-b0f9-50bd804f8294
QUESTION_KEY: tool_calling_definition_q1_tf_true
BASE_QUESTION_KEYS: tool_calling_definition_q1
QUESTION_TEXT: A team that previously used n8n to connect an LLM to tools will need to write explicit code to manage tool connections and format inputs/outputs when they migrate the same integration to Python.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: compare_tool_management_approaches
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: be7dd971-462a-42f5-b2f2-97f334a318ae
OPTION_1: True
OPTION_2_ID: 0485229f-a1ba-4181-9c43-4e6c9c7a0d87
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct because in n8n the platform handles tool connections and input/output formatting automatically. In Python, those tasks are no longer abstracted away — the developer must implement them explicitly in code, making the migration a meaningful increase in responsibility.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Tool/Function Calling Concept
CONCEPT: n8n vs Python Function Calling
QUESTION_ID: 0c44b749-dffa-4888-8fc6-47064fcfe7eb
QUESTION_KEY: tool_calling_definition_q1_tf_false
BASE_QUESTION_KEYS: tool_calling_definition_q1
QUESTION_TEXT: Implementing function calling in Python offers the same level of abstraction as n8n, because both approaches hide tool connection management from the developer.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: compare_tool_management_approaches
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 58427cc8-3108-417c-8756-df8e78f6acf5
OPTION_1: True
OPTION_2_ID: bfb3cafc-1197-4a4a-95e4-0f9102e0296a
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct because n8n abstracts tool connection management at the platform level, whereas Python function calling requires the developer to handle those responsibilities directly in code. The two approaches do not offer equivalent levels of abstraction.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Tool/Function Calling Concept
CONCEPT: n8n vs Python Function Calling
QUESTION_ID: 04b7f7c3-57d1-4a31-a774-2e20bd0128d0
QUESTION_KEY: tool_calling_definition_q1_sb_two
BASE_QUESTION_KEYS: tool_calling_definition_q1
QUESTION_TEXT: Statement I: In n8n, tool connections are managed by the platform, so the developer does not need to write code for that purpose.\nStatement II: Groq enables function calling by accepting a list of tools and returning structured JSON arguments, which the developer's Python code must then process.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: compare_tool_management_approaches
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9f16f7b9-4ae0-4603-a304-cf19ef5b44f0
OPTION_1: Only Statement I
OPTION_2_ID: d8c33ed2-9070-41dc-a7f6-7511956db48b
OPTION_2: Only Statement II
OPTION_3_ID: e62d5604-5e59-4e09-bb5b-4e5d741536d1
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 3cd65aee-d905-4672-8ddd-69bd562034cc
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct because both statements are accurate and independently verifiable. Statement I correctly describes n8n's platform-managed tool connections. Statement II correctly describes Groq's distinct mechanism — returning structured JSON arguments that the developer must handle in Python code — which is a separate, verifiable claim about a different system.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Tool/Function Calling Concept
CONCEPT: n8n vs Python Function Calling
QUESTION_ID: b8b011fe-f0f2-4227-8521-0f2f830b9c42
QUESTION_KEY: tool_calling_definition_q1_multi
BASE_QUESTION_KEYS: tool_calling_definition_q1
QUESTION_TEXT: Which of the following correctly describe differences between integrating tools with an LLM in n8n versus doing so in Python?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: compare_tool_management_approaches
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 20629dd4-ff59-43a2-b337-f737766cd108
OPTION_1: n8n manages tool connections automatically; Python requires the developer to handle them in code
OPTION_2_ID: 23e84e6d-5df5-4384-a0ac-f915ee7326e9
OPTION_2: n8n formats tool inputs and outputs at the platform level; Python leaves that to the developer
OPTION_3_ID: 65e06b89-0c5a-41a8-8802-b8daf91ac55b
OPTION_3: n8n coordinates between the LLM and tools without developer code; Python does not provide that coordination automatically
OPTION_4_ID: a1c51204-6f24-462b-a114-3f7cf9953598
OPTION_4: n8n requires the developer to define JSON schemas for every tool; Python does not
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are correct because they each describe a distinct responsibility — connection management, input/output formatting, and LLM-tool coordination — that n8n handles at the platform level but Python delegates to the developer. OPTION_4 is incorrect; the material states n8n manages tool connections, not that it requires developers to define JSON schemas.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Tool/Function Calling Concept
CONCEPT: n8n vs Python Function Calling
QUESTION_ID: 25be3822-1ed1-4015-8470-6002c920506b
QUESTION_KEY: tool_calling_definition_q1_all
BASE_QUESTION_KEYS: tool_calling_definition_q1
QUESTION_TEXT: Which of the following are complete, independent statements that correctly describe what a developer gains by implementing function calling in Python compared to using n8n?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: compare_tool_management_approaches
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9ee49262-a0fb-4abe-8b96-f282b59c6a15
OPTION_1: The developer controls exactly how tool connections are established and managed in code
OPTION_2_ID: ebbf8741-7a58-43f4-adf5-a257015a2ca6
OPTION_2: The developer decides how tool inputs are formatted before being sent to the tool
OPTION_3_ID: f9a0adbc-e994-4b48-b3fa-f78173188629
OPTION_3: The developer determines how tool outputs are processed before being returned to the LLM
OPTION_4_ID: 8932823c-6614-4c00-b5e1-4b2ebd15a71c
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. Each option is a complete, independently verifiable statement: in Python the developer controls tool connection management (OPTION_1), input formatting (OPTION_2), and output processing (OPTION_3) — responsibilities that n8n handles automatically at the platform level. All three represent distinct aspects of developer control gained when moving to Python.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Tool/Function Calling Concept
CONCEPT: n8n vs Python Function Calling
QUESTION_ID: 2c0429cd-fcdb-44f4-87a5-c1d0cc995ec3
QUESTION_KEY: tool_calling_definition_q1_none
BASE_QUESTION_KEYS: tool_calling_definition_q1
QUESTION_TEXT: Which of the following correctly describes a responsibility that belongs to the developer when implementing function calling in Python, but is handled automatically by n8n?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: compare_tool_management_approaches
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c859958a-dc5b-486b-911d-0db6331cd71e
OPTION_1: Choosing which LLM provider to use for the application
OPTION_2_ID: a6ff3bfe-d2d5-4327-a007-b48a11188470
OPTION_2: Writing the system prompt that instructs the LLM on its persona
OPTION_3_ID: 0f5e117d-5bff-49d4-a13a-028f09e65315
OPTION_3: Deciding how many messages to include in the conversation history
OPTION_4_ID: 17add78e-8de5-423a-84ca-65903c56fce7
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct because none of the listed items describe responsibilities that n8n handles automatically. The responsibilities n8n abstracts away are tool connection management, tool input/output formatting, and LLM-tool coordination — not provider selection, prompt writing, or conversation history management.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Tool/Function Calling Concept
CONCEPT: n8n vs Python Function Calling
QUESTION_ID: 4e5d4d50-eed7-47cc-825e-b733fdc31159
QUESTION_KEY: tool_calling_definition_q1_match
BASE_QUESTION_KEYS: tool_calling_definition_q1
QUESTION_TEXT: Match each tool integration responsibility in Column A with the description of what it involves in Column B.\n\n**Column A**\nA. Managing tool connections\nB. Formatting tool inputs and outputs\nC. Coordinating between LLM and tools\n\n**Column B**\n1. Deciding when the LLM's chosen tool runs and how its result is fed back into the conversation\n2. Establishing and maintaining the link between the application and each available tool\n3. Converting values between the shape the LLM emits and the shape the tool expects
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: compare_tool_management_approaches
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a35c40cd-dc91-422c-a387-cc3099132aff
OPTION_1: A matches 2, B matches 3, C matches 1
OPTION_2_ID: bec5f115-ff10-426d-a280-83e5d15f38bd
OPTION_2: A matches 1, B matches 2, C matches 3
OPTION_3_ID: a90923af-0cc8-43ef-b1c5-49ae3ac00467
OPTION_3: A matches 3, B matches 1, C matches 2
OPTION_4_ID: f186be84-3ce8-4b57-b8dc-1d3c8b356db6
OPTION_4: A matches 2, B matches 1, C matches 3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Managing tool connections (A) is about establishing and maintaining the link between the application and each tool (2). Formatting tool inputs and outputs (B) is about converting values between the shape the LLM emits and the shape the tool expects (3). Coordinating between LLM and tools (C) is about deciding when the chosen tool runs and how its result is fed back into the conversation (1). In n8n the platform performs all three; in Python the developer implements each one in code.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Platform Support for Function Calling
CONCEPT: How Groq Enables Function Calling
QUESTION_ID: fd135506-534b-44e6-9fa1-bc9a99f0e436
QUESTION_KEY: platform_support_q1_v2
BASE_QUESTION_KEYS: platform_support_q1
QUESTION_TEXT: A developer wants to use Groq for function calling in Python. What does Groq return to the developer's code after the LLM decides a tool should be used?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: platform_support_function_calling
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 08c279b9-7c7c-4501-8fa2-f6bed199de10
OPTION_1: Structured JSON arguments that the developer's code uses to call the tool
OPTION_2_ID: 0cde74a5-4042-4e53-9aea-d8f41000b22b
OPTION_2: The final natural-language answer after executing the tool automatically
OPTION_3_ID: a9502861-2a93-41bc-9610-15df22c2c130
OPTION_3: A binary flag indicating whether a tool call is required or not
OPTION_4_ID: 4f775962-76ae-415a-af78-28091004aec8
OPTION_4: A pre-formatted HTTP request ready to send directly to the external API
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because Groq enables function calling by returning structured JSON arguments from supported models. It is then the developer's responsibility to use those arguments to actually invoke the tool — Groq does not execute the function or return a final answer on its own.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Platform Support for Function Calling
CONCEPT: platform_support_function_calling
QUESTION_ID: c8754a45-783a-4f37-bff8-ddce4f735633
QUESTION_KEY: platform_support_q1_fill
BASE_QUESTION_KEYS: platform_support_q1
QUESTION_TEXT: Groq enables function calling by accepting a list of tools and returning structured \_\_\_\_\_\_\_ from supported models.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: platform_support_function_calling
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 61d98f24-fabf-4eda-aca5-f5a938f98aa9
OPTION_1: JSON arguments
OPTION_2_ID: 7065035e-2416-4a17-a935-30d1b4f02c99
OPTION_2: plain text responses
OPTION_3_ID: 2ad0265e-9651-4863-b799-a5998262545a
OPTION_3: REST API endpoints
OPTION_4_ID: 7536c541-ed06-4d78-8b19-75d6d0319d84
OPTION_4: embedded model weights
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct — Groq enables function calling by accepting a list of functions (tools) and returning structured JSON arguments from supported models.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Platform Support for Function Calling
CONCEPT: How Groq Enables Function Calling
QUESTION_ID: fcb4b1e4-c50f-425d-a5cd-7f2913026076
QUESTION_KEY: platform_support_q1_tf_true
BASE_QUESTION_KEYS: platform_support_q1
QUESTION_TEXT: When using Groq for function calling, the developer must pass a list of available tools to the API, and Groq's model responds with structured JSON arguments rather than executing the tool itself.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: platform_support_function_calling
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: aacbc601-3ea4-4b81-b939-f7809b0cbede
OPTION_1: True
OPTION_2_ID: a7665ea9-a3a1-4a16-9b92-9cb0864cc8a7
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct because Groq enables function calling by accepting a list of tools from the developer and returning structured JSON arguments from supported models. The model signals which tool to call and with what arguments — it does not execute the tool itself.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Platform Support for Function Calling
CONCEPT: Platform Support for Function Calling
QUESTION_ID: 169a287e-dcd5-4da7-9952-737426d6131e
QUESTION_KEY: platform_support_q1_tf_false
BASE_QUESTION_KEYS: platform_support_q1
QUESTION_TEXT: Only proprietary closed-source model providers such as OpenAI and Anthropic support function calling; open-weight model platforms do not.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: platform_support_function_calling
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 48b6fc74-da06-411e-b6ee-dc5b72da0165
OPTION_1: True
OPTION_2_ID: 37757535-aa02-4051-90fa-efa074d85c9a
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct because Groq, which serves open-weight Llama models, also supports function calling. Function calling is not exclusive to closed-source providers — platforms serving open-weight models can and do support it as well.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Platform Support for Function Calling
CONCEPT: How Groq Enables Function Calling
QUESTION_ID: 5c3c9bb5-af5e-43e9-a349-7fcef0a6ace3
QUESTION_KEY: platform_support_q1_sb_two
BASE_QUESTION_KEYS: platform_support_q1
QUESTION_TEXT: Statement I: Groq enables function calling by accepting a list of tools and returning structured JSON arguments, leaving the actual tool execution to the developer's code.\nStatement II: Because Groq returns structured JSON arguments rather than a final answer, the developer must write code to invoke the tool and feed its result back to the model.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: platform_support_function_calling
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fa5f9285-5b5d-4e21-a953-56b482e65d1c
OPTION_1: Only Statement I
OPTION_2_ID: 6125644d-101a-4207-9187-564ac52cf23d
OPTION_2: Only Statement II
OPTION_3_ID: 5973b979-a2b4-4107-b882-7385132e518d
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 0a7f1c81-9849-4b05-a7f0-e796e2c2a477
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct because both statements are accurate and independently verifiable. Statement I describes Groq's mechanism — accepting tools and returning structured JSON. Statement II describes the developer's resulting obligation — using those JSON arguments to invoke the tool and return results to the model. The second statement is a distinct claim about developer workflow, not merely a restatement of the first.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Platform Support for Function Calling
CONCEPT: Platform Support for Function Calling
QUESTION_ID: 0e4aac71-fa21-4bc2-b51d-361831f079bc
QUESTION_KEY: platform_support_q1_multi
BASE_QUESTION_KEYS: platform_support_q1
QUESTION_TEXT: Which of the following statements about platforms that support function calling are correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: platform_support_function_calling
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 34ef86fe-b6d5-4ecd-b6a5-8065652133bb
OPTION_1: Function calling support is available across multiple providers, not limited to a single platform
OPTION_2_ID: 17a9b605-b636-47d8-a0a2-cec02b44ba74
OPTION_2: Groq supports function calling by returning structured JSON arguments from supported models
OPTION_3_ID: 82a85646-9e6a-4e01-9590-3d5e1268fbc9
OPTION_3: Platforms that support function calling allow LLMs to interact with external resources
OPTION_4_ID: 57a10b2e-5b88-4747-9a70-ee1f98dd4bb0
OPTION_4: Function calling requires the LLM platform to execute the tool function on the developer's behalf
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are correct. Multiple providers including OpenAI, Anthropic, Gemini, Cohere, Groq, and Mistral AI support function calling (OPTION_1). Groq specifically returns structured JSON arguments (OPTION_2). Function calling enables LLMs to interact with external resources (OPTION_3). OPTION_4 is incorrect — platforms like Groq return JSON arguments but do not execute the tool themselves; that remains the developer's responsibility.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Platform Support for Function Calling
CONCEPT: How Groq Enables Function Calling
QUESTION_ID: eb81f9ac-31f9-44ed-8f5c-0bc53d4cf9b7
QUESTION_KEY: platform_support_q1_all
BASE_QUESTION_KEYS: platform_support_q1
QUESTION_TEXT: Which of the following are complete, independent, and correct statements about how Groq supports function calling?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: platform_support_function_calling
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ae0445d1-03ad-4160-9c84-a1c0a5c64bc3
OPTION_1: Groq accepts a list of tool definitions as part of the API request
OPTION_2_ID: e5859015-9222-43df-93e0-f02bbe89732e
OPTION_2: Groq's supported models return structured JSON arguments indicating which tool to call
OPTION_3_ID: 743d98df-436d-49f6-93d3-67a70a52900e
OPTION_3: Groq does not execute the tool itself — the developer's code must invoke it using the returned arguments
OPTION_4_ID: a01913e8-929d-4567-bc2c-9e739cd344a8
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. Each option is a complete, independently verifiable statement about Groq's function calling mechanism: it accepts tool definitions (OPTION_1), returns structured JSON arguments (OPTION_2), and leaves actual tool execution to the developer (OPTION_3). All three describe distinct aspects of the same workflow.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Platform Support for Function Calling
CONCEPT: How Groq Enables Function Calling
QUESTION_ID: 584a17b8-a4e4-4123-8aaa-0e4d76d7b3bd
QUESTION_KEY: platform_support_q1_none
BASE_QUESTION_KEYS: platform_support_q1
QUESTION_TEXT: Which of the following correctly describes what happens after a Groq-supported model determines that a tool should be used during function calling?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: platform_support_function_calling
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 673fbea2-3ab7-4975-9a0c-acbb65d08d88
OPTION_1: Groq automatically calls the tool function and appends its output to the model's response
OPTION_2_ID: f8ea1f21-955b-4cdf-ab67-05d8b45b7527
OPTION_2: Groq pauses the conversation and prompts the user to manually run the tool
OPTION_3_ID: d678f695-5aa8-4d82-a9c2-d5a873439a20
OPTION_3: Groq switches to a different model that specialises in executing external API calls
OPTION_4_ID: 268c04f0-effb-4638-ad85-8e8633c240b7
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct because none of the descriptions are accurate. When a Groq-supported model determines a tool should be used, it returns structured JSON arguments to the developer's code — it does not execute the tool automatically, pause for user input, or switch models.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Platform Support for Function Calling
CONCEPT: Platform Support for Function Calling
QUESTION_ID: 2b231694-9c98-443b-84b5-33b6acac19eb
QUESTION_KEY: platform_support_q1_match
BASE_QUESTION_KEYS: platform_support_q1
QUESTION_TEXT: Match each statement about function calling in Column A with the platform characteristic it correctly describes in Column B.\n\n**Column A**\nA. Returns structured JSON arguments to the developer's code when a tool is needed\nB. Provides access to Llama models that support function calling\nC. Is a no-code platform that manages tool connections automatically\n\n**Column B**\n1. Groq only\n2. n8n only\n3. Both Groq and n8n
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: platform_support_function_calling
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f49aaf2a-0327-43da-8b25-6900cfcc74ea
OPTION_1: A matches 1, B matches 1, C matches 2
OPTION_2_ID: 47fb1a24-239e-43ee-81b8-d27e58f5f1dc
OPTION_2: A matches 2, B matches 1, C matches 3
OPTION_3_ID: 902ba3b0-7b56-470b-8264-35008621b516
OPTION_3: A matches 1, B matches 3, C matches 2
OPTION_4_ID: 2468efdd-c635-403a-aaec-4b521c321c82
OPTION_4: A matches 3, B matches 2, C matches 1
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Returning structured JSON arguments is specific to Groq's function calling mechanism (A–1). Providing access to Llama models is also specific to Groq (B–1). Being a no-code platform that manages tool connections automatically describes n8n, not Groq (C–2).
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Step 1 — Create the Weather Function
CONCEPT: creating_weather_api_function
QUESTION_ID: e5095a2b-415e-41d3-8ecf-9ee0fca387aa
QUESTION_KEY: weather_api_function_q1_co
BASE_QUESTION_KEYS: weather_api_function_q1
QUESTION_TEXT: What does the given code print when the API response contains `"cod": 200` with temperature `28.5` and description `"clear sky"` for the city `"Hyderabad"`?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_weather_api_function
CODE: import json
def get_weather_result():
    location = "Hyderabad"
    data = {
        "cod": 200,
        "main": {"temp": 28.5, "humidity": 60},
        "weather": [{"description": "clear sky"}]
    }
    if data.get("cod") == 200:
        result = json.dumps({
            "location": location,
            "temperature": data["main"]["temp"],
            "description": data["weather"][0]["description"]
        })
    else:
        result = json.dumps({"Oops! Something went wrong."})
    return result
print(get_weather_result())
CODE_LANGUAGE: PYTHON
OPTION_1_ID: f5ac52d7-3bc9-44f5-863d-e702f02247b2
OPTION_1: {"location": "Hyderabad", "temperature": 28.5, "description": "clear sky", "humidity": 60}
OPTION_2_ID: 17e566bd-44bf-4f53-8daf-3df971c4a355
OPTION_2: {"location": "Hyderabad", "temperature": 28.5, "description": "clear sky"}
OPTION_3_ID: 3a1d0342-cb76-4447-bb4c-528cf6a45f84
OPTION_3: {"Oops! Something went wrong."}
OPTION_4_ID: 9240c327-b3f6-42db-bc0e-530089f79f0a
OPTION_4: {"location": "Hyderabad", "temperature": 28.5, "humidity": 60}
CORRECT_OPTION: OPTION_2
EXPLANATION: When `cod` equals 200, `json.dumps` serialises only three fields — `location`, `temperature`, and `description`. The `humidity` field exists in the raw API data but is never included in the returned dictionary, so it does not appear in the output.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Step 1 — Create the Weather Function
CONCEPT: creating_weather_api_function
QUESTION_ID: b08929b2-4453-4c7f-8aa8-5c077a550246
QUESTION_KEY: weather_api_function_q1_cotf
BASE_QUESTION_KEYS: weather_api_function_q1
QUESTION_TEXT: The given code prints a JSON string that includes the `humidity` field when the API returns a status code of 200. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_weather_api_function
CODE: import json
def get_weather_result():
    location = "Mumbai"
    data = {
        "cod": 200,
        "main": {"temp": 32.0, "humidity": 75},
        "weather": [{"description": "haze"}]
    }
    if data.get("cod") == 200:
        return json.dumps({
            "location": location,
            "temperature": data["main"]["temp"],
            "description": data["weather"][0]["description"]
        })
    else:
        return json.dumps({"Oops! Something went wrong."})
print(get_weather_result())
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 0ca546af-aef6-419f-9d8c-105d03984bc8
OPTION_1: True
OPTION_2_ID: 96bc6a92-424a-40c2-aad2-1e85dda01c6c
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: When `cod` is 200, the function builds a dictionary with exactly three keys — `location`, `temperature`, and `description`. Although `humidity` is present in the raw `data`, it is never added to the returned dictionary, so the printed JSON string does not contain a `humidity` field.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Step 1 — Create the Weather Function
CONCEPT: creating_weather_api_function
QUESTION_ID: dc5f74d5-edfa-4676-b45d-4604546d0ada
QUESTION_KEY: weather_api_function_q1_cerr
BASE_QUESTION_KEYS: weather_api_function_q1
QUESTION_TEXT: The given `get_weather` function contains one error in how it handles an unsuccessful API response. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_weather_api_function
CODE: import json
import requests
def get_weather(location):
    api_key = "DUMMY_KEY"
    url = f"http://api.openweathermap.org/data/2.5/weather?q={location}&units=metric&appid={api_key}"
    response = requests.get(url)
    data = response.json()
    if data.get("cod") == 200:
        return json.dumps({
            "location": location,
            "temperature": data["main"]["temp"],
            "description": data["weather"][0]["description"]
        })
    else:
        return json.dumps({
            "location": location,
            "temperature": data["main"]["temp"],
            "description": data["weather"][0]["description"]
        })
CODE_LANGUAGE: PYTHON
OPTION_1_ID: e6a9c3b4-37a4-4574-8274-4f28c0488de4
OPTION_1: The function uses `units=metric` in the URL, but the correct parameter value should be `units=imperial` to retrieve temperature data.
OPTION_2_ID: 07f92493-fa83-4c55-80c8-c4c2ea27a39e
OPTION_2: The `else` branch returns the same success payload instead of an error message, so failures silently return weather fields that do not exist in the error response.
OPTION_3_ID: 0f0320bf-48ef-4fd6-8b9d-403ab6184e3b
OPTION_3: The function calls `response.json()` before checking the HTTP status code, which will raise an exception for non-200 responses.
OPTION_4_ID: a1d34e71-f6a0-4ecd-9b44-590be968e69c
OPTION_4: The function passes `location` directly into the URL without encoding it, which prevents the API from recognising the city name.
CORRECT_OPTION: OPTION_2
EXPLANATION: When the API does not return status code 200, the response data will not contain `data["main"]["temp"]` or `data["weather"][0]["description"]`, causing a `KeyError`. The `else` branch should return a JSON string with an error message such as `{"Oops! Something went wrong."}` instead of attempting to read weather fields from an error response.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Step 1 — Create the Weather Function
CONCEPT: creating_weather_api_function
QUESTION_ID: 11794562-85e2-4bcd-95f2-11542f70e44c
QUESTION_KEY: weather_api_function_q1_cfix
BASE_QUESTION_KEYS: weather_api_function_q1
QUESTION_TEXT: The given `get_weather` function has an error in what it returns when the API call succeeds. Which is the minimal fix that corrects the return value for a status-200 response?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_weather_api_function
CODE: import json
import requests
def get_weather(location):
    api_key = "DUMMY_KEY"
    url = f"http://api.openweathermap.org/data/2.5/weather?q={location}&units=metric&appid={api_key}"
    response = requests.get(url)
    data = response.json()
    if data.get("cod") == 200:
        return {
            "location": location,
            "temperature": data["main"]["temp"],
            "description": data["weather"][0]["description"]
        }
    else:
        return json.dumps({"Oops! Something went wrong."})
CODE_LANGUAGE: PYTHON
OPTION_1_ID: a5a59164-7728-4d58-a28c-5a452cb0c59b
OPTION_1: Replace `return { ... }` in the `if` block with `return json.dumps({ "location": location, "temperature": data["main"]["temp"], "description": data["weather"][0]["description"] })`
OPTION_2_ID: b09848f0-ea5a-4172-8c92-332f16c77671
OPTION_2: Replace `return { ... }` in the `if` block with `return str({ "location": location, "temperature": data["main"]["temp"], "description": data["weather"][0]["description"] })`
OPTION_3_ID: 727f8dac-1e6b-4fec-891a-b33a1e9ef613
OPTION_3: Add `import json` at the top of the function body and keep the existing `return { ... }` statement unchanged.
OPTION_4_ID: c98d2352-7d3a-4fa2-a95f-14d972f31553
OPTION_4: Replace `data.get("cod") == 200` with `response.status_code == 200` and keep the existing `return { ... }` statement unchanged.
CORRECT_OPTION: OPTION_1
EXPLANATION: The function currently returns a plain Python dictionary in the success branch, but it should return a JSON string. The minimal fix is to wrap the dictionary with `json.dumps(...)`, exactly as the `else` branch already does for the error case, making the return type consistent and correct.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Step 1 — Create the Weather Function
CONCEPT: creating_weather_api_function
QUESTION_ID: 64fb277f-e8be-4d8e-8e92-967df64d0680
QUESTION_KEY: weather_api_function_q1_cfun
BASE_QUESTION_KEYS: weather_api_function_q1
QUESTION_TEXT: What does the given code snippet as a whole accomplish?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_weather_api_function
CODE: import json
import requests
def get_weather(location):
    api_key = "DUMMY_KEY"
    url = f"http://api.openweathermap.org/data/2.5/weather?q={location}&units=metric&appid={api_key}"
    response = requests.get(url)
    data = response.json()
    if data.get("cod") == 200:
        return json.dumps({
            "location": location,
            "temperature": data["main"]["temp"],
            "description": data["weather"][0]["description"]
        })
    else:
        return json.dumps({"Oops! Something went wrong."})
CODE_LANGUAGE: PYTHON
OPTION_1_ID: caad615e-a339-47d4-a571-f73bcfca6a88
OPTION_1: Defines a function that queries the OpenWeatherMap API for a given location and returns a JSON string with the location, temperature in metric units, and weather description on success, or an error JSON string on failure.
OPTION_2_ID: c6f4021a-2266-43fa-8752-2b0e0c3fd977
OPTION_2: Defines a function that queries the OpenWeatherMap API and returns the complete raw JSON payload from the API response, including all available weather fields, for any status code.
OPTION_3_ID: 255abd47-692c-4946-a6a0-5910f3ce1972
OPTION_3: Defines a function that sends a weather query to the Groq LLM API and formats the model's response as a JSON string containing location and temperature data.
OPTION_4_ID: 86ee8238-0ce1-4b37-bfc8-0494607b00f6
OPTION_4: Defines a function that constructs a weather API URL and prints the location and temperature to the console, returning nothing to the caller.
CORRECT_OPTION: OPTION_1
EXPLANATION: The function calls the OpenWeatherMap REST endpoint using the `requests` library. If the response carries status code 200, it serialises only three selected fields — `location`, `temperature`, and `description` — into a JSON string using `json.dumps`. For any other status code it returns a JSON-encoded error message, never the raw full payload.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Tool Use & Function Calling in LLMs
SUB_TOPIC: Step 1 — Create the Weather Function
CONCEPT: creating_weather_api_function
QUESTION_ID: e71b2fb1-a4e6-443f-84d1-433678c4617c
QUESTION_KEY: weather_api_function_q1_clogic
BASE_QUESTION_KEYS: weather_api_function_q1
QUESTION_TEXT: What is the role of the conditional `if data.get("cod") == 200` in the given code?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_weather_api_function
CODE: import json
import requests
def get_weather(location):
    api_key = "DUMMY_KEY"
    url = f"http://api.openweathermap.org/data/2.5/weather?q={location}&units=metric&appid={api_key}"
    response = requests.get(url)
    data = response.json()
    if data.get("cod") == 200:
        return json.dumps({
            "location": location,
            "temperature": data["main"]["temp"],
            "description": data["weather"][0]["description"]
        })
    else:
        return json.dumps({"Oops! Something went wrong."})
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 5a34ef9c-52ba-4c01-9ba2-5d9f224aeec9
OPTION_1: It checks whether the OpenWeatherMap API returned a successful response, and only then extracts and returns the location, temperature, and description fields; otherwise it returns a JSON error string.
OPTION_2_ID: 66eba744-9550-46b2-af7a-6ebd6a19d81b
OPTION_2: It checks whether the HTTP connection to the API server was established, and retries the request up to 200 times if the connection failed.
OPTION_3_ID: 74d5d86a-4bad-4333-b269-5aa2a27e34ca
OPTION_3: It verifies that the `api_key` variable contains exactly 200 characters before allowing the API request to proceed.
OPTION_4_ID: 730481a3-1df1-4542-97e2-6bcf391175db
OPTION_4: It compares the numeric temperature value returned by the API against 200 degrees to decide which unit system to use in the response.
CORRECT_OPTION: OPTION_1
EXPLANATION: The OpenWeatherMap API includes a `"cod"` field in its JSON response to indicate the result status. A value of `200` signals a successful lookup. The conditional uses `data.get("cod") == 200` to branch: on success it safely reads `data["main"]["temp"]` and `data["weather"][0]["description"]` and returns them as a JSON string; on any other status it returns a JSON-encoded error message instead.
BLOOM_LEVEL: UNDERSTAND
-END-
