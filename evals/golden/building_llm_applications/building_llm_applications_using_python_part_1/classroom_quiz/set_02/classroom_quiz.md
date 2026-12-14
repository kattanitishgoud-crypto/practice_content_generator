TOPIC: Building an AI Study Assistant
SUB_TOPIC: Setting Up The Environment
CONCEPT: installing_gemini_package
QUESTION_ID: 75a232b5-73c8-4c6e-ac89-63cd7988921c
QUESTION_KEY: gemini_install_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: In the setup instructions, the command `!pip install -U google-genai` is used instead of `!pip install google-genai`. What does the material say the `-U` flag does?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_package_installation_flags
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5f3b2802-a358-47ad-a8e5-ae0fdc7456c9
OPTION_1: It installs the package only for the current user session
OPTION_2_ID: 532dfa74-6770-48b3-8316-9796198ca9a8
OPTION_2: It updates the package to the latest version if already installed
OPTION_3_ID: ddb771d4-28e5-4383-a434-63fe32f186a0
OPTION_3: It runs the installation without showing any progress output
OPTION_4_ID: 370f0f54-2837-421d-b3f4-d1afab4c9165
OPTION_4: It installs the package without downloading optional dependencies
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct because the material explicitly states that the `-U` flag updates the package to the latest version if it is already installed, rather than skipping installation when the package is present.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building an AI Study Assistant
SUB_TOPIC: Write the Python Code
CONCEPT: creating_assistant_function
QUESTION_ID: 9a908a7b-80f3-4d3a-b071-a2cfbda7652b
QUESTION_KEY: create_assistant_func_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Look at the `study_assistant` function below. A developer calls it twice: once with `"Explain Generative AI"` and once with `"Summarise the water cycle"`. What does this reveal about how the function is designed to accept input?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_function_prompt_input
CODE: from google import genai
from google.colab import userdata
client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))
def study_assistant(user_prompt):
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=user_prompt
    )
    return response
output1 = study_assistant("Explain Generative AI")
output2 = study_assistant("Summarise the water cycle")
print(output1.text)
print(output2.text)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: c973f30b-f407-4053-ab45-e3d243580bab
OPTION_1: The function only works when passed the exact string `"Explain Generative AI"` defined in the example
OPTION_2_ID: a1295da0-dee8-45f0-beb6-1bbcf663ccf4
OPTION_2: Any prompt string can be passed as `user_prompt` to query the model without changing the function body
OPTION_3_ID: 2d0cdc62-7863-4c44-b868-6307191847b0
OPTION_3: The function stores each prompt in Colab Secrets before forwarding it to the model
OPTION_4_ID: 596899aa-ecb0-4a16-9f2f-45501c1abe5a
OPTION_4: The function checks that both calls use the same prompt string before sending a request to the API
CORRECT_OPTION: OPTION_2
EXPLANATION: The `user_prompt` parameter acts as a placeholder that receives whatever string is passed when the function is called. Because `contents=user_prompt` forwards that value directly to `generate_content`, any prompt string — such as `"Explain Generative AI"` or `"Summarise the water cycle"` — can be used without modifying the function body, demonstrating that the function is designed to accept arbitrary prompt input.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building an AI-Powered Study Assistant
SUB_TOPIC: Writing the Python Code
CONCEPT: calling_generate_content
QUESTION_ID: 503d3227-44e0-4020-8478-2bf6b25ccd37
QUESTION_KEY: call_generate_content_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: In the code below, what is the purpose of the `contents` parameter passed to `client.models.generate_content()`?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: calling_generate_content
CODE: from google import genai
from google.colab import userdata
client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))
def study_assistant(user_prompt):
  response = client.models.generate_content(
    model="gemini-2.5-flash",
    contents=user_prompt
  )
  return response
