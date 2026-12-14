TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: understanding_interface_class
QUESTION_ID: 792f7d88-a430-4a4d-81a9-8e502541c74b
QUESTION_KEY: gradio_interface_class_003
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What is the primary purpose of the `gr.Interface` class in Gradio?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_interface_class
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e1b5c513-24c7-41fd-870b-67ba96528271
OPTION_1: To manage API authentication between the Python function and external AI models
OPTION_2_ID: c4e9869a-c69a-44cb-a198-8d385b437752
OPTION_2: To quickly create a demo UI for a Python function
OPTION_3_ID: 44086df0-6aac-47f5-a2f9-fa09486ec024
OPTION_3: To define the system prompt and temperature settings for a language model
OPTION_4_ID: ada02415-60dc-411e-b302-4391971d5ed4
OPTION_4: To package a Python function as a deployable web service with a database backend
CORRECT_OPTION: OPTION_2
EXPLANATION: `gr.Interface` is a special class provided by Gradio specifically to quickly create a demo for a Python function.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: interface_fn_parameter
QUESTION_ID: 79e29e4a-fc40-4741-b29e-0db770d17589
QUESTION_KEY: gradio_fn_param_004
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What does the `fn` parameter in `gr.Interface()` specify?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_fn_parameter
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 63b009bd-5b38-4c68-901e-7cf1d57de80e
OPTION_1: The filename where Gradio saves the generated UI configuration
OPTION_2_ID: 8d398fe1-2a5a-45ec-b8e4-414f0cd80d71
OPTION_2: The formatting style applied to the output displayed in the UI
OPTION_3_ID: 56088458-ec23-4cca-b3e1-ccc146477076
OPTION_3: The Python function that Gradio runs when the user interacts with the UI
OPTION_4_ID: 9224ff0c-532a-4231-b41f-d419c59f9e21
OPTION_4: The function that initializes the Gradio web server on a specified port
CORRECT_OPTION: OPTION_3
EXPLANATION: The `fn` parameter tells Gradio which Python function to execute when the user interacts with the UI.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: interface_inputs_parameter
QUESTION_ID: 59ddca3f-85bf-4881-921e-0b04eb399350
QUESTION_KEY: gradio_inputs_param_005
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What does the `inputs` parameter of `gr.Interface()` define?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_inputs_parameter
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7503e19c-3618-47f0-95a1-5eb8414b7060
OPTION_1: The list of allowed user roles that can submit data to the function
OPTION_2_ID: 43aa53b7-219c-49d8-a031-4a4ac43b4401
OPTION_2: How to take input for the function from the user interface
OPTION_3_ID: 8d5634ea-d3c0-4aa5-8dac-b658453ea934
OPTION_3: The default values pre-populated in the function's arguments
OPTION_4_ID: 6b643e2f-87a7-463c-bdea-47559dcdf243
OPTION_4: The validation rules applied to the function's return value
CORRECT_OPTION: OPTION_2
EXPLANATION: The `inputs` parameter defines how user input is collected for the function, using components such as `gr.Textbox` or `gr.Radio`.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: interface_outputs_parameter
QUESTION_ID: 0e3aa7f4-8e1a-46b1-b32e-f93c6bc5a40e
QUESTION_KEY: gradio_outputs_param_006
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What does the `outputs` parameter of `gr.Interface()` control?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_outputs_parameter
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f23ceb60-d398-4ae6-b946-4928a57fdd2e
OPTION_1: The number of concurrent requests the Gradio server can handle
OPTION_2_ID: d10979a7-9838-4a8d-95c4-2b34c5d6c635
OPTION_2: The file format used when saving the function's return value to disk
OPTION_3_ID: 3d994eee-3d55-4032-a04f-8652d86f9c0a
OPTION_3: How the return value of the function is displayed in the UI
OPTION_4_ID: 65e00bed-8a54-404a-be27-438732f2faff
OPTION_4: The maximum length of text the function is permitted to return
CORRECT_OPTION: OPTION_3
EXPLANATION: The `outputs` parameter defines how the function's output is displayed to the user, using components such as `gr.Textbox` or `gr.Image`.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Launching the App
CONCEPT: launching_gradio_app
QUESTION_ID: a39e96cb-662e-4e3c-a1cb-b391ae9e71a0
QUESTION_KEY: gradio_launch_009
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What does calling `demo.launch()` do?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: launching_gradio_app
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f135838f-f9ce-484d-91d7-e9a3fbddbb91
OPTION_1: It compiles the `gr.Interface` configuration into a static HTML file
OPTION_2_ID: 6c03a0cc-0ea4-40a3-8743-35658fab8f70
OPTION_2: It registers the Gradio interface with an external cloud hosting service
OPTION_3_ID: adf77d48-6d41-4706-9e09-2bdf1820e25a
OPTION_3: It starts the Gradio web server, making the application accessible
OPTION_4_ID: d1e8f049-9e65-4be4-9286-cea91c81040e
OPTION_4: It validates all input and output component types before rendering the UI
CORRECT_OPTION: OPTION_3
EXPLANATION: `demo.launch()` starts the Gradio web server, which makes the application run and be accessible to users.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: gr.Interface fn parameter
QUESTION_ID: 1c3eb846-db03-4d9c-a5f8-1ea99673b175
QUESTION_KEY: gradio_interface_class_003_cerr
BASE_QUESTION_KEYS: gradio_interface_class_003
QUESTION_TEXT: The given code attempts to create a Gradio interface for the `study_assistant` function but contains one error. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_interface_class
CODE: import gradio as gr
def study_assistant(question, persona):
    return f"Answer for: {question} using {persona} persona"
