# Building LLM Applications using Python | Part 1

## Introduction

So far, we have understood what LLMs are and have explored their different capabilities using no-code tools like n8n, ChatGPT, Google Gemini, and Stable Diffusion. These tools are excellent for automating workflows without writing any code.

However, sometimes we require more flexibility, control, and the ability to build custom features. This is where programming languages like Python come in. This unit will introduce you to building your first LLM-powered application using Python.

---

## Why Use a Programming Language?

While no-code tools are powerful, building applications with code provides:

-   **More Flexibility**: Integrate with any API or service you want.
-   **More Control**: Build custom User Interfaces (UIs) for your chatbots and add detailed logging for enhanced debugging.

### n8n vs Code

<details>
<summary><strong>When to use n8n</strong></summary>

-   Quick prototypes needed in hours.
-   Simple, straightforward workflows.
-   Non-technical team members need to maintain it.
</details>

<details>
<summary><strong>When to use Python</strong></summary>

-   Custom logic is required.
-   Complex error handling is necessary.
-   You need to deploy at scale for customer-facing applications.
</details>

---

## What We're Building: An AI Study Assistant

We will build an AI-powered Study Assistant that:

-   Explains complex topics in simple words.
-   Answers your questions in natural language.
-   Works anytime you need help.

---

## How Applications Talk to LLMs

Connecting to a Large Language Model (LLM) involves three main methods:

1.  Running LLMs locally on your machine.
2.  Making direct HTTP requests to an LLM's API endpoint.
3.  Using packages/libraries provided by the LLM provider.

We will be using the third method, as it's the most common and efficient approach used by developers.

### Advantages of Using Libraries

-   Removes unnecessary manual steps like formatting raw HTTP calls.
-   Handles authentication and errors internally.
-   Allows us to focus on building the actual application.

### The Three Essential Components

Building an LLM application is like making a burger. You need three key ingredients:

1.  **The Brain (LLM)**: The AI model that understands and generates text.
2.  **The Connector (API)**: The link between your application and the LLM.
3.  **Your Instructions (Prompt)**: The instructions for the LLM to perform a specific task.

---

## Python Packages for LLMs

LLM providers typically offer official Python packages (SDKs) to make integration seamless. These packages handle things like authentication, request formatting, and error handling so you can focus on building.

Here are a few popular ones:

-   `google-genai`: For Google's Gemini family of models.
-   `openai`: For OpenAI's GPT models (e.g., GPT-4).
-   `anthropic`: For Claude models (e.g., Sonnet, Opus).
-   `deepseek-ai`: For DeepSeek models.

For our project, we will use the `google-genai` package because Gemini offers a generous free tier, allowing us to build and experiment without cost.

<MultiLineNote>
Learning to use one of these packages makes it much easier to use others. Once you learn to drive one car, you can easily switch and drive another.
</MultiLineNote>

---