output = study_assistant("Explain Generative AI")
print(output.text)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: c18bc255-0a68-4082-b2ac-0faf6f6125fb
OPTION_1: It specifies the output format the model should use when constructing its reply
OPTION_2_ID: a22107cf-26e2-4cf5-848c-11c39b3c446c
OPTION_2: It identifies which Gemini model version should handle the request
OPTION_3_ID: 2c29f410-c53a-4380-9e97-f9c93c329ee8
OPTION_3: It carries the actual prompt that is sent to the LLM for generation
OPTION_4_ID: 7d869069-dae5-4cfe-bf1a-ed34538702eb
OPTION_4: It sets the maximum number of tokens the model is allowed to return
CORRECT_OPTION: OPTION_3
EXPLANATION: The `contents` parameter receives `user_prompt` — the text string passed into `study_assistant()`. This is the actual prompt delivered to the Gemini model, which then generates a response based on it. The `model` parameter separately handles model selection, and token limits or output formats are not configured here.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building an AI-Powered Study Assistant
SUB_TOPIC: Writing the Python Code
CONCEPT: extracting_response_text
QUESTION_ID: 3fb7a007-2c7b-4ca1-aad6-8a909934afd3
QUESTION_KEY: extract_response_text_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Consider the following code used to build the study assistant. Why is `response.text` used on the last line instead of just `response`?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: extracting_response_text
CODE: def study_assistant(user_prompt):
  response = client.models.generate_content(
    model="gemini-2.5-flash",
    contents=user_prompt
  )
  return response
output = study_assistant("Explain Generative AI")
print(output.text)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 6ad38234-b945-457e-8e83-dce6a5321462
OPTION_1: `response` is a generator object that must be iterated before any content can be read
OPTION_2_ID: 7a686b60-6664-4d54-b631-0dd43aa4dd2d
OPTION_2: The response object contains more than just the text, so `.text` extracts only the text part
OPTION_3_ID: 597d6f66-d193-43b7-8528-1008c362ebf0
OPTION_3: Printing `response` directly raises a serialization error in the Colab environment
OPTION_4_ID: 6295b730-609c-4ce3-8c4f-27f8c98b84c2
OPTION_4: `.text` converts the response from bytes encoding to a UTF-8 string
CORRECT_OPTION: OPTION_2
EXPLANATION: The response object returned by `client.models.generate_content()` contains more than just the generated text — it includes metadata and other fields. Using `.text` on the response object extracts only the text portion of the model's reply, which is the human-readable answer we want to display.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building an AI Study Assistant
SUB_TOPIC: Write the Python Code
CONCEPT: creating_assistant_function
QUESTION_ID: 4e7a0f6d-e82b-4406-99bc-a4bcbe86f75c
QUESTION_KEY: create_assistant_func_001_cotf
BASE_QUESTION_KEYS: create_assistant_func_001
QUESTION_TEXT: The given code defines `study_assistant` so that calling it with `"Explain Generative AI"` and then calling it again with `"Summarise the water cycle"` both succeed without modifying the function body. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_function_prompt_input
CODE: from google import genai
from google.colab import userdata
client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))
def study_assistant(user_prompt):
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=user_prompt
    )
    return response
output1 = study_assistant("Explain Generative AI")
output2 = study_assistant("Summarise the water cycle")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 53cda1b4-0bbb-4e55-8eef-71731b8522e9
OPTION_1: True
OPTION_2_ID: 6e7f6d31-22a1-4aba-81ff-0cccefecc514
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: The `user_prompt` parameter is a generic placeholder that receives whatever string is passed at call time. Because `contents=user_prompt` forwards that value directly to `generate_content`, any string — including both `"Explain Generative AI"` and `"Summarise the water cycle"` — can be used in successive calls without altering the function body.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building an AI-Powered Study Assistant
SUB_TOPIC: Writing the Study Assistant Function
CONCEPT: Defining and calling the study_assistant function
QUESTION_ID: ed45a1af-f809-4ebc-bfc1-0c281bcb433c
QUESTION_KEY: create_assistant_func_001_cerr
BASE_QUESTION_KEYS: create_assistant_func_001
QUESTION_TEXT: The given code contains one error related to how the function accepts and forwards prompt input. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_function_prompt_input
CODE: from google import genai
from google.colab import userdata
client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))
def study_assistant():
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents="Explain Generative AI"
    )
    return response
