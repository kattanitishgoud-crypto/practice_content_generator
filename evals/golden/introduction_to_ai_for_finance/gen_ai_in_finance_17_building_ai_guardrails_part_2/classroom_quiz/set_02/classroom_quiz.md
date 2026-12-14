TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: HITL Middleware Purpose
CONCEPT: understanding_hitl_middleware_purpose
QUESTION_ID: d335b5b5-930d-42fa-a765-dcf582c4a8f5
QUESTION_KEY: hitl_middleware_purpose_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A bank's email assistant correctly identifies the right tool and receives a valid user request, yet the action is still considered risky. Which characteristic of the `send_email` action makes a content-safety guardrail insufficient and an approval workflow necessary?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_hitl_middleware_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7c511bd6-e250-45c3-9c71-0bc70060d4e6
OPTION_1: The action transmits data over an external network, exposing it to interception
OPTION_2_ID: 8b2ebebc-f4ec-4c74-882c-49dd8fe3a9bb
OPTION_2: The action creates an external impact that cannot be undone once executed
OPTION_3_ID: 3b9b6288-b61d-4d45-bfad-4ee64fd2e7ba
OPTION_3: The action bypasses PII middleware because no sensitive data is present in the request
OPTION_4_ID: 014356d5-023b-490c-a47a-231d7eae084d
OPTION_4: The action requires the model to select a tool that was not listed in the agent configuration
CORRECT_OPTION: OPTION_2
EXPLANATION: `send_email` is an irreversible action — once the email reaches the customer it cannot be recalled — which makes it an approval workflow problem rather than a content-safety problem, even when the user request is valid and the model selects the correct tool.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Agents and Guardrails
SUB_TOPIC: Human-in-the-Loop Middleware
CONCEPT: configuring_interrupt_on_tools
QUESTION_ID: 0e05c994-e89e-467c-8641-3aa39c7ed8ec
QUESTION_KEY: hitl_interrupt_on_tools_002
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: An engineer wants only `send_email` to pause for human review while `search_emails` and `draft_reply` continue executing without interruption. Which configuration correctly expresses this intent?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: configure_selective_tool_interruption
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3a614864-093c-41ba-8745-0227da38fb52
OPTION_1: Passing all three tool names inside `interrupt_on` with an empty `allowed_decisions` list for `search_emails` and `draft_reply`
OPTION_2_ID: 4e81bcd6-c876-4a0b-99e3-341c137a3f83
OPTION_2: Passing only `"send_email"` inside `interrupt_on` with its `allowed_decisions` list, and omitting the other tools from `interrupt_on` entirely
OPTION_3_ID: 5b714ade-d4f5-4cb3-9e75-9d9c9930c528
OPTION_3: Passing only `"send_email"` inside `interrupt_on` and setting `"allowed_decisions": []` for `search_emails` and `draft_reply` outside the middleware
OPTION_4_ID: 49c0bf31-435b-4666-9196-8e3db8c01525
OPTION_4: Passing all three tool names inside `interrupt_on` with `"allowed_decisions": ["approve", "edit", "reject"]` for every tool
CORRECT_OPTION: OPTION_2
EXPLANATION: `interrupt_on` defines which tools should pause before execution; tools omitted from `interrupt_on` continue normally without interruption, so listing only `"send_email"` with its `allowed_decisions` achieves selective interruption without any additional configuration for the other tools.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: HITL Decision Types
CONCEPT: applying_hitl_decision_types
QUESTION_ID: c856b06a-f0e0-42b6-bafa-b9f780159c80
QUESTION_KEY: hitl_decision_types_003
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A human reviewer decides not to let the tool run at all but instead wants to supply their own message as the tool result. Which decision type should they use?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_hitl_decision_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: dea2fd5d-6fc0-4daa-a22c-08486888b7da
OPTION_1: `approve` — executes the tool as-is and appends the human message afterward
OPTION_2_ID: 984f32dc-b723-4fe7-a3a6-1e059f2a21c8
OPTION_2: `edit` — modifies the tool arguments so the tool runs with the human-supplied content
OPTION_3_ID: eec7e86b-0794-403a-9885-39adcd0af401
OPTION_3: `reject` — cancels the tool call and adds an explanation to the conversation
OPTION_4_ID: dff4ff35-9b83-4378-94aa-e4a25b10605c
OPTION_4: `respond` — skips tool execution entirely and uses the human's message as the tool result
CORRECT_OPTION: OPTION_4
EXPLANATION: The `respond` decision type skips tool execution and makes the human's message become the tool result, which is distinct from `reject` (which adds an explanation but does not substitute a result) and from `edit` (which still runs the tool with modified arguments).
BLOOM_LEVEL: APPLY
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: Checkpointer Role
CONCEPT: understanding_checkpointer_role
QUESTION_ID: a2c04dc1-34ad-41c9-a000-b10bd894a06b
QUESTION_KEY: hitl_checkpointer_role_004
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: When `HumanInTheLoopMiddleware` pauses execution mid-run, what specific information must be preserved so the agent can resume correctly, and which component is responsible for preserving it?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_checkpointer_role
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fe790acf-fd1d-4446-83fe-304e7591f92d
OPTION_1: The full conversation history is written to a log file by the `InMemorySaver` so it can be replayed from the beginning
OPTION_2_ID: d0f3a730-b817-4d7f-a7de-2131cdf21a4a
OPTION_2: The user request, selected tool, tool arguments, and exact pause point are saved by the checkpointer
OPTION_3_ID: 55bd72e6-7276-4cca-8be2-03cbd554792a
OPTION_3: The model weights and prompt template are cached by the middleware so the model does not need to re-run
OPTION_4_ID: 169e480f-819c-4595-909b-f19af422b4e8
OPTION_4: The thread ID and user session token are stored by `HumanInTheLoopMiddleware` itself so no external component is needed
CORRECT_OPTION: OPTION_2
EXPLANATION: The checkpointer saves the paused state — comprising the user request, the selected tool, the tool arguments, and the exact point where execution stopped — so the agent knows how to resume after a human decision is received.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: Resuming with Edit
CONCEPT: resuming_with_edit_command
QUESTION_ID: 12b4d731-44fb-4c54-ab19-8a809d7748c6
QUESTION_KEY: hitl_resume_edit_007
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A human reviewer wants the `send_email` tool to run but with a corrected subject line and body. Which field in the `edit` Command carries the modified tool name and arguments?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: resuming_with_edit_command
CODE: |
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
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 0d02b167-bbf6-44dc-b2d2-ba740d56a5e2
OPTION_1: The `args` field at the top level of the decision object, which replaces only the changed keys
OPTION_2_ID: ae54efba-1c83-460a-af7f-67abd243924e
OPTION_2: The `edited_action` field, which contains both the tool `name` and the full replacement `args`
OPTION_3_ID: c7a08b78-5382-4b5c-bf65-870098d1d9a1
OPTION_3: The `resume` field itself, which accepts a flat dictionary of updated tool arguments
OPTION_4_ID: f317ccc8-2720-4ab8-a0a5-650ec0b7d943
OPTION_4: The `decisions` list, which is replaced entirely with a new list containing only the modified arguments
CORRECT_OPTION: OPTION_2
EXPLANATION: The `edited_action` field nested inside the `edit` decision carries both the tool `name` and the complete replacement `args`, allowing the tool to execute with the human-supplied modifications instead of the model's original arguments.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: Identifying Output Guardrail Need
CONCEPT: identifying_output_guardrail_need
QUESTION_ID: b14aa547-4ef5-4f37-a83c-5937709e5f03
QUESTION_KEY: hitl_output_guardrail_need_008
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: An email assistant receives a polite user request containing no PII and no prompt injection. The model drafts a reply — not sending it — that promises a specific refund amount, violating bank policy. Why do the existing PII and prompt-injection guardrails fail to catch this problem?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_output_guardrail_need
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4a761605-a481-4113-a727-51dd4aca9f18
OPTION_1: Both guardrails operate before the model runs and therefore cannot inspect content that the model generates after they have already passed the input through
OPTION_2_ID: 38bc6348-03b6-42db-8da6-2b16266cf2f2
OPTION_2: Both guardrails are disabled when the agent is in draft mode rather than send mode
OPTION_3_ID: fe34ee87-f36a-4057-beb7-b813040a6459
OPTION_3: The PII guardrail only checks numeric card data, and the prompt-injection guardrail only checks system-prompt overrides, so neither covers refund language
OPTION_4_ID: 116648ae-8b34-4388-9542-004a668bed19
OPTION_4: Both guardrails require a `thread_id` to activate, and the draft workflow does not supply one
CORRECT_OPTION: OPTION_1
EXPLANATION: PII middleware protects sensitive input data and prompt-injection middleware blocks malicious input before it reaches the model; neither inspects the model's own generated output, so unsafe content produced by the model after those checks have passed goes undetected without an `after_model` guardrail.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: AI Agents and Guardrails
SUB_TOPIC: Human-in-the-Loop Middleware
CONCEPT: Approval Workflow vs Content Safety
QUESTION_ID: 7ad8bd52-398a-4596-9978-6d984a978252
QUESTION_KEY: hitl_middleware_purpose_001_v2
BASE_QUESTION_KEYS: hitl_middleware_purpose_001
QUESTION_TEXT: Why is the `send_email` problem classified as an approval workflow problem rather than a content-safety problem?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Distinguish between content-safety problems and approval workflow problems in the context of irreversible agent actions
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 58fd75ac-1dff-4ec6-99e6-07a683fc7551
OPTION_1: The user request may be valid and the model may select the correct tool, yet `send_email` still creates an irreversible external impact
OPTION_2_ID: de54589c-22bf-4721-af66-25e955ea2035
OPTION_2: The model selects a tool that was not configured in the agent, bypassing all middleware layers
OPTION_3_ID: 4ac8a35c-4a10-4d38-a0af-8cc91e2799b4
OPTION_3: Sending an email exposes PII because the recipient's address is transmitted to an external server
OPTION_4_ID: 9002f0a7-52cb-42de-b8d8-53ebe70dc403
OPTION_4: Prompt-injection middleware cannot inspect outbound tool arguments before they are executed
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because even when the user request is valid and the model chooses the correct tool, `send_email` is risky because it creates an external impact that cannot be undone — making it an approval workflow problem, not a content-safety problem. The other options describe unrelated issues not cited in the reading material as the reason for this classification.
BLOOM_LEVEL: Understanding
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: HITL Middleware Purpose
CONCEPT: understanding_hitl_middleware_purpose
QUESTION_ID: ae3598c9-db71-4271-aa63-9abd202398e1
QUESTION_KEY: hitl_middleware_purpose_001_fill
BASE_QUESTION_KEYS: hitl_middleware_purpose_001
QUESTION_TEXT: The `send_email` action requires human review because it is \_\_\_\_\_\_\_ — once the email reaches the customer it cannot be recalled.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_hitl_middleware_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ab6f9a1a-105a-43cd-bd5f-ea8c49a9b231
OPTION_1: irreversible
OPTION_2_ID: f96b434b-46c8-40f5-829e-c40991dd991d
OPTION_2: unauthenticated
OPTION_3_ID: 9c42a52b-fc4d-498a-a68f-79082c407606
OPTION_3: model-generated
OPTION_4_ID: 697652ab-6d1f-4b31-baea-3aceadba10ae
OPTION_4: asynchronous
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1, "irreversible," is correct because the reading material states that sending an email is an irreversible action — once it reaches the customer it cannot be taken back — which is the defining reason human approval is required before execution.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: HITL Middleware Purpose
CONCEPT: understanding_hitl_middleware_purpose
QUESTION_ID: b4c1efce-38af-446a-8ce0-098d2a49585e
QUESTION_KEY: hitl_middleware_purpose_001_tf_true
BASE_QUESTION_KEYS: hitl_middleware_purpose_001
QUESTION_TEXT: `HumanInTheLoopMiddleware` pauses the agent before a selected tool is executed and waits for a human decision before the agent continues.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_hitl_middleware_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b0ff05ad-9a59-4009-9b5b-60ece6763824
OPTION_1: True
OPTION_2_ID: 3aafa995-5f52-4c6b-9e5e-39301bd9b519
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1, True, is correct. The reading material states that `HumanInTheLoopMiddleware` pauses selected tool calls and waits for a human decision before continuing, which is precisely the described behavior of the middleware.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: HITL Middleware Purpose
CONCEPT: understanding_hitl_middleware_purpose
QUESTION_ID: 6c778eeb-5569-4f6d-9d05-2015b745ef7f
QUESTION_KEY: hitl_middleware_purpose_001_tf_false
BASE_QUESTION_KEYS: hitl_middleware_purpose_001
QUESTION_TEXT: The PII middleware and prompt injection middleware together are sufficient to prevent the risk posed by `send_email`, because they cover all categories of unsafe agent behavior.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_hitl_middleware_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 70133a6f-46c0-4e2d-b0ec-718efc07de68
OPTION_1: True
OPTION_2_ID: 22b18c5c-b7e0-4946-a10d-96f56b1ae138
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2, False, is correct. The reading material explicitly states that PII middleware and prompt injection middleware solve different problems and are not sufficient for `send_email` — a separate approval workflow is needed because the risk comes from the action's irreversible external impact, not from unsafe content.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: HITL Middleware Purpose
CONCEPT: understanding_hitl_middleware_purpose
QUESTION_ID: 24a50fc4-6856-4f14-a08f-ed45fac502d2
QUESTION_KEY: hitl_middleware_purpose_001_sb_two
BASE_QUESTION_KEYS: hitl_middleware_purpose_001
QUESTION_TEXT: **Statement I:** A checkpointer is required when using `HumanInTheLoopMiddleware` because the agent must save its paused state so it can resume later.\n\n**Statement II:** The `send_email` action is risky only when the user request contains malicious instructions or sensitive PII data.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_hitl_middleware_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 941e1aef-751d-492a-9659-f30f8799cfca
OPTION_1: Only Statement I
OPTION_2_ID: 8c7f7c43-20ac-4245-bc31-cfbfe99ef32c
OPTION_2: Only Statement II
OPTION_3_ID: ecc57d47-c6e8-45f8-937a-0154d7a7549a
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 6c902e91-76a3-4fae-b8ea-074085a0f398
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1, Only Statement I, is correct. The reading material confirms that a checkpointer saves the paused state so the agent can resume — making Statement I true. Statement II is false because the reading material states that `send_email` is risky even when the user request is valid and contains no malicious instructions or PII.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: HITL Middleware Purpose
CONCEPT: understanding_hitl_middleware_purpose
QUESTION_ID: e1658387-aae5-4290-a51c-258043685c99
QUESTION_KEY: hitl_middleware_purpose_001_multi
BASE_QUESTION_KEYS: hitl_middleware_purpose_001
QUESTION_TEXT: Which of the following statements correctly describe why `HumanInTheLoopMiddleware` is needed for `send_email`? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_hitl_middleware_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7e17c45f-fb02-4c0e-8ac0-cd3f5a687e97
OPTION_1: Sending an email is irreversible — once delivered to the customer it cannot be recalled
OPTION_2_ID: 5e23a4a7-e4ff-4183-a90c-5a1e16009f92
OPTION_2: The model may commit to a promise in the email that no human has approved
OPTION_3_ID: 853ca33d-56ba-42d5-9660-815befc0f5ee
OPTION_3: The PII middleware cannot inspect the email body for sensitive data
OPTION_4_ID: 26f5ce92-c5e2-4a6b-8204-e906bcc53578
OPTION_4: The prompt injection middleware actively blocks all outbound email tool calls
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: OPTION_1 and OPTION_2 are correct. The reading material states that `send_email` is irreversible and that the model may send unapproved commitments (e.g., a refund promise) — both reasons justify requiring human approval. OPTION_3 and OPTION_4 are not stated in the material as reasons for HITL; OPTION_4 is explicitly false since prompt injection middleware blocks malicious input, not all outbound tool calls.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: HITL Middleware Purpose
CONCEPT: understanding_hitl_middleware_purpose
QUESTION_ID: e2daf5a0-be12-4799-ad69-38c3dc4d87f8
QUESTION_KEY: hitl_middleware_purpose_001_all
BASE_QUESTION_KEYS: hitl_middleware_purpose_001
QUESTION_TEXT: Which of the following are valid human decisions that can be made during a `HumanInTheLoopMiddleware` review of a paused `send_email` tool call?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_hitl_middleware_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a1bd75d8-1d6a-4f49-b7ea-161861a9b430
OPTION_1: Approve the action so it executes without any changes
OPTION_2_ID: d2183601-da40-4146-82c8-43fb3721f5b3
OPTION_2: Edit the tool arguments before allowing the tool to run
OPTION_3_ID: 1be992ee-1263-438d-8439-44982e40bd05
OPTION_3: Reject the tool call and add an explanation to the conversation
OPTION_4_ID: a7abce81-d0a5-4f43-9dac-f514171c9d79
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4, All of the given options, is correct. The reading material lists approve, edit, and reject as valid decision types for `HumanInTheLoopMiddleware` — approve executes the action as-is, edit modifies the arguments before execution, and reject cancels the call with an explanation.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: HITL Middleware Purpose
CONCEPT: understanding_hitl_middleware_purpose
QUESTION_ID: 173b59de-9ef3-4648-8068-ec6b63f7f07a
QUESTION_KEY: hitl_middleware_purpose_001_none
BASE_QUESTION_KEYS: hitl_middleware_purpose_001
QUESTION_TEXT: Which of the following correctly describes why `send_email` requires `HumanInTheLoopMiddleware`?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_hitl_middleware_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8bd6205f-c560-4938-9ada-5798fb53051b
OPTION_1: The action is blocked by PII middleware whenever an email address appears in the request
OPTION_2_ID: 3f68fd9e-6d5a-4a57-b572-d41af13a6872
OPTION_2: The model always selects an incorrect tool when processing email-related requests
OPTION_3_ID: d37eaa6b-2d21-4de6-a1d8-0febbfd24847
OPTION_3: The prompt injection middleware triggers automatically on all outbound tool calls
OPTION_4_ID: d4d3d1ea-3eeb-41e5-9c15-7db57db7531b
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4, None of the given options, is correct. All three other options are false: PII middleware protects sensitive data but does not block `send_email` specifically; the model can correctly select the tool; and prompt injection middleware blocks malicious input, not all outbound tool calls. The actual reason is that `send_email` creates an irreversible external impact requiring human approval.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Agents and Guardrails
SUB_TOPIC: Human-in-the-Loop Middleware
CONCEPT: HITL Workflow Components
QUESTION_ID: dcaffa54-1b1c-46c0-9de9-b82255e38bfa
QUESTION_KEY: hitl_middleware_purpose_001_match
BASE_QUESTION_KEYS: hitl_middleware_purpose_001
QUESTION_TEXT: Match each component in **List I** with its correct role in the HITL workflow from **List II**.
**List I**
A. `HumanInTheLoopMiddleware`
B. Checkpointer
C. `thread_id`
D. `Command(resume=...)`
**List II**
1. Identifies which paused conversation should be resumed
2. Saves the agent's paused state so execution can continue later
3. Carries the human's decision back to the paused agent
4. Pauses selected tool calls and waits for a human decision
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Identify the role of each component involved in pausing and resuming a Human-in-the-Loop agent workflow
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 91f39a3d-7984-4206-9925-7a1e0ec9b1cb
OPTION_1: A → 4, B → 2, C → 1, D → 3
OPTION_2_ID: eb4a7f6c-be95-463a-860d-966e82fd5672
OPTION_2: A → 2, B → 4, C → 3, D → 1
OPTION_3_ID: 6d8c1507-1bf8-4a97-93be-d0acd5e679d9
OPTION_3: A → 4, B → 1, C → 2, D → 3
OPTION_4_ID: 4a1f5337-7746-409f-85c9-3476740300f4
OPTION_4: A → 3, B → 2, C → 4, D → 1
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. `HumanInTheLoopMiddleware` (A) pauses selected tool calls and waits for a human decision (4). The checkpointer (B) saves the paused state so execution can continue later (2). The `thread_id` (C) identifies which paused conversation should be resumed (1). `Command(resume=...)` (D) carries the human's decision back to the paused agent (3).
BLOOM_LEVEL: Understanding
-END-
TOPIC: AI Agents and Guardrails
SUB_TOPIC: Human-in-the-Loop Middleware
CONCEPT: configuring_interrupt_on_tools
QUESTION_ID: c3883d65-4f69-4533-94f2-fa35f278c8ba
QUESTION_KEY: hitl_interrupt_on_tools_002_co
BASE_QUESTION_KEYS: hitl_interrupt_on_tools_002
QUESTION_TEXT: What is printed when the given code runs and the agent is invoked with a request to send an email?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: configure_selective_tool_interruption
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
    middleware=[hitl],
    checkpointer=InMemorySaver(),
)
config = {"configurable": {"thread_id": "hitl-demo"}}
response = agent.invoke(
    {"messages": [{"role": "user",
                   "content": "Send a quick hello email to john@example.com."}]},
    config=config,
)
if "__interrupt__" in response:
    print("Paused: awaiting human decision on send_email")
