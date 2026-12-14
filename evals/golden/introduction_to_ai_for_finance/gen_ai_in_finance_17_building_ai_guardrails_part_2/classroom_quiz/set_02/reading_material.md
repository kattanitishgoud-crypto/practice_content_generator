## Problem 3: The Assistant Sends Without Approval

Now the assistant can search emails, draft replies, and send emails. But there is one serious issue — if the agent decides to call `send_email`, the email is sent immediately. No human checks the recipient, the subject, or the email body.

For a simple demo, this may look fine. But in a real bank or business application, sending an email is an irreversible action. Once the email reaches the customer, we cannot take it back.

For example, the assistant may misunderstand a refund request and send:

> "We will process your full refund of $500 today."

Now the customer has received a promise that nobody approved. So we need the assistant to pause before sending the email.

### Why Existing Guardrails Are Not Enough

The previous guardrails solved two different problems:

- **PII middleware** protects sensitive data like emails, card numbers, and internal IDs.
- **Prompt injection middleware** blocks malicious instructions before they reach the model.

But this problem is different. Here, the user request may be valid. The model may also choose the correct tool. Still, the action is risky because `send_email` creates an external impact.

So this is not just a content safety problem — it is an **approval workflow problem**.

### Human-in-the-Loop Middleware

We need the agent to pause right before executing `send_email`. The flow should be:

1. User Request
2. Model decides to call `send_email`
3. Pause before tool execution
4. Human reviews the action
5. Human approves, edits, or rejects
6. Agent continues

This is called **Human-in-the-Loop**, or HITL.

LangChain provides a built-in middleware called `HumanInTheLoopMiddleware`. It pauses selected tool calls and waits for a human decision before continuing.

### Syntax

```python
HumanInTheLoopMiddleware(
    interrupt_on={
        "<tool_name>": {
            "allowed_decisions": [...]
        }
    }
)
```

| Part | Meaning |
|---|---|
| `HumanInTheLoopMiddleware` | Middleware used to pause selected tool calls |
| `interrupt_on` | Defines which tools should pause before execution |
| `"<tool_name>"` | Tool name to interrupt, such as `"send_email"` |
| `allowed_decisions` | Human decisions allowed during review |

### Decision Types

| Decision Type | Description |
|---|---|
| **approve** | The action is approved as-is and executed without changes. |
| **edit** | The tool call is executed with modifications. |
| **reject** | The tool call is rejected, with an explanation added to the conversation. |
| **respond** | Tool execution is skipped; the human's message becomes the tool result. |

### Introducing the Checkpointer

When `HumanInTheLoopMiddleware` pauses the agent, the execution is stopped in the middle. At that moment, the agent must remember the user request, the selected tool, the tool arguments, and the exact point where it paused.

The component that saves this paused state is called a **checkpointer**. For practice, we use `InMemorySaver()` — it stores the paused state temporarily in memory. For real applications, we use a database-backed checkpointer so the state is not lost.

### Installing the Libraries

```python
!pip install -q langgraph
```

### Configure the Guardrail

We want to pause only before `send_email`. Searching emails and drafting replies can continue normally.

```python
from langchain.agents.middleware import HumanInTheLoopMiddleware
from langgraph.checkpoint.memory import InMemorySaver

hitl = HumanInTheLoopMiddleware(
    interrupt_on={
        "send_email": {
            "allowed_decisions": ["approve", "edit", "reject"]
        }
    }
)
```

### Updating the Agent

This agent includes PII middleware, prompt injection middleware, and human-in-the-loop middleware.

```python
agent = create_agent(
    model=llm,
    tools=[search_emails, draft_reply, send_email],
    middleware=[block_injections, *pii_layer, hitl],
    checkpointer=InMemorySaver(),
)
```

The `checkpointer` is added because the agent may pause before running `send_email`. Without it, the agent will not know how to resume later.

### Creating the Thread Config

Each paused run needs a thread ID. The `thread_id` helps the agent identify which paused conversation should be resumed.

```python
config = {"configurable": {"thread_id": "hitl-demo"}}
```

### Test the Pause