output = study_assistant("Summarise the water cycle")
print(output.text)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: a4ef421c-df09-4245-bed6-1b1d81b00a65
OPTION_1: The function has no parameter, so the caller's prompt is never received or forwarded to the model
OPTION_2_ID: 4b8414eb-3c1c-40a6-95fc-7e8914284e30
OPTION_2: `client.models.generate_content` does not accept a `contents` keyword argument
OPTION_3_ID: 94dc4cb4-a213-4fe6-bdcf-f382a63dcb55
OPTION_3: `userdata.get` must be called inside the function rather than at module level
OPTION_4_ID: 6f8827c1-fbc7-44c8-b044-0ac7df857447
OPTION_4: `output.text` is not a valid attribute on the response object
CORRECT_OPTION: OPTION_1
EXPLANATION: `study_assistant()` is defined with no parameters, so calling it with `"Summarise the water cycle"` raises a `TypeError`. Even if that were bypassed, `contents` is hardcoded to `"Explain Generative AI"`, meaning the caller's prompt is never forwarded. The fix is to add a `user_prompt` parameter and pass it as `contents=user_prompt`.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building an AI Study Assistant
SUB_TOPIC: Write the Python Code
CONCEPT: creating_assistant_function
QUESTION_ID: b038f09d-d9e6-4cf5-bea3-f3984ffbcdbb
QUESTION_KEY: create_assistant_func_001_cfix
BASE_QUESTION_KEYS: create_assistant_func_001
QUESTION_TEXT: The given code has an error that prevents any caller-supplied prompt from reaching the model. What is the minimal fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_function_prompt_input
CODE: from google import genai
from google.colab import userdata
client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))
def study_assistant(user_prompt):
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents="Explain Generative AI"
    )
    return response
output = study_assistant("Summarise the water cycle")
print(output.text)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 59ddf01d-248e-4be9-80b3-62d9215d351d
OPTION_1: Replace `contents="Explain Generative AI"` with `contents=user_prompt`
OPTION_2_ID: 4d819bef-38b3-41a7-9934-ad1ca962e1f6
OPTION_2: Replace `user_prompt` in the function signature with `*args`
OPTION_3_ID: 3129bf05-a573-45d1-a4e2-aabe8b01add0
OPTION_3: Move the `client = genai.Client(...)` line inside the function body
OPTION_4_ID: 5f4e29e3-17c1-410e-bae2-9f95a6d7c116
OPTION_4: Change `return response` to `return response.text`
CORRECT_OPTION: OPTION_1
EXPLANATION: The parameter `user_prompt` correctly receives the caller's string, but `contents` is hardcoded to `"Explain Generative AI"`, so the received value is never forwarded to the model. The minimal fix is to replace that hardcoded string with `user_prompt`, making the line `contents=user_prompt`. No other change is needed.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building an AI Study Assistant
SUB_TOPIC: Write the Python Code
CONCEPT: creating_assistant_function
QUESTION_ID: f5479498-48c6-461c-8beb-55398cfbbf3e
QUESTION_KEY: create_assistant_func_001_cfun
BASE_QUESTION_KEYS: create_assistant_func_001
QUESTION_TEXT: What does the given code as a whole accomplish?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_function_prompt_input
CODE: from google import genai
from google.colab import userdata
client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))
def study_assistant(user_prompt):
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=user_prompt
    )
    return response
output = study_assistant("Explain Generative AI")
print(output.text)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: e543c2cd-8143-45a8-8cb0-e33f8801245e
OPTION_1: It defines a reusable function that accepts any prompt string, sends it to the Gemini model, and prints the model's text response
OPTION_2_ID: 04988c1f-fe41-422a-94f9-799ef7782318
OPTION_2: It stores the user's prompt securely in Colab Secrets and retrieves it before each API call
OPTION_3_ID: 33db658e-e974-4498-9c55-cbb23a579487
OPTION_3: It defines a function that always sends the same hardcoded question to the Gemini model and caches the result
OPTION_4_ID: 8e7f51d5-af69-4f98-ba08-eb9766ce20a1
OPTION_4: It installs the `google-genai` package and verifies the API key is valid before accepting any user input
CORRECT_OPTION: OPTION_1
EXPLANATION: The code initialises a Gemini client using an API key from Colab Secrets, defines `study_assistant` with a `user_prompt` parameter so any prompt string can be passed, calls `generate_content` with that prompt, and finally prints `output.text` — the text portion of the model's response. The function is reusable because the prompt is supplied by the caller, not hardcoded.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building an AI Study Assistant
SUB_TOPIC: Write the Python Code
CONCEPT: creating_assistant_function
QUESTION_ID: 64e83a7d-85fd-48be-9e73-677aeb3c76ff
QUESTION_KEY: create_assistant_func_001_clogic
BASE_QUESTION_KEYS: create_assistant_func_001
QUESTION_TEXT: In the given code, what is the role of the line `contents=user_prompt` inside `study_assistant`?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_function_prompt_input
CODE: from google import genai
from google.colab import userdata
client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))
def study_assistant(user_prompt):
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=user_prompt
    )
    return response