else:
    print("No pause — check that hitl was attached")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 7f3657f4-60b8-45f1-9d47-2597dacbad03
OPTION_1: Paused: awaiting human decision on send_email
OPTION_2_ID: 9fdee0e6-e432-489d-9d60-5d473c75648e
OPTION_2: No pause — check that hitl was attached
OPTION_3_ID: dcbfe335-57ff-434a-9a4d-3f6e2de2aa03
OPTION_3: The code raises a ValueError because `send_email` is listed in `interrupt_on`
OPTION_4_ID: ef0709de-c59b-4218-afa9-abb3a5a1b042
OPTION_4: The code raises a KeyError because `__interrupt__` is not a valid response key
CORRECT_OPTION: OPTION_1
EXPLANATION: Because `send_email` is the only tool listed in `interrupt_on`, the HumanInTheLoopMiddleware intercepts the tool call before execution and places `"__interrupt__"` in the response. The condition `if "__interrupt__" in response` is therefore True, so the first print statement executes.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Agents and Guardrails
SUB_TOPIC: Human-in-the-Loop Middleware
CONCEPT: configuring_interrupt_on_tools
QUESTION_ID: 43cbaf95-b9c9-44a9-9e4b-f019f4a523c1
QUESTION_KEY: hitl_interrupt_on_tools_002_cotf
BASE_QUESTION_KEYS: hitl_interrupt_on_tools_002
QUESTION_TEXT: The given code configures the HumanInTheLoopMiddleware so that both `search_emails` and `send_email` will pause for human review before execution. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: configure_selective_tool_interruption
CODE: from langchain.agents.middleware import HumanInTheLoopMiddleware
hitl = HumanInTheLoopMiddleware(
    interrupt_on={
        "send_email": {
            "allowed_decisions": ["approve", "edit", "reject"]
        }
    }
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: bc72d0fe-42f7-4b03-8354-54380634a51b
OPTION_1: True
OPTION_2_ID: 5d845ad6-6733-4d8d-8920-0dec0e8847f8
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: Only `"send_email"` is listed inside `interrupt_on`. Tools omitted from `interrupt_on` — including `search_emails` — continue executing normally without any interruption. Therefore the statement is false.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Agents and Guardrails
SUB_TOPIC: Human-in-the-Loop Middleware
CONCEPT: configuring_interrupt_on_tools
QUESTION_ID: 10385ac7-4f31-4500-aaa2-d8a644c60316
QUESTION_KEY: hitl_interrupt_on_tools_002_cerr
BASE_QUESTION_KEYS: hitl_interrupt_on_tools_002
QUESTION_TEXT: The given code is intended to pause only `send_email` for human review while letting `search_emails` and `draft_reply` run freely. What is the error in this configuration?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: configure_selective_tool_interruption
CODE: from langchain.agents.middleware import HumanInTheLoopMiddleware
from langgraph.checkpoint.memory import InMemorySaver
hitl = HumanInTheLoopMiddleware(
    interrupt_on={
        "send_email": {
            "allowed_decisions": ["approve", "edit", "reject"]
        },
        "search_emails": {
            "allowed_decisions": ["approve", "edit", "reject"]
        },
        "draft_reply": {
            "allowed_decisions": ["approve", "edit", "reject"]
        }
    }
)
agent = create_agent(
    model=llm,
    tools=[search_emails, draft_reply, send_email],
    middleware=[hitl],
    checkpointer=InMemorySaver(),
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: e95fdbb4-4cc8-4da3-a109-452035ca743a
OPTION_1: All three tools are listed in `interrupt_on`, so `search_emails` and `draft_reply` will also pause for human review, contradicting the intent to let them run freely
OPTION_2_ID: 09fa7fef-a058-4408-9877-551be035c2a0
OPTION_2: The `allowed_decisions` list must be empty for tools that should not be interrupted
OPTION_3_ID: 7274b8d2-cb8c-47a9-8fca-7d7781a6048e
OPTION_3: `InMemorySaver` cannot be used when more than one tool is listed in `interrupt_on`
OPTION_4_ID: cf982261-8739-48de-b787-f08c47ab83bd
OPTION_4: The `interrupt_on` dictionary requires a separate middleware instance for each tool that should be paused
CORRECT_OPTION: OPTION_1
EXPLANATION: `interrupt_on` defines every tool that will be paused before execution. By including `"search_emails"` and `"draft_reply"` alongside `"send_email"`, the middleware will interrupt all three tools. To achieve selective interruption of only `send_email`, those two tools must be omitted from `interrupt_on` entirely.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Agents and Guardrails
SUB_TOPIC: Human-in-the-Loop Middleware
CONCEPT: configuring_interrupt_on_tools
QUESTION_ID: c304fa92-ae9e-42ce-9d69-cb2c03dbf609
QUESTION_KEY: hitl_interrupt_on_tools_002_cfix
BASE_QUESTION_KEYS: hitl_interrupt_on_tools_002
QUESTION_TEXT: The given code is meant to pause only `send_email` for human review, but it incorrectly pauses all three tools. What is the minimal fix to achieve the intended behaviour?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: configure_selective_tool_interruption
CODE: from langchain.agents.middleware import HumanInTheLoopMiddleware
hitl = HumanInTheLoopMiddleware(
    interrupt_on={
        "send_email": {
            "allowed_decisions": ["approve", "edit", "reject"]
        },
        "search_emails": {
            "allowed_decisions": ["approve", "edit", "reject"]
        },
        "draft_reply": {
            "allowed_decisions": ["approve", "edit", "reject"]
        }
    }
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 884783ab-fa9c-4921-b05f-16a44b37ecfe
OPTION_1: Remove the `"search_emails"` and `"draft_reply"` entries from `interrupt_on`, leaving only `"send_email"`
OPTION_2_ID: 2d66e2bd-b4ac-4cb2-ab2c-af82ded2470c
OPTION_2: Set `"allowed_decisions": []` for `"search_emails"` and `"draft_reply"` inside `interrupt_on`
OPTION_3_ID: c98f1b7e-bd66-4e21-9780-9b7814ed43bb
OPTION_3: Move `"search_emails"` and `"draft_reply"` into a separate `HumanInTheLoopMiddleware` instance with no `allowed_decisions`
OPTION_4_ID: cd48ddaf-2d71-4270-8a00-1b7cbc1854dc
OPTION_4: Add a `skip_on` parameter listing `"search_emails"` and `"draft_reply"` to override the `interrupt_on` entries
CORRECT_OPTION: OPTION_1
EXPLANATION: Tools omitted from `interrupt_on` are never interrupted and continue executing normally. The minimal fix is to delete the `"search_emails"` and `"draft_reply"` entries so that only `"send_email"` remains in `interrupt_on`, which is exactly what the intent requires.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Agents and Guardrails
SUB_TOPIC: Human-in-the-Loop Middleware
CONCEPT: configuring_interrupt_on_tools
QUESTION_ID: 6cb545c4-8d1d-4440-85f5-6c997f7cd84e
QUESTION_KEY: hitl_interrupt_on_tools_002_cfun
BASE_QUESTION_KEYS: hitl_interrupt_on_tools_002
QUESTION_TEXT: What does the given code accomplish when it is added to an agent that has `search_emails`, `draft_reply`, and `send_email` as tools?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: configure_selective_tool_interruption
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
    middleware=[hitl],
    checkpointer=InMemorySaver(),
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: e3f5abb9-5161-44c0-b581-faea87f07846
OPTION_1: It pauses the agent before `send_email` executes so a human can approve, edit, or reject the action, while `search_emails` and `draft_reply` continue without interruption
OPTION_2_ID: 52da75bb-55bd-4b89-9761-a62b1b4b8289
OPTION_2: It blocks `send_email` permanently so the tool can never be called, while the other two tools run normally
OPTION_3_ID: 919a4d3c-c811-41ec-8544-dcfa01bc8fd4
OPTION_3: It pauses all three tools before execution and requires a human decision for each one
OPTION_4_ID: b8cf9fc8-397b-4abd-aeb6-87b8edc9ebea
OPTION_4: It logs every call to `send_email` for audit purposes without pausing execution
CORRECT_OPTION: OPTION_1
EXPLANATION: `HumanInTheLoopMiddleware` with `interrupt_on` set to `"send_email"` intercepts only that tool call and waits for a human decision of approve, edit, or reject before continuing. Tools not listed in `interrupt_on` — `search_emails` and `draft_reply` — execute without any interruption.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Agents and Guardrails
SUB_TOPIC: Human-in-the-Loop Middleware
CONCEPT: configuring_interrupt_on_tools
QUESTION_ID: 9f49b892-72f6-4d00-ba8e-7ecb04ebc6e4
QUESTION_KEY: hitl_interrupt_on_tools_002_clogic
BASE_QUESTION_KEYS: hitl_interrupt_on_tools_002
QUESTION_TEXT: In the given code, what does the `if "__interrupt__" in response` condition determine?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: configure_selective_tool_interruption
CODE: config = {"configurable": {"thread_id": "hitl-demo"}}
response = agent.invoke(
    {"messages": [{"role": "user",
                   "content": "Send a quick hello email to john@example.com."}]},
    config=config,
)
if "__interrupt__" in response:
    print("Paused: awaiting human decision on send_email")
else:
    print("No pause — check that hitl was attached")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: f05573fe-468a-46e3-a332-b24e647e3f8b
OPTION_1: Whether the HumanInTheLoopMiddleware intercepted a tool call and paused the agent before executing it
OPTION_2_ID: c1cced65-725f-436e-a182-57ea3b1b05d0
OPTION_2: Whether the agent encountered a runtime error while trying to call `send_email`
OPTION_3_ID: b7bee314-1b59-4799-befd-189b79c216dc
OPTION_3: Whether the checkpointer successfully saved the agent state to memory
OPTION_4_ID: d00d533e-5689-41f3-ace6-892120d81731
OPTION_4: Whether the user's message contained the word "send" so the agent selected the correct tool
CORRECT_OPTION: OPTION_1
EXPLANATION: When `HumanInTheLoopMiddleware` intercepts a tool listed in `interrupt_on`, it places an `"__interrupt__"` key in the response to signal that execution has been paused and is awaiting a human decision. The condition checks for that key to confirm the middleware triggered correctly.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: HITL Decision Types
CONCEPT: applying_hitl_decision_types
QUESTION_ID: 866e67ae-8122-4867-abc1-b010755bc7da
QUESTION_KEY: hitl_decision_types_003_v2
BASE_QUESTION_KEYS: hitl_decision_types_003
QUESTION_TEXT: A human reviewer inspects a paused `send_email` tool call and finds the email body is almost correct but the subject line needs updating. The reviewer wants the tool to run with the corrected subject line. Which decision type should they use?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_hitl_decision_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 58dd76df-96e5-4898-919d-c38a1506db9a
OPTION_1: `approve` — executes the tool call exactly as the model prepared it
OPTION_2_ID: 9abb15fa-73db-44e0-9e65-3990c55b73c6
OPTION_2: `edit` — modifies the tool arguments and then executes the tool
OPTION_3_ID: 4c53accf-8487-4bcc-9f74-3ecda8e568a7
OPTION_3: `reject` — cancels the tool call and adds an explanation to the conversation
OPTION_4_ID: 266a5a3e-c986-4585-ad90-2e459de17ae8
OPTION_4: `respond` — skips tool execution and substitutes a human-supplied message
CORRECT_OPTION: OPTION_2
EXPLANATION: The `edit` decision type allows the human to modify the tool arguments (such as the subject line) and then lets the tool execute with those updated arguments. `approve` runs the tool unchanged, `reject` cancels it entirely, and `respond` skips execution altogether.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: HITL Decision Types
CONCEPT: applying_hitl_decision_types
QUESTION_ID: d429b549-9194-44b8-ba67-cb084812fcce
QUESTION_KEY: hitl_decision_types_003_tf_true
BASE_QUESTION_KEYS: hitl_decision_types_003
QUESTION_TEXT: The `reject` decision type in `HumanInTheLoopMiddleware` cancels the tool call and adds an explanation to the conversation, without executing the tool or substituting a human-supplied result.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_hitl_decision_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0264477b-6bb5-4538-b3e8-54e0bd8aaeb4
OPTION_1: True
OPTION_2_ID: 366b690d-b4fa-4717-8847-d46bca1760df
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: `reject` cancels the tool call and adds an explanation to the conversation. It does not execute the tool and does not substitute a human-supplied message as the tool result — that is the role of `respond`.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: HITL Decision Types
CONCEPT: applying_hitl_decision_types
QUESTION_ID: 31b3a726-31a3-48b4-87aa-de0965a82f11
QUESTION_KEY: hitl_decision_types_003_tf_false
BASE_QUESTION_KEYS: hitl_decision_types_003
QUESTION_TEXT: The `edit` decision type in `HumanInTheLoopMiddleware` skips tool execution entirely and uses the human's message as the tool result.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_hitl_decision_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c99f7675-7319-49c6-9bac-e073931bc9e9
OPTION_1: True
OPTION_2_ID: c5eb08f1-d352-4f79-a964-6d19d965b7c2
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: The `edit` decision type modifies the tool arguments and then executes the tool — it does not skip tool execution. Skipping tool execution and substituting a human-supplied message as the tool result is the behaviour of the `respond` decision type.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: HITL Decision Types
CONCEPT: applying_hitl_decision_types
QUESTION_ID: 2ae9d13e-57c8-42e4-9e43-93a722219eb8
QUESTION_KEY: hitl_decision_types_003_sb_two
BASE_QUESTION_KEYS: hitl_decision_types_003
QUESTION_TEXT: **Statement I:** The `approve` decision type executes the paused tool call without any modifications to its arguments.\n\n**Statement II:** The `respond` decision type modifies the tool arguments and then executes the tool with the updated values.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_hitl_decision_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d65f0a3a-eb4f-4808-b1a7-3b6dc9de52da
OPTION_1: Only Statement I
OPTION_2_ID: 96868791-ceec-4195-9c14-a120bc315e7c
OPTION_2: Only Statement II
OPTION_3_ID: c62d450a-426b-40bb-956d-7349c3bc070f
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 7eca3ea7-3dd8-4146-b855-058e56b5118f
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct — `approve` executes the tool call as-is with no modifications. Statement II is false because `respond` skips tool execution entirely and uses the human's message as the tool result; it is `edit` that modifies arguments and then runs the tool.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: HITL Decision Types
CONCEPT: applying_hitl_decision_types
QUESTION_ID: 0ea045ce-2553-4cc9-9f59-1cef53ecf40c
QUESTION_KEY: hitl_decision_types_003_multi
BASE_QUESTION_KEYS: hitl_decision_types_003
QUESTION_TEXT: Which of the following decision types in `HumanInTheLoopMiddleware` result in the `send_email` tool **not** being executed?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_hitl_decision_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a4ea826e-b813-4dc1-8ced-a180e3a3fe98
OPTION_1: `reject` — cancels the tool call and adds an explanation to the conversation
OPTION_2_ID: e362d080-79f6-4305-b44b-7f4f20898302
OPTION_2: `respond` — skips tool execution and uses the human's message as the tool result
OPTION_3_ID: 6ba99417-2a71-4f96-95b0-e6d61762fb32
OPTION_3: `approve` — executes the tool call exactly as the model prepared it
OPTION_4_ID: 2ff8e45e-5b9f-4b79-9f37-c6b5170fa7f1
OPTION_4: `edit` — modifies tool arguments and then executes the tool
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: Both `reject` and `respond` result in the tool not being executed. `reject` cancels the call and adds an explanation; `respond` skips execution and substitutes the human's message as the result. `approve` and `edit` both result in the tool being executed (with or without modifications).
BLOOM_LEVEL: APPLY
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: HITL Decision Types
CONCEPT: applying_hitl_decision_types
QUESTION_ID: a29474bf-af94-4045-b672-28162a763597
QUESTION_KEY: hitl_decision_types_003_all
BASE_QUESTION_KEYS: hitl_decision_types_003
QUESTION_TEXT: Which of the following are accurate descriptions of decision types supported by `HumanInTheLoopMiddleware`?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_hitl_decision_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0ae89302-de52-4863-9f1b-c8669d3ff271
OPTION_1: `approve` executes the tool call exactly as the model prepared it
OPTION_2_ID: 0a19dd88-e579-4ead-8014-93d8178a576f
OPTION_2: `edit` modifies the tool arguments before the tool is executed
OPTION_3_ID: cb4b2ca7-5255-40fe-8bc8-29732f46ae89
OPTION_3: `reject` cancels the tool call and adds an explanation to the conversation
OPTION_4_ID: a6a3de24-8250-4208-9921-05f577e5d926
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three descriptions are accurate. `approve` runs the tool unchanged, `edit` modifies the tool arguments and then runs the tool, and `reject` cancels the tool call and adds an explanation to the conversation — all as defined in the `HumanInTheLoopMiddleware` decision types.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: HITL Decision Types
CONCEPT: applying_hitl_decision_types
QUESTION_ID: 5013dd3b-4b6f-4009-a5e2-c48474dccb0d
QUESTION_KEY: hitl_decision_types_003_none
BASE_QUESTION_KEYS: hitl_decision_types_003
QUESTION_TEXT: Which of the following correctly describes the `respond` decision type in `HumanInTheLoopMiddleware`?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_hitl_decision_types
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fb88d02c-fefe-4143-bce9-e68de4c8c46c
OPTION_1: `respond` executes the tool call with the original arguments unchanged
OPTION_2_ID: c8fe0d6c-2e0b-4053-a141-b15749c4e390
OPTION_2: `respond` modifies the tool arguments and then executes the tool
OPTION_3_ID: c1c1b1af-374f-4a02-9e63-170d106f2601
OPTION_3: `respond` cancels the tool call and appends an explanation to the conversation
OPTION_4_ID: 59616d89-3188-4413-9ad6-032ae8cca6bf
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the options correctly describe `respond`. The `respond` decision type skips tool execution entirely and uses the human's message as the tool result — it does not execute the tool in any form, nor does it merely add an explanation to the conversation.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Agents and Guardrails
SUB_TOPIC: Human-in-the-Loop Middleware
CONCEPT: HITL Decision Types
QUESTION_ID: 7936fd86-2c58-43b3-a98a-419c75335afa
QUESTION_KEY: hitl_decision_types_003_match
BASE_QUESTION_KEYS: hitl_decision_types_003
QUESTION_TEXT: Match each `HumanInTheLoopMiddleware` decision type in **List I** with its correct behaviour from **List II**.
**List I**
A. `approve`
B. `edit`
C. `reject`
D. `respond`
**List II**
1. Skips tool execution; human's message becomes the tool result
2. Cancels the tool call; adds an explanation to the conversation
3. Modifies tool arguments; then executes the tool
4. Executes the tool call exactly as the model prepared it
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Identify the correct Human-in-the-Loop decision type for each review outcome
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 83bc4cfa-5344-4542-8171-2caf625a14e9
OPTION_1: A → 4, B → 3, C → 2, D → 1
OPTION_2_ID: 9c1fb023-679e-4035-9d1f-a6bb2598c76d
OPTION_2: A → 3, B → 4, C → 1, D → 2
OPTION_3_ID: 91bbab4c-23b6-49c5-824d-f1cad7369044
OPTION_3: A → 4, B → 1, C → 2, D → 3
OPTION_4_ID: 5d5998d4-0e00-458d-9771-2f6ca76e0dc9
OPTION_4: A → 2, B → 3, C → 4, D → 1
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. `approve` (A) executes the tool call exactly as the model prepared it (4). `edit` (B) modifies tool arguments and then executes the tool (3). `reject` (C) cancels the tool call and adds an explanation to the conversation (2). `respond` (D) skips tool execution entirely and uses the human's message as the tool result (1).
BLOOM_LEVEL: Knowledge
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: Checkpointer Role
CONCEPT: understanding_checkpointer_role
QUESTION_ID: ea720b95-873d-45df-b8a7-9e34a8f52aaa
QUESTION_KEY: hitl_checkpointer_role_004_v2
BASE_QUESTION_KEYS: hitl_checkpointer_role_004
QUESTION_TEXT: Why must a checkpointer be added to the agent when `HumanInTheLoopMiddleware` is used?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_checkpointer_role
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9730ca5e-b2b0-4611-af67-0fae63700aed
OPTION_1: Without it, the agent cannot save the paused state and will not know how to resume
OPTION_2_ID: 35debc9c-f9a7-4ba6-8c50-41f51dde7c1d
OPTION_2: Without it, the middleware cannot intercept the `send_email` tool call
OPTION_3_ID: 8837c7e2-1358-42bd-8d2f-2ccf2d158a3c
OPTION_3: Without it, the model cannot select the correct tool from the available list
OPTION_4_ID: 8deccb2f-1bf5-4522-8cb9-039c7470dfcd
OPTION_4: Without it, the thread ID cannot be generated for the conversation config
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because the checkpointer saves the paused execution state — including the user request, selected tool, tool arguments, and pause point — so the agent knows how to resume after a human decision. Without it, the agent has no mechanism to store or recover that state.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: Checkpointer Role
CONCEPT: understanding_checkpointer_role
QUESTION_ID: b8129f1e-9dbc-48fe-9c18-fb50f7b55871
QUESTION_KEY: hitl_checkpointer_role_004_fill
BASE_QUESTION_KEYS: hitl_checkpointer_role_004
QUESTION_TEXT: When `HumanInTheLoopMiddleware` pauses execution, the component responsible for saving the paused state so the agent can resume later is called the \_\_\_\_\_\_\_.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_checkpointer_role
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c6618027-a371-4d19-a6fa-281c99b802c4
OPTION_1: checkpointer
OPTION_2_ID: 672da59c-53d2-495f-a67a-3f9bdab96e66
OPTION_2: middleware
OPTION_3_ID: e2c1fc83-6c6e-409e-ba04-c6e67f0d358d
OPTION_3: thread config
OPTION_4_ID: 48d8a2de-8958-4075-a580-0235c994e509
OPTION_4: decision handler
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The checkpointer is the dedicated component that saves the paused state — comprising the user request, selected tool, tool arguments, and exact pause point — so the agent can resume correctly after a human decision is received.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: Checkpointer Role
CONCEPT: understanding_checkpointer_role
QUESTION_ID: acd4de03-42dc-4d61-8d39-1e5d76e7c975
QUESTION_KEY: hitl_checkpointer_role_004_tf_true
BASE_QUESTION_KEYS: hitl_checkpointer_role_004
QUESTION_TEXT: The checkpointer saves the paused state — including the user request, selected tool, tool arguments, and exact pause point — so the agent can resume after a human decision is received.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_checkpointer_role
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f86ce73a-ebac-4f66-bea2-1d087734c27a
OPTION_1: True
OPTION_2_ID: 8cc956c4-aaf5-492f-9350-8c3ee6d32516
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. The checkpointer is explicitly responsible for saving the paused state, which includes the user request, the selected tool, the tool arguments, and the exact point where execution stopped, enabling the agent to resume correctly after a human decision.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: Checkpointer Role
CONCEPT: understanding_checkpointer_role
QUESTION_ID: 3415404c-dc57-46e0-a045-956537ca08df
QUESTION_KEY: hitl_checkpointer_role_004_tf_false
BASE_QUESTION_KEYS: hitl_checkpointer_role_004
QUESTION_TEXT: `HumanInTheLoopMiddleware` itself stores the paused execution state internally, so no external checkpointer component is needed when the agent is paused.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_checkpointer_role
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 29423af1-07e0-4992-9cb7-6d3909b727e2
OPTION_1: True
OPTION_2_ID: e4a736b5-fde9-4f93-bf16-0507c0d3fba3
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. `HumanInTheLoopMiddleware` does not store the paused state itself. A separate checkpointer component — such as `InMemorySaver()` — is required to save the paused state so the agent knows how to resume after a human decision.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: Checkpointer Role
CONCEPT: understanding_checkpointer_role
QUESTION_ID: 498c4e2e-eba1-4dd2-ab5e-a25b0058b0d1
QUESTION_KEY: hitl_checkpointer_role_004_sb_two
BASE_QUESTION_KEYS: hitl_checkpointer_role_004
QUESTION_TEXT: **Statement I:** The checkpointer saves the user request, selected tool, tool arguments, and exact pause point when execution is interrupted by `HumanInTheLoopMiddleware`.\n\n**Statement II:** `InMemorySaver()` is recommended for production applications because it persists the paused state to a durable database.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_checkpointer_role
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9216bf4b-cbe6-4f8a-825b-f6e93959bbcc
OPTION_1: Only Statement I
OPTION_2_ID: c44a7288-58cc-402d-ab91-4e44290c9126
OPTION_2: Only Statement II
OPTION_3_ID: 42e11a9a-4d84-4680-86b5-ec81ca6aeea7
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 388d5f47-0fb7-4498-94aa-d2148682c0b4
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I accurately describes the checkpointer's role in saving the paused execution state. Statement II is false because `InMemorySaver()` stores state temporarily in memory and is only suitable for practice; real applications require a database-backed checkpointer to avoid losing state.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: Checkpointer Role
CONCEPT: understanding_checkpointer_role
QUESTION_ID: dad93b9e-094a-47a1-a04e-00eb1ed46e7e
QUESTION_KEY: hitl_checkpointer_role_004_multi
BASE_QUESTION_KEYS: hitl_checkpointer_role_004
QUESTION_TEXT: Which of the following are part of the paused state that the checkpointer must save when `HumanInTheLoopMiddleware` interrupts execution? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_checkpointer_role
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 48dfeadf-3e7a-439f-8be0-34cb9f053681
OPTION_1: The user request that triggered the agent run
OPTION_2_ID: ea524024-04c0-4fe1-91e6-256159c027fa
OPTION_2: The tool selected by the model for execution
OPTION_3_ID: 6608584c-9ed4-44c6-b0ec-1b4674b34bed
OPTION_3: The arguments passed to the selected tool
OPTION_4_ID: c113abfe-1762-47f1-a197-447940bf6b47
OPTION_4: The model weights used during inference
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are correct. The checkpointer saves the user request, the selected tool, the tool arguments, and the exact pause point so the agent can resume correctly. Model weights are not part of the paused execution state and are not saved by the checkpointer.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: Checkpointer Role
CONCEPT: understanding_checkpointer_role
QUESTION_ID: 67e1d340-1183-4aa6-b1ad-f1aa5ef284fd
QUESTION_KEY: hitl_checkpointer_role_004_none
BASE_QUESTION_KEYS: hitl_checkpointer_role_004
QUESTION_TEXT: Which of the following correctly describes the checkpointer's responsibility when `HumanInTheLoopMiddleware` pauses the agent?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_checkpointer_role
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e1dd41b4-7303-489e-857e-77c1e61d75bd
OPTION_1: It intercepts the tool call and forwards it to the human reviewer
OPTION_2_ID: 80369970-0c55-4809-aad2-b5327fbfa1a4
OPTION_2: It stores the model's prompt template so the model can regenerate the reply
OPTION_3_ID: 3e69ee49-3cec-4191-b819-4e0b30b93384
OPTION_3: It generates a new thread ID each time the agent is paused mid-run
OPTION_4_ID: b56d7ca0-9716-4df0-85f8-3796de89a714
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct. The checkpointer does not intercept tool calls, store prompt templates, or generate thread IDs. Its actual responsibility is to save the paused execution state — including the user request, selected tool, tool arguments, and exact pause point — so the agent can resume after a human decision.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: Resuming with Edit
CONCEPT: resuming_with_edit_command
QUESTION_ID: f604b3ee-dd9a-4963-91f2-5d07d38e6565
QUESTION_KEY: hitl_resume_edit_007_co
BASE_QUESTION_KEYS: hitl_resume_edit_007
QUESTION_TEXT: What does the given code print when the agent resumes successfully after the edit decision?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: resuming_with_edit_command
CODE: from langgraph.types import Command
decision = Command(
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
)
field = list(decision.resume["decisions"][0].keys())
print(sorted(field))
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 828656d3-3723-4ef0-8358-2172765ee2ae
OPTION_1: ['decisions', 'resume', 'type']
OPTION_2_ID: 6d411062-04a8-4ac0-b93a-733ef5ee9bfc
OPTION_2: ['edited_action', 'type']
OPTION_3_ID: 642c289a-38c5-4326-b8fd-3a324e1bb4dc
OPTION_3: ['args', 'name', 'type']
OPTION_4_ID: 98fe3d2c-25d1-497b-80ff-63829f53a629
OPTION_4: ['approved', 'edited_action', 'type']
CORRECT_OPTION: OPTION_2
EXPLANATION: The single decision dictionary inside the `decisions` list contains exactly two keys: `"type"` (set to `"edit"`) and `"edited_action"` (which holds the tool name and replacement args). Sorting those two strings alphabetically gives `['edited_action', 'type']`.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: Resuming with Edit
CONCEPT: resuming_with_edit_command
QUESTION_ID: 009c4a39-79b4-4632-a287-b3b1f34e86a4
QUESTION_KEY: hitl_resume_edit_007_cotf
BASE_QUESTION_KEYS: hitl_resume_edit_007
QUESTION_TEXT: The given code prints `send_email` to the console. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: resuming_with_edit_command
CODE: from langgraph.types import Command
cmd = Command(
    resume={
        "decisions": [
            {
                "type": "edit",
                "edited_action": {
                    "name": "send_email",
                    "args": {
                        "to": "alice@example.com",
                        "subject": "Updated Subject",
                        "body": "Please see the corrected details."
                    }
                }
            }
        ]
    }
)
print(cmd.resume["decisions"][0]["edited_action"]["name"])
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 5b6a9d88-f4be-4316-b146-0d050dcc7c6b
OPTION_1: True
OPTION_2_ID: 9e5d3bbf-f619-49fe-9d06-f6cf9d5c628f
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: The `edited_action` field is a dictionary with a `"name"` key set to `"send_email"`. Accessing `cmd.resume["decisions"][0]["edited_action"]["name"]` therefore retrieves and prints the string `send_email`.
BLOOM_LEVEL: APPLY
-END-
TOPIC: AI Agents and Guardrails
SUB_TOPIC: Human-in-the-Loop Middleware
CONCEPT: Resume with Edit Decision
QUESTION_ID: 1b4ff4cb-7952-4f5e-a903-37ee4bf8e89c
QUESTION_KEY: hitl_resume_edit_007_cerr
BASE_QUESTION_KEYS: hitl_resume_edit_007
QUESTION_TEXT: The given code attempts to resume an agent with an edited tool call but contains one structural error in the edit decision. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: Identify the correct structure of an edit decision when resuming a Human-in-the-Loop agent
CODE: from langgraph.types import Command
response = agent.invoke(
    Command(
        resume={
            "decisions": [
                {
                    "type": "edit",
                    "args": {
                        "to": "john@example.com",
                        "subject": "Invoice Received",
                        "body": "Hi John, we received your invoice and will review it shortly."
                    }
                }
            ]
        }
    ),
    config=config,
)
print(response["messages"][-1].content)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 301bf141-9ab2-4da3-96d8-d898be8ac031
OPTION_1: The `decisions` key must be renamed `actions` to match the expected Command structure
OPTION_2_ID: b3db13cc-1058-4f37-9894-ac13b24e3e5d
OPTION_2: The tool name and replacement args must be nested inside an `edited_action` field, not placed directly under the decision object
OPTION_3_ID: 71184f47-2684-4f57-ac41-82862fd1a36c
OPTION_3: The `type` field must be `"approve"` rather than `"edit"` when supplying new arguments
OPTION_4_ID: f1e2ed74-612f-4ebf-9fa1-037e3408a0df
OPTION_4: The `resume` value must be a list rather than a dictionary when using the edit type
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct. An edit decision requires the tool name and replacement arguments to be nested inside an `edited_action` field within the decision object. Placing `args` directly at the top level of the decision bypasses `edited_action`, so the middleware cannot identify which tool to run or with what arguments. The other options describe changes that are either incorrect or unrelated to the actual structural requirement.
BLOOM_LEVEL: Analysis
-END-
TOPIC: AI Agents and Guardrails
SUB_TOPIC: Human-in-the-Loop Middleware
CONCEPT: Resume with Edit Decision
QUESTION_ID: 79359017-55c2-498c-8b76-ee96c2c892ec
QUESTION_KEY: hitl_resume_edit_007_cfix
BASE_QUESTION_KEYS: hitl_resume_edit_007
QUESTION_TEXT: The given code tries to resume an agent with a human-edited tool call but fails because the edit decision is structured incorrectly. What is the minimal fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: Identify the correct structure of an edit decision when resuming a Human-in-the-Loop agent
CODE: from langgraph.types import Command
response = agent.invoke(
    Command(
        resume={
            "decisions": [
                {
                    "type": "edit",
                    "name": "send_email",
                    "args": {
                        "to": "john@example.com",
                        "subject": "Invoice Received",
                        "body": "Hi John, we received your invoice and will review it shortly."
                    }
                }
            ]
        }
    ),
    config=config,
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 9ae2adeb-6b46-4eb5-af47-23e3e850af3c
OPTION_1: Replace `"type": "edit"` with `"type": "approve"` to run the tool unchanged
OPTION_2_ID: 70b3f16c-e115-4d7a-9c32-09153fac3ae1
OPTION_2: Nest `"name"` and `"args"` inside an `"edited_action"` field and remove them from the top level of the decision
OPTION_3_ID: 3b02242d-5d6f-4138-9a21-5b9aabf4503b
OPTION_3: Move `"name"` and `"args"` out of `decisions` and place them directly inside `resume`
OPTION_4_ID: ecf3e7b6-1fc9-4d10-8256-176f2ad3070b
OPTION_4: Add a second entry in `decisions` containing only `"type": "approve"` after the edit entry
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct. The edit decision requires `"name"` and `"args"` to be nested inside an `"edited_action"` field within the decision object. The minimal fix is to introduce `"edited_action": {"name": "send_email", "args": {...}}` and remove the bare `"name"` and `"args"` keys from the top level of the decision dictionary. The other options either change the decision type incorrectly or misplace the fields in the Command structure.
BLOOM_LEVEL: Application
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: Resuming with Edit
CONCEPT: resuming_with_edit_command
QUESTION_ID: af6b4a46-3754-4a3e-b7ad-0f206b757fe4
QUESTION_KEY: hitl_resume_edit_007_cfun
BASE_QUESTION_KEYS: hitl_resume_edit_007
QUESTION_TEXT: What does the given code accomplish as a whole?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: resuming_with_edit_command
CODE: from langgraph.types import Command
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
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 9a82f390-0d2d-49c1-9eb0-eabe520c2a3b
OPTION_1: It rejects the paused `send_email` tool call and adds a human-supplied explanation to the conversation.
OPTION_2_ID: 3964d383-ef57-4b86-9cb2-fb5741048b04
OPTION_2: It resumes the paused agent and executes the `send_email` tool using the human-supplied recipient, subject, and body instead of the model's original arguments.
OPTION_3_ID: 3f083181-facf-46a0-839b-93b1d2fa58ef
OPTION_3: It approves the `send_email` tool call and runs it with the model's original arguments unchanged.
OPTION_4_ID: 3dca70ec-573f-4870-ba52-802ebf731dfa
OPTION_4: It skips tool execution entirely and inserts the human's message directly as the tool result.
CORRECT_OPTION: OPTION_2
EXPLANATION: The `Command` with `"type": "edit"` and an `edited_action` field resumes the paused agent and instructs it to execute `send_email` using the human-provided arguments — the corrected `to`, `subject`, and `body` — rather than whatever arguments the model originally selected.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: Resuming with Edit
CONCEPT: resuming_with_edit_command
QUESTION_ID: 8305f122-79ed-44ad-9da3-50ec2817347d
QUESTION_KEY: hitl_resume_edit_007_clogic
BASE_QUESTION_KEYS: hitl_resume_edit_007
QUESTION_TEXT: In the given code, what is the role of the `edited_action` dictionary specifically?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: resuming_with_edit_command
CODE: from langgraph.types import Command
cmd = Command(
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
)
tool_name = cmd.resume["decisions"][0]["edited_action"]["name"]
tool_args = cmd.resume["decisions"][0]["edited_action"]["args"]
CODE_LANGUAGE: PYTHON
OPTION_1_ID: de4ef21f-2309-4f5f-a346-9958b759db81
OPTION_1: It signals that the tool call should be skipped and the human's text should be used as the tool result instead.
OPTION_2_ID: 1d625d42-39e9-4798-b681-d9ce3e429eb9
OPTION_2: It holds the tool name and the complete replacement arguments that the middleware will use when executing the tool in place of the model's original call.
OPTION_3_ID: 7f1441fe-44d3-4e07-8aca-11e38fc86fc4
OPTION_3: It records the reason the human chose to edit the tool call so it can be appended to the conversation history.
OPTION_4_ID: 376198e8-505d-44e3-9a42-2282432091b6
OPTION_4: It specifies which middleware layer should handle the resumed execution and which should be bypassed.
CORRECT_OPTION: OPTION_2
EXPLANATION: The `edited_action` dictionary carries exactly two pieces of information: the `name` of the tool to run (`"send_email"`) and the full `args` dictionary containing the human-corrected values. The middleware reads both fields to execute the tool with the human's modifications instead of the model's original arguments.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: Identifying Output Guardrail Need
CONCEPT: identifying_output_guardrail_need
QUESTION_ID: f8163f74-2722-4bd8-9fcf-e59d57e238dd
QUESTION_KEY: hitl_output_guardrail_need_008_v2
BASE_QUESTION_KEYS: hitl_output_guardrail_need_008
QUESTION_TEXT: A bank's email assistant uses PII middleware and prompt-injection middleware. The model generates a draft reply containing the phrase "We will refund $500 immediately." Which component is specifically designed to catch this violation?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_output_guardrail_need
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ca81ba97-b03a-4921-8bb4-a33fec879e42
OPTION_1: An `after_model` guardrail that inspects the model's generated output
OPTION_2_ID: a2a50b31-4e4f-4dae-8e4c-3210430d99bc
OPTION_2: A `before_model` hook that scans the user's incoming message
OPTION_3_ID: 65d84f39-1e75-478b-8854-c53bd1c22675
OPTION_3: `HumanInTheLoopMiddleware` configured to interrupt `draft_reply`
OPTION_4_ID: d98cc927-12e1-477c-bd4d-f382de442a65
OPTION_4: `InMemorySaver` checkpointer that stores the paused agent state
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because the problem occurs after the model generates its reply, not in the input. An `after_model` guardrail reads the latest model response and raises an error if forbidden phrases such as refund commitments are detected, which is exactly what `block_refund_commitments` does using the `@after_model` decorator.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: Identifying Output Guardrail Need
CONCEPT: identifying_output_guardrail_need
QUESTION_ID: ee05c75c-7a54-4526-a5e9-83b20cb4e556
QUESTION_KEY: hitl_output_guardrail_need_008_tf_true
BASE_QUESTION_KEYS: hitl_output_guardrail_need_008
QUESTION_TEXT: The `@after_model` decorator is used to inspect the model's generated reply after it has been produced, making it the correct hook for enforcing output content policies such as blocking refund commitments.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_output_guardrail_need
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 83b2ecb9-d5d1-4d51-a124-a1ab2e6eaec9
OPTION_1: True
OPTION_2_ID: 932963b9-be49-4582-a1c2-de8ecb037636
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. The `@after_model` decorator runs after the model generates its response. The `block_refund_commitments` function reads `state["messages"][-1].content` — the latest model reply — and raises a `ValueError` if forbidden refund phrases are found, enforcing output content policy.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: Identifying Output Guardrail Need
CONCEPT: identifying_output_guardrail_need
QUESTION_ID: 2a4223f9-0d38-486e-b823-be923c8bb1cf
QUESTION_KEY: hitl_output_guardrail_need_008_tf_false
BASE_QUESTION_KEYS: hitl_output_guardrail_need_008
QUESTION_TEXT: PII middleware can detect and block unsafe refund-commitment language that the model writes in a draft reply, because it scans all text passing through the agent pipeline regardless of whether it is input or output.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_output_guardrail_need
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f40030b5-4fce-4cb7-b5bc-de8aea7d72da
OPTION_1: True
OPTION_2_ID: 266a0ede-117e-4841-9ed5-a8fe62e1b289
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. PII middleware is designed to protect sensitive input data such as email addresses, card numbers, and internal IDs before the message reaches the model. It does not inspect the model's generated output, so it cannot catch refund-commitment language that the model itself writes in a reply.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Agents and Guardrails
SUB_TOPIC: Output Guardrails
CONCEPT: Need for After-Model Guardrail
QUESTION_ID: 02a78a14-14ba-4352-81c4-fb8ac3c87cce
QUESTION_KEY: hitl_output_guardrail_need_008_sb_two
BASE_QUESTION_KEYS: hitl_output_guardrail_need_008
QUESTION_TEXT: **Statement I:** PII middleware and prompt-injection middleware both operate on the user's input before it reaches the model, so neither can detect unsafe content that the model generates in its reply.
**Statement II:** `HumanInTheLoopMiddleware` pauses specific tool calls such as `send_email` but does not intercept or inspect the model's text generation phase.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain why an after_model output guardrail is needed in addition to input-side middleware
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d70cd38c-3080-476c-94ce-b144bba2a913
OPTION_1: Only Statement I
OPTION_2_ID: a03eee0b-161d-4e1f-9263-a172c6f37eb1
OPTION_2: Only Statement II
OPTION_3_ID: 27de316e-a676-44c0-8a2a-659962dc39ad
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 791e8859-e5c7-4729-b8c7-2f26cf7d294a
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct. Statement I is accurate because PII middleware protects sensitive input data and prompt-injection middleware blocks malicious user instructions — both act before the model and cannot inspect model-generated output. Statement II is independently accurate because `HumanInTheLoopMiddleware` is configured to interrupt specific tool calls and plays no role in checking or blocking what the model writes. Together, they explain why a dedicated `@after_model` guardrail is necessary.
BLOOM_LEVEL: Analysis
-END-
TOPIC: AI Agents and Guardrails
SUB_TOPIC: Output Guardrails
CONCEPT: Need for After-Model Guardrail
QUESTION_ID: 48982d01-b53b-44d9-9c21-77c9676d1ec2
QUESTION_KEY: hitl_output_guardrail_need_008_multi
BASE_QUESTION_KEYS: hitl_output_guardrail_need_008
QUESTION_TEXT: Which of the following statements correctly explain why a dedicated output guardrail is needed in addition to PII and prompt-injection middleware? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain why an after_model output guardrail is needed in addition to input-side middleware
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 441f7547-fb91-4010-87d9-aecd593774d5
OPTION_1: PII and prompt-injection middleware both run before the model, so they cannot inspect the model's generated reply
OPTION_2_ID: 5f66af99-efe0-49c9-8740-a2d51bbc6293
OPTION_2: A model can produce policy-violating content even when the user's input is clean and contains no malicious instructions
OPTION_3_ID: 63cd788d-eaf4-49b3-84fa-669bbaeb0213
OPTION_3: `HumanInTheLoopMiddleware` pauses tool calls such as `send_email` but does not inspect or block model-generated text
OPTION_4_ID: 6ab80949-1927-4727-bb9f-2067bf29d8d4
OPTION_4: Output guardrails are only needed when the agent uses a database-backed checkpointer instead of `InMemorySaver`
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1 is correct because both middleware types operate on input before it reaches the model and cannot see what the model writes. OPTION_2 is correct because the reading material explicitly states the user request may be polite with no PII or injection, yet the model still drafts an unsafe refund promise. OPTION_3 is correct because `HumanInTheLoopMiddleware` is configured to interrupt specific tool calls and has no mechanism to inspect model text generation. OPTION_4 is incorrect because the need for an output guardrail is determined by the risk of unsafe model output, not by the type of checkpointer used.
BLOOM_LEVEL: Analysis
-END-
TOPIC: Human-in-the-Loop and Output Guardrails
SUB_TOPIC: Identifying Output Guardrail Need
CONCEPT: identifying_output_guardrail_need
QUESTION_ID: cddf3da1-e1f8-44c5-8054-e899b6963489
QUESTION_KEY: hitl_output_guardrail_need_008_all
BASE_QUESTION_KEYS: hitl_output_guardrail_need_008
QUESTION_TEXT: Which of the following accurately describe the `block_refund_commitments` output guardrail?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_output_guardrail_need
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a0d6a4e8-5b53-45d2-9cd3-d4f21e9bc02c
OPTION_1: It uses the `@after_model` decorator to run after the model generates its reply
OPTION_2_ID: dd06dc61-0212-431e-aa8e-0e22b27a9984
OPTION_2: It reads `state["messages"][-1].content` to access the latest model response
OPTION_3_ID: a097bffe-d21b-48da-aab4-f073988d7fdc
OPTION_3: It raises a `ValueError` when the reply contains forbidden refund-commitment phrases
OPTION_4_ID: a4ceb815-72ea-4a32-a6bf-2369689b6701
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. The `block_refund_commitments` function is decorated with `@after_model` so it runs post-generation, it reads the last message via `state["messages"][-1].content.lower()`, and it raises a `ValueError` with an explanation when any forbidden phrase such as "we will refund" or "refund of $" is found in the reply.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Agents and Guardrails
SUB_TOPIC: Output Guardrails
CONCEPT: Need for After-Model Guardrail
QUESTION_ID: c590df8c-a0c9-4799-bf31-fa4ed05fc2ec
QUESTION_KEY: hitl_output_guardrail_need_008_none
BASE_QUESTION_KEYS: hitl_output_guardrail_need_008
QUESTION_TEXT: Which of the following guardrails can detect unsafe refund-commitment language that the model writes in a draft reply?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain why an after_model output guardrail is needed in addition to input-side middleware
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 34a5550c-1ec0-414d-b121-b325e6e4f3b3
OPTION_1: PII middleware, because it scans model output for financial figures
OPTION_2_ID: 22667bb6-e557-4731-b4d4-4e27a9a40c40
OPTION_2: Prompt-injection middleware, because it detects policy-violating phrases in generated text
OPTION_3_ID: 58acb7df-21f3-4c54-89b9-2987daf770c7
OPTION_3: `HumanInTheLoopMiddleware`, because it intercepts model replies before they are finalised
OPTION_4_ID: 1a91eab9-2839-4b4d-8851-f9a5dd37a8a6
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct. PII middleware protects sensitive input data and does not scan model-generated output. Prompt-injection middleware blocks malicious user instructions before they reach the model and does not inspect generated replies. `HumanInTheLoopMiddleware` pauses specific tool calls such as `send_email` and has no role in intercepting model text generation. None of the three existing guardrails can catch unsafe content that the model itself writes in a reply.
BLOOM_LEVEL: Analysis
-END-
TOPIC: AI Agents and Guardrails
SUB_TOPIC: Output Guardrails
CONCEPT: Guardrail Responsibilities
QUESTION_ID: a88c043f-6692-42dd-8a2b-da557526581c
QUESTION_KEY: hitl_output_guardrail_need_008_match
BASE_QUESTION_KEYS: hitl_output_guardrail_need_008
QUESTION_TEXT: Match each guardrail component in **List I** with its primary purpose from **List II**.
**List I**
A. PII middleware
B. Prompt-injection middleware
C. `HumanInTheLoopMiddleware`
D. `@after_model` guardrail
**List II**
1. Pauses a selected tool call and waits for a human decision before execution
2. Blocks malicious user instructions before they reach the model
3. Inspects the model's generated reply and blocks policy-violating output
4. Protects sensitive input data such as card numbers and email addresses
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Distinguish the primary purpose of each guardrail layer in a multi-guardrail agent setup
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8eca3ece-efc8-4011-a1b5-0e8485afcb02
OPTION_1: A → 4, B → 2, C → 1, D → 3
OPTION_2_ID: 03044489-60ed-4876-92ce-a0896892573b
OPTION_2: A → 2, B → 4, C → 3, D → 1
OPTION_3_ID: 79b676d8-f616-411a-8cd7-269814099584
OPTION_3: A → 4, B → 2, C → 3, D → 1
OPTION_4_ID: 0dd133b9-98f4-4985-8718-4b78fc0e804a
OPTION_4: A → 3, B → 2, C → 1, D → 4
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. PII middleware (A) protects sensitive input data such as card numbers and email addresses (4). Prompt-injection middleware (B) blocks malicious user instructions before they reach the model (2). `HumanInTheLoopMiddleware` (C) pauses a selected tool call and waits for a human decision before execution (1). The `@after_model` guardrail (D) inspects the model's generated reply and blocks policy-violating output such as refund commitments (3).
BLOOM_LEVEL: Understanding
-END-
