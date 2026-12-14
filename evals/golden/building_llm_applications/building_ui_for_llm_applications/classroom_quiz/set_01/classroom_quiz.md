TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Traditional Web Development Requirements
CONCEPT: traditional_web_dev_requirements
QUESTION_ID: 9258a944-78ca-4cfd-bfb1-2948d3295cc2
QUESTION_KEY: trad_web_dev_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which combination of technologies does traditional web application development require?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: traditional_web_dev_requirements
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 508495ff-0152-4c11-85be-99fbce47fb55
OPTION_1: HTML/CSS for structure, Python for interactivity, and cloud storage for hosting
OPTION_2_ID: 8aec0b9f-9506-4688-9239-9235be7e7f41
OPTION_2: JavaScript for styling, HTML for interactivity, and a Python backend for server management
OPTION_3_ID: b149c853-1ad2-43bd-b251-4463c456535d
OPTION_3: HTML/CSS for the interface, JavaScript for interactivity, and server setup and management
OPTION_4_ID: 446cbb64-2f85-4ed8-aab9-929f8e2c74fd
OPTION_4: HTML/CSS for the interface, SQL for interactivity, and containerisation for deployment
CORRECT_OPTION: OPTION_3
EXPLANATION: Traditional web application development requires HTML/CSS for the interface, JavaScript for interactivity, and setting up and managing servers, along with understanding web development frameworks.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: UI-Building Approaches
CONCEPT: ui_building_approaches
QUESTION_ID: 91c2270e-d586-490f-a3a3-c34f06ea58cd
QUESTION_KEY: ui_building_approaches_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: How do UI-building frameworks like `Gradio` and `Streamlit` differ from full-code options such as HTML/CSS/JS frameworks?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: compare_ui_building_approaches
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d793de49-ff14-40d7-8d96-3c5fe0d579f0
OPTION_1: Full-code options auto-generate the interface, while UI frameworks require manual HTML setup
OPTION_2_ID: 3a211ca1-c4f0-4d49-8ea9-33d1c0100eb7
OPTION_2: UI frameworks let you focus on Python while handling the interface automatically, unlike full-code options
OPTION_3_ID: 08a773b9-1efd-4121-8658-46695329450d
OPTION_3: UI frameworks are limited to static pages, while full-code options support dynamic interactivity
OPTION_4_ID: a2348a1e-3e94-4bce-8e46-7d99181b28bb
OPTION_4: Full-code options manage hosting automatically, while UI frameworks require server configuration
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 is correct because UI-building frameworks like Gradio and Streamlit are designed for AI/ML projects, allowing developers to focus on Python code while the framework automatically handles the interface — unlike HTML/CSS/JS approaches, where the interface must be built manually.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Introduction to Gradio
CONCEPT: gradio_library_purpose
QUESTION_ID: 43c5851b-62ab-49cb-9b29-5493638db400
QUESTION_KEY: gradio_purpose_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What is the primary purpose of the `Gradio` Python library?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_gradio_primary_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2c416c68-917b-4410-b303-923be3901c38
OPTION_1: Managing server infrastructure and database connections for AI apps
OPTION_2_ID: 5a701830-10ec-400c-b3c0-8a03b3b80f4f
OPTION_2: Translating Python functions into optimised machine learning models
OPTION_3_ID: 2835cd33-9a1b-4dbb-ac15-d4953b9555f8
OPTION_3: Converting Python code into a shareable web app without traditional web development
OPTION_4_ID: e22d8914-c9bb-4c1b-91cc-a9f0a5a97f08
OPTION_4: Providing a full-stack web development framework built on JavaScript
CORRECT_OPTION: OPTION_3
EXPLANATION: Option 3 is correct because Gradio is an open-source Python library that simplifies turning Python code into a shareable web application, enabling interactive AI demos without requiring traditional web development technologies like HTML, CSS, or JavaScript.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Introduction to Gradio
CONCEPT: gradio_input_output_types
QUESTION_ID: 5eca8fb0-4703-4e68-b16e-5b3d14fedadf
QUESTION_KEY: gradio_io_types_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A developer wants to build a `Gradio` app that accepts user text and returns a generated image. Which statement best explains why `Gradio` is suited for this use case?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_gradio_io_capabilities
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3b82955c-de10-45d6-8da6-415fbbad46f7
OPTION_1: Gradio supports only text inputs and outputs, making it ideal for text-based tasks
OPTION_2_ID: 8644a88a-41d6-4303-bf6c-03a701766969
OPTION_2: Gradio requires JavaScript to handle image outputs alongside text inputs
OPTION_3_ID: e08e669a-42bb-4220-9b39-7978883840b5
OPTION_3: Gradio natively supports both text-based inputs and image-based outputs in one interface
OPTION_4_ID: cf17862a-787b-444a-a913-0edf6837f54a
OPTION_4: Gradio converts image outputs into JSON responses for display in the browser
CORRECT_OPTION: OPTION_3
EXPLANATION: Option 3 is correct because Gradio natively supports multiple input types including text boxes and multiple output types including images, making it well-suited for an application that takes text input and returns a generated image — all without requiring additional web development work.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Understanding the Gradio Workflow
CONCEPT: gradio_workflow_steps
QUESTION_ID: faf8c294-bcac-4a9b-8835-1506f3f4428e
QUESTION_KEY: gradio_workflow_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What happens between the moment a user submits input in a Gradio interface and the moment a result appears on screen?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: gradio_workflow_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 023cfb65-da2b-40ff-9214-43480462be4b
OPTION_1: Gradio converts the input to HTML, sends it to a remote server, and renders the server's HTTP response
OPTION_2_ID: 7a89539a-070c-48da-840a-7c30632c3dd4
OPTION_2: Gradio takes the user's input from the UI, passes it to the Python function, and displays the function's result in a user-friendly format
OPTION_3_ID: b244970e-d09c-47a1-8c31-491c92b518e2
OPTION_3: Gradio stores the input in a database, triggers a JavaScript event, and retrieves the output via an API call
OPTION_4_ID: 3c5a285c-19e4-4866-900d-9102666c6916
OPTION_4: Gradio validates the input against a schema, compiles the Python function, and streams logs back to the interface
CORRECT_OPTION: OPTION_2
EXPLANATION: Gradio's workflow takes what the user types or selects from the UI, passes that input to the Python function, and then displays the result from the Python function in a user-friendly format, managing data flow between the UI and the function in real-time.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Traditional Web Development Requirements
CONCEPT: traditional_web_dev_requirements
QUESTION_ID: ecd3a7b6-78c7-4da7-94b6-3375646bb65f
QUESTION_KEY: trad_web_dev_001_v2
BASE_QUESTION_KEYS: trad_web_dev_001
QUESTION_TEXT: What role does JavaScript play in traditional web application development?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: traditional_web_dev_requirements
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ea329994-3609-484d-860a-3cee32e95638
OPTION_1: It handles interactivity in the web application
OPTION_2_ID: 2626ae8e-51cd-4ac5-8817-0ea98c4af202
OPTION_2: It manages server setup and hosting configuration
OPTION_3_ID: f66c219a-bc01-4148-9971-c0ebbe1585a7
OPTION_3: It defines the visual structure and styling of the interface
OPTION_4_ID: 386331ea-3115-4b03-a632-642dd3d4fff5
OPTION_4: It provides the backend logic for data processing
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. In traditional web development, JavaScript is responsible for interactivity, while HTML/CSS handles the interface structure and styling, and separate server setup handles hosting.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Traditional Web Development
CONCEPT: Traditional web development requirements
QUESTION_ID: 0765fe88-4eba-4d86-9549-b75cda36b696
QUESTION_KEY: trad_web_dev_001_fill
BASE_QUESTION_KEYS: trad_web_dev_001
QUESTION_TEXT: In traditional web application development, \_\_\_\_\_\_\_ handles the visual structure and styling of the interface, while JavaScript is responsible for interactivity.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: traditional_web_dev_requirements
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 38a6ded1-d7c8-4b6c-b66d-2ea73b1f5837
OPTION_1: HTML/CSS
OPTION_2_ID: 84a93b4a-0731-4321-bb6c-5473ffc3ab70
OPTION_2: Python
OPTION_3_ID: 3eaf05b9-0ffd-4640-9573-349189759073
OPTION_3: SQL
OPTION_4_ID: 3ae72f3d-eb6a-46f2-a619-8ece9e1e1c53
OPTION_4: A server-side framework
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. HTML/CSS defines the visual structure and styling of the interface in traditional web development, while JavaScript handles interactivity and servers must be set up and managed separately.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Traditional Web Development
CONCEPT: Traditional web development requirements
QUESTION_ID: 882d0a00-ddc9-438e-845e-8d6110bb25e9
QUESTION_KEY: trad_web_dev_001_tf_true
BASE_QUESTION_KEYS: trad_web_dev_001
QUESTION_TEXT: A developer building a traditional web application would need to write HTML/CSS, handle JavaScript interactivity, and manage server infrastructure — whereas a developer using Gradio can skip all three of those steps.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: traditional_web_dev_requirements
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 89898ce7-72b2-421a-9d54-268f14802935
OPTION_1: True
OPTION_2_ID: 1c5c7379-2732-4abf-8000-cec8b8973568
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. Traditional web development requires HTML/CSS for the interface, JavaScript for interactivity, and manual server setup. Gradio eliminates all three of these requirements by automatically generating the interface and providing built-in sharing, allowing developers to focus solely on their Python code.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Traditional Web Development
CONCEPT: Traditional web development requirements
QUESTION_ID: 787cfbd1-7bf6-4e1e-9030-3a5476179680
QUESTION_KEY: trad_web_dev_001_tf_false
BASE_QUESTION_KEYS: trad_web_dev_001
QUESTION_TEXT: A developer who wants to avoid writing HTML/CSS and managing servers would be better served by traditional web development than by a tool like Gradio.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: traditional_web_dev_requirements
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b8dc4973-c464-4471-9bf2-c3e1a0109564
OPTION_1: True
OPTION_2_ID: 90720bc6-03d1-4a78-a831-fe81beacfd69
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. Traditional web development requires HTML/CSS for the interface and manual server management. A developer who wants to avoid those tasks should use a tool like Gradio, which automatically generates the interface and provides built-in sharing without requiring HTML/CSS or server setup.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Traditional Web Development Requirements
CONCEPT: traditional_web_dev_requirements
QUESTION_ID: f9ff5354-46ef-46c3-807b-9f1082a3e16c
QUESTION_KEY: trad_web_dev_001_sb_two
BASE_QUESTION_KEYS: trad_web_dev_001
QUESTION_TEXT: Statement I: Traditional web development requires HTML/CSS for the interface and JavaScript for interactivity.\nStatement II: Traditional web development does not require any server setup or management.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: traditional_web_dev_requirements
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5aa6125f-12fc-4c2d-a58c-d3504a364842
OPTION_1: Only Statement I
OPTION_2_ID: 67f668c0-5414-4a96-841e-7e8e88aeacfb
OPTION_2: Only Statement II
OPTION_3_ID: 85040ce4-2124-4a38-ae6f-168b47b7ac4b
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: bc96c6d9-5796-421d-84c0-d883fb96b859
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I is true — traditional web development uses HTML/CSS for the interface and JavaScript for interactivity. Statement II is false — traditional web development does require setting up and managing servers.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Traditional Web Development
CONCEPT: Traditional web development requirements
QUESTION_ID: bf2a5d83-683f-4980-80f2-52a609d7b3ff
QUESTION_KEY: trad_web_dev_001_multi
BASE_QUESTION_KEYS: trad_web_dev_001
QUESTION_TEXT: A team is building a web application the traditional way, without any AI/ML tools. Which of the following tasks would they need to handle themselves?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: traditional_web_dev_requirements
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f4d70bb2-4917-4429-bc87-b0b04d69f890
OPTION_1: Writing HTML/CSS to define the visual interface
OPTION_2_ID: 7dbd50d9-076e-4fb5-a921-b194c99c900a
OPTION_2: Writing JavaScript to add interactivity to the app
OPTION_3_ID: b5ae050b-4fd0-4cd2-9a16-5d615819a650
OPTION_3: Setting up and managing the servers for hosting
OPTION_4_ID: 3b4d0a30-5219-4ae3-97c1-f01154457dac
OPTION_4: Writing Python functions to handle business logic
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are correct. Traditional web development requires HTML/CSS for the interface, JavaScript for interactivity, and manual server setup and management. Writing Python functions for business logic is not listed as a traditional web development requirement in the material — it is associated with the Python-focused AI/ML approach using tools like Gradio.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Traditional Web Development Requirements
CONCEPT: traditional_web_dev_requirements
QUESTION_ID: f03d3e4c-8b43-4bd6-9314-933b2c2703c2
QUESTION_KEY: trad_web_dev_001_all
BASE_QUESTION_KEYS: trad_web_dev_001
QUESTION_TEXT: Which of the following are components required in traditional web application development?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: traditional_web_dev_requirements
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 777cd660-f61c-45cf-bf1f-6ca0f1a2a7d5
OPTION_1: HTML/CSS for building the visual interface
OPTION_2_ID: b841062d-6451-4677-a5d3-27be532d1b59
OPTION_2: JavaScript for adding interactivity to the app
OPTION_3_ID: f8602995-18cb-4889-a0a7-3089c3ed9ca1
OPTION_3: Setting up and managing servers for hosting
OPTION_4_ID: f4bd6dda-5a62-4021-af95-2f92a95385a6
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. Traditional web application development requires HTML/CSS for the interface, JavaScript for interactivity, and setting up and managing servers — all three are explicitly listed as requirements.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Traditional Web Development
CONCEPT: Traditional web development requirements
QUESTION_ID: eb29242f-a735-4289-a890-b29b55f1934d
QUESTION_KEY: trad_web_dev_001_none
BASE_QUESTION_KEYS: trad_web_dev_001
QUESTION_TEXT: A developer is building a web application using only traditional methods. Which of the following correctly describes one of their responsibilities?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: traditional_web_dev_requirements
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 501c04f2-b48b-4f11-83bc-38902861b166
OPTION_1: Using a Python library to auto-generate the visual interface
OPTION_2_ID: d0899980-b4f3-4d9d-b3f6-182e3e6c786d
OPTION_2: Relying on built-in sharing tools to publish the app instantly
OPTION_3_ID: a878ddc7-749b-48a8-affe-df723d06333b
OPTION_3: Using a no-code builder to handle server configuration
OPTION_4_ID: 185667bf-9c38-4714-801e-40b47f529170
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct. None of the other options describe traditional web development responsibilities. Auto-generating interfaces via Python libraries, built-in sharing tools, and no-code server configuration are all features of modern AI/ML-focused tools like Gradio — not traditional web development, which requires manual HTML/CSS, JavaScript, and server setup.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Traditional Web Development
CONCEPT: Traditional web development requirements
QUESTION_ID: 07e47aa1-a1f0-470e-bf18-96ce1ff3b2a6
QUESTION_KEY: trad_web_dev_001_match
BASE_QUESTION_KEYS: trad_web_dev_001
QUESTION_TEXT: Match each traditional web development component in **Column A** with its correct role in **Column B**.
**Column A**
A. HTML/CSS
B. JavaScript
C. Server setup
**Column B**
P. Enables user interaction and dynamic behaviour in the application
Q. Hosts the application and makes it accessible over the internet
R. Defines the visual layout and styling of the application
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: traditional_web_dev_requirements
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f38ce744-8dee-4e33-a4d9-69aff2f5cc16
OPTION_1: A → R, B → P, C → Q
OPTION_2_ID: 30ddaef7-e4cc-434b-9bbe-0788d2e55aa6
OPTION_2: A → P, B → R, C → Q
OPTION_3_ID: 97b980c6-aa42-4bba-bed6-6f4378234adf
OPTION_3: A → R, B → Q, C → P
OPTION_4_ID: 6478ef2e-3d8d-4903-a99a-f83716844efe
OPTION_4: A → Q, B → P, C → R
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. HTML/CSS defines the visual layout and styling of the application (R), JavaScript enables user interaction and dynamic behaviour (P), and server setup hosts the application and makes it accessible over the internet (Q).
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Introduction to Gradio
CONCEPT: gradio_library_purpose
QUESTION_ID: 5d50283b-c78e-4ce6-a61a-1875c1ac94a5
QUESTION_KEY: gradio_purpose_001_v2
BASE_QUESTION_KEYS: gradio_purpose_001
QUESTION_TEXT: Which statement best describes what Gradio enables a Python developer to do?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_gradio_primary_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b0c115dc-20d8-4c69-9acb-1cf6c577e6e2
OPTION_1: Build and deploy interactive AI demos without writing HTML, CSS, or JavaScript
OPTION_2_ID: 9a71316e-1224-4b85-befe-4328d41f4779
OPTION_2: Optimise Python functions to run faster on cloud-based GPU servers
OPTION_3_ID: 5bd61f15-deb4-4ce8-9377-cdbc69ba64a5
OPTION_3: Connect Python scripts directly to relational databases and REST APIs
OPTION_4_ID: dd179d4e-0319-436a-af8e-9c7dba812ae0
OPTION_4: Convert Python notebooks into standalone desktop executable applications
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because Gradio is an open-source Python library that lets developers create interactive AI demos — such as chatbots or image generators — and share them as web applications without needing traditional web development technologies like HTML, CSS, or JavaScript.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Introduction to Gradio
CONCEPT: gradio_library_purpose
QUESTION_ID: 0ac2dbfc-3f2d-4490-ab5c-4ecdd9a131e9
QUESTION_KEY: gradio_purpose_001_fill
BASE_QUESTION_KEYS: gradio_purpose_001
QUESTION_TEXT: Gradio is an open-source Python library that simplifies turning Python code into a \_\_\_\_\_\_\_ without requiring traditional web development technologies.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_gradio_primary_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c4c0f226-d5b4-43de-938a-abab4a284464
OPTION_1: shareable web application
OPTION_2_ID: 1d39c52f-03dd-46b8-b05b-4f0c435e8d57
OPTION_2: compiled machine learning model
OPTION_3_ID: 9ce8e9ec-17dd-4e5d-93ef-ce4bd13a0209
OPTION_3: server-side database interface
OPTION_4_ID: 372f42b7-748c-40af-bb81-4830992d017e
OPTION_4: JavaScript-based front-end framework
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because Gradio's defined purpose is to simplify the process of turning Python code into a shareable web application, enabling interactive AI demos without HTML, CSS, or JavaScript.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Introduction to Gradio
CONCEPT: gradio_library_purpose
QUESTION_ID: 06cfa032-86e7-4491-8e75-5127c694b5f7
QUESTION_KEY: gradio_purpose_001_tf_true
BASE_QUESTION_KEYS: gradio_purpose_001
QUESTION_TEXT: Gradio can automatically generate a web interface for a Python function without the developer writing any HTML or CSS.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_gradio_primary_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b4de1d88-5f12-4970-a9d3-89ba8eddb7d9
OPTION_1: True
OPTION_2_ID: da82e4a3-cf49-4bf7-b1d7-d02b0f090ebe
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 (True) is correct because Gradio provides automatic web interface generation, meaning no HTML or CSS is needed — Gradio handles the interface creation entirely from Python code.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Introduction to Gradio
CONCEPT: gradio_library_purpose
QUESTION_ID: 7c4efbfd-3186-4d17-b9ea-0758c7e089bb
QUESTION_KEY: gradio_purpose_001_tf_false
BASE_QUESTION_KEYS: gradio_purpose_001
QUESTION_TEXT: Gradio requires developers to write JavaScript to handle interactivity when building a web interface for a Python-based AI application.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_gradio_primary_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bac928b8-af27-474c-a9f5-3844dc38a756
OPTION_1: True
OPTION_2_ID: a74e28c2-64c5-4df8-8890-08fea7c7e898
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 (False) is correct because Gradio explicitly removes the need for JavaScript — it automatically handles the interface and interactivity so developers can focus solely on their Python code.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Introduction to Gradio
CONCEPT: gradio_library_purpose
QUESTION_ID: 6ebb2078-b186-45c7-9651-37f4456ff990
QUESTION_KEY: gradio_purpose_001_sb_two
BASE_QUESTION_KEYS: gradio_purpose_001
QUESTION_TEXT: Statement I: Gradio manages data flow between the UI and the Python function and displays results in real-time.\n\nStatement II: Gradio requires a separately configured web server to host and share the application publicly.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_gradio_primary_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e9ae9122-24c1-4eba-972f-c4ce6315a2a9
OPTION_1: Only Statement I
OPTION_2_ID: 8d0aa983-d739-4f03-b09b-dfdca336f8da
OPTION_2: Only Statement II
OPTION_3_ID: edad989a-bad3-4654-aa0a-cada74f49f00
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: c393ca02-9cd7-4467-93b4-cea9933460fe
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because Statement I accurately reflects that Gradio manages data flow between the UI and Python function and displays results in real-time. Statement II is false because Gradio has built-in sharing that creates temporary public links instantly, eliminating the need for a separately configured web server.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Introduction to Gradio
CONCEPT: gradio_library_purpose
QUESTION_ID: d5e87a53-27e0-40bf-a39d-976985b3d923
QUESTION_KEY: gradio_purpose_001_multi
BASE_QUESTION_KEYS: gradio_purpose_001
QUESTION_TEXT: Which of the following are capabilities that Gradio provides out of the box?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_gradio_primary_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ecc423bf-b917-471b-9eb2-a0d476a49421
OPTION_1: Automatic web interface generation without writing HTML or CSS
OPTION_2_ID: 3e60b6b2-e3ad-43c9-8552-90d34cc88424
OPTION_2: Built-in sharing via temporary public links created instantly
OPTION_3_ID: cc5026fa-146f-4a30-8244-e5666b638616
OPTION_3: Compilation of Python code into optimised binary executables
OPTION_4_ID: 4c86614c-64cb-49ae-96dd-6158484b36d2
OPTION_4: Support for multiple input types such as text boxes, sliders, and dropdowns
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: Options 1, 2, and 4 are correct. Gradio provides automatic web interface generation (no HTML/CSS needed), built-in sharing with temporary public links, and a range of input types including text boxes, sliders, and dropdowns. Option 3 is incorrect — Gradio does not compile Python code into binary executables.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Introduction to Gradio
CONCEPT: gradio_library_purpose
QUESTION_ID: 9ff9d87f-5107-4dc9-8a4e-5a2940dccc1b
QUESTION_KEY: gradio_purpose_001_all
BASE_QUESTION_KEYS: gradio_purpose_001
QUESTION_TEXT: Which of the following correctly describe what Gradio handles when building a web interface for a Python AI application?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_gradio_primary_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 07afb8a8-f531-43c0-afcc-3316b26dbd8e
OPTION_1: Managing web components and the visual interface elements
OPTION_2_ID: d4d2995f-c0a4-4e62-842e-4cf4b5a4785a
OPTION_2: Handling data flow between the UI and the Python function
OPTION_3_ID: 81db9f8f-8a26-4149-988f-4375ee7cd3c7
OPTION_3: Displaying results from the Python function in real-time
OPTION_4_ID: 96a89b2a-a5fe-4ce5-9861-8e2d244b6715
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: Option 4 (All of the given options) is correct because Gradio manages web components, handles data flow between the UI and the Python function, and displays results in real-time — all three responsibilities are explicitly described as part of Gradio's role.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Introduction to Gradio
CONCEPT: Gradio's purpose and core capabilities
QUESTION_ID: ce146451-bd12-4b88-a784-af983b214008
QUESTION_KEY: gradio_purpose_001_none
BASE_QUESTION_KEYS: gradio_purpose_001
QUESTION_TEXT: A developer wants to share a Python-based AI demo online without writing any HTML, CSS, or JavaScript. Which of the following correctly describes how Gradio supports this goal?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_gradio_primary_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fda46c45-4f76-4729-ad3d-fcd930b776e3
OPTION_1: Gradio compiles the Python function into a standalone executable file
OPTION_2_ID: 09ff50d0-b831-4237-a000-f62066541995
OPTION_2: Gradio generates the web interface automatically and provides a shareable link
OPTION_3_ID: 446f6d4e-f89c-48e9-8d25-4aad5dca573a
OPTION_3: Gradio converts the Python code into an optimised JavaScript bundle
OPTION_4_ID: 4ff759a5-cc65-4ff1-9ecf-00ae523eff79
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct. Gradio automatically generates a web interface from Python code without requiring HTML, CSS, or JavaScript, and provides built-in sharing that creates temporary public links instantly — directly supporting the goal of sharing an AI demo online without traditional web development.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Introduction to Gradio
CONCEPT: Gradio's features and capabilities
QUESTION_ID: 417a38ee-88aa-4f07-8aac-f5e64042a0f8
QUESTION_KEY: gradio_purpose_001_match
BASE_QUESTION_KEYS: gradio_purpose_001
QUESTION_TEXT: A developer is evaluating Gradio for a new AI project. Match each scenario in **Column A** with the Gradio feature in **Column B** that directly addresses it.
**Column A**
A. The developer needs users to adjust a numeric parameter before submitting
B. The developer wants to share a working demo with a colleague immediately
C. The developer needs to display a chart generated by the Python function
**Column B**
P. Built-in sharing via temporary public links
Q. Slider as a supported input type
R. Plot as a supported output type
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_gradio_primary_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7f5acc87-e179-4498-b424-306adb08b7a8
OPTION_1: A → Q, B → P, C → R
OPTION_2_ID: dc52b7e5-76e4-4bde-a963-cebb27ca17cf
OPTION_2: A → P, B → R, C → Q
OPTION_3_ID: 8769342a-5382-409c-9bde-be85fc1cb5e8
OPTION_3: A → R, B → P, C → Q
OPTION_4_ID: 59792794-0b3f-4a64-8827-58215abee786
OPTION_4: A → Q, B → R, C → P
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. A slider (Q) allows users to adjust a numeric parameter before submitting input. Built-in sharing via temporary public links (P) lets the developer share a working demo immediately. A plot (R) is a supported Gradio output type for displaying charts generated by the Python function.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Introduction to Gradio
CONCEPT: gradio_input_output_types
QUESTION_ID: 00ff9288-2869-4476-85e0-d42904f6e253
QUESTION_KEY: gradio_io_types_001_v2
BASE_QUESTION_KEYS: gradio_io_types_001
QUESTION_TEXT: Which of the following input types does Gradio natively support for building interactive AI demos?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_gradio_io_capabilities
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c7cd3354-1ffd-45de-8222-0351486cd9d7
OPTION_1: Text boxes, sliders, dropdowns, and webcam inputs
OPTION_2_ID: 7533c52b-2a5c-4aa3-bdf6-aa55b856651c
OPTION_2: Only text boxes and dropdown menus for user interaction
OPTION_3_ID: 7905d564-4905-4070-b01b-8ee766136f28
OPTION_3: HTML form elements rendered through a JavaScript layer
OPTION_4_ID: 0f3dd35e-d178-4522-bc08-eda5b3d9f68c
OPTION_4: JSON payloads submitted via REST API endpoints only
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because Gradio natively supports a variety of input types including text boxes, sliders, dropdowns, chat windows, image inputs, and webcam inputs — all without requiring HTML, CSS, or JavaScript.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Introduction to Gradio
CONCEPT: gradio_input_output_types
QUESTION_ID: 1869c572-bc53-49ff-968b-05996cd11f53
QUESTION_KEY: gradio_io_types_001_tf_true
BASE_QUESTION_KEYS: gradio_io_types_001
QUESTION_TEXT: Gradio automatically generates a web interface and handles data flow between the UI and your Python function without requiring HTML or CSS.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_gradio_io_capabilities
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1a5c2b32-bb9a-41cd-ade1-133ee4496ae7
OPTION_1: True
OPTION_2_ID: 72f664fb-0fb3-4fef-ab08-07bb6abd932e
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 (True) is correct because Gradio provides automatic web interface generation and manages data flow between the UI and Python functions, eliminating the need for HTML or CSS from the developer.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Introduction to Gradio
CONCEPT: gradio_input_output_types
QUESTION_ID: 5050394e-5704-4062-a9af-fc25934dfcf1
QUESTION_KEY: gradio_io_types_001_tf_false
BASE_QUESTION_KEYS: gradio_io_types_001
QUESTION_TEXT: Gradio requires developers to write JavaScript to handle image outputs when building an AI demo application.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_gradio_io_capabilities
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3fbaa397-0a57-463e-93e2-2342b3bce63f
OPTION_1: True
OPTION_2_ID: 165271c8-a9a4-4053-90dc-43f609f20233
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 (False) is correct because Gradio natively supports image outputs without any JavaScript; it automatically handles the web components and data flow, requiring only Python code from the developer.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Introduction to Gradio
CONCEPT: gradio_input_output_types
QUESTION_ID: b942c73d-8aa8-4cb9-a5c8-484aae4f1114
QUESTION_KEY: gradio_io_types_001_sb_two
BASE_QUESTION_KEYS: gradio_io_types_001
QUESTION_TEXT: Statement I: Gradio supports webcam inputs as one of its native input types.\n\nStatement II: Gradio can only output text and requires additional libraries to display images or audio.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_gradio_io_capabilities
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8235cf59-dd50-4b2b-b37d-c04a21bbabf3
OPTION_1: Only Statement I
OPTION_2_ID: a99ffbef-e660-4826-bb73-484f5ecf250b
OPTION_2: Only Statement II
OPTION_3_ID: fbf1f963-5bea-49e4-a62d-e2fff54633a4
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 19eaaa8a-2d4a-4b74-8fd6-b5f5662d478e
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because Statement I is true — Gradio does support webcam inputs natively. Statement II is false — Gradio natively supports multiple output types including images, audio, and plots, not just text.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Introduction to Gradio
CONCEPT: gradio_input_output_types
QUESTION_ID: 8925b5fd-17ac-458b-a5fb-02115396f2da
QUESTION_KEY: gradio_io_types_001_multi
BASE_QUESTION_KEYS: gradio_io_types_001
QUESTION_TEXT: Which of the following are natively supported output types in Gradio? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_gradio_io_capabilities
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 534d9812-3ff3-4729-86e3-d40e4d20c75c
OPTION_1: Images
OPTION_2_ID: e6300494-c6a3-46ad-8278-45e9c13b32f1
OPTION_2: Audio
OPTION_3_ID: a5e8c712-92c6-46ae-9f64-131abd9ba435
OPTION_3: Plots
OPTION_4_ID: 0e650e48-3ae2-4462-aa10-ab32ed262c3b
OPTION_4: JavaScript event handlers
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Options 1, 2, and 3 are correct because Gradio's native output types explicitly include text, images, audio, and plots. JavaScript event handlers are not an output type in Gradio — Gradio abstracts away JavaScript entirely.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Introduction to Gradio
CONCEPT: gradio_input_output_types
QUESTION_ID: cc2f021e-e110-4d67-b864-80b16634f815
QUESTION_KEY: gradio_io_types_001_all
BASE_QUESTION_KEYS: gradio_io_types_001
QUESTION_TEXT: Which of the following correctly describe Gradio's capabilities for building AI demo interfaces?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_gradio_io_capabilities
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bfaf8423-ea2e-44bc-9b53-3b207354111f
OPTION_1: It supports multiple input types such as text boxes, sliders, and dropdowns
OPTION_2_ID: d46b2a68-7144-4187-af65-f46d48eb9d0a
OPTION_2: It supports multiple output types including images, audio, and plots
OPTION_3_ID: 7a616e10-3403-4d9e-ae76-07e7feb6022f
OPTION_3: It generates the web interface automatically without requiring HTML or CSS
OPTION_4_ID: 9e9556e1-0593-4178-b471-4f929e9650ea
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: Option 4 (All of the given options) is correct because Gradio supports multiple input types (text boxes, sliders, dropdowns), multiple output types (images, audio, plots), and automatically generates the web interface without requiring HTML or CSS.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Introduction to Gradio
CONCEPT: gradio_input_output_types
QUESTION_ID: 15daebda-fa15-4aeb-8de3-d37bd27933d3
QUESTION_KEY: gradio_io_types_001_none
BASE_QUESTION_KEYS: gradio_io_types_001
QUESTION_TEXT: Which of the following correctly describes a limitation or requirement of Gradio when handling inputs and outputs?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_gradio_io_capabilities
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 13949e3a-2e95-4efb-a78f-59c566e1e96b
OPTION_1: Gradio requires HTML and CSS to render image outputs in the browser
OPTION_2_ID: a3040814-80f3-4055-ade9-1b9cd0a06308
OPTION_2: Gradio supports only a single input type per application interface
OPTION_3_ID: 8873b4ac-70d3-434b-8669-37a7594b0a91
OPTION_3: Gradio converts all outputs to JSON before displaying them to the user
OPTION_4_ID: ebefa2ae-cf3e-4d01-af61-9cc70e4927fe
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: Option 4 (None of the given options) is correct because all three preceding options are false. Gradio does not require HTML/CSS, supports multiple input types simultaneously, and does not convert outputs to JSON — it displays results directly in a user-friendly format.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Introduction to Gradio
CONCEPT: Gradio input and output types
QUESTION_ID: 405a6ede-7955-48f2-9476-2e349e109e5a
QUESTION_KEY: gradio_io_types_001_match
BASE_QUESTION_KEYS: gradio_io_types_001
QUESTION_TEXT: A developer is designing a Gradio interface and needs to choose the right component for each use case. Match each use case in **Column A** with the correct Gradio component in **Column B**.
**Column A**
A. Letting the user type a question to send to the AI model
B. Displaying a waveform or spoken response from the model
C. Letting the user set a temperature value between 0 and 1
D. Displaying a bar chart of token probabilities from the model
**Column B**
P. Slider (input component)
Q. Plot (output component)
R. Text box (input component)
S. Audio (output component)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_gradio_io_capabilities
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 48d0cd9d-8012-4d92-9b59-722f876ea1cd
OPTION_1: A → R, B → S, C → P, D → Q
OPTION_2_ID: e0086ef7-0529-45e1-bd2a-01067b103a17
OPTION_2: A → P, B → Q, C → R, D → S
OPTION_3_ID: 431b9453-f020-4cd9-9f1d-256f00723e15
OPTION_3: A → R, B → P, C → S, D → Q
OPTION_4_ID: 082bda6e-81d3-4c9b-8805-275767dde553
OPTION_4: A → S, B → R, C → Q, D → P
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. A text box (R) is the appropriate input for typing a question; audio (S) is the output type for a spoken or waveform response; a slider (P) is the input for selecting a numeric value like temperature; and a plot (Q) is the output type for displaying a chart such as token probabilities.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Understanding the Gradio Workflow
CONCEPT: gradio_workflow_steps
QUESTION_ID: ec357c0e-ebad-41cc-acba-96f0c4a58049
QUESTION_KEY: gradio_workflow_001_v2
BASE_QUESTION_KEYS: gradio_workflow_001
QUESTION_TEXT: Which component is responsible for managing data flow between the UI and the Python function in Gradio?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: gradio_workflow_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2ebddc22-9783-4b30-9f5d-ecef8d2afff4
OPTION_1: The developer's custom JavaScript event handlers
OPTION_2_ID: 90ce0239-5ee8-4ba3-983f-bfd2f03ba99f
OPTION_2: Gradio itself, automatically handling data flow in real-time
OPTION_3_ID: bc8c3fc1-c7e1-4ad4-9f8a-18a9cae14d5d
OPTION_3: An external API gateway configured by the user
OPTION_4_ID: 241e37f1-3a55-4f6f-be7e-24d407ea88f4
OPTION_4: A database layer that queues and routes user inputs
CORRECT_OPTION: OPTION_2
EXPLANATION: Gradio manages the web components and handles data flow between the UI and the Python function, displaying results in real-time — no custom JavaScript, external API, or database layer is required from the developer.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Understanding the Gradio Workflow
CONCEPT: gradio_workflow_steps
QUESTION_ID: 9bde5ef3-b1b3-41e7-b04f-fff83fb83e9c
QUESTION_KEY: gradio_workflow_001_tf_true
BASE_QUESTION_KEYS: gradio_workflow_001
QUESTION_TEXT: Gradio creates a visual interface for user input, passes that input to a Python function, and displays the function's result in real-time.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: gradio_workflow_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f99fe6d2-4307-4435-97d5-07bbe8f6ba05
OPTION_1: True
OPTION_2_ID: 9f24958c-4e39-4faf-8c99-533ea03076fe
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true. Gradio's workflow creates a visual interface for input, takes what the user types or selects, passes it to the Python function, and displays the result in real-time.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Understanding the Gradio Workflow
CONCEPT: gradio_workflow_steps
QUESTION_ID: bd98afbd-d095-48bc-bd88-7abc60981625
QUESTION_KEY: gradio_workflow_001_tf_false
BASE_QUESTION_KEYS: gradio_workflow_001
QUESTION_TEXT: In the Gradio workflow, the developer must write HTML/CSS to display the Python function's output to the user.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: gradio_workflow_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4d9d69a8-dc85-418e-a8cc-f4b9425a112c
OPTION_1: True
OPTION_2_ID: 3fd95991-bd81-49ca-8e64-4df5c30a5990
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. Gradio provides automatic web interface generation, meaning no HTML/CSS is needed — Gradio handles displaying the Python function's output in a user-friendly format automatically.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Understanding the Gradio Workflow
CONCEPT: gradio_workflow_steps
QUESTION_ID: cc4f439d-478a-4698-937a-781e32fdfce0
QUESTION_KEY: gradio_workflow_001_sb_two
BASE_QUESTION_KEYS: gradio_workflow_001
QUESTION_TEXT: Statement I: Gradio passes user input from the UI directly to the Python function without requiring any manual data-routing code from the developer. Statement II: Gradio can only display text as output after the Python function returns a result.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: gradio_workflow_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7acd099c-064a-4e4e-9b09-f75ea5f29486
OPTION_1: Only Statement I
OPTION_2_ID: 49684b91-9132-4d34-a0e8-36abbc05f065
OPTION_2: Only Statement II
OPTION_3_ID: 7241993b-e0aa-4c45-b6d7-04dd3f41793a
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 32f2be3e-4663-47e9-ad56-0f1114313dd4
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct — Gradio automatically manages data flow between the UI and the Python function. Statement II is false because Gradio supports multiple output types including text, images, audio, and plots.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Understanding the Gradio Workflow
CONCEPT: gradio_workflow_steps
QUESTION_ID: 16afcb5a-33a7-4e4e-958b-de37274e1870
QUESTION_KEY: gradio_workflow_001_multi
BASE_QUESTION_KEYS: gradio_workflow_001
QUESTION_TEXT: Which of the following are steps that Gradio performs as part of its workflow?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: gradio_workflow_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e701b599-da5c-489b-8a52-626a8451d107
OPTION_1: Creates a visual interface for user input such as text boxes and buttons
OPTION_2_ID: 9c7b592b-916a-41c9-9af9-3d991d793f3c
OPTION_2: Passes the user's input to the Python function
OPTION_3_ID: 282bc5e9-4e0d-41dd-a8aa-5e1247c20e73
OPTION_3: Compiles the Python function into a deployable binary
OPTION_4_ID: 2d602e9d-27dc-45bd-b43f-2cb0b460d197
OPTION_4: Displays the result from the Python function in a user-friendly format
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: Options 1, 2, and 4 are correct. Gradio's workflow involves creating a visual interface for input, passing that input to the Python function, and displaying the function's result in a user-friendly format. Gradio does not compile Python functions into binaries.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Gradio Workflow
CONCEPT: Steps in the Gradio workflow
QUESTION_ID: ac79b12a-4ffd-416e-91c7-38aa5df25a96
QUESTION_KEY: gradio_workflow_001_none
BASE_QUESTION_KEYS: gradio_workflow_001
QUESTION_TEXT: A developer is tracing what happens after a user submits input in a Gradio app. Which of the following correctly describes a step that occurs in the Gradio workflow at that point?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: gradio_workflow_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5ccc6350-3a42-4c8e-87d6-63fcbd0b3822
OPTION_1: Gradio serialises the input to JSON and stores it in a local database
OPTION_2_ID: 29a5a2a8-b355-4afe-953d-79d173cf7763
OPTION_2: Gradio re-renders the entire page from scratch before calling the function
OPTION_3_ID: 8ec40733-7840-4aab-a744-81d8018430fe
OPTION_3: Gradio passes the user's input directly to the Python function for processing
OPTION_4_ID: 0bc04cad-a30c-46d2-ad4a-741d26b50c81
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct. After a user submits input, Gradio takes what the user typed or selected from the UI and passes it to the Python function for processing — this is a core step in the Gradio workflow. Gradio does not store input in a database or re-render the entire page before calling the function.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building User Interfaces for LLM Applications
SUB_TOPIC: Gradio Workflow
CONCEPT: Sequence of steps in the Gradio workflow
QUESTION_ID: 74b55a3a-109b-4801-964c-04f2fea5f050
QUESTION_KEY: gradio_workflow_001_match
BASE_QUESTION_KEYS: gradio_workflow_001
QUESTION_TEXT: A student is explaining the Gradio workflow to a peer. Match each workflow stage in **Column A** with the action that best describes what Gradio does at that stage in **Column B**.
**Column A**
A. Before the user interacts — Gradio prepares the app
B. When the user submits their input — Gradio acts as a bridge
C. After the Python function returns — Gradio presents the result
**Column B**
P. Passes the collected input to the Python function for processing
Q. Renders a visual interface with input components for the user
R. Displays the function's output in a user-friendly format
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: gradio_workflow_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 55d355e6-2965-4b39-b953-806cf7a86494
OPTION_1: A → Q, B → P, C → R
OPTION_2_ID: 4be1574d-a439-43c5-aaad-a76c8b305d77
OPTION_2: A → P, B → Q, C → R
OPTION_3_ID: bf1b17cb-60ff-44cb-8e0a-73b69e7c5d8b
OPTION_3: A → Q, B → R, C → P
OPTION_4_ID: 16ced377-cec2-4afb-824a-8d1de063e195
OPTION_4: A → R, B → P, C → Q
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Before interaction, Gradio renders a visual interface with input components (Q). When the user submits, Gradio passes the input to the Python function (P). After the function returns, Gradio displays the output in a user-friendly format (R). This sequence reflects Gradio's core workflow of creating the interface, routing input, and presenting results.
BLOOM_LEVEL: APPLY
-END-