output = study_assistant("Summarise the water cycle")
print(output.text)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 4b4e8f73-3b44-45c8-a73f-746bbd7eabf6
OPTION_1: It forwards whatever string was passed into `user_prompt` to the model as the prompt to generate a response for
OPTION_2_ID: 0c5365ff-475c-43c4-9ccf-d16a10f0507b
OPTION_2: It saves the prompt string to a variable named `contents` in Colab Secrets for later retrieval
OPTION_3_ID: eec0b7ad-4b6d-4208-8f43-09c8f36f4442
OPTION_3: It checks whether `user_prompt` is non-empty before allowing the API call to proceed
OPTION_4_ID: 68288123-fa11-4eff-8295-8050fd45ac52
OPTION_4: It restricts the model to only accept prompts that match the string stored in `user_prompt` at import time
CORRECT_OPTION: OPTION_1
EXPLANATION: `contents=user_prompt` is a keyword argument passed to `generate_content`. It takes the value held in the `user_prompt` parameter — whatever string the caller supplied, in this case `"Summarise the water cycle"` — and passes it directly to the model as the prompt. This is the mechanism that makes the function work with any arbitrary input string.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building an AI-Powered Study Assistant
SUB_TOPIC: Writing the Python Code
CONCEPT: calling_generate_content
QUESTION_ID: beef47e7-4868-4fd6-957c-91c14acc0549
QUESTION_KEY: call_generate_content_001_cotf
BASE_QUESTION_KEYS: call_generate_content_001
QUESTION_TEXT: In the given code, the `contents` parameter and the `model` parameter inside `client.models.generate_content()` both receive the same value, `user_prompt`. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: calling_generate_content
CODE: from google import genai
from google.colab import userdata
client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))
def study_assistant(user_prompt):
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=user_prompt
    )
    return response
output = study_assistant("Explain Generative AI")
print(output.text)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 8440f957-2ea4-4b7e-a2f1-a00f1d81de24
OPTION_1: True
OPTION_2_ID: bc8cdf4a-eead-4ecc-bb7d-93ec7a2c1c64
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: The two parameters serve entirely different purposes and receive different values. `model` is assigned the string literal `"gemini-2.5-flash"`, which identifies which Gemini model version to use. `contents` is assigned `user_prompt`, the text prompt passed into `study_assistant()`. They are never the same value.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building an AI-Powered Study Assistant
SUB_TOPIC: Writing the Study Assistant Function
CONCEPT: Passing the correct argument to generate_content
QUESTION_ID: 26fa22d6-6ad5-4fcd-99ac-8009e0ecc9fe
QUESTION_KEY: call_generate_content_001_cerr
BASE_QUESTION_KEYS: call_generate_content_001
QUESTION_TEXT: The given code contains one error related to how the prompt is passed to the model. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: calling_generate_content
CODE: from google import genai
from google.colab import userdata
client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))
def study_assistant(user_prompt):
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents="gemini-2.5-flash"
    )
    return response
output = study_assistant("Explain Generative AI")
print(output.text)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 9ecf2b76-647b-469c-9a8c-9c6d16e27c6d
OPTION_1: `contents` is set to the model name string instead of `user_prompt`
OPTION_2_ID: b627adce-16bb-4bda-a6c9-60dd5fcc39e3
OPTION_2: `model` should be set to `user_prompt` instead of the model name string
OPTION_3_ID: cf0fd290-8b4a-4f93-9040-cee44db69e3c
OPTION_3: `client.models.generate_content()` cannot accept a `contents` parameter
OPTION_4_ID: f2b2e98d-07a7-4829-86ff-db02c7ae88f8
OPTION_4: The function should use `client.models.generate_text()` instead
CORRECT_OPTION: OPTION_1
EXPLANATION: `contents` is the parameter that carries the actual prompt to the LLM. Here it is mistakenly assigned the literal string `"gemini-2.5-flash"` — the model name — instead of `user_prompt`. This means the user's question is never delivered to the model; the model name is sent as the prompt instead.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building an AI-Powered Study Assistant
SUB_TOPIC: Writing the Python Code
CONCEPT: calling_generate_content
QUESTION_ID: feb7b61f-d0d2-46ef-a57e-8e367305960a
QUESTION_KEY: call_generate_content_001_cfix
BASE_QUESTION_KEYS: call_generate_content_001
QUESTION_TEXT: The given code has an error in how the prompt is passed to `client.models.generate_content()`. Which change is the minimal fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: calling_generate_content
CODE: from google import genai
from google.colab import userdata
client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))
def study_assistant(user_prompt):
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents="Explain Generative AI"
    )
    return response
