## 3. Prompt Chaining

Prompt chaining is a technique where a task is broken down into a series of smaller prompts. The output from one prompt is used as the input for the next, guiding the model to produce a more coherent and accurate final result.


### Implementation Steps

1. Split the task into smaller, logical subtasks.
2. Write clear prompts for each step.
3. Pass the output of one step sequentially as input to the next.

### Example: Creating a Revision Sheet

**Task**: Create a summary of a topic, generate questions from it, and combine both into a final revision sheet.
**Example:**

- Initial Code:

```python
from google import genai
from google.colab import userdata

client = genai.Client(api_key=userdata.get("GEMINI_API_KEY"))

# Revision buddy Function
def revision_buddy(user_prompt):
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=user_prompt
    )
    return response.text
response = revision_buddy("Explain about Generative AI")
print("Output:\n", response)

```

1. Chain Step 1: Summarize the topic

```python
summary = revision_buddy("Summarize Operating System basics in bullet points.")
print("SUMMARY:\n", summary)
```

2. Chain Step 2: Create Questions

Second step uses the result from the first step - this is Prompt Chaining

```python
questions = revision_buddy(f"Generate 5 exam questions from this summary:\n{summary}")
print("\nQUESTIONS:\n", questions)
```

3. Chain Step 3: Create Final Revision Sheet

Subsequent step uses the result from previous steps — this is Prompt Chaining

```python
revision_sheet = revision_buddy(
    f"Create a final revision sheet using this summary and questions.\n"
    f"Summary:\n{summary}\nQuestions:\n{questions}"
)
print("\nREVISION SHEET:\n", revision_sheet)
```
---

## 4. Prompt Base

PromptBase is a marketplace website where people can buy and sell high-quality prompts for AI tools like ChatGPT, DALL-E, and Midjourney.

<MultiLineNote>
Free prompts are also available in PromptBase
</MultiLineNote>

### Getting Started on PromptBase

1.  **Make an account** in <a href="https://promptbase.com/" target="_blank">PromptBase</a> and set up your profile.
2.  **Upload prompts** that are clear, creative, and have been tested.
3.  **Use relevant keywords** so people can find your prompts easily.

---

## 5. General Effective Prompting Tips

### Clarity
Use simple and clear wording so the AI understands exactly what you want.

*   **Generic Prompt:** “Describe a cell”
*   **Precise Prompt:** “Describe the parts of a human cell in 3 sentences: nucleus, cytoplasm, and membrane”

### Specificity
Add details like length, tone, or format to get a more precise answer.

*   **Generic Prompt:** “Write a story”
*   **Precise Prompt:** “Write a 500-word detective story set in London in the 1920s about a missing painting”

### Contextual Awareness
Give background information, such as who the answer is for (audience), what role the AI should play, or the situation.

*   **Generic Prompt:** “What are the causes of the French Revolution?”
*   **Precise Prompt:** “You are a high school teacher. Explain 3 causes of the French Revolution in simple words for students”

### Output Guidance
Tell the AI the exact format or structure you expect in the output.

*   **Generic Prompt:** “Compare iPhone and Android”
*   **Precise Prompt:** “Make a comparison table with columns for price, features, and ecosystem, then add a 2-sentence conclusion”

### Adaptability
Use reusable prompt templates for consistent results across similar tasks.

*   **Template:** 

```
Summarize [topic] in 3 bullet points for [audience]. Add one real-world example.
```