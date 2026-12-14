**Setting Up Colab Notebook for the Project Discussed in the Session**

- Session Initial Code : <a href="https://colab.research.google.com/drive/1Gr4egBKuvaPZhGCd9YMq7SIepNbnaKzK"  target="_blank">Click to open</a>
- Open the Colab Notebook and start coding

# Tool Use & Function Calling in LLMs

## Introduction

So far, we have explored how to build applications that provide answers based on a Large Language Model's existing knowledge. But what happens when we need our application to access real-time data or interact with external systems? This session introduces **Tool Use**, also known as **Function Calling**, a powerful feature that allows LLMs to connect with external resources to perform tasks and retrieve dynamic information.

---

## The Problem: LLM Knowledge Limitations

LLMs are trained on vast datasets, but this knowledge is static and has a "knowledge cutoff" date. They do not have access to any information or events that occurred after their training was completed.

If you ask an LLM for current, real-time information without access to external tools, it cannot provide an accurate answer.

<details>
<summary><strong>Example: Asking for Current Information</strong></summary>

Let's ask a model for the latest iPhone, instructing it not to use a web search.

```
"Can you recommend the latest iPhone model (do not use web search)?"
```

Models like GPT, Gemini, and Claude will likely provide information about models that were the latest at the time their training data was collected, not the actual latest model available today.

</details>

This limitation prevents us from building applications that require real-time data, such as:

-   Current weather conditions
-   Live stock prices
-   Latest news headlines
-   Real-time sports scores
-   Today's calendar events

The solution to this is **Tool Calling**.

---

## What is Tool/Function Calling?
**Tool calling** (function calling) is a  powerful feature that allows LLMs to interact with external resources

This is different from how we used tools in a no-code platform like n8n. In n8n, the platform itself

- Manages tool connections. 
- Formats tool inputs / outputs
- Coordinates between LLM and tools

Now let us understand how we can integrate tools to LLMs in Python

---

## Let's Build: A Real-Time Weather Application

To understand how function calling works in practice, we will build a Python application that can provide the current weather for any city.

### Initial Code

we will be using the the following code to make calls to LLMs.



```bash
!pip install groq
```

```python
from google.colab import userdata
from groq import Groq

client = Groq(
  api_key=userdata.get('GROQ_API_KEY')
)

response = client.chat.completions.create(
  messages=[ {
    "role": "user",
    "content": "What is the current weather in hyderabad",
  }], model="llama-3.3-70b-versatile",
)
print(response.choices[0].message.content)
```



### Prerequisites

-   A **<a href="https://console.groq.com/keys" target="_blank">Groq API Key</a>** to access LLMs.
-   An **<a href="https://home.openweathermap.org/api_keys" target="_blank">OpenWeatherMap API Key</a>** to get real-time weather data.
- The URL Endpoint:

    ```
    http://api.openweathermap.org/data/2.5/weather?q={location}&units=metric&appid={api_key}
    ```

<MultiLineNote>
Your OpenWeather API key will be activated automatically within 2 hours upon successful registration
</MultiLineNote>
-   Python environment with the `groq` and `requests` packages installed.

### Platform Support for Function Calling


Many LLM platforms now provide support for function calling, allowing their models to interact with external tools:

-   **OpenAI**: GPT models (e.g., `gpt-5`)
-   **Claude**: Anthropic's models (e.g., `claude-opus-4.5`)
-   **Gemini**: Google's models (e.g., `gemini-3-pro-preview`)
-   **Cohere**: Cohere's models (e.g., `command-a-03-2025`)
-   **Groq**: Supports various models, including Llama (e.g., `llama-3.3-70b-versatile`)
-   **Mistral AI**: Mistral's models (e.g., `mistral-large-latest`)

Let us use **Groq** for our weather application:

-   Groq is a platform that provides multiple AI models, including llama models.
-  Groq enables function calling by accepting a list of functions(tools) and returning structured JSON arguments from supported models

## Step 1: Create the Weather Function

First, we need a Python function that can fetch weather data from the OpenWeatherMap API. We'll use the `requests` library to make the API call.

<details>
<summary><strong>Code to Get Weather Information</strong></summary>

This function takes a `location`, calls the weather API, and returns a simplified dictionary with the key weather details.

```python
import json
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

# Example usage:
# print(get_weather("Hyderabad"))
```

</details>

<MultiLineNote>
This `get_weather` function is just one example. You can replace it with any functionality you need - sending emails, calculations, or calling any other external API.
</MultiLineNote>