output = study_assistant("Explain Generative AI")
print(output.text)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 4ef6962d-c3fb-48ad-aa65-006ac50ddc14
OPTION_1: Replace `contents="Explain Generative AI"` with `contents=user_prompt`
OPTION_2_ID: c8753861-8068-4fc0-bf36-733df111dbdf
OPTION_2: Replace `model="gemini-2.5-flash"` with `model=user_prompt`
OPTION_3_ID: 5aa7b73d-2298-4f6d-891a-d784f0da1093
OPTION_3: Remove the `contents` parameter entirely and pass `user_prompt` as a positional argument to `generate_content()`
OPTION_4_ID: fde27709-e405-4460-8774-e3ea82e4149e
OPTION_4: Change `return response` to `return response.text` and remove the `contents` parameter
CORRECT_OPTION: OPTION_1
EXPLANATION: The `contents` parameter must receive `user_prompt` — the variable holding whatever prompt the caller passes in — so that any question sent to `study_assistant()` is forwarded to the model. Hard-coding `"Explain Generative AI"` as the value of `contents` means the function ignores its argument and always sends the same fixed string. Replacing it with `contents=user_prompt` is the single minimal change that fixes this.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building an AI-Powered Study Assistant
SUB_TOPIC: Writing the Study Assistant Function
CONCEPT: Overall function of the study assistant code
QUESTION_ID: da4e9623-56c3-4494-a509-17fe42dd2a96
QUESTION_KEY: call_generate_content_001_cfun
BASE_QUESTION_KEYS: call_generate_content_001
QUESTION_TEXT: What does the given code as a whole accomplish?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: calling_generate_content
CODE: from google import genai
from google.colab import userdata
client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))
def study_assistant(user_prompt):
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=user_prompt
    )
    return response
output = study_assistant("Explain Generative AI")
print(output.text)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 2a9eb73e-d8a1-4274-80e2-8e1ea739c5bc
OPTION_1: Connects to the Gemini API, sends the prompt to the model, and prints the text reply
OPTION_2_ID: 7735dc77-9336-4de8-91a9-df59c27a18e4
OPTION_2: Installs the google-genai package and saves the model's configuration to a file
OPTION_3_ID: d92c6038-f951-4576-a8c4-5c0268bb0e17
OPTION_3: Retrieves a pre-stored answer from a local cache and prints it to the console
OPTION_4_ID: 21a68571-12a8-455e-811d-242958702860
OPTION_4: Sends the API key as the prompt and prints the resulting authentication token
CORRECT_OPTION: OPTION_1
EXPLANATION: The code initialises a Gemini client using the API key from Colab secrets, defines `study_assistant()` which calls `client.models.generate_content()` with the user's prompt, then invokes the function with "Explain Generative AI". The returned response object's `.text` attribute is printed to the console.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building an AI-Powered Study Assistant
SUB_TOPIC: Writing the Study Assistant Function
CONCEPT: Role of return response in the study_assistant function
QUESTION_ID: 03e3380d-1315-4cf5-9b80-82b30a52d841
QUESTION_KEY: call_generate_content_001_clogic
BASE_QUESTION_KEYS: call_generate_content_001
QUESTION_TEXT: In the given code, what is the role of `return response` inside `study_assistant()`?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: calling_generate_content
CODE: from google import genai
from google.colab import userdata
client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))
def study_assistant(user_prompt):
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=user_prompt
    )
    return response
