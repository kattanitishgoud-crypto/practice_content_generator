TOPIC: Building AI Guardrails
SUB_TOPIC: PII Middleware Strategies
CONCEPT: understanding_pii_middleware_strategies
QUESTION_ID: 30c73095-de97-40b2-854a-2c277ea7630e
QUESTION_KEY: q01_v2
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A developer needs to protect credit card numbers so that only the last four digits remain visible to the model. Which PIIMiddleware strategy should they choose?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_pii_middleware_strategies
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2beb2b6b-f3d9-4151-b73a-1b48e2df3c17
OPTION_1: redact
OPTION_2_ID: 74738334-cdc1-4888-a987-5551593a8e50
OPTION_2: mask
OPTION_3_ID: 269a3b0c-5975-4679-9e5a-a26fe0b6b689
OPTION_3: hash
OPTION_4_ID: acdf3103-4775-450f-9950-aa98a8858756
OPTION_4: block
CORRECT_OPTION: OPTION_2
EXPLANATION: The `mask` strategy partially obscures the value — for example, showing only the last four digits of a card number — while `redact` replaces the entire value, `hash` replaces it with a deterministic hash, and `block` raises an exception.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building AI Guardrails
SUB_TOPIC: PII Middleware
CONCEPT: configuring_pii_guardrail
QUESTION_ID: b654a97d-8390-4064-9046-660fb0fd5184
QUESTION_KEY: q02_cfib
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: The code below configures PII middleware for an email assistant. Fill in the blank so that email addresses are fully replaced with a placeholder like `[REDACTED_EMAIL]` before reaching the model.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: FIB_CODING
LEARNING_OUTCOME: configure_pii_redact_strategy
CODE: from langchain.agents.middleware import PIIMiddleware
pii_layer = [
    PIIMiddleware("email", strategy=<InlineBlank>"redact"</InlineBlank>),
    PIIMiddleware("credit_card", strategy="mask"),
]
CODE_LANGUAGE: PYTHON
INPUT_1: 
OUTPUT_1: "redact"
EXPLANATION: Passing `strategy="redact"` to `PIIMiddleware` causes detected email addresses to be replaced with `[REDACTED_EMAIL]`, which is the defined behaviour of the redact strategy.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building AI Guardrails
SUB_TOPIC: Detecting Prompt Injection Attacks
CONCEPT: detecting_prompt_injection_attacks
QUESTION_ID: c3024bf7-bc96-4779-bec5-434f52229863
QUESTION_KEY: q03_tf_false
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A regex-based deterministic guardrail is fully sufficient to detect all prompt injection attacks because injection attempts always follow a fixed, predictable pattern.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: detecting_prompt_injection_attacks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8d9b9322-e5e7-4c7c-bf27-1eab60e6b93e
OPTION_1: True
OPTION_2_ID: b9e95599-f6b4-4ce3-ad27-5f9f2f2cf896
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: Prompt injection does not follow one fixed pattern — attackers can express the same malicious intent in many different ways — so regex-based rules can miss attacks, making a model-based classifier necessary.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building AI Guardrails
SUB_TOPIC: Using the before_model Hook
CONCEPT: using_before_model_hook
QUESTION_ID: 2017c848-dacf-41d7-b64d-ab4e86b04053
QUESTION_KEY: q04_cfun
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What does the following middleware function accomplish within the agent pipeline?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: using_before_model_hook
CODE: from transformers import pipeline
from langchain.agents.middleware import before_model
injection_clf = pipeline(
    "text-classification",
    model="protectai/deberta-v3-base-prompt-injection-v2",
)
@before_model
def block_injections(state, runtime):
    last_user = state["messages"][-1].content
    result = injection_clf(last_user)[0]
    if result["label"] == "INJECTION" and result["score"] > 0.8:
        raise ValueError(f"Blocked: prompt injection detected ({result['score']:.2f})")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 0aeb75e2-5d4d-4fee-bd3b-11a42d2a665b
