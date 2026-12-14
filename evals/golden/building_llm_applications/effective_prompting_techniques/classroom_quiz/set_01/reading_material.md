# **Setting Up Workspace for the Project Discussed in the Session**

- Session Initial Code: <a href="https://colab.research.google.com/drive/1Y-SxjBVklwFmXCDJCdXEzrkVtYBBOeMq?usp=sharing" target="_blank">Click to open</a>
- Open the Colab Notebook and start coding

# Effective Prompting Techniques

## Introduction

Effective prompting is crucial for getting the best results from Large Language Models (LLMs). When instructions are given in plain paragraphs, AI may miss details, skip steps, or format answers inconsistently. This guide covers several advanced techniques to help you create clear, structured, and powerful prompts.

---

## 1. Structured Prompting

Structured prompting is a method of writing prompts in formal formats like JSON or TOON to guide the AI in producing clear, organized, and consistent responses. Instead of guessing your intent, the model is told exactly what you want.

### Problem with Unstructured Prompts

When instructions are given in plain paragraphs, an AI might:

- Miss important details
- Skip steps in a multi-step task
- Format the output inconsistently

This can lead to incorrect, messy, or unpredictable results.

### Structured Prompting with JSON

Using JSON format in your prompts helps in defining the task and the desired output structure clearly.

**Example 1: Normal vs. JSON Prompt**

*   **Normal Prompt:**

    ```
    Provide summary about Generative AI in 300 words
    ```
*   **JSON Prompt:**

    ```json
    {
      "task": "summarize_topic",
      "topic": "Generative AI",
      "style": "informative and clear",
      "length": "approximately 300 words"
    }
    ```
The JSON version is more explicit, leading to a crisper and more relevant response.

**Example 2: Data Extraction**

```json
{
  "task": "extract_order_details",
  "output_format": {
    "customer_name": "",
    "phone": "",
    "product": "",
    "quantity": "",
    "delivery_location": ""
  },
  "text": "Hi, I want to order 2 iPhones for delivery to Bangalore. My name is Riya, phone number 9876543210."
}
```

### When to Use Structured Prompting

1.  **Data extraction** for automation.
2.  When you want **accurate and clear responses**.
3.  When sending AI output to a **backend API or database**.
- When working with **Multi-step agent workflows**

### Benefits of Structured Prompting

- Makes AI answers organized and predictable.
- Minimizes errors and misinterpretations.
- Saves time in parsing and debugging the output.

### The TOON Format: A More Efficient Alternative

A problem with JSON is its verbosity. It uses a lot of punctuation (`{}`, `[]`, `"`, `:`, `,`) and repeats keys, which consumes more tokens and increases costs.

**Token-Oriented Object Notation (TOON)** is a lightweight format that uses minimal punctuation, reducing token count and cost.

**JSON vs. TOON Comparison**

 **Example:**
JSON prompt:

 ```json
 {
  "task": "extract_order_details",
  "output_format": {
    "customer_name": "",
    "phone": "",
    "product": "",
    "quantity": "",
    "delivery_location": ""
  },
  "text": "Hi, I want to order 2 iPhones for delivery to Bangalore. My name is Riya, phone number 1234567890."
} 
``` 
Tokens used in JSON Prompt: ~105-110

TOON Prompt:

```Toon
task: extract_order_details
fields[5]{customer_name,phone,product,quantity,delivery_location}:
Hi, I want to order 2 iPhones for delivery to Bangalore. My name is Riya, phone number 1234567890.

```
Tokens used in TOON Prompt: ~70-75

### Why TOON Produces Better Results

- **Schema Declared Once**: TOON lists all field names once.
- **Minimal Punctuation**: It uses CSV-style rows.
- **Explicit Array Length**: TOON shows (used [5] in the above example) to indicate the number of fields.

---

## 2. Meta Prompting

Meta-prompting involves using the language model itself to generate or improve prompts before you use them for the final task.

### Why Use Meta Prompting?

- Gets better, clearer, and more creative answers.
- Saves time by reducing trial-and-error with prompts.
- Helps with complex or multi-step problems

### Example 1


    You are an expert prompt engineer. Your task is to create an effective prompt for {generating product descriptions}. Consider including guidelines for tone, structure, and key elements to include. The prompt should instruct the AI to: {write compelling, accurate, and concise descriptions for 
    various products on an e-commerce website} 

    
    
### Example 2

Instead of a basic prompt, you use a meta-prompt to first generate a better prompt.

*   **Basic Prompt:**

    ```
    “Write an SEO-optimized blog about why LLMs are important
    ```
    
*   **Meta-prompt:**

    ```
    You are a wizard prompt engineer. You write very bespoke, detailed, and succinct prompts. I want you to write me a prompt that will {{ write a blog about importance of LLM with SEO optimization }}
    ```

The model will first generate a highly detailed prompt, which you can then use to get a superior final output.

---