demo = gr.Interface(
    function=study_assistant,
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=["Friendly", "Academic"], value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant",
    description="Ask a question and get an answer from your AI study assistant."
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: ffb9315b-297f-4489-8293-939fa9115708
OPTION_1: The keyword `function` is used instead of `fn`, so Gradio does not receive the callable to run
OPTION_2_ID: f9dd72fd-0551-4521-85ad-13191df089cc
OPTION_2: `gr.Radio` is not a valid input component and must be replaced with `gr.Dropdown`
OPTION_3_ID: 302e3ca3-aa3f-42eb-ba28-838774c12ab3
OPTION_3: The `outputs` component must be wrapped in a list even when there is only one output
OPTION_4_ID: b3b6a2da-6df7-467d-8a05-bf6e149f8a9b
OPTION_4: The `description` parameter is not recognised by `gr.Interface` and raises a TypeError
CORRECT_OPTION: OPTION_1
EXPLANATION: `gr.Interface` requires the Python function to be passed using the keyword argument `fn`. Using `function` instead is an unrecognised keyword argument, so Gradio never receives the callable it should invoke when the user interacts with the UI.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: gr.Interface fn parameter
QUESTION_ID: b2ce718e-6609-40ef-8cd5-2ded159fc406
QUESTION_KEY: gradio_interface_class_003_cfix
BASE_QUESTION_KEYS: gradio_interface_class_003
QUESTION_TEXT: The given code has one error in how the Python function is passed to `gr.Interface`. Which option is the minimal correct fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_interface_class
CODE: import gradio as gr
def study_assistant(question, persona):
    return f"Answer for: {question} using {persona} persona"
demo = gr.Interface(
    function=study_assistant,
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=["Friendly", "Academic"], value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant"
)
demo.launch()
CODE_LANGUAGE: PYTHON
OPTION_1_ID: ea4b894c-f1f0-43e8-8207-4dd1fcaa39d6
OPTION_1: Replace `function=study_assistant` with `fn=study_assistant` to use the correct keyword
OPTION_2_ID: 4f311e30-18fb-4e92-8115-eebce9d50fa8
OPTION_2: Replace `function=study_assistant` with `fn="study_assistant"` to pass the name as a string
OPTION_3_ID: aee93ef6-b7bd-4b88-bd17-f16c1b691622
OPTION_3: Remove the function argument entirely and let Gradio detect it from the `inputs` list
OPTION_4_ID: cd016fe0-acbd-4eb6-bb6b-0c9da1411488
OPTION_4: Replace `function=study_assistant` with `fn=gr.Interface` to reference the Gradio class
CORRECT_OPTION: OPTION_1
EXPLANATION: `gr.Interface` recognises `fn` as the keyword argument for the callable to invoke on user interaction. Replacing `function=study_assistant` with `fn=study_assistant` is the only change needed — it passes the actual function object under the correct parameter name, fixing the error without altering anything else.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: gr.Interface fn parameter
QUESTION_ID: 974dff89-5d23-4ed4-a3d8-75f0c6ef1e44
QUESTION_KEY: gradio_interface_class_003_cfun
BASE_QUESTION_KEYS: gradio_interface_class_003
QUESTION_TEXT: What does the given code snippet accomplish as a whole?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_interface_class
CODE: import gradio as gr
def study_assistant(question, persona):
    return f"Answer for: {question} using {persona} persona"
demo = gr.Interface(
    fn=study_assistant,
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=["Friendly", "Academic"], value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant",
    description="Ask a question and get an answer from your AI study assistant."
)
demo.launch(debug=True)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 702a57b7-4fdb-479c-a09d-f9b727559ad0
OPTION_1: Builds a Gradio UI wiring `study_assistant` to text and radio inputs and a text output, then starts the web server with debug mode on
OPTION_2_ID: 7c7a6819-3f05-4933-b62d-5b00ad2db132
OPTION_2: Installs Gradio, registers `study_assistant` as a background HTTP service, and returns a public URL
OPTION_3_ID: 02a580f6-95d3-461a-afb6-7563bd14e3e4
OPTION_3: Trains `study_assistant` on the provided components and stores the optimised model in `demo`
OPTION_4_ID: 8864b311-29f2-43ba-9654-e016dcccce48
OPTION_4: Validates component types, prints a configuration summary, and exits without starting a server
CORRECT_OPTION: OPTION_1
EXPLANATION: The code constructs a `gr.Interface` that connects `study_assistant` to a `gr.Textbox` and `gr.Radio` for input and a `gr.Textbox` for output, setting a title and description. Calling `demo.launch(debug=True)` then starts the Gradio web server, making the UI accessible and printing debug information to the console.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: understanding_interface_class
QUESTION_ID: 2a55a8f7-301e-48c9-a418-312b611cf82d
QUESTION_KEY: gradio_interface_class_003_clogic
BASE_QUESTION_KEYS: gradio_interface_class_003
QUESTION_TEXT: In the given code, what does the expression `list(personalities.keys())` passed to `gr.Radio` accomplish?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_interface_class
CODE: import gradio as gr
personalities = {
    "Friendly": "You are a friendly Study Assistant.",
    "Academic": "You are a strictly academic university Professor."
}
demo = gr.Interface(
    fn=lambda q, p: f"{p}: {q}",
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=list(personalities.keys()), value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant",
    description="Ask a question and get an answer."
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 5aa5f836-08a6-4292-a34d-7e29940353a4
OPTION_1: It converts the dictionary values into a list so that the full system prompt text is displayed as radio button labels
OPTION_2_ID: 4c8e95c3-77c9-4254-9bce-63d6812b38ea
OPTION_2: It converts the dictionary keys into a list so that the personality names — Friendly and Academic — are used as the selectable choices in the radio button component
OPTION_3_ID: bdb2c92f-4e6a-4351-a3c9-d296ab304427
OPTION_3: It sorts the dictionary keys alphabetically and passes them as the default selected value for the radio button component
OPTION_4_ID: b826fb78-2bd6-4c79-af9a-591d99fd868e
OPTION_4: It counts the number of keys in the dictionary and passes that integer to set the number of visible radio button rows
CORRECT_OPTION: OPTION_2
EXPLANATION: `personalities.keys()` returns the keys of the dictionary — "Friendly" and "Academic". Wrapping it in `list()` converts that view into a plain list. This list is passed to `choices` in `gr.Radio`, making those personality names the selectable options displayed in the UI.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: interface_fn_parameter
QUESTION_ID: 856b0aa2-f1b3-4b60-b8a3-f075c541b235
QUESTION_KEY: gradio_fn_param_004_co
BASE_QUESTION_KEYS: gradio_fn_param_004
QUESTION_TEXT: The given code creates a Gradio interface. Which value is passed to the `fn` parameter?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_fn_parameter
CODE: import gradio as gr
def study_assistant(question, persona):
    return f"Answering '{question}' as {persona}"
demo = gr.Interface(
    fn=study_assistant,
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=["Friendly", "Academic"], value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant",
    description="Ask a question and get an answer from your AI study assistant."
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: add4d5ae-fa2e-43b3-80a3-0db8651ba929
OPTION_1: gr.Textbox
OPTION_2_ID: 989f5d31-18f0-49af-9bae-f485404a49ee
OPTION_2: study_assistant
OPTION_3_ID: c0a2ad7c-11b6-4004-86b7-830e74e2d949
OPTION_3: gr.Interface
OPTION_4_ID: 1934ca6b-de29-4eca-8788-27f76b39e9fb
OPTION_4: gr.Radio
CORRECT_OPTION: OPTION_2
EXPLANATION: The `fn` parameter is assigned `study_assistant`, which is the Python function Gradio will execute when the user interacts with the UI. The other values (`gr.Textbox`, `gr.Radio`, `gr.Interface`) are Gradio components or the interface class itself, not the function passed to `fn`.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: interface_fn_parameter
QUESTION_ID: dd66a747-c19a-41c1-9311-dda1a8c5d207
QUESTION_KEY: gradio_fn_param_004_cotf
BASE_QUESTION_KEYS: gradio_fn_param_004
QUESTION_TEXT: In the given code, the `fn` parameter of `gr.Interface()` is set to `gr.Textbox`, meaning Gradio will call `gr.Textbox` when the user interacts with the UI. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_fn_parameter
CODE: import gradio as gr
def study_assistant(question, persona):
    return f"Answering '{question}' as {persona}"
demo = gr.Interface(
    fn=study_assistant,
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=["Friendly", "Academic"], value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant",
    description="Ask a question and get an answer from your AI study assistant."
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 5a0cadcc-e64f-47aa-9af3-2b5a9b64a00b
OPTION_1: True
OPTION_2_ID: 3f838adf-60a2-4054-93b3-1c540ec551f7
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: The `fn` parameter is set to `study_assistant`, not `gr.Textbox`. `fn` specifies the Python function Gradio runs when the user interacts with the UI. `gr.Textbox` is an input component defined inside the `inputs` list, not the callable passed to `fn`.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: gr.Interface fn parameter
QUESTION_ID: faf36037-671f-48bd-81fb-d528654b1bc3
QUESTION_KEY: gradio_fn_param_004_cerr
BASE_QUESTION_KEYS: gradio_fn_param_004
QUESTION_TEXT: The given code contains one error related to the `fn` parameter of `gr.Interface()`. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_fn_parameter
CODE: import gradio as gr
def study_assistant(question, persona):
    return f"Answering '{question}' as {persona}"
demo = gr.Interface(
    fn="study_assistant",
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=["Friendly", "Academic"], value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant",
    description="Ask a question and get an answer from your AI study assistant."
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 11fa2ec1-ca51-4a1d-9aeb-acfd24ebb391
OPTION_1: `fn` receives the string `"study_assistant"` instead of the function object, so Gradio cannot call it
OPTION_2_ID: 8d4d0e04-452f-4378-9422-81f21c90db28
OPTION_2: `fn` must be set to `gr.Interface` rather than a user-defined function object
OPTION_3_ID: eb0a513d-c737-488b-ad0c-501d0671ac3c
OPTION_3: The `fn` parameter is absent; only the string name is present, which Gradio ignores entirely
OPTION_4_ID: 29f2fb6b-bf31-4750-ac4b-b5fc271faa31
OPTION_4: `fn` should be assigned `gr.Textbox` because that component processes the input text
CORRECT_OPTION: OPTION_1
EXPLANATION: The `fn` parameter must receive the actual function object so Gradio can invoke it when the user submits inputs. Passing the string `"study_assistant"` gives Gradio a string, not a callable, so it cannot execute the function and the interface will not work correctly.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: gr.Interface fn parameter
QUESTION_ID: 7d311a13-e1d3-4581-aca9-39ca42671835
QUESTION_KEY: gradio_fn_param_004_cfix
BASE_QUESTION_KEYS: gradio_fn_param_004
QUESTION_TEXT: The given code has an error in how the `fn` parameter is set. Which option is the minimal correct fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_fn_parameter
CODE: import gradio as gr
def study_assistant(question, persona):
    return f"Answering '{question}' as {persona}"
demo = gr.Interface(
    fn="study_assistant",
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=["Friendly", "Academic"], value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant",
    description="Ask a question and get an answer from your AI study assistant."
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 5c7bcbe6-fa43-44e8-baab-7bfc230c653e
OPTION_1: Change `fn="study_assistant"` to `fn=study_assistant` to pass the function object directly
OPTION_2_ID: e1cc1cf9-c6da-46ad-b935-2ec9e1e23486
OPTION_2: Change `fn="study_assistant"` to `fn=gr.Interface` to reference the Gradio class instead
OPTION_3_ID: d5a5d101-63c7-4d19-9767-ea231fe26a4b
OPTION_3: Remove the `fn` parameter so Gradio auto-detects the function from the inputs list
OPTION_4_ID: 2d772fe5-3873-44c8-aa9e-7ded142bc6e0
OPTION_4: Change `fn="study_assistant"` to `fn=gr.Textbox(study_assistant)` to wrap it in a component
CORRECT_OPTION: OPTION_1
EXPLANATION: Removing the quotes — writing `fn=study_assistant` instead of `fn="study_assistant"` — passes the actual function object rather than a string. This is the only change needed; Gradio can then invoke `study_assistant` when the user submits inputs.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: gr.Interface fn parameter
QUESTION_ID: fe4f0d09-239d-497d-9405-58938f2f5e07
QUESTION_KEY: gradio_fn_param_004_cfun
BASE_QUESTION_KEYS: gradio_fn_param_004
QUESTION_TEXT: What does the given code accomplish as a whole?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_fn_parameter
CODE: import gradio as gr
def study_assistant(question, persona):
    return f"Answering '{question}' as {persona}"
demo = gr.Interface(
    fn=study_assistant,
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=["Friendly", "Academic"], value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant",
    description="Ask a question and get an answer from your AI study assistant."
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 3ebf05bd-a6f3-4db8-96ee-56467d3f8937
OPTION_1: Builds a `gr.Interface` that calls `study_assistant` on submission and shows its return value in a Textbox output
OPTION_2_ID: 3e0671f3-5302-4281-abeb-7db63d855085
OPTION_2: Installs Gradio and registers `study_assistant` as a background HTTP service on a remote server
OPTION_3_ID: d0b766e5-85d6-4347-96b9-b9a8bcf0808f
OPTION_3: Trains `study_assistant` using the input components as a dataset and stores the result in `demo`
OPTION_4_ID: 98eb9778-8160-4c0a-b542-4738febd40e8
OPTION_4: Calls `gr.Textbox` as the main processing function and renders the result in a Radio component
CORRECT_OPTION: OPTION_1
EXPLANATION: The code constructs a `gr.Interface` by passing `study_assistant` as `fn`, two input components (`gr.Textbox` and `gr.Radio`), and one output `gr.Textbox`. This wires the function to the UI so Gradio calls `study_assistant` with the user's inputs and displays the returned string in the output box. No server is started because `.launch()` is not called.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: interface_fn_parameter
QUESTION_ID: 0d0b853f-6e2b-42d7-ba96-04f0656ed006
QUESTION_KEY: gradio_fn_param_004_clogic
BASE_QUESTION_KEYS: gradio_fn_param_004
QUESTION_TEXT: In the given code, what role does the line `fn=study_assistant` play inside the `gr.Interface()` call?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_fn_parameter
CODE: import gradio as gr
def study_assistant(question, persona):
    return f"Answering '{question}' as {persona}"
demo = gr.Interface(
    fn=study_assistant,
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=["Friendly", "Academic"], value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant",
    description="Ask a question and get an answer from your AI study assistant."
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 1b5fc29f-f8c4-4cc2-b047-8624ea99a20d
OPTION_1: It registers `study_assistant` as the callable Gradio will invoke with the user's inputs and whose return value will be shown in the output component.
OPTION_2_ID: 9a9c20c9-e22a-4c84-ac0e-0723d6853832
OPTION_2: It sets the filename that Gradio uses to save the interface configuration to disk.
OPTION_3_ID: d18ddadb-0441-46f5-b98b-206ebea63326
OPTION_3: It defines the formatting rules Gradio applies to the text displayed in the output Textbox.
OPTION_4_ID: 0a8e414f-8798-4858-a3d2-f11dff8cbe3e
OPTION_4: It specifies the function Gradio calls only once during interface initialisation to pre-populate the output field.
CORRECT_OPTION: OPTION_1
EXPLANATION: The `fn` parameter tells `gr.Interface` which Python function to execute each time the user interacts with the UI. Here, `study_assistant` is passed as that callable; Gradio feeds it the values from the input components and routes its return value to the output component.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: gr.Interface inputs parameter
QUESTION_ID: 5f5a01e1-76ec-43b3-ad8c-8121cfc2f15a
QUESTION_KEY: gradio_inputs_param_005_co
BASE_QUESTION_KEYS: gradio_inputs_param_005
QUESTION_TEXT: In the given code, the `inputs` list contains a `gr.Textbox` and a `gr.Radio`. If a user types "What is ML?" in the Textbox and selects "Academic" from the Radio, which values are passed to `study_assistant` and in which order?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_inputs_parameter
CODE: import gradio as gr
def study_assistant(question, persona):
    return f"{persona}: {question}"
demo = gr.Interface(
    fn=study_assistant,
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=["Friendly", "Academic"], value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant"
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 3a82a15e-bf84-4212-a993-b2df8645e69a
OPTION_1: `question="What is ML?"` and `persona="Academic"`, matching the list order
OPTION_2_ID: 53023485-7824-4e9c-ab6a-a0877a516439
OPTION_2: `question="Academic"` and `persona="What is ML?"`, because Radio values are passed first
OPTION_3_ID: 915c449e-3586-4ba3-b6bc-0d27dd98d237
OPTION_3: Both values are merged into a single string and passed as `question` only
OPTION_4_ID: fdb017f6-4496-4077-92ee-8cea5261f6a1
OPTION_4: `question="Friendly"` (the default) and `persona="What is ML?"` regardless of selection
CORRECT_OPTION: OPTION_1
EXPLANATION: Gradio maps the `inputs` list to function arguments positionally. The first component (`gr.Textbox`) supplies the first argument (`question`) and the second component (`gr.Radio`) supplies the second argument (`persona`). So typing "What is ML?" and selecting "Academic" passes `question="What is ML?"` and `persona="Academic"` to `study_assistant`.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: interface_inputs_parameter
QUESTION_ID: c25b0563-6452-49db-b2d8-a40717d999bd
QUESTION_KEY: gradio_inputs_param_005_cotf
BASE_QUESTION_KEYS: gradio_inputs_param_005
QUESTION_TEXT: The given code creates a Gradio interface whose `inputs` parameter accepts exactly one user-facing component. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_inputs_parameter
CODE: import gradio as gr
def study_assistant(question, persona):
    return f"{persona}: {question}"
demo = gr.Interface(
    fn=study_assistant,
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=["Friendly", "Academic"], value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant",
    description="Ask a question and choose a personality."
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: d8265f47-84c4-4945-830b-f85952dc519d
OPTION_1: True
OPTION_2_ID: de4726f7-58a1-4551-9657-ef2c29b2b098
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: The `inputs` parameter is a list containing two components — a `gr.Textbox` for the question and a `gr.Radio` for the personality — so there are two user-facing input components, not one.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: gr.Interface inputs parameter
QUESTION_ID: ec56327d-0adb-4b78-bbc3-360d9e6fcf58
QUESTION_KEY: gradio_inputs_param_005_cerr
BASE_QUESTION_KEYS: gradio_inputs_param_005
QUESTION_TEXT: The given code contains one error related to how the `inputs` parameter is specified in `gr.Interface()`. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_inputs_parameter
CODE: import gradio as gr
def study_assistant(question, persona):
    return f"{persona}: {question}"
demo = gr.Interface(
    fn=study_assistant,
    inputs=gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant",
    description="Ask a question and choose a personality."
)
demo.launch(debug=True)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 77940ce0-dfca-4a25-8061-11df17f8bb4b
OPTION_1: Only one `gr.Textbox` is provided, leaving the `persona` argument with no corresponding input component
OPTION_2_ID: 7ac9c6b7-8fa0-400b-825b-47fe7f6c1f71
OPTION_2: The `outputs` component must also be a list whenever `inputs` is not a list
OPTION_3_ID: 86189b97-8700-4c69-be12-085df42ad1c0
OPTION_3: `fn` must receive a string name of the function rather than the function object itself
OPTION_4_ID: 00643cf4-9459-41ed-994e-c4b389918db8
OPTION_4: `gr.Textbox` is only valid as an output component and cannot appear in `inputs`
CORRECT_OPTION: OPTION_1
EXPLANATION: `study_assistant` takes two arguments — `question` and `persona` — so `inputs` must contain two components. Providing only a single `gr.Textbox` covers `question` but leaves `persona` without a corresponding input component, causing a mismatch between the number of inputs and the function's signature.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: gr.Interface inputs parameter
QUESTION_ID: 4a0bfa9a-810c-4044-98e1-ea3f2ec39891
QUESTION_KEY: gradio_inputs_param_005_cfix
BASE_QUESTION_KEYS: gradio_inputs_param_005
QUESTION_TEXT: The given code has an error in the `inputs` parameter of `gr.Interface()`. Which change is the minimal correct fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_inputs_parameter
CODE: import gradio as gr
personalities = {"Friendly": "Friendly prompt", "Academic": "Academic prompt"}
def study_assistant(question, persona):
    return f"{persona}: {question}"
demo = gr.Interface(
    fn=study_assistant,
    inputs=[
        gr.Radio(choices=list(personalities.keys()), value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant",
    description="Ask a question and choose a personality."
)
demo.launch(debug=True)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 175ccfe4-6475-4479-bfe7-2ae530100c95
OPTION_1: Add `gr.Textbox(lines=4, placeholder="Ask a question...", label="Question")` as the first element of the `inputs` list, before the existing `gr.Radio`
OPTION_2_ID: ca12da57-baa8-43ff-aba7-f93a1ede5dce
OPTION_2: Replace the `inputs` list with `inputs=gr.Textbox(lines=4, placeholder="Ask a question...", label="Question")` only
OPTION_3_ID: 0f8a62c7-e1eb-4a94-b47b-158b7a9c36ad
OPTION_3: Remove `gr.Radio` from the list and pass `inputs=[]` to skip personality selection
OPTION_4_ID: 2e6533f6-0b11-46ce-92eb-4567fcfb4958
OPTION_4: Swap `gr.Radio` for `gr.Dropdown` and keep the list with only one component
CORRECT_OPTION: OPTION_1
EXPLANATION: `study_assistant` expects `question` as its first argument and `persona` as its second. The current `inputs` list only contains `gr.Radio` for `persona`, leaving `question` without a component. Inserting `gr.Textbox` as the first element provides a component for `question` in the correct positional order, matching the function's signature.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: gr.Interface inputs parameter
QUESTION_ID: 1414326d-d700-458e-8766-37f32bf323c7
QUESTION_KEY: gradio_inputs_param_005_cfun
BASE_QUESTION_KEYS: gradio_inputs_param_005
QUESTION_TEXT: What does the given code snippet accomplish as a whole?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_inputs_parameter
CODE: import gradio as gr
personalities = {"Friendly": "Friendly prompt", "Academic": "Academic prompt"}
def study_assistant(question, persona):
    return f"{persona}: {question}"
demo = gr.Interface(
    fn=study_assistant,
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=list(personalities.keys()), value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant",
    description="Ask a question and choose a personality."
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: ea6e928a-01ec-4a24-9df4-49e503efdacc
OPTION_1: Builds a `gr.Interface` that maps a Textbox and a Radio to `study_assistant`'s two arguments and shows the result in a Textbox output
OPTION_2_ID: c165a188-0259-4158-bde3-4ef07f505484
OPTION_2: Trains a model using the question and personality data collected through the UI components
OPTION_3_ID: 3c162204-90e3-4c09-9639-0b4c115c4922
OPTION_3: Creates an interface that displays a fixed response without accepting any user input
OPTION_4_ID: 2521a0b0-6e45-48e6-a6ca-cad8eaae3b4b
OPTION_4: Launches a server that stores questions in a database and retrieves answers from it
CORRECT_OPTION: OPTION_1
EXPLANATION: The code constructs a `gr.Interface` with two input components — `gr.Textbox` for `question` and `gr.Radio` for `persona` — that are passed positionally to `study_assistant` when the user submits. The function's return value is displayed in the output `gr.Textbox`. No server is started because `.launch()` is not called.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: gr.Interface inputs parameter
QUESTION_ID: 0c324637-f8f7-4fae-87c4-dee1ef90c81b
QUESTION_KEY: gradio_inputs_param_005_clogic
BASE_QUESTION_KEYS: gradio_inputs_param_005
QUESTION_TEXT: In the given code, what does `list(personalities.keys())` passed to `choices` inside `gr.Radio` accomplish?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_inputs_parameter
CODE: import gradio as gr
personalities = {"Friendly": "Friendly prompt", "Academic": "Academic prompt"}
def study_assistant(question, persona):
    return f"{persona}: {question}"
demo = gr.Interface(
    fn=study_assistant,
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=list(personalities.keys()), value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant",
    description="Ask a question and choose a personality."
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 27f2a466-7a8a-4fe6-b1d2-8b1cea16e41e
OPTION_1: Converts the dictionary's keys into `["Friendly", "Academic"]` so the Radio renders those as selectable options
OPTION_2_ID: e7f08083-ddde-4db3-b64d-b13130afd5fb
OPTION_2: Converts the personality prompt strings into a list so they are displayed as selectable options
OPTION_3_ID: c3ad1982-db0c-4d97-a896-81623e43da17
OPTION_3: Counts the number of entries and passes that integer to limit how many radio buttons are rendered
OPTION_4_ID: 22db1cf7-c6c7-43cb-82ce-612814d99031
OPTION_4: Retrieves the default selected value and assigns it to the `value` parameter automatically
CORRECT_OPTION: OPTION_1
EXPLANATION: `personalities.keys()` returns a view of the dictionary's keys — `"Friendly"` and `"Academic"`. Wrapping it with `list()` converts that view into `["Friendly", "Academic"]`, which is passed to `choices` so the `gr.Radio` component renders those two strings as selectable options in the UI.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: gr.Interface outputs parameter
QUESTION_ID: 4a6d4b44-467f-4a51-aefa-9f15893f66de
QUESTION_KEY: gradio_outputs_param_006_co
BASE_QUESTION_KEYS: gradio_outputs_param_006
QUESTION_TEXT: In the given code, the `outputs` parameter receives `gr.Textbox(lines=10, label="Response")`. If `lines=10` were changed to `lines=2`, how would this affect the function's return value displayed in the UI?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_outputs_parameter
CODE: import gradio as gr
def study_assistant(question, persona):
    return f"[{persona}] {question}"
demo = gr.Interface(
    fn=study_assistant,
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=["Friendly", "Academic"], value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant",
    description="Ask a question and get an answer."
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: b433cf96-d8c4-48ae-96fc-fbb6b6255f2f
OPTION_1: The return value is unchanged; only the visible height of the output box in the UI decreases
OPTION_2_ID: de1b7380-9367-40d2-8497-b6275661b6b3
OPTION_2: The return value is truncated to two lines before being displayed in the output box
OPTION_3_ID: 9a4f7bbc-afe9-4c4b-8191-304f6029d2d4
OPTION_3: The function raises an error because `lines=2` is below the minimum allowed value for an output Textbox
OPTION_4_ID: 6d0c93ca-e7d3-4675-8023-17baf44d9833
OPTION_4: The return value is split into two separate output components, one per line
CORRECT_OPTION: OPTION_1
EXPLANATION: The `lines` parameter of `gr.Textbox` controls only the visible height of the text box rendered in the UI — it does not modify, truncate, or split the string returned by the function. Changing `lines=10` to `lines=2` makes the output box shorter on screen, but the full return value is still displayed (with scrolling if needed).
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: interface_outputs_parameter
QUESTION_ID: 3187c543-e3cb-4459-980d-3d68c8fa2d6d
QUESTION_KEY: gradio_outputs_param_006_cotf
BASE_QUESTION_KEYS: gradio_outputs_param_006
QUESTION_TEXT: The given code assigns a `gr.Textbox` component to the `outputs` parameter of `gr.Interface()`, which means the function's return value will be displayed inside a text box in the UI. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_outputs_parameter
CODE: import gradio as gr
demo = gr.Interface(
    fn=lambda question, persona: "Sample response",
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=["Friendly", "Academic"], value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant",
    description="Ask a question and get an answer."
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: e254f2d4-347d-45f5-bca0-a343e0503b66
OPTION_1: True
OPTION_2_ID: 9e1f20c1-57a3-48f3-aac9-3fdb365a7d6a
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: The `outputs` parameter defines how the function's return value is displayed in the UI. Passing `gr.Textbox(lines=10, label="Response")` to `outputs` means the function's return value will be rendered inside a text box component in the Gradio interface.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: gr.Interface outputs parameter
QUESTION_ID: 5eca91d0-c33e-426c-b675-596e0578457f
QUESTION_KEY: gradio_outputs_param_006_cerr
BASE_QUESTION_KEYS: gradio_outputs_param_006
QUESTION_TEXT: The given code contains an error related to the `outputs` parameter of `gr.Interface()`. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_outputs_parameter
CODE: import gradio as gr
demo = gr.Interface(
    fn=lambda question, persona: "Sample response",
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=["Friendly", "Academic"], value="Friendly", label="Personality")
    ],
    outputs="Sample response",
    title="Study Assistant",
    description="Ask a question and get an answer."
)
demo.launch(debug=True)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: e9dd9579-a88d-435f-abaa-c9e4af9fb512
OPTION_1: `outputs` is assigned a plain string instead of a Gradio component, so no display format is defined for the return value
OPTION_2_ID: d7f61912-19b4-40f7-8d5e-188b3cd83f01
OPTION_2: `outputs` must always be a list, even when there is only one output component to display
OPTION_3_ID: 23093e68-6a65-40ce-8f94-a0477db228fb
OPTION_3: `outputs` is missing the `label` argument, which is required for all Gradio output components
OPTION_4_ID: 7accae3b-07fa-440e-a18c-b2f788b92068
OPTION_4: `outputs` cannot accept `gr.Textbox` and must use `gr.JSON` to display text from a function
CORRECT_OPTION: OPTION_1
EXPLANATION: The `outputs` parameter must receive a Gradio output component — such as `gr.Textbox` — that defines how the function's return value is rendered in the UI. Assigning the raw string `"Sample response"` is incorrect because a string is not a Gradio component and provides no display format for the output.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: gr.Interface outputs parameter
QUESTION_ID: ff95d329-f589-4d0e-b4fb-1c635f48ca70
QUESTION_KEY: gradio_outputs_param_006_cfix
BASE_QUESTION_KEYS: gradio_outputs_param_006
QUESTION_TEXT: The given code has an error in the `outputs` parameter of `gr.Interface()`. Which change is the minimal correct fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_outputs_parameter
CODE: import gradio as gr
demo = gr.Interface(
    fn=lambda question, persona: "Sample response",
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=["Friendly", "Academic"], value="Friendly", label="Personality")
    ],
    outputs="Response",
    title="Study Assistant",
    description="Ask a question and get an answer."
)
demo.launch(debug=True)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: e7a48060-5833-4427-940f-f443168ea319
OPTION_1: Replace `outputs="Response"` with `outputs=gr.Textbox(lines=10, label="Response")` to use a proper Gradio output component
OPTION_2_ID: 780ad771-f4da-4d78-a33b-213d1ca6df48
OPTION_2: Replace `outputs="Response"` with `outputs=gr.Radio(choices=["Response"], label="Response")` to show output as a radio button
OPTION_3_ID: a3cffc1c-356e-4c29-a164-9744b72fd4ea
OPTION_3: Remove the `outputs` parameter entirely so Gradio infers the output type from the return value
OPTION_4_ID: 62b38bae-b43f-41a8-b18b-70e2a773d3f5
OPTION_4: Replace `outputs="Response"` with `outputs=["Response"]` to wrap the string in a list
CORRECT_OPTION: OPTION_1
EXPLANATION: The `outputs` parameter must be a Gradio output component that defines how the function's return value is displayed. Replacing `"Response"` with `gr.Textbox(lines=10, label="Response")` provides a valid component — matching the pattern shown in the reading material — and is the only change required to fix the error.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: interface_outputs_parameter
QUESTION_ID: 299c085c-bb16-4012-9037-16457e5d9daa
QUESTION_KEY: gradio_outputs_param_006_cfun
BASE_QUESTION_KEYS: gradio_outputs_param_006
QUESTION_TEXT: What does the given code snippet accomplish as a whole?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_outputs_parameter
CODE: import gradio as gr
def study_assistant(question, persona):
    return f"You asked ({persona}): {question}"
demo = gr.Interface(
    fn=study_assistant,
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=["Friendly", "Academic"], value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant",
    description="Ask a question and get an answer."
)
demo.launch(debug=True)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 708573bd-3cc1-4475-831b-47d41351d7a4
OPTION_1: It creates a Gradio web interface for `study_assistant` where the function's return value is displayed inside a Textbox output component in the UI.
OPTION_2_ID: 7c1d46ee-4e04-4cb5-a43c-48bb2c64675e
OPTION_2: It defines a `study_assistant` function and prints its return value directly to the console without creating any UI.
OPTION_3_ID: a478a111-2371-4987-90b9-188422f8369f
OPTION_3: It creates a Gradio interface that saves the function's return value to a file instead of displaying it on screen.
OPTION_4_ID: 3676ff0d-0f06-451a-ba4c-8337ecf5bc10
OPTION_4: It builds a UI where the `outputs` parameter controls the maximum number of characters the function is allowed to return.
CORRECT_OPTION: OPTION_1
EXPLANATION: The code defines a `study_assistant` function and wraps it in a `gr.Interface()`, passing `gr.Textbox(lines=10, label="Response")` to the `outputs` parameter. This tells Gradio to display the function's return value inside a Textbox component in the web UI. `demo.launch(debug=True)` starts the web server so the interface is accessible.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Creating the Gradio Interface
CONCEPT: gr.Interface outputs parameter
QUESTION_ID: 527530d7-4d1f-43f5-9c01-ad38eccf9538
QUESTION_KEY: gradio_outputs_param_006_clogic
BASE_QUESTION_KEYS: gradio_outputs_param_006
QUESTION_TEXT: In the given code, `outputs=gr.Textbox(lines=10, label="Response")` is passed to `gr.Interface`. What is the specific role of this component, and what would happen if it were replaced with `outputs=gr.Radio(choices=["Friendly", "Academic"], label="Response")`?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: interface_outputs_parameter
CODE: import gradio as gr
personalities = {
    "Friendly": "You are a friendly Study Assistant.",
    "Academic": "You are a professional university Professor."
}
def study_assistant(question, persona):
    system_prompt = personalities[persona]
    return f"[{persona}] Prompt used: {system_prompt[:30]}..."
demo = gr.Interface(
    fn=study_assistant,
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=list(personalities.keys()), value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant",
    description="Ask a question and get an answer."
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 727c129b-63f2-435b-a378-1b31f7fc0e5f
OPTION_1: `gr.Textbox` renders the return string as free text; replacing it with `gr.Radio` would be inappropriate because `gr.Radio` is designed for selecting from fixed choices, not displaying arbitrary text
OPTION_2_ID: 16782ed0-4295-4a77-b815-e51235c2652a
OPTION_2: `gr.Textbox` and `gr.Radio` are interchangeable for outputs; both display any string returned by the function identically
OPTION_3_ID: 01e6060e-a592-484e-8c22-1b04907a96a3
OPTION_3: `gr.Textbox` limits output to 10 characters per line; `gr.Radio` would remove that limit and display the full string
OPTION_4_ID: a2f4d4b4-6965-49d9-a060-6b9ece3c4bff
OPTION_4: `gr.Textbox` stores the return value in a database; `gr.Radio` would display it as a dropdown instead
CORRECT_OPTION: OPTION_1
EXPLANATION: The component assigned to `outputs` determines how the function's return value is rendered. `gr.Textbox` is designed to display arbitrary text strings, making it the appropriate choice for showing `study_assistant`'s return value. `gr.Radio` is an input selection component built for presenting a fixed set of choices to the user, not for rendering free-form text output.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Launching the App
CONCEPT: demo.launch(debug=True)
QUESTION_ID: 1b4f7b37-a252-48a0-b550-146af657b389
QUESTION_KEY: gradio_launch_009_co
BASE_QUESTION_KEYS: gradio_launch_009
QUESTION_TEXT: In the given code, `demo.launch(debug=True)` is called. If `debug=True` were changed to `debug=False`, what would be the effect on the running application?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: launching_gradio_app
CODE: import gradio as gr
def study_assistant(question, persona):
    return f"Answering '{question}' as {persona}"
demo = gr.Interface(
    fn=study_assistant,
    inputs=[gr.Textbox(label="Question"), gr.Radio(choices=["Friendly", "Academic"], label="Personality")],
    outputs=gr.Textbox(label="Response"),
    title="Study Assistant"
)
demo.launch(debug=True)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 79158a43-d899-4865-977f-780b87960618
OPTION_1: The web server still starts and the UI remains accessible, but debug information is no longer printed to the console
OPTION_2_ID: ad7f96c1-d1bd-44a5-af4b-c549d70c2129
OPTION_2: The web server does not start; `debug=False` prevents `.launch()` from running
OPTION_3_ID: 5f43670f-2539-4349-8f27-790a092d6c5e
OPTION_3: The interface is launched in read-only mode, preventing users from submitting inputs
OPTION_4_ID: 25ab2529-d1bd-4fd1-8b4d-16bc3a50a478
OPTION_4: The output component is hidden from the UI until `debug=True` is restored
CORRECT_OPTION: OPTION_1
EXPLANATION: `debug=True` enables additional debugging information in the console during development, as described in the reading material. Changing it to `debug=False` suppresses that extra output but does not affect whether the web server starts or whether the UI is accessible to users.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Launching the App
CONCEPT: launching_gradio_app
QUESTION_ID: 35500ac6-80b4-477c-afcd-8ed7e8398101
QUESTION_KEY: gradio_launch_009_cotf
BASE_QUESTION_KEYS: gradio_launch_009
QUESTION_TEXT: The given code starts the Gradio web server and makes the application accessible to users. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: launching_gradio_app
CODE: import gradio as gr
def greet(name):
    return "Hello, " + name + "!"
demo = gr.Interface(fn=greet, inputs=gr.Textbox(), outputs=gr.Textbox())
demo.launch(debug=True)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 392a15d1-83e3-41b2-97c4-a463af7a3378
OPTION_1: True
OPTION_2_ID: ea9dcdb4-1731-445b-8983-4c4af26c006b
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: `demo.launch(debug=True)` starts the Gradio web server, making the application run and accessible. The `debug=True` argument additionally prints debugging information to the console during development, but the core effect of `.launch()` is starting the server.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Launching the App
CONCEPT: demo.launch(debug=True)
QUESTION_ID: 785c331e-3e2f-4521-8c3a-bd2752a896ba
QUESTION_KEY: gradio_launch_009_cerr
BASE_QUESTION_KEYS: gradio_launch_009
QUESTION_TEXT: The given code contains one error related to launching the Gradio application. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: launching_gradio_app
CODE: import gradio as gr
def greet(name):
    return "Hello, " + name + "!"
demo = gr.Interface(fn=greet, inputs=gr.Textbox(), outputs=gr.Textbox())
gr.launch(debug=True)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: b2c9c46a-8596-45dd-b38f-9b209e89d842
OPTION_1: `.launch()` is called on the `gr` module instead of on the `demo` instance, so the server never starts
OPTION_2_ID: 48666182-8c17-4ea7-ad24-7abb6f963ef0
OPTION_2: `debug=True` is not a valid argument for `.launch()` and raises a TypeError
OPTION_3_ID: 846a1b69-1f5f-4342-99a9-ae34e986c556
OPTION_3: `gr.Interface` requires a `title` parameter before `.launch()` can be called successfully
OPTION_4_ID: d8de4a0e-76f8-4f3d-a9bc-e505ec845b2f
OPTION_4: The `greet` function must be passed again to `.launch()` for the server to start correctly
CORRECT_OPTION: OPTION_1
EXPLANATION: `.launch()` must be called on the specific `Interface` instance — here `demo.launch(debug=True)`. Writing `gr.launch(debug=True)` attempts to call a `launch` attribute on the `gradio` module itself, which does not exist, so the Gradio web server is never started for the defined interface.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Launching the App
CONCEPT: launching_gradio_app
QUESTION_ID: d31ce9a8-0d55-4683-8813-d8d80a48b83f
QUESTION_KEY: gradio_launch_009_cfix
BASE_QUESTION_KEYS: gradio_launch_009
QUESTION_TEXT: The given code has an error that prevents the Gradio application from launching. Which change is the minimal correct fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: launching_gradio_app
CODE: import gradio as gr
def greet(name):
    return "Hello, " + name + "!"
demo = gr.Interface(fn=greet, inputs=gr.Textbox(), outputs=gr.Textbox())
gr.launch(debug=True)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 24dbe3db-8bb3-4376-853e-3585ce4e4f3e
OPTION_1: Replace `gr.launch(debug=True)` with `demo.launch(debug=True)`
OPTION_2_ID: 4eaf98ec-3087-40b6-ae96-81d282cd7cab
OPTION_2: Replace `gr.launch(debug=True)` with `demo.launch(debug=False)`
OPTION_3_ID: 0410d1c5-a09a-416b-b3ea-7aacae994e6c
OPTION_3: Replace `gr.launch(debug=True)` with `gr.Interface.launch(debug=True)`
OPTION_4_ID: 09522602-112d-45dd-abc3-db820b052368
OPTION_4: Add `demo = gr.launch(debug=True)` on a new line after the existing `gr.launch(debug=True)` call
CORRECT_OPTION: OPTION_1
EXPLANATION: The error is that `.launch()` is called on the `gr` module rather than on the `demo` instance. The minimal fix is to change `gr.launch(debug=True)` to `demo.launch(debug=True)`, which correctly starts the Gradio web server for the defined interface. Changing `debug=True` to `debug=False` is an unrelated alteration and is not required to fix the launch error.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Launching the App
CONCEPT: demo.launch(debug=True)
QUESTION_ID: b459f329-4c09-4375-ac4b-b7c1f3bda47b
QUESTION_KEY: gradio_launch_009_cfun
BASE_QUESTION_KEYS: gradio_launch_009
QUESTION_TEXT: What does the given code accomplish as a whole?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: launching_gradio_app
CODE: import gradio as gr
def study_assistant(question, persona):
    return f"Answering '{question}' as {persona}"
demo = gr.Interface(
    fn=study_assistant,
    inputs=[gr.Textbox(label="Question"), gr.Radio(choices=["Friendly", "Academic"], label="Personality")],
    outputs=gr.Textbox(label="Response"),
    title="Study Assistant"
)
demo.launch(debug=True)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 947556ba-f33d-470c-9fc6-920e57028027
OPTION_1: Builds a Gradio interface for `study_assistant` and starts the web server with debug output enabled
OPTION_2_ID: d57c0c1d-6890-477c-86d7-5938063f9142
OPTION_2: Builds a Gradio interface and saves it as a static HTML file without starting a server
OPTION_3_ID: 175075b6-0991-4a23-a828-864c57f9a7a2
OPTION_3: Registers `study_assistant` with an external cloud service and returns a public URL
OPTION_4_ID: 6a0add97-bb45-43ee-bdcb-1ca13a18232c
OPTION_4: Validates the interface configuration and prints a summary report without starting a server
CORRECT_OPTION: OPTION_1
EXPLANATION: The code first constructs a `gr.Interface` that wires `study_assistant` to a Textbox and Radio input and a Textbox output. Calling `demo.launch(debug=True)` then starts the Gradio web server, making the application accessible to users and printing additional debugging information to the console during development.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building UI for Study Assistant with Gradio
SUB_TOPIC: Launching the App
CONCEPT: launching_gradio_app
QUESTION_ID: ca74dfe1-d9a0-4692-ae4a-af44912bc4a1
QUESTION_KEY: gradio_launch_009_clogic
BASE_QUESTION_KEYS: gradio_launch_009
QUESTION_TEXT: In the given code, what is the specific role of passing `debug=True` to `demo.launch()`?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: launching_gradio_app
CODE: import gradio as gr
def greet(name):
    return "Hello, " + name + "!"
demo = gr.Interface(fn=greet, inputs=gr.Textbox(), outputs=gr.Textbox())
demo.launch(debug=True)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 36bff96c-142c-487a-9d50-1969842f56de
OPTION_1: It causes additional debugging information to be printed to the console, which is useful during development
OPTION_2_ID: cb133a67-4885-4960-a757-a3cee0eeed51
OPTION_2: It prevents the Gradio server from starting until all inputs have been validated successfully
OPTION_3_ID: f36097a7-d11d-4fb6-bd01-34c412c8fa70
OPTION_3: It restricts access to the application so only the local machine can connect to the server
OPTION_4_ID: cf298f3e-8c08-4f19-8a81-e6d89d5c33f8
OPTION_4: It enables Gradio to automatically reload the interface whenever the source file changes
CORRECT_OPTION: OPTION_1
EXPLANATION: According to the reading material, passing `debug=True` to `.launch()` provides additional debugging information in the console. The server still starts normally; `debug=True` simply makes extra diagnostic output available, which is useful during development.
BLOOM_LEVEL: UNDERSTAND
-END-