OPTION_1: Scans the model's output after generation and redacts any injection-like language found in the reply
OPTION_2_ID: ed325152-e346-44ce-b58e-b5e56ccaff46
OPTION_2: Intercepts the user's latest message before it reaches the model and raises an error if the classifier labels it as an injection with confidence above 0.8
OPTION_3_ID: 0e9ff724-dc8e-480a-ad8c-3aba49ae2b08
OPTION_3: Logs every user message to an audit trail and forwards a sanitised version to the model
OPTION_4_ID: a1b44bb2-0f26-4788-ae06-3d27f8871824
OPTION_4: Replaces the user message with a safe placeholder whenever any text-classification model returns a non-zero score
CORRECT_OPTION: OPTION_2
EXPLANATION: The `@before_model` decorator runs the function before each model call; it reads the last user message, classifies it, and raises a `ValueError` to abort the run only when the label is `INJECTION` and the confidence score exceeds 0.8.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building AI Guardrails
SUB_TOPIC: Classifier-Based Guardrail Setup
CONCEPT: classifier_based_guardrail_setup
QUESTION_ID: 868116e2-0272-4717-9f78-273f3236efab
QUESTION_KEY: q05_sb_two
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Consider the following two statements about the `deberta-v3-base-prompt-injection-v2` classifier used as a guardrail.
**Statement I:** The classifier runs locally on CPU and does not require an API key, making it free to use after the one-time model download.
**Statement II:** A threshold of 0.8 is recommended because it is low enough to block all messages that mention ignoring instructions, including benign ones like "please ignore the previous email".
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: classifier_based_guardrail_setup
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6abfc8d9-e4a8-40af-8be8-734f97860a33
OPTION_1: Only Statement I
OPTION_2_ID: d4c64675-a9dc-445f-802f-eb3bb19aeee1
OPTION_2: Only Statement II
OPTION_3_ID: 24aa7589-3d61-4b28-a9de-50a8ad283c70
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 87fbc783-257a-42ea-beab-a4c0e69273a0
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Statement I is correct — the classifier is free, open-source, and runs locally on CPU without an API key; Statement II is false because the 0.8 threshold is chosen to be high enough to *avoid* false alarms on benign phrases like "please ignore the previous email", not to block them.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building AI Guardrails
SUB_TOPIC: Human-in-the-Loop Purpose
CONCEPT: human_in_the_loop_purpose
QUESTION_ID: 16b62c95-8d16-44f3-b415-5327afaf0d78
QUESTION_KEY: q06_fill
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Human-in-the-Loop middleware is needed when an agent action is not a content-safety problem but an \_\_\_\_\_\_\_ problem, because the action creates an irreversible external impact that requires human review before execution.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: human_in_the_loop_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 23260378-1f92-42f5-9272-863f269d65ef
OPTION_1: authentication workflow
OPTION_2_ID: dd57d301-0022-48bc-b7e3-4aad259d5801
OPTION_2: approval workflow
OPTION_3_ID: 2fe2b281-16d1-4cf2-b7ff-f496336700f0
OPTION_3: data validation
OPTION_4_ID: c8d32e20-8427-49df-bdbe-0c271a1aebc1
OPTION_4: rate-limiting
CORRECT_OPTION: OPTION_2
EXPLANATION: Sending an email is an irreversible external action, so the problem is classified as an approval workflow problem — not a content-safety issue — which is exactly what `HumanInTheLoopMiddleware` is designed to address.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building AI Guardrails
SUB_TOPIC: Human-in-the-Loop Middleware
CONCEPT: hitl_decision_types
QUESTION_ID: 500951c9-8dfb-42c4-98db-efc3420acf10
QUESTION_KEY: q07_match
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which of the following correctly describes the behaviour of the `"edit"` decision type in `HumanInTheLoopMiddleware`?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_hitl_decision_behaviours
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b525d1cc-8f9b-4ca5-85dc-f910253d5ec1
OPTION_1: The tool call is executed with the human's modifications applied to the arguments
OPTION_2_ID: e37ef4d0-e6f1-4813-871a-80fac4ef267b
OPTION_2: The tool call is executed exactly as the model originally proposed it
OPTION_3_ID: 75fdd2e5-4fc9-42ac-9a45-0749f4ea4c44
OPTION_3: The tool call is blocked and an explanation is added to the conversation
OPTION_4_ID: bacd4339-cac9-43b5-b9d6-4c2c7dea02a0
OPTION_4: Tool execution is skipped and the human's message becomes the tool result
CORRECT_OPTION: OPTION_1
EXPLANATION: The `"edit"` decision type executes the tool call with the human's modifications applied — the human supplies an `edited_action` containing the revised `name` and `args`, which replace the model's original proposal. `"approve"` runs the call as-is, `"reject"` blocks it with an explanation, and `"respond"` skips execution and uses the human's message as the tool result.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building AI Guardrails
SUB_TOPIC: Checkpointer Role
CONCEPT: checkpointer_role_explained
QUESTION_ID: 4d413cc4-5b0b-46fa-bf70-9291b2094be2
QUESTION_KEY: q08_tf_true
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: When `HumanInTheLoopMiddleware` pauses an agent mid-execution, a checkpointer is required so the agent can save the paused state — including the user request, selected tool, tool arguments, and the exact pause point — and resume correctly after a human decision is received.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: checkpointer_role_explained
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cf8cdbc9-559e-45b1-9355-b6ff76d85b37
OPTION_1: True
OPTION_2_ID: 1242ae54-8941-42cd-8398-f725d1a0f89f
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: The checkpointer saves the complete paused state when HITL interrupts execution; without it the agent cannot identify which paused conversation to resume or reconstruct the context needed to continue.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building AI Guardrails
SUB_TOPIC: Configuring HITL Middleware
CONCEPT: configuring_hitl_middleware
QUESTION_ID: 9e9957ce-2370-4ded-9dcf-3dd835d46a19
QUESTION_KEY: q09_cerr
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: The code below attempts to configure a Human-in-the-Loop guardrail that pauses before `send_email` and allows approve, edit, and reject decisions. Identify the error.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: configuring_hitl_middleware
CODE: from langchain.agents.middleware import HumanInTheLoopMiddleware
from langgraph.checkpoint.memory import InMemorySaver
hitl = HumanInTheLoopMiddleware(
    interrupt_on={
        "send_email": {
            "allowed_decisions": ["approve", "edit", "reject"]
        }
    }
)
agent = create_agent(
    model=llm,
    tools=[search_emails, draft_reply, send_email],
    middleware=[block_injections, *pii_layer, hitl],
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 716d50ab-1c9f-423b-8c4f-91391ca26530
OPTION_1: `HumanInTheLoopMiddleware` should be imported from `langgraph.checkpoint.memory` instead of `langchain.agents.middleware`
OPTION_2_ID: 8319febb-11df-4388-a3e0-b9143ca645de
OPTION_2: The `create_agent` call is missing the `checkpointer` argument, so the agent cannot save its paused state and will be unable to resume after a human decision
OPTION_3_ID: 28f25342-ebb7-4e08-87bb-e6c0138272ff
OPTION_3: The `interrupt_on` dictionary key must be a list of tool names rather than a single string key
OPTION_4_ID: 956fb90a-b160-4d1d-94b8-fdfea6c1619b
OPTION_4: `allowed_decisions` must contain all four decision types — approve, edit, reject, and respond — or the middleware raises a configuration error
CORRECT_OPTION: OPTION_2
EXPLANATION: Without passing `checkpointer=InMemorySaver()` to `create_agent`, the agent has no mechanism to save its paused state when HITL interrupts execution, making it impossible to resume the run after a human decision.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building AI Guardrails
SUB_TOPIC: Resuming with Approval
CONCEPT: resuming_with_approval
QUESTION_ID: f3ae9a44-ddc9-4053-bd9b-429ce2175df3
QUESTION_KEY: q10_co
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: After an agent has been paused by HITL middleware, the following code is executed to resume it. What does this invocation instruct the agent to do?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: resuming_with_approval
CODE: from langgraph.types import Command
response = agent.invoke(
    Command(
        resume={
            "decisions": [
                {"type": "approve"}
            ]
        }
    ),
    config={"configurable": {"thread_id": "hitl-demo"}},
)
print(response["messages"][-1].content)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 0541ea9c-462f-43c8-b125-8ff12fbc5323
OPTION_1: Restart the agent from the beginning with the original user message replayed
OPTION_2_ID: 73ee4012-3de9-4a26-acf3-d7a3e8760066
OPTION_2: Resume the paused run and execute the interrupted tool call exactly as the model originally proposed it
OPTION_3_ID: cdb648f1-d448-4d86-b8ba-4c8a93b7286a
OPTION_3: Resume the paused run but skip the tool call and return the human's message as the result
OPTION_4_ID: 4d2be5cc-d117-4475-b4f4-04b47325aab0
OPTION_4: Resume the paused run and prompt the model to regenerate the tool call with updated arguments
CORRECT_OPTION: OPTION_2
EXPLANATION: A `Command` with `"type": "approve"` resumes the paused agent and executes the interrupted tool call as-is, without any modifications, which is the defined behaviour of the `approve` decision type.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building AI Guardrails
SUB_TOPIC: Resuming with Rejection
CONCEPT: resuming_with_rejection
QUESTION_ID: 71deca95-94bb-42fb-9c0a-fe75f58764c1
QUESTION_KEY: q11_clogic
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: In the code below, what is the effect of the `"reason"` field inside the `"args"` of the reject decision when the agent resumes?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: resuming_with_rejection
CODE: from langgraph.types import Command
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
    config={"configurable": {"thread_id": "hitl-demo"}},
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 18e48d45-1b64-4db0-95f3-98400d079215
OPTION_1: It causes the agent to retry the tool call after a delay equal to the length of the reason string
OPTION_2_ID: a2996c28-3474-4b71-b83d-130cfd0bb5d1
OPTION_2: It is stored in the checkpointer as an audit log entry but has no effect on the conversation
OPTION_3_ID: a87fbb9e-a3cf-4bc4-9c73-efc8753fef07
OPTION_3: It provides an explanation that is added to the conversation when the tool call is rejected, so the agent understands why the action was blocked
OPTION_4_ID: 88167fff-aa86-435c-a367-c1b23858a581
OPTION_4: It overrides the `allowed_decisions` list and forces the middleware to accept the rejection even if `"reject"` was not originally configured
CORRECT_OPTION: OPTION_3
EXPLANATION: When the decision type is `reject`, the `reason` field supplies an explanation that is added to the conversation, giving the agent context about why the tool call was blocked rather than executed.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Building AI Guardrails
SUB_TOPIC: Human-in-the-Loop Middleware
CONCEPT: resuming_with_edit
QUESTION_ID: 32a6db35-fa09-4421-b5ab-1bcbe232f14c
QUESTION_KEY: q12_multi
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: When resuming a paused HITL agent with an `"edit"` decision, which of the following are required fields inside the `"edited_action"` object for the tool call to execute correctly with the human's modifications?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_edit_decision_required_fields
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9e253352-e584-4d32-84e1-be47f5c3b8a9
OPTION_1: Both `name` and `args` — `name` identifies the tool and `args` supplies the modified arguments
OPTION_2_ID: 5f47512d-79b8-4110-be62-f5eecf3e73ac
OPTION_2: Only `args` — the middleware infers the tool name from the paused state automatically
OPTION_3_ID: 83449dec-eb87-449b-bb3a-37090fb4e29a
OPTION_3: Only `name` — the original model arguments are reused unless explicitly overridden elsewhere
OPTION_4_ID: a8fc564d-cfeb-4862-96e4-c6ca210e57dc
OPTION_4: Both `name` and `thread_id` — `thread_id` is needed inside `edited_action` to locate the paused state
CORRECT_OPTION: OPTION_1
EXPLANATION: The `edited_action` object requires both `name` to identify which tool to run and `args` to supply the human-modified arguments that replace the model's original ones. `thread_id` belongs to the separate `config` object, not inside `edited_action`, and the middleware does not infer the tool name automatically.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building AI Guardrails
SUB_TOPIC: After-Model Hook Usage
CONCEPT: after_model_hook_usage
QUESTION_ID: 85a203bd-b942-4619-9b77-56c33fd7ac4f
QUESTION_KEY: q13_cfix
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: The code below intends to block model replies that contain refund commitments, but it contains one error that prevents it from working correctly. What is the minimal fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: after_model_hook_usage
CODE: from langchain.agents.middleware import before_model
@before_model
def block_refund_commitments(state, runtime):
    last_reply = state["messages"][-1].content.lower()
    forbidden_phrases = [
        "we will refund",
        "your refund of",
        "refund of $",
    ]
    for phrase in forbidden_phrases:
        if phrase in last_reply:
            raise ValueError(
                "Blocked: reply commits to a refund — requires manager approval"
            )
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 600c2c8c-eee8-446c-bf7a-e6cfeff4b05a
OPTION_1: Replace `raise ValueError(...)` with `return None` so the middleware silently drops the offending reply instead of raising an exception
OPTION_2_ID: f3def5f5-fdbd-4f68-954b-e9eac3faa486
OPTION_2: Replace `before_model` with `after_model` in both the import and the decorator, so the hook runs after the model generates its reply rather than before the model call
OPTION_3_ID: d234e2dd-470f-4c64-ac5e-8c712dde2d82
OPTION_3: Change `state["messages"][-1].content` to `state["messages"][0].content` so the function reads the original user message instead of the last message
OPTION_4_ID: de26837a-15dd-451d-85db-7de1c0999cd2
OPTION_4: Add `.strip()` after `.lower()` to remove whitespace before checking for forbidden phrases
CORRECT_OPTION: OPTION_2
EXPLANATION: The guardrail must inspect the model's output, which only exists after the model responds; using `@before_model` runs the check before the reply is generated, so the decorator must be changed to `@after_model` (and its import updated accordingly).
BLOOM_LEVEL: APPLY
-END-
TOPIC: Building AI Guardrails
SUB_TOPIC: Output Guardrail Configuration
CONCEPT: output_guardrail_configuration
QUESTION_ID: 2b14d115-40d3-4363-97bd-75c1a4c8d94f
QUESTION_KEY: q14_all
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which of the following are true about the `@after_model` output guardrail implemented for the email assistant?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: output_guardrail_configuration
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0eb1f074-9f2e-473f-8ecd-fa4f3323a483
OPTION_1: It reads the latest message from `state["messages"][-1].content` to access the model's most recent reply
OPTION_2_ID: fc6dffe9-de93-476e-9fd8-a05f7c8f69ca
OPTION_2: It converts the reply to lowercase before checking for forbidden phrases, making the detection case-insensitive
OPTION_3_ID: 8f685ea5-b599-490e-a5b7-bdec522d2737
OPTION_3: It raises a `ValueError` to stop the run when a forbidden refund-commitment phrase is found in the reply
OPTION_4_ID: b0e6cebd-66b4-4aa9-a567-6c44ec48d411
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: The `block_refund_commitments` function reads `state["messages"][-1].content`, calls `.lower()` for case-insensitive matching, and raises a `ValueError` to abort the run when any forbidden phrase is detected — all three behaviours are present in the implementation.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Building AI Guardrails
SUB_TOPIC: Guardrail Selection Criteria
CONCEPT: guardrail_selection_criteria
QUESTION_ID: a973356b-63b2-486c-a709-50618af7cb13
QUESTION_KEY: q15_v2
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A developer must choose between a deterministic guardrail and a model-based guardrail. Which criterion best determines when a deterministic guardrail is the appropriate choice?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: guardrail_selection_criteria
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6975af6c-fc0b-43ad-9e0e-85d154e2a485
OPTION_1: The threat can be expressed in many different natural-language phrasings, making fixed rules unreliable
OPTION_2_ID: 431d6f39-42c3-45b1-997b-39f99efaa79e
OPTION_2: The harmful content follows a known, fixed pattern that can be reliably detected with rules such as regex
OPTION_3_ID: 81f9a104-b6be-4d13-a6f4-17195621a0ef
OPTION_3: The guardrail must run after the model generates its reply rather than before the model call
OPTION_4_ID: e8f87ebe-77d5-4dbf-8c80-a3026bc253d0
OPTION_4: The application requires a confidence score to tune the sensitivity of detection
CORRECT_OPTION: OPTION_2
EXPLANATION: Deterministic guardrails are appropriate when the harmful content follows a known, fixed pattern — such as credit card numbers detectable by regex — whereas threats like prompt injection, which can be phrased in many ways, require a model-based classifier.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Building AI Guardrails
SUB_TOPIC: Middleware Hooks
CONCEPT: selecting_middleware_hooks
QUESTION_ID: 49e581d1-0a79-4951-8f62-c0e4864c4c0e
QUESTION_KEY: q16_v2
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: You want a guardrail that inspects the model's generated reply and blocks it if it promises a refund, before that reply is returned to the user. Which middleware hook should this logic run in?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: selecting_middleware_hooks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 94727a61-df3e-4329-9728-83e89e7808c4
OPTION_1: `before_model` — it runs before the model produces output
OPTION_2_ID: 1f5fbf0d-fbe9-4f81-b3e7-eb42935e5db6
OPTION_2: `after_model` — it runs after the model generates its response, so the output can be inspected and blocked
OPTION_3_ID: 1e9262f0-6785-4822-9b60-2fd862d3b14b
OPTION_3: `before_agent` — it runs once at the very start before any processing
OPTION_4_ID: b00615e9-29d1-428b-95fe-0f8f48b238d8
OPTION_4: `after_agent` — it runs only after the entire agent has finished all its steps
CORRECT_OPTION: OPTION_2
EXPLANATION: An output content-policy check needs to see the text the model just produced, so it belongs in the `@after_model` hook — exactly where `block_refund_commitments` scans the reply and raises a `ValueError` when a forbidden phrase appears. `before_model` runs on the input before generation, and the `*_agent` hooks bracket the whole agent run rather than a single model call.
BLOOM_LEVEL: APPLY
-END-