output = study_assistant("Explain Generative AI")
print(output.text)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: ed59f7c7-86ce-4e15-b127-fdb3e0b96f67
OPTION_1: It passes the full response object to the caller so attributes like `.text` can be accessed outside the function
OPTION_2_ID: 31278a0b-7dd8-4fa8-aec9-017ae5469e41
OPTION_2: It immediately prints the model's text reply to the console before the function exits
OPTION_3_ID: e92f61bb-be24-4736-932e-fb79ac906004
OPTION_3: It sends the response back to the Gemini API to confirm receipt of the request
OPTION_4_ID: 7179415a-96b3-42b3-bc80-2656cc25140d
OPTION_4: It discards the response and signals that the function completed without errors
CORRECT_OPTION: OPTION_1
EXPLANATION: `client.models.generate_content()` returns a response object containing more than just the text. By returning the entire object, the function lets the caller access any attribute it needs — here, `output.text` on the next line. Without `return response`, the caller would receive `None` and could not access `.text`.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building an AI-Powered Study Assistant
SUB_TOPIC: Writing the Study Assistant Function
CONCEPT: Accessing response.text vs the full response object
QUESTION_ID: 9a047d2a-b0d6-45d8-88d6-ac01673326fa
QUESTION_KEY: extract_response_text_001_cotf
BASE_QUESTION_KEYS: extract_response_text_001
QUESTION_TEXT: The given code correctly prints only the text portion of the model's reply to the console. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: extracting_response_text
CODE: from google import genai
from google.colab import userdata
client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))
def study_assistant(user_prompt):
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=user_prompt
    )
    return response.text
output = study_assistant("Explain Generative AI")
print(output)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: be8d62a3-2eae-465a-b531-02623a2a79c3
OPTION_1: True
OPTION_2_ID: 90026f5c-6b01-4f1a-8e6d-521891b313e5
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: Inside `study_assistant`, `response.text` extracts only the text portion of the response object before returning it. The reading material states that `.text` is used to extract only the text part. `output` therefore holds just the text string, and `print(output)` prints only that text — so the statement is True.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building an AI-Powered Study Assistant
SUB_TOPIC: Writing the Study Assistant Function
CONCEPT: Accessing response.text vs the full response object
QUESTION_ID: 5f647d7a-a4d9-4539-9197-75cd575aaf37
QUESTION_KEY: extract_response_text_001_cerr
BASE_QUESTION_KEYS: extract_response_text_001
QUESTION_TEXT: The given code contains an error that prevents it from printing only the text portion of the model's reply. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: extracting_response_text
CODE: from google import genai
from google.colab import userdata
client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))
def study_assistant(user_prompt):
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=user_prompt
    )
    return response
output = study_assistant("Explain Generative AI")
print(output)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 258c4f7f-0574-4e6d-9964-20dec395307d
OPTION_1: `return response` returns the full object; `.text` is never used to extract the text
OPTION_2_ID: 3dc9271c-9f2c-44c8-87d1-d343b48efa64
OPTION_2: `contents=user_prompt` should be `text=user_prompt` to get a text-only reply
OPTION_3_ID: 8bdae789-7bb4-4182-8101-7d6ca3196274
OPTION_3: `str(response)` must be called before returning to convert the object to text
OPTION_4_ID: 9059bd3e-0020-4af4-ae0b-5bac7dd8fb31
OPTION_4: `study_assistant` must accept no arguments for the model to reply with text
CORRECT_OPTION: OPTION_1
EXPLANATION: The response object returned by `client.models.generate_content()` contains more than just the generated text. The reading material states that `.text` must be used to extract only the text part. Because the function returns the entire `response` object and `print(output)` prints it directly, the text is not isolated. The fix is to use `print(output.text)` or return `response.text`.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building an AI-Powered Study Assistant
SUB_TOPIC: Writing the Python Code
CONCEPT: extracting_response_text
QUESTION_ID: 5dac5cb4-12c7-419f-ac31-f72586950e7a
QUESTION_KEY: extract_response_text_001_cfix
BASE_QUESTION_KEYS: extract_response_text_001
QUESTION_TEXT: The given code does not print only the text portion of the model's reply. What is the minimal fix to correct this?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: extracting_response_text
CODE: from google import genai
from google.colab import userdata
client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))
def study_assistant(user_prompt):
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=user_prompt
    )
    return response