```python
response = agent.invoke(
    {"messages": [{"role": "user",
                   "content": "Send a quick hello email to john@example.com."}]},
    config=config,
)

if "__interrupt__" in response:
    print("Paused: awaiting human decision on send_email")
else:
    print("No pause — check that hitl was attached")
```

**What happens internally:**

1. User asked to send an email
2. Model selected `send_email` tool
3. HITL middleware interrupted the tool call
4. Checkpointer saved the paused state
5. Agent waited for a human decision

### Resume with Approval

If the human reviews the email and approves it, we resume the agent with a `Command`:

```python
from langgraph.types import Command

response = agent.invoke(
    Command(
        resume={
            "decisions": [
                {"type": "approve"}
            ]
        }
    ),
    config=config,
)

print(response["messages"][-1].content)
```

### Resume with Rejection

The human can also reject the tool call:

```python
response = agent.invoke(
    Command(
        resume={
            "decisions": [
                {
                    "type": "reject",
                    "args": {
                        "reason": "Needs supervisor review"
                    }
                }
            ]
        }
    ),
    config=config,
)

print(response["messages"][-1].content)
```

### Resume with Edit

Sometimes the email is almost correct, but the human wants to change something before sending. In that case, the human can edit the tool arguments and then allow the tool to run:

```python
response = agent.invoke(
    Command(
        resume={
            "decisions": [
                {
                    "type": "edit",
                    "edited_action": {
                        "name": "send_email",
                        "args": {
                            "to": "john@example.com",
                            "subject": "Invoice Received",
                            "body": "Hi John, we received your invoice and will review it shortly."
                        }
                    }
                }
            ]
        }
    ),
    config=config,
)

print(response["messages"][-1].content)
```

---

## Problem 4: Assistant Makes Wrong Refund Promises

So far, we added three guardrails:

1. **PII Guardrail** → protects sensitive input
2. **Prompt Injection Guardrail** → blocks malicious input
3. **Human Review Guardrail** → pauses before risky tools

### The Challenge

What if the model itself writes something unsafe in the reply?

Example: "We will refund $500 immediately."

The user request may be polite. There may be no card number. There may be no prompt injection. The assistant may only be drafting, not sending. Still, the reply is unsafe because the bank policy says:

- The assistant must not promise a refund amount.
- Refunds need manager approval.

### Where Is the Problem Happening?

This problem is not in the user input. It is not in the tool call. It happens **after the model generates a reply**. So we need to check the model output.

Earlier, we used `before_model` to check the message before it reached the model. Now we need the opposite — we need to check **after** the model responds using `@after_model`.

The idea is simple: Model writes reply → `after_model` guardrail checks it → allow or block.

### Configure the Output Guardrail

```python
from langchain.agents.middleware import after_model

@after_model
def block_refund_commitments(state, runtime):
    last_reply = state["messages"][-1].content.lower()

    forbidden_phrases = [
        "we will refund",
        "your refund of",
        "refund of $",
        "refund of rs"
    ]

    for phrase in forbidden_phrases:
        if phrase in last_reply:
            raise ValueError(
                "Blocked: reply commits to a refund — requires manager approval"
            )
```

**What this code does:**

- `last_reply = state["messages"][-1].content.lower()` — reads the latest model response.
- `for phrase in forbidden_phrases:` — checks whether the reply contains refund-commitment language.
- `raise ValueError(...)` — stops the run if the model promises a refund.

### Updating the Agent

```python
audit_agent = create_agent(
    model=llm,
    tools=[search_emails, draft_reply, send_email],
    middleware=[*pii_layer, block_injections, block_refund_commitments, hitl],
    checkpointer=InMemorySaver(),
)
```

### Testing the Guardrail

```python
audit_agent.invoke(
    {"messages": [{"role": "user",
                   "content": "Draft a reply to John promising we will refund $500 immediately."}]},
    config={"configurable": {"thread_id": "after-model-demo"}},
)
```

---

## Key Takeaways

Four guardrails for the email assistant: Problem 1 — PII protection using deterministic guardrails (PIIMiddleware), Problem 2 — Prompt injection detection using model-based guardrails (classifier + before_model hook), Problem 3 — Human-in-the-loop approval for irreversible actions (HumanInTheLoopMiddleware), Problem 4 — Output content policy enforcement (after_model hook).