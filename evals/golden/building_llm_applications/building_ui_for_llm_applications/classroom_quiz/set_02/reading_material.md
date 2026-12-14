## Building UI for Study Assistant with Gradio

Let's integrate Gradio into our Study Assistant application step by step.

### Initial Python Code (from previous session)

Our **Study Assistant**, which answers questions with a chosen personality:

```python
from google import genai
from google.colab import userdata
from google.genai import types

client = genai.Client(api_key=userdata.get('GEMINI_API_KEY'))

personalities = {
  "Friendly":
  "You are a friendly, enthusiastic, and highly encouraging Study Assistant. Your goal is to break down complex concepts into simple, beginner-friendly explanations. Use analogies and real-world examples that beginners can relate to. Always ask a follow-up question to check understanding",
  "Academic":
  "You are a strictly academic, highly detailed, and professional university Professor. Use precise, formal terminology, cite key concepts and structure your response. Your goal is to break down complex concepts into simple, beginner-friendly explanations. Use analogies and real-world examples that beginners can relate to. Always ask a follow-up question to check understanding"
}

def study_assistant(question, persona):
    system_prompt = personalities[persona]

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        config=types.GenerateContentConfig(
            system_instruction=system_prompt,
            temperature=0.4,
            max_output_tokens=2000
        ),
        contents=question
    )
    return response.text

question = "What are LLMs?"
personality = "Friendly"
print(study_assistant(question, personality))
```

### Installing Gradio

First, install the Gradio library in your environment:

```python
!pip install -q gradio
```
-   `!pip install -q gradio`: This command installs the Gradio Python library. The `!` tells the environment (like Colab) to execute a shell command, `pip` is the Python package installer, and `-q` means "quiet" installation, suppressing verbose output.

### Importing Gradio
```python
import gradio as gr
```
-   `import gradio as gr`: This imports the Gradio library and assigns it the alias `gr` for easier use in code.

### Creating the Gradio Interface

Gradio provides a special class called `Interface` to quickly create a demo for your Python function.

#### Syntax for `Interface()`

The `gr.Interface()` class takes several key parameters:

-   `fn`: The Python function that Gradio should run when the user interacts with the UI.
-   `inputs`: Defines how to take input for your function (e.g., `gr.Textbox`, `gr.Radio`).
-   `outputs`: Defines how to display the output from your function.
-   `title`: The title of your application, displayed at the top of the UI.
-   `description`: A short description shown below the title.

#### Input and Output Types in Gradio

Gradio offers a variety of components for inputs and outputs:

-   **Inputs**: `gr.Textbox`, `gr.Radio`, `gr.Dropdown`, `gr.Image`, `gr.Slider`, etc.
-   **Outputs**: `gr.Textbox`, `gr.Image`, `gr.JSON`, `gr.Audio`, `gr.Plot`, etc.

#### Full Gradio UI Code for Study Assistant

Now, let's put it all together to create the Gradio interface for our `study_assistant` function:

```python
import gradio as gr
from google import genai
from google.genai import types
from google.colab import userdata

client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))

personalities = {
  "Friendly":
  """You are a friendly, enthusiastic, and highly encouraging Study Assistant. 
  Your goal is to break down complex concepts into simple, beginner-friendly explanations. 
  Use analogies and real-world examples that beginners can relate to. 
  Always ask a follow-up question to check understanding""",
  "Academic":
  """You are a strictly academic, highly detailed, and professional university Professor. 
  Use precise, formal terminology, cite key concepts and structure your response. 
  Your goal is to break down complex concepts into simple, beginner-friendly explanations. 
  Use analogies and real-world examples that beginners can relate to. 
  Always ask a follow-up question to check understanding"""
}

def study_assistant(question, persona):
    system_prompt = personalities[persona]

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        config=types.GenerateContentConfig(
            system_instruction=system_prompt,
            temperature=0.4,
            max_output_tokens=2000
        ),
        contents=question
    )
    return response.text

demo = gr.Interface(
    fn=study_assistant,
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=list(personalities.keys()), value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant",
    description="Ask a question and get an answer from your AI study assistant with a chosen personality."
)

```
### Launching the App

To make your Gradio application run and be accessible:

```python
demo.launch(debug=True)
```
-   `demo.launch(debug=True)`: This command starts the Gradio web server. 
- `debug=True` provides additional debugging information in the console, which is useful during development.

### Final Code

```python
import gradio as gr
from google import genai
from google.genai import types
from google.colab import userdata

client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))

personalities = {
  "Friendly":
  """You are a friendly, enthusiastic, and highly encouraging Study Assistant. 
  Your goal is to break down complex concepts into simple, beginner-friendly explanations. 
  Use analogies and real-world examples that beginners can relate to. 
  Always ask a follow-up question to check understanding""",
  "Academic":
  """You are a strictly academic, highly detailed, and professional university Professor. 
  Use precise, formal terminology, cite key concepts and structure your response. 
  Your goal is to break down complex concepts into simple, beginner-friendly explanations. 
  Use analogies and real-world examples that beginners can relate to. 
  Always ask a follow-up question to check understanding"""
}

def study_assistant(question, persona):
    system_prompt = personalities[persona]

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        config=types.GenerateContentConfig(
            system_instruction=system_prompt,
            temperature=0.4,
            max_output_tokens=2000
        ),
        contents=question
    )
    return response.text

demo = gr.Interface(
    fn=study_assistant,
    inputs=[
        gr.Textbox(lines=4, placeholder="Ask a question...", label="Question"),
        gr.Radio(choices=list(personalities.keys()), value="Friendly", label="Personality")
    ],
    outputs=gr.Textbox(lines=10, label="Response"),
    title="Study Assistant",
    description="Ask a question and get an answer from your AI study assistant with a chosen personality."
)

demo.launch(debug=True)
```