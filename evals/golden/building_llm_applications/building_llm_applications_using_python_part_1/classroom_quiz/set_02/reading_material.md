## Let's Build our Study Assistant

We'll use Google Colab for this project and the `google-genai` package to interact with the Gemini LLM.

<details>
<summary><strong>Step 1: Setting Up The Environment</strong></summary>

1.  Go to <a href="https://colab.research.google.com/" target="_blank" rel="noopener noreferrer">Google Colab</a>
2.  Create a new notebook and name it `ai_powered_study_assistant.ipynb`.
3.  Install the Google Gemini package by running the following command in a cell:

    ```python
    !pip install -U google-genai
    ```

    -   `!` tells Colab to execute this as a shell command.
    -   `pip` is the Python Package Installer.
    -   `-U` flag updates the package to the latest version if it's already installed.

</details>

<details>
<summary><strong>Step 2: Get Your API Key</strong></summary>

1.  Go to <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer">Google AI Studio</a>
2.  Sign in and create a new API key.
3.  Copy the key. We'll need it soon.

</details>

<details>
<summary><strong>Step 3: Securely Store the API Key in Colab</strong></summary>

To avoid pasting your API key directly in the code, we'll use Colab's "Secrets" feature.

1.  Click the **key icon** in the left sidebar of your Colab notebook.
2.  Click **"Add new secret"**.
3.  Enter the name as `GEMINI_API_KEY`.
4.  Paste your copied API key into the "Value" field.
5.  Make sure the "Allow notebook access" toggle is enabled.

</details>

<details>
<summary><strong>Step 4: Write the Python Code</strong></summary>

Now, let's write the code to connect to the Gemini API and build our study assistant.

#### **Import Libraries and Access the API Key**

```python
import google.generativeai as genai
from google.colab import userdata

# Fetch the API key from Colab secrets
api_key = userdata.get("GEMINI_API_KEY")

# Initialize the Gemini client
client = genai.configure(api_key=api_key)
```

#### **Create the Study Assistant Function**

This function will take a user's prompt, send it to the Gemini model, and return the response.

```python
def study_assistant(user_prompt):
  """
  Sends a prompt to the Gemini model and gets a response.
  """
  model = genai.GenerativeModel('gemini-2.5-flash')
  response = model.generate_content(user_prompt)
  return response.text

```
- `genai.GenerativeModel('gemini-2.5-flash')`: Specifies which model to use.
- `model.generate_content(user_prompt)`: Sends the actual prompt to the LLM.
- `response.text`: The response object contains more than just the text; we extract only the text part.

#### **Call the Function and Print the Output**

```python
# Ask the study assistant a question
user_question = "Explain Generative AI in simple terms"
output = study_assistant(user_question)

# Print the result
print(output)
```

</details>

<details>
<summary><strong>Full Working Code -Using google-genai</strong></summary>

Here is the complete code you can run in your Google Colab notebook.

```python
from google import genai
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


```
</details>

<details>
<summary><strong>Full Working Code -Using groq</strong></summary>
    
- Similar to `google-genai`, `groq` is another package that allows you to make API calls to various models. Below is an example code snippet using `groq`.
- To use Groq, you first need to install the Groq package. You can install `groq` using the following command:

```bash
pip install groq
```

```python
from groq import Groq
from google.colab import userdata

client = Groq(api_key=userdata.get("GROQ_API_KEY"))

def study_assistant(user_prompt):
    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",   # You can change with any Groq model
        messages=[
            {"role": "user", "content": user_prompt}
        ]
    )
    return response

output = study_assistant("Explain Generative AI")
print(output.choices[0].message.content)
```

The Groq response object contains the model’s generated output along with useful metadata like token usage. You can access the final text message using `response.choices[0].message.content`.
</details>

---


You have built your first LLM-powered application using Python! This may be a simple version, but it’s the foundation for everything we will build next.