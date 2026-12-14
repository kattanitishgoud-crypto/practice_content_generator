TOPIC: Building LLM Applications using Python
SUB_TOPIC: Introduction to Code vs No-Code Tools
CONCEPT: understanding_code_vs_nocode
QUESTION_ID: b2c7a384-a5ee-4bec-beb7-b27d514639b1
QUESTION_KEY: llm_py_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What capability does building with code provide that no-code tools like n8n do not?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_code_vs_nocode
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 79fc50e8-dbdb-44a1-8d79-61eff6c7d2eb
OPTION_1: Access to a wider range of pre-built workflow templates
OPTION_2_ID: 87f9d5cf-12de-49b7-818f-b1fe9383ccd4
OPTION_2: The ability to build custom UIs and add detailed logging for debugging
OPTION_3_ID: 58bde8dd-3382-40b9-a5bc-ccbec4b391dd
OPTION_3: Faster execution of simple, straightforward workflows
OPTION_4_ID: 91dab865-1256-4762-9462-ed453af2a95b
OPTION_4: Built-in support for non-technical team members to maintain the application
CORRECT_OPTION: OPTION_2
EXPLANATION: Programming languages like Python provide more control by allowing developers to build custom User Interfaces and add detailed logging for enhanced debugging — capabilities that no-code tools do not offer.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: How Applications Talk to LLMs
CONCEPT: identifying_llm_connection_methods
QUESTION_ID: 9d2aca43-8913-4eb8-81eb-eaca567c2660
QUESTION_KEY: llm_py_003
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which three methods can an application use to connect to an LLM?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_llm_connection_methods
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e5198b31-012d-4468-8464-4672b689a6c5
OPTION_1: Running the LLM locally on your machine
OPTION_2_ID: 9db5ac5e-a27f-486c-9021-615bad422245
OPTION_2: Making direct HTTP requests to the LLM's API endpoint
OPTION_3_ID: 2a86fa5d-1c22-4bec-8b11-a8bc1439bb51
OPTION_3: Embedding the LLM model weights directly into the application binary
OPTION_4_ID: 2ccd9e96-97d2-4bf6-8627-906b070fb5f6
OPTION_4: Using packages or libraries provided by the LLM provider
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: The three methods for connecting to an LLM are running it locally, making direct HTTP requests to its API endpoint, and using provider-supplied packages or libraries; embedding model weights into an application binary is not one of the stated methods.
BLOOM_LEVEL: REMEMBER
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: How Applications Talk to LLMs
CONCEPT: advantages_of_using_libraries
QUESTION_ID: da82ffaf-4a37-4ac6-a6b4-d6c24aa1840a
QUESTION_KEY: llm_py_004
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why do developers prefer using LLM provider libraries over making direct HTTP requests?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_library_advantages
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 76f59705-749e-4d78-bbed-af4b88c8e027
OPTION_1: Libraries expose more LLM models than the direct HTTP API provides
OPTION_2_ID: cdc5db13-8f2e-4c2a-ab14-df48fbf87984
OPTION_2: Libraries handle authentication, errors, and raw HTTP formatting automatically
OPTION_3_ID: fef57330-6aa9-4251-a83e-52b4d84e0107
OPTION_3: Libraries auto-generate prompts so no instructions need to be written
OPTION_4_ID: 816f35e7-fed0-425a-80d7-955e5e6df2ae
OPTION_4: Libraries reduce the computational load on the LLM during inference
CORRECT_OPTION: OPTION_2
EXPLANATION: Provider libraries remove manual steps like formatting raw HTTP calls, handle authentication and errors internally, and let developers focus on building the application rather than managing low-level request details.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: The Three Essential Components
CONCEPT: three_essential_components
QUESTION_ID: 0aad41bc-e0ce-49d8-bec4-e948ea0b8a40
QUESTION_KEY: llm_py_005
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What role does the API play in the three essential components of an LLM application?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: three_essential_components
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 58e0412c-f54f-443f-9a05-098946da046e
OPTION_1: It generates and returns the text output to the user
OPTION_2_ID: 0aae7737-aef1-4c4f-8a46-beca482d0706
OPTION_2: It stores and retrieves the instructions given to the LLM
OPTION_3_ID: 50badc6f-aac5-400b-9fcc-5840e32f259a
OPTION_3: It acts as the link between your application and the LLM
OPTION_4_ID: f3ee42fb-5e01-48b0-b8ea-fd5448ae6407
OPTION_4: It interprets and understands the natural language in the prompt
CORRECT_OPTION: OPTION_3
EXPLANATION: In the three essential components, the API is the Connector — the link between your application and the LLM — while the LLM itself handles understanding and generating text, and the prompt carries the instructions.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: n8n vs Python
CONCEPT: Choosing the right tool for the task
QUESTION_ID: 837381b3-22b7-4676-aeba-473d6cc6fa96
QUESTION_KEY: llm_py_001_v2
BASE_QUESTION_KEYS: llm_py_001
QUESTION_TEXT: A development team needs to build a customer-facing application that requires custom business logic and robust error handling. Which tool is the better fit?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_code_vs_nocode
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5106f89a-945a-4955-9178-1db25507c77a
OPTION_1: Python, because it supports custom logic and complex error handling
OPTION_2_ID: bdf00768-988f-4b80-9526-1f730b4fc47d
OPTION_2: n8n, because it is designed for customer-facing deployments
OPTION_3_ID: 6d968fd0-5e91-4124-829b-405656df9c99
OPTION_3: n8n, because it handles complex error handling natively
OPTION_4_ID: fada6c41-6da8-40c6-b7c2-348b783a6fc3
OPTION_4: Python, because it requires no prior programming knowledge
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Python is the appropriate choice when custom logic is required and complex error handling is necessary — both conditions apply to the scenario described. n8n is recommended for quick prototypes, simple workflows, and non-technical maintainability, not for complex, customer-facing applications.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: n8n vs Python
CONCEPT: Advantages of code over no-code tools
QUESTION_ID: e5b19347-667c-4c7f-a4fc-4945a9b4753b
QUESTION_KEY: llm_py_001_tf_true
BASE_QUESTION_KEYS: llm_py_001
QUESTION_TEXT: A developer wants to connect their LLM application to a niche third-party payment API that no no-code tool officially supports. Using Python would allow them to do this, while n8n would not.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_code_vs_nocode
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2527ab7b-ebb5-4284-9dcf-462e01d27932
OPTION_1: True
OPTION_2_ID: 93c106c3-b9b5-49b5-b036-3fb9d6671503
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. Python provides the flexibility to integrate with any API or service, which is explicitly listed as an advantage of using code over no-code tools. n8n is limited to the integrations it natively supports, making Python the right choice when a custom or unsupported API is required.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: n8n vs Python
CONCEPT: Choosing the right tool for the task
QUESTION_ID: 37251759-7857-4bb6-93d2-af95a9527792
QUESTION_KEY: llm_py_001_tf_false
BASE_QUESTION_KEYS: llm_py_001
QUESTION_TEXT: A startup needs to deploy an LLM-powered chatbot to thousands of end users with custom error recovery logic. n8n is the better tool for this deployment than Python.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_code_vs_nocode
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d8c1cc65-96d3-4529-84f2-37b8218e5e78
OPTION_1: True
OPTION_2_ID: 3330eb58-8a9b-4026-92d2-9e962c4421c1
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. Python — not n8n — is the recommended choice when deploying at scale for customer-facing applications and when complex error handling is required. n8n is suited for quick prototypes, simple workflows, and teams with non-technical maintainers.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: n8n vs Python
CONCEPT: Choosing the right tool for the task
QUESTION_ID: f9d5d531-68e7-4dfb-8bd0-61c3a8acefcf
QUESTION_KEY: llm_py_001_sb_two
BASE_QUESTION_KEYS: llm_py_001
QUESTION_TEXT: Statement I: n8n is a suitable choice when a working prototype needs to be delivered within a few hours.\n\nStatement II: Python is the recommended tool when an LLM application must be deployed at scale for customer-facing use.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_code_vs_nocode
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 07c3fe08-2ab9-4337-b7ce-e1d5876f7023
OPTION_1: Only Statement I is correct
OPTION_2_ID: f9e93e13-496b-4ca6-a968-163cc02abd4a
OPTION_2: Only Statement II is correct
OPTION_3_ID: 2147502c-2e8c-4741-9ee6-7fd287b7adfc
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: 4a389400-fbe3-482a-8eb4-d9121f7dfec0
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct. Statement I is independently supported — quick prototypes needed in hours is explicitly listed as a reason to use n8n. Statement II is independently supported — deploying at scale for customer-facing applications is explicitly listed as a reason to use Python. The two statements address distinct use-case criteria for different tools.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: n8n vs Python
CONCEPT: Advantages of code over no-code tools
QUESTION_ID: a8129f9e-5688-44fb-bd48-a290e13070a0
QUESTION_KEY: llm_py_001_multi
BASE_QUESTION_KEYS: llm_py_001
QUESTION_TEXT: A team is evaluating whether to switch from n8n to Python for their LLM project. Which of the following capabilities would Python provide that justify the switch? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_code_vs_nocode
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 94153c7f-2cb3-4c24-9233-868790d1e79a
OPTION_1: Integration with any external API or third-party service
OPTION_2_ID: da3e334f-bad9-471a-8987-22697a3d866d
OPTION_2: Building a custom user interface for the chatbot
OPTION_3_ID: a90ece7d-5784-4a53-ba23-601cca4c303d
OPTION_3: Eliminating the need to write any application logic
OPTION_4_ID: d2032a86-b2dc-49bf-83f3-d5ab55fd22dc
OPTION_4: Adding detailed logging to help with debugging
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are correct. Python provides more flexibility (integrate with any API or service) and more control (build custom UIs and add detailed logging for debugging) — all three are explicitly listed advantages of using code over no-code tools. OPTION_3 is incorrect; Python requires writing application logic, not eliminating it.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: n8n vs Python
CONCEPT: Choosing the right tool for the task
QUESTION_ID: 590e7ea7-55f4-456f-b35c-fa797a01c25d
QUESTION_KEY: llm_py_001_all
BASE_QUESTION_KEYS: llm_py_001
QUESTION_TEXT: A project manager is deciding whether to use n8n. Which of the following project characteristics would support choosing n8n?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_code_vs_nocode
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c4ec81b8-9fa1-48ed-8540-f3e36adcf29b
OPTION_1: The prototype must be ready within a few hours
OPTION_2_ID: 441897e7-145f-49af-9210-cc8a107d2e51
OPTION_2: The workflow is simple with no complex branching
OPTION_3_ID: 21f823b9-dff3-4a7d-b4c8-acc415f6a7a6
OPTION_3: The tool will be maintained by non-technical team members
OPTION_4_ID: 1b3753b5-e4a8-4022-b07a-5cf188427dd1
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. All three characteristics — needing a quick prototype, having a simple workflow, and requiring non-technical maintainability — are explicitly listed as reasons to choose n8n. When all three conditions apply, n8n is clearly the appropriate tool.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: How Applications Talk to LLMs
CONCEPT: identifying_llm_connection_methods
QUESTION_ID: 3b158058-841c-4c43-a64a-e5a9909a83a5
QUESTION_KEY: llm_py_003_v2
BASE_QUESTION_KEYS: llm_py_003
QUESTION_TEXT: Which method for connecting to an LLM does the material describe as the most common and efficient approach used by developers?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_llm_connection_methods
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f54564fc-a18b-4f74-b145-d67c3684cb52
OPTION_1: Using packages or libraries provided by the LLM provider
OPTION_2_ID: 6fa16698-ae75-483e-9505-92547e84cb29
OPTION_2: Making direct HTTP requests to the LLM's API endpoint
OPTION_3_ID: 4ee83024-25fe-4acb-b029-d1fdc2fed501
OPTION_3: Running the LLM locally on your own machine
OPTION_4_ID: 607cc390-f2f2-4874-ab4c-3894bb4505d1
OPTION_4: Embedding the LLM weights into the application at build time
CORRECT_OPTION: OPTION_1
EXPLANATION: Using packages or libraries provided by the LLM provider is identified as the most common and efficient approach; it removes manual HTTP formatting, handles authentication, and lets developers focus on building the application.
BLOOM_LEVEL: REMEMBER
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: How Applications Talk to LLMs
CONCEPT: Methods for connecting to an LLM
QUESTION_ID: a3e234a3-2dd2-444d-acf1-4bd7b36004f1
QUESTION_KEY: llm_py_003_fill
BASE_QUESTION_KEYS: llm_py_003
QUESTION_TEXT: A developer wants to connect to an LLM without using any third-party library, instead sending requests directly over the network. This approach is known as making direct \_\_\_\_\_\_\_ to the LLM's API endpoint.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_llm_connection_methods
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ca7b1a29-2295-4892-9406-3d7c89afcb8e
OPTION_1: HTTP requests
OPTION_2_ID: 7aea897e-d7c2-4cae-a245-4ef59f956b25
OPTION_2: SDK function calls
OPTION_3_ID: fe33bce3-cfb5-42dd-b785-691d3a610a48
OPTION_3: Local model invocations
OPTION_4_ID: ad16db33-3f26-41c7-ab2b-84f4aded57f6
OPTION_4: Encrypted socket connections
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Making direct HTTP requests to the LLM's API endpoint is the second of the three stated connection methods. It involves sending network requests without a provider-supplied library, unlike SDK function calls which abstract that process.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: How Applications Talk to LLMs
CONCEPT: Methods for connecting to an LLM
QUESTION_ID: 560c7d3b-07c3-4f1f-8745-2900823da7d2
QUESTION_KEY: llm_py_003_tf_true
BASE_QUESTION_KEYS: llm_py_003
QUESTION_TEXT: A developer who wants full control over their environment and has no internet connectivity could still run an LLM application by using the local execution method described in the material.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_llm_connection_methods
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8a85c1f5-39fd-4356-914a-9e53fe0a1ec0
OPTION_1: True
OPTION_2_ID: eebf27b0-6c64-47a4-b0b6-1b7e90304674
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. Running the LLM locally on your own machine is explicitly listed as one of the three connection methods. This approach does not require an internet connection to an external API, making it viable in offline or fully controlled environments.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: How Applications Talk to LLMs
CONCEPT: Methods for connecting to an LLM
QUESTION_ID: af893479-333a-4254-a460-81819431eb2d
QUESTION_KEY: llm_py_003_tf_false
BASE_QUESTION_KEYS: llm_py_003
QUESTION_TEXT: A team that wants to avoid managing raw HTTP calls and authentication manually should use the direct HTTP request method, as it is the most efficient approach described.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_llm_connection_methods
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bfbb5afd-3c8c-4491-8baa-bdc2b243d2bc
OPTION_1: True
OPTION_2_ID: 70e7a7dc-a47b-4453-bcf8-2218539859bd
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. The direct HTTP request method requires developers to handle raw request formatting and authentication manually. The provider-supplied library method is described as the most common and efficient approach precisely because it removes those manual steps.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: How Applications Talk to LLMs
CONCEPT: Methods for connecting to an LLM
QUESTION_ID: 2bf54c4e-159f-49e8-a8b8-910311b26bf0
QUESTION_KEY: llm_py_003_sb_two
BASE_QUESTION_KEYS: llm_py_003
QUESTION_TEXT: Statement I: Provider-supplied libraries are described as the most common and efficient method for connecting to an LLM because they abstract authentication and request formatting.\n\nStatement II: Running an LLM locally is only possible when an internet connection is available.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_llm_connection_methods
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9c42156b-ab8c-4159-8ce3-09de000d08ce
OPTION_1: Only Statement I is correct
OPTION_2_ID: 444e3070-b43f-4c1f-aea9-fb6b569ffa4d
OPTION_2: Only Statement II is correct
OPTION_3_ID: da798b8c-de81-4e86-a044-8f9b3bab213e
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: b3c3a57a-1309-4ecb-b473-ca8b8a0bdd33
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I is accurate — provider-supplied libraries are explicitly called the most common and efficient approach because they handle authentication and request formatting internally. Statement II is incorrect — running an LLM locally on your machine does not require an internet connection to an external endpoint; that is the defining characteristic of local execution.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: How Applications Talk to LLMs
CONCEPT: Advantages of using provider-supplied libraries
QUESTION_ID: 9d7fd9e4-e15c-4c0e-ac37-765bdad4b9ce
QUESTION_KEY: llm_py_003_multi
BASE_QUESTION_KEYS: llm_py_003
QUESTION_TEXT: A developer is choosing between making direct HTTP requests and using a provider-supplied library. Which of the following are concrete benefits the library approach offers? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_llm_connection_methods
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 39840aea-dec7-4f5f-b046-52e029dd8025
OPTION_1: Removes the need to manually format raw HTTP calls
OPTION_2_ID: 41efa379-7354-42e8-8c36-4ac32d57a2d7
OPTION_2: Handles authentication and error management internally
OPTION_3_ID: 011cd437-a6c8-4c5d-9153-f2e87c803ab8
OPTION_3: Frees the developer to focus on building the application
OPTION_4_ID: e31fa471-b912-4862-9b31-54694decf804
OPTION_4: Allows the LLM to execute faster on local hardware
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are correct. These are the three explicitly stated advantages of using provider-supplied libraries over direct HTTP requests. OPTION_4 is incorrect — library usage does not affect how fast an LLM executes on local hardware; that is unrelated to the connection method.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: How Applications Talk to LLMs
CONCEPT: Methods for connecting to an LLM
QUESTION_ID: e3095428-4bb8-4dad-b340-641ae21080ec
QUESTION_KEY: llm_py_003_all
BASE_QUESTION_KEYS: llm_py_003
QUESTION_TEXT: A developer is documenting all valid ways to connect an application to an LLM. Which of the following connection approaches should be included in the documentation?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_llm_connection_methods
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0864add8-c050-4013-8bb5-7f0560c98874
OPTION_1: Running the LLM locally on your own machine
OPTION_2_ID: 2a455013-715b-4f18-b240-35a50bf6cde8
OPTION_2: Making direct HTTP requests to the LLM's API endpoint
OPTION_3_ID: 7d396873-e907-4610-a228-4ccd7057e90f
OPTION_3: Using packages or libraries provided by the LLM provider
OPTION_4_ID: b768ca1e-b3be-4767-8290-885c0b74366b
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. All three approaches — local execution, direct HTTP requests, and provider-supplied libraries — are explicitly listed as valid methods for connecting an application to an LLM. A complete documentation of connection methods must include all three.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: How Applications Talk to LLMs
CONCEPT: identifying_llm_connection_methods
QUESTION_ID: e1a44c60-8ef1-4944-9e4f-d2c9d2a5e09d
QUESTION_KEY: llm_py_003_none
BASE_QUESTION_KEYS: llm_py_003
QUESTION_TEXT: Which of the following is listed as a method for connecting an application to an LLM?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_llm_connection_methods
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a04b5f8e-779c-457a-a3a4-fecb5f357228
OPTION_1: Embedding model weights directly into the application binary
OPTION_2_ID: 8b77a6f0-341c-4535-a7d3-a128076ea452
OPTION_2: Streaming LLM outputs through a dedicated hardware bus
OPTION_3_ID: 1a661515-6199-45f4-8606-0cf761d02fd0
OPTION_3: Compiling the LLM into the application's source code at build time
OPTION_4_ID: 30a5167e-2646-4c1b-86a7-39ab8a80e9b0
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the listed options are valid connection methods. The three stated methods are running the LLM locally, making direct HTTP requests to the API endpoint, and using provider-supplied packages or libraries.
BLOOM_LEVEL: REMEMBER
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: How Applications Talk to LLMs
CONCEPT: Methods for connecting to an LLM
QUESTION_ID: 206feae5-a28a-4032-85ca-3bd7d43a0068
QUESTION_KEY: llm_py_003_match
BASE_QUESTION_KEYS: llm_py_003
QUESTION_TEXT: Match each LLM connection method with its defining characteristic.\n\n**Connection Method** | **Defining Characteristic**\nRunning the LLM locally | ?\nMaking direct HTTP requests | ?\nUsing provider-supplied libraries | ?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_llm_connection_methods
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ace77df0-8b26-4563-afe3-c0c56500873c
OPTION_1: Local → executes on your own machine; HTTP → sends requests to the API endpoint; Library → removes manual formatting and handles authentication
OPTION_2_ID: 04cb5a9d-17ca-4883-9291-4514c4266969
OPTION_2: Local → sends requests to the API endpoint; HTTP → removes manual formatting; Library → executes on your own machine
OPTION_3_ID: 811dd04b-e6d2-48a4-b08e-c75b83b2e93f
OPTION_3: Local → removes manual formatting; HTTP → executes on your own machine; Library → sends requests to the API endpoint
OPTION_4_ID: 782de915-7c1a-438a-b447-b11f6bb6519f
OPTION_4: Local → executes on your own machine; HTTP → removes manual formatting; Library → sends requests to the API endpoint
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Running locally means the model executes on your own machine; direct HTTP requests means sending requests to the LLM's API endpoint; provider-supplied libraries remove manual formatting steps and handle authentication internally. OPTION_4 incorrectly swaps the characteristics of the HTTP and library methods.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: Python Packages for LLMs
CONCEPT: Advantages of using provider-supplied libraries
QUESTION_ID: 1be52d04-c0ce-4ce7-a2bd-07bf4c290ab0
QUESTION_KEY: llm_py_004_v2
BASE_QUESTION_KEYS: llm_py_004
QUESTION_TEXT: What is the primary benefit of using a provider-supplied library instead of making direct HTTP requests to an LLM?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_library_advantages
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 574d2734-474b-4f9c-b4ed-a384537dc560
OPTION_1: It handles authentication and formatting so developers can focus on the application
OPTION_2_ID: cb9d1525-6bb0-4522-bc0c-f044640a7a5e
OPTION_2: It requires developers to write and manage raw HTTP headers manually
OPTION_3_ID: b7255951-c030-465f-b3b5-6e9faacbad05
OPTION_3: It trains a new model version each time a request is made
OPTION_4_ID: b6aae47c-a072-4506-8f7a-3c1e869fce6e
OPTION_4: It replaces the need for a prompt when calling the LLM
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Provider-supplied libraries handle authentication, request formatting, and error handling internally, which removes unnecessary manual steps and allows developers to focus on building the actual application rather than managing low-level request details.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: How Applications Talk to LLMs
CONCEPT: advantages_of_using_libraries
QUESTION_ID: 63b6957c-7289-4ea1-8b8c-91df19e9c954
QUESTION_KEY: llm_py_004_fill
BASE_QUESTION_KEYS: llm_py_004
QUESTION_TEXT: LLM provider libraries handle authentication and errors internally, and remove the need to manually format \_\_\_\_\_\_\_.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_library_advantages
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: dd320426-1537-44a1-8db5-d1779631eb19
OPTION_1: raw HTTP calls
OPTION_2_ID: b6617618-563f-4afb-b571-225268e634b2
OPTION_2: system prompts
OPTION_3_ID: ef007971-b7b5-4178-b532-3ee3fe5a4d7e
OPTION_3: model weights
OPTION_4_ID: a1226ef6-c12e-4a4a-a23d-57e4cdaec0f7
OPTION_4: user interface components
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The material explicitly states that provider libraries remove unnecessary manual steps like formatting raw HTTP calls, in addition to handling authentication and errors internally.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: Python Packages for LLMs
CONCEPT: Advantages of using provider-supplied libraries
QUESTION_ID: 2243b0a0-6fd6-430e-880e-782e193319f4
QUESTION_KEY: llm_py_004_tf_true
BASE_QUESTION_KEYS: llm_py_004
QUESTION_TEXT: A developer switching from direct HTTP requests to a provider-supplied library would no longer need to manually write authentication logic for each API call.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_library_advantages
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 59a48532-8b6e-4253-8707-5825032324ba
OPTION_1: True
OPTION_2_ID: 8e060a0b-f27d-4bcf-938e-ca630e812600
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. Provider-supplied libraries handle authentication internally, which means developers no longer need to write authentication logic manually for each API call. This is one of the explicitly stated advantages of using libraries over direct HTTP requests.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: Python Packages for LLMs
CONCEPT: Advantages of using provider-supplied libraries
QUESTION_ID: 76c3ed1b-dd39-474a-81dc-cbd03928aa29
QUESTION_KEY: llm_py_004_tf_false
BASE_QUESTION_KEYS: llm_py_004
QUESTION_TEXT: A team that adopts a provider-supplied library will still need to manually construct and format every HTTP request before it is sent to the LLM.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_library_advantages
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bcfc6aa7-718b-41f3-b1d4-5692ba96fb5f
OPTION_1: True
OPTION_2_ID: 022f71a8-e062-4763-8ce6-d8f0926bf2bf
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. One of the key advantages of provider-supplied libraries is that they remove the need to manually format raw HTTP calls. The library handles that step internally, freeing the team to focus on building the application.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: How Applications Talk to LLMs
CONCEPT: advantages_of_using_libraries
QUESTION_ID: 51fadb64-c55a-47ff-8848-e88ff9d8e7d2
QUESTION_KEY: llm_py_004_sb_two
BASE_QUESTION_KEYS: llm_py_004
QUESTION_TEXT: Statement I: LLM provider libraries handle authentication and errors internally without requiring manual intervention.\n\nStatement II: LLM provider libraries eliminate the need for developers to write any prompts for the LLM.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_library_advantages
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 79bfddd5-4c06-49d2-8ed0-2f2a9304daab
OPTION_1: Only Statement I
OPTION_2_ID: 49cd45c7-db35-4778-b98f-edecda5973d7
OPTION_2: Only Statement II
OPTION_3_ID: 3046ded2-9605-4a07-8fb5-698dbf9f9c10
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 22555f19-e349-4626-a8d4-dab232000651
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I is true — libraries handle authentication and errors internally. Statement II is false — libraries do not eliminate the need for prompts; prompts (instructions) remain one of the three essential components developers must provide.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: How Applications Talk to LLMs
CONCEPT: advantages_of_using_libraries
QUESTION_ID: 76f3f756-2114-4791-b577-36ba193c0aa8
QUESTION_KEY: llm_py_004_multi
BASE_QUESTION_KEYS: llm_py_004
QUESTION_TEXT: Which of the following are stated advantages of using LLM provider libraries?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_library_advantages
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b795161c-00a4-4d84-87ca-ab88ae856803
OPTION_1: They remove the need to manually format raw HTTP calls
OPTION_2_ID: 9074ff85-9085-4d7d-8de2-80824608fe8b
OPTION_2: They handle authentication and errors internally
OPTION_3_ID: 15e71b0e-3144-459e-aff8-3d4a036c7490
OPTION_3: They automatically select the best LLM model for each task
OPTION_4_ID: c7792c0f-1fb5-42a1-aafb-802361246b81
OPTION_4: They allow developers to focus on building the actual application
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are correct. The material lists three advantages of provider libraries: removing manual HTTP formatting steps, handling authentication and errors internally, and allowing developers to focus on building the application. OPTION_3 is not mentioned — libraries do not automatically select models.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: Python Packages for LLMs
CONCEPT: Advantages of using provider-supplied libraries
QUESTION_ID: 29e2e944-67f7-454e-912f-02abaaa4abb6
QUESTION_KEY: llm_py_004_all
BASE_QUESTION_KEYS: llm_py_004
QUESTION_TEXT: A developer is justifying the use of a provider-supplied library to their team. Which of the following points accurately support that choice?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_library_advantages
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0ef624fe-30d1-48bb-8652-52920a28b16c
OPTION_1: The library removes manual steps like formatting raw HTTP calls
OPTION_2_ID: f6e8f2ef-5df4-4ef8-8282-a36326aa4396
OPTION_2: The library handles authentication and errors without extra code
OPTION_3_ID: 8a8d632a-2272-487f-b40f-a9d281bd4287
OPTION_3: The library lets the team focus on building the actual application
OPTION_4_ID: 05da1e9d-6dad-4f0a-acee-ef2f69185807
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. All three points are explicitly stated advantages of using provider-supplied libraries. Together they form a complete justification: the library reduces boilerplate, manages authentication and errors, and keeps the team focused on application development.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: Python Packages for LLMs
CONCEPT: Advantages of using provider-supplied libraries
QUESTION_ID: 38d50ea0-32c7-4d0f-9500-1f941f0db28c
QUESTION_KEY: llm_py_004_none
BASE_QUESTION_KEYS: llm_py_004
QUESTION_TEXT: A colleague lists possible benefits of provider-supplied libraries. Which of the following is a stated advantage of provider-supplied libraries in the material?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_library_advantages
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: dd9907d6-2b05-47fd-9388-db4649c800d0
OPTION_1: They automatically generate optimised prompts for the developer
OPTION_2_ID: 0c5acb1d-b316-4f54-99d8-78bfaf3935b0
OPTION_2: They reduce the token cost of each API call to the LLM
OPTION_3_ID: 739baa10-eba3-43e5-9a33-c4700df54f1b
OPTION_3: They allow the LLM to run faster by offloading computation to the cloud
OPTION_4_ID: f87705f4-f98d-4024-ad83-9866302aff93
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct. None of the three listed claims are stated advantages of provider-supplied libraries. The material states that libraries remove manual HTTP formatting, handle authentication and errors, and let developers focus on building — not prompt generation, cost reduction, or computation offloading.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: Python Packages for LLMs
CONCEPT: Popular Python packages for LLMs
QUESTION_ID: efd0a364-1d1b-4f62-9b3a-314254449abd
QUESTION_KEY: llm_py_004_match
BASE_QUESTION_KEYS: llm_py_004
QUESTION_TEXT: A developer is setting up a new project and must install the correct package for each AI provider. Match each provider with its corresponding Python package.\n\n**AI Provider** | **Python Package**\nGoogle Gemini models | ?\nOpenAI GPT models | ?\nAnthropic Claude models | ?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_library_advantages
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ad226bb1-e6e3-48e5-81c2-c0966664f256
OPTION_1: Gemini → google-genai; GPT → openai; Claude → anthropic
OPTION_2_ID: 17032a22-65d1-44d4-be06-aaa5b5014f93
OPTION_2: Gemini → anthropic; GPT → google-genai; Claude → openai
OPTION_3_ID: 883a55b3-6ef3-4e08-a945-232dca2fc42f
OPTION_3: Gemini → openai; GPT → anthropic; Claude → google-genai
OPTION_4_ID: 0428bfde-c63a-4514-abfa-50d8df85efe4
OPTION_4: Gemini → google-genai; GPT → anthropic; Claude → openai
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The material lists google-genai for Google's Gemini models, openai for OpenAI's GPT models, and anthropic for Anthropic's Claude models. Knowing which package to install for a given provider is a practical prerequisite for starting any LLM project with these tools.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: The Three Essential Components
CONCEPT: three_essential_components
QUESTION_ID: 0ef57c9d-1ceb-4bf2-a2ea-652c33e1719c
QUESTION_KEY: llm_py_005_v2
BASE_QUESTION_KEYS: llm_py_005
QUESTION_TEXT: Which component of an LLM application is responsible for understanding and generating text?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: three_essential_components
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d8543ac3-a735-4590-b32d-fd5779c020a2
OPTION_1: The Prompt, which carries the instructions for the task
OPTION_2_ID: 5c0aa175-a514-4811-a2a0-210cd8dddd53
OPTION_2: The API, which connects the application to the model
OPTION_3_ID: adcfa77e-bffc-46ef-aa2e-80400f4dc885
OPTION_3: The LLM, which is the AI model that processes language
OPTION_4_ID: 77026bd8-d0cb-4b19-b5b2-43613017f107
OPTION_4: The SDK, which handles authentication and formatting
CORRECT_OPTION: OPTION_3
EXPLANATION: The LLM is called "The Brain" — it is the AI model responsible for understanding and generating text. The API is the connector, and the prompt carries the instructions.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: The Three Essential Components
CONCEPT: Role of each component in an LLM application
QUESTION_ID: 17140842-ba68-43da-8107-ea0f7c3f6295
QUESTION_KEY: llm_py_005_fill
BASE_QUESTION_KEYS: llm_py_005
QUESTION_TEXT: In an LLM application, the component responsible for telling the AI model what task to perform is called the \_\_\_\_\_\_\_.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: three_essential_components
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: be2e50d1-b225-4a7f-8ae2-a687c95e67f4
OPTION_1: Prompt
OPTION_2_ID: 87775e42-5c20-4832-a2f5-b5f564740614
OPTION_2: API
OPTION_3_ID: a0952a8d-e6d1-4622-9703-e73062648e79
OPTION_3: SDK
OPTION_4_ID: a32ff104-cea5-4d47-9e29-39a2e789c35d
OPTION_4: Connector
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The Prompt — described as "Your Instructions" — is the component that provides the LLM with instructions to perform a specific task. The API is the connector between the application and the LLM, not the instruction-giver.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: The Three Essential Components
CONCEPT: Role of each component in an LLM application
QUESTION_ID: 98175b6e-6ed9-4dfb-9b84-2a648e706172
QUESTION_KEY: llm_py_005_tf_true
BASE_QUESTION_KEYS: llm_py_005
QUESTION_TEXT: If a developer removes the Prompt from an LLM application, the LLM would have no instructions specifying what task to perform.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: three_essential_components
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2d9f58a9-822a-4d05-92aa-5d357c67b62c
OPTION_1: True
OPTION_2_ID: 3e1b97e4-f4bd-4f10-ac2d-4199c853d675
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. The Prompt is defined as the component that provides instructions for the LLM to perform a specific task. Without it, the LLM receives no task-specific guidance, making the Prompt an essential component of any LLM application.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: The Three Essential Components
CONCEPT: three_essential_components
QUESTION_ID: 49c1b14b-f44c-44b2-9254-e3d70aa9b0d2
QUESTION_KEY: llm_py_005_tf_false
BASE_QUESTION_KEYS: llm_py_005
QUESTION_TEXT: In the three essential components of an LLM application, the API is responsible for generating and returning text output to the user.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: three_essential_components
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a0403cac-2340-4eb8-8f9d-8398d563a31f
OPTION_1: True
OPTION_2_ID: b3a283f8-f96a-4a38-adae-caec2f87633f
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. Generating text is the role of the LLM (the Brain), not the API. The API serves as the Connector — the link between the application and the LLM.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: The Three Essential Components
CONCEPT: three_essential_components
QUESTION_ID: 46baee4d-9f85-47a1-ae7b-b1ca0198fdb5
QUESTION_KEY: llm_py_005_sb_two
BASE_QUESTION_KEYS: llm_py_005
QUESTION_TEXT: Statement I: The LLM is the component that understands and generates text in an LLM application.\n\nStatement II: The Prompt acts as the link between the application and the LLM.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: three_essential_components
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5aefa014-7909-469a-8ee3-e3349734be8c
OPTION_1: Only Statement I
OPTION_2_ID: eb40da9e-01f2-4479-a1d4-4f2cdaa755aa
OPTION_2: Only Statement II
OPTION_3_ID: a5e36e36-f830-4758-90ed-c8032dadbaa3
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 0eacbc1f-da29-4ef8-8ef3-b4759dd714f2
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct — the LLM is "The Brain" that understands and generates text. Statement II is false; it is the API (the Connector) that acts as the link, not the Prompt. The Prompt provides instructions.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: The Three Essential Components
CONCEPT: Role of each component in an LLM application
QUESTION_ID: 8a66a6a8-2e31-42a2-86c8-5a6019b29a81
QUESTION_KEY: llm_py_005_multi
BASE_QUESTION_KEYS: llm_py_005
QUESTION_TEXT: A developer is auditing an LLM application to confirm all essential components are present. Which of the following components must be included? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: three_essential_components
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e8750adb-3394-42df-96f3-6962f1dc40df
OPTION_1: The LLM, which understands and generates text
OPTION_2_ID: dbd94706-4f00-4e94-a39e-a27cfb05c584
OPTION_2: The API, which connects the application to the LLM
OPTION_3_ID: a5cbcaee-2d12-4999-8fc6-d6916706d8e3
OPTION_3: A database, which stores user conversation history
OPTION_4_ID: d0427916-8c08-4129-a4f1-2ff7878a8bd5
OPTION_4: The Prompt, which provides task instructions to the LLM
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are correct. The three essential components are the LLM (the Brain), the API (the Connector), and the Prompt (the Instructions). A database for storing conversation history is not listed as one of the three essential components.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: The Three Essential Components
CONCEPT: Role of each component in an LLM application
QUESTION_ID: bcfddfd9-6f80-42b3-87db-7adea15707ad
QUESTION_KEY: llm_py_005_all
BASE_QUESTION_KEYS: llm_py_005
QUESTION_TEXT: A student is verifying their understanding of the three essential components. Which of the following role descriptions are accurate?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: three_essential_components
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 099188e2-a163-41c8-980e-567839314745
OPTION_1: The LLM is the AI model that understands and generates text
OPTION_2_ID: e835b38a-3b37-43db-b352-d17f4672d932
OPTION_2: The API is the link that connects the application to the LLM
OPTION_3_ID: 4bb44167-6f54-41a7-98fd-7eaf72a65722
OPTION_3: The Prompt provides task-specific instructions to the LLM
OPTION_4_ID: bd25dc04-1702-4c35-bc8d-d521734ca91c
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. Each option independently and accurately describes a distinct component: the LLM processes and generates text, the API connects the application to the LLM, and the Prompt instructs the LLM on what task to perform. All three descriptions are explicitly supported by the material.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: The Three Essential Components
CONCEPT: Role of each component in an LLM application
QUESTION_ID: 9d038d98-5ec0-4ba5-9f1c-f75304b7ac40
QUESTION_KEY: llm_py_005_none
BASE_QUESTION_KEYS: llm_py_005
QUESTION_TEXT: Which of the following accurately describes the role of the API in an LLM application?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: three_essential_components
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 17fffd00-f11b-4ff9-85dd-408794362de3
OPTION_1: The API is the AI model that understands and generates text
OPTION_2_ID: 7d3a343f-5550-4944-b08f-53075f6a9620
OPTION_2: The API provides task-specific instructions to the LLM
OPTION_3_ID: d41f2dc7-8a96-460b-b5b3-2d52829ecf7f
OPTION_3: The API trains the LLM on new data before each request
OPTION_4_ID: dedb76d1-fab8-4c1b-9db7-eb206d78adfc
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct. The API is the Connector — the link between the application and the LLM. OPTION_1 describes the LLM's role, OPTION_2 describes the Prompt's role, and OPTION_3 describes a process not attributed to any of the three components.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building LLM Applications using Python
SUB_TOPIC: The Three Essential Components
CONCEPT: Role of each component in an LLM application
QUESTION_ID: 646e4714-b620-4bde-b70c-d3d350aa3c4a
QUESTION_KEY: llm_py_005_match
BASE_QUESTION_KEYS: llm_py_005
QUESTION_TEXT: A new developer is learning the architecture of an LLM application. Match each component with its correct role.\n\n**Component** | **Role**\nLLM | ?\nAPI | ?\nPrompt | ?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: three_essential_components
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b190d5ce-401f-4772-ab49-61e005aa3af4
OPTION_1: LLM → understands and generates text; API → links the application to the LLM; Prompt → provides task instructions to the LLM
OPTION_2_ID: 55a7982e-3f39-43ae-94a1-55ea274d7867
OPTION_2: LLM → links the application to the LLM; API → provides task instructions; Prompt → understands and generates text
OPTION_3_ID: fe918109-b72f-4dc1-8a7f-3e2ade072603
OPTION_3: LLM → provides task instructions; API → understands and generates text; Prompt → links the application to the LLM
OPTION_4_ID: f7b8737b-22ae-4446-b062-e2c7ce08d16a
OPTION_4: LLM → understands and generates text; API → provides task instructions; Prompt → links the application to the LLM
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The LLM (the Brain) understands and generates text; the API (the Connector) links the application to the LLM; and the Prompt (the Instructions) provides task-specific instructions to the LLM. OPTION_4 incorrectly swaps the roles of the API and the Prompt.
BLOOM_LEVEL: UNDERSTAND
-END-