output = study_assistant("Explain Generative AI")
print(output)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: aa9bb79e-6f6e-46af-8c30-0888b1f5d09b
OPTION_1: Replace `print(output)` with `print(output.text)`
OPTION_2_ID: 7c688068-6614-46b4-8040-3d703b5e45ca
OPTION_2: Replace `return response` with `return str(response)`
OPTION_3_ID: 4b121564-eaf4-4a4a-bf02-1215aed8b585
OPTION_3: Replace `contents=user_prompt` with `text=user_prompt`
OPTION_4_ID: b05b966c-320c-44ec-bf79-f83fce107c16
OPTION_4: Replace `print(output)` with `print(output[0])`
CORRECT_OPTION: OPTION_1
EXPLANATION: The response object holds more than just the generated text. Changing `print(output)` to `print(output.text)` is the minimal fix — it accesses the `.text` attribute of the response object to extract and print only the text portion of the model's reply, which is exactly what the reading material prescribes.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building an AI-Powered Study Assistant
SUB_TOPIC: Writing the Python Code
CONCEPT: extracting_response_text
QUESTION_ID: 7867c239-9a14-47b6-b2c5-87c29796dc19
QUESTION_KEY: extract_response_text_001_cfun
BASE_QUESTION_KEYS: extract_response_text_001
QUESTION_TEXT: What does the given code accomplish as a whole?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: extracting_response_text
CODE: from google import genai
from google.colab import userdata
client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))
def study_assistant(user_prompt):
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=user_prompt
    )
    return response
output = study_assistant("Explain Generative AI")
print(output.text)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 265b8a9d-f550-4c4a-b620-c516500c44ff
OPTION_1: It initialises a Gemini client, sends a prompt to the model, and prints only the text portion of the model's reply
OPTION_2_ID: a3a3effd-ee3f-431f-bcf4-0f9fdb57cb01
OPTION_2: It initialises a Gemini client, sends a prompt to the model, and prints the entire response object including metadata
OPTION_3_ID: 0e57ee96-8aba-4696-9b03-52991cbb1661
OPTION_3: It installs the `google-genai` package and verifies the API key is valid before making any model call
OPTION_4_ID: 85a12619-3abb-480b-a9c4-69afea92be69
OPTION_4: It sends a prompt to the model and stores the raw bytes of the response in the variable `output`
CORRECT_OPTION: OPTION_1
EXPLANATION: The code sets up a Gemini client using the stored API key, defines a function that sends a user prompt to `gemini-2.5-flash` and returns the full response object, then calls that function and uses `output.text` to extract and print only the text portion of the model's reply — not the full object with its metadata.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building an AI-Powered Study Assistant
SUB_TOPIC: Writing the Study Assistant Function
CONCEPT: Role of response.text in extracting the model's reply
QUESTION_ID: bd8ac99b-2973-434a-97bf-fe849f19940b
QUESTION_KEY: extract_response_text_001_clogic
BASE_QUESTION_KEYS: extract_response_text_001
QUESTION_TEXT: In the given code, what is the role of `response.text` inside the `study_assistant` function?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: extracting_response_text
CODE: from google import genai
from google.colab import userdata
client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))
def study_assistant(user_prompt):
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=user_prompt
    )
    return response.text
output = study_assistant("Explain Generative AI")
print(output)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: be41a7e7-b702-47a8-b133-3359c6a70529
OPTION_1: It extracts only the text part from the response object so just the generated reply is returned
OPTION_2_ID: d06d37bc-6402-48a1-a115-58e309496731
OPTION_2: It decodes the response from bytes into a readable string before returning it
OPTION_3_ID: 29fac1fc-209d-414b-bfb8-6daae1a01bbf
OPTION_3: It collects all streamed chunks from the response into a single string
OPTION_4_ID: e2098471-c12f-4a96-a834-48aa9c596ec2
OPTION_4: It serialises the entire response object into a JSON-formatted string
CORRECT_OPTION: OPTION_1
EXPLANATION: The reading material states that the response object contains more than just the text, and that `.text` is used to extract only the text part. Accessing `response.text` therefore isolates the generated reply from the rest of the response object, which is what gets returned by the function and subsequently printed.
BLOOM_LEVEL: UNDERSTAND
-END-
