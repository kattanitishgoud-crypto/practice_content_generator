<!-- Loaded by: nodes.plan — derives the key learning outcomes for ONE set (the planning points). -->
# Plan the learning outcomes for {{set_label}}

You are planning a short quiz for **one half of a session**. Read the content below and identify the
**key learning outcomes** a learner should demonstrate after studying this material.

These outcomes are the **planning points**: the quiz will generate **exactly one question per
outcome**, so the number of outcomes you choose IS the number of questions.


This is an **assessment**, not a recall drill. Choose what a learner must be able to **do** with the
material — apply it, reason about a scenario, compare trade-offs — not trivia and not anything
answerable by rote memory.

## WHAT TO PRIORITISE (rank candidates in this order and take from the top)
The examples show the KIND of outcome each rank means — they are not the subject. Apply the same
ranking to whatever THIS session is actually about.

1. **Core definition and mechanism** — what the subject IS and how it works end to end.
   e.g. `how_attention_weights_tokens`, `mcp_client_server_handshake`
2. **Structure and stages** — the pipeline/lifecycle, and what each stage is responsible for.
   e.g. `indexing_pipeline_stages`, `agent_reasoning_loop_steps`
3. **Trade-offs and comparisons** — why this over that, and when each applies.
   e.g. `fine_tuning_vs_retrieval_tradeoffs`, `choosing_chunk_size_for_recall`
4. **Applications and benefits** — what problem it solves and where it is used.
   e.g. `when_to_use_an_agent`, `guardrails_for_financial_advice`
5. **The key tools/APIs the session actually teaches** — as concepts, never as syntax.
   e.g. `configuring_a_vector_store`, `registering_a_tool_with_a_decorator`

## NEVER MAKE AN OUTCOME OUT OF
- A **section heading copied from the document** — `introduction`, `key_takeaways`, `try_it_yourself`,
  `steps_to_be_followed`, `what_we_have_built`. A heading names a place in the text, not a skill.
- **Narrative or walkthrough scaffolding** — `testing_the_docuchat`, `what_we_need`,
  `lets_break_down_the_question`, `what_should_the_application_do`.
- **Setup/environment plumbing incidental to the subject** — `installing_the_package`,
  `initialize_local_embedding_model`, `configuring_the_evaluator_llm`.
- A variable name, a print statement, or one line of glue code.
- **Near-duplicates of one another.** If several items belong to one family (the four metrics of one
  framework, say), prefer a single outcome that requires telling them apart over one outcome per item.

If the material genuinely only supports scaffolding, return FEWER outcomes. A short, high-value list
beats a padded one — every outcome you list becomes a question a learner has to sit.

Rules:
{{count_directive}}
- Each outcome must be grounded in THIS content (not generic AI knowledge).
- Prefer an outcome assessable **beyond recall** — "apply / analyse / evaluate" over "define / list".
  Bad (recall-only): `definition_of_langchain`. Good: `choosing_retriever_for_scenario`.
- Format each as a short `lowercase_snake_case` phrase, 3–5 words max.
  Good: `understanding_mcp_server_role`, `applying_tool_registration`.
  Bad (too verbose): `understanding_how_mcp_servers_register_and_expose_tools_to_hosts`.
- Cover the suggested topics/outcomes below where the content supports them, but you are the final
  judge of the real outcome list.

## LESSONS FROM PAST REVIEWS (apply these when choosing outcomes)
{{feedback_rules}}

## SUGGESTED TOPICS (from the split)
{{set_topics}}

## SUGGESTED OUTCOMES (from the split)
{{set_outcomes}}

## CONTENT (this set's full text — the ground truth)
{{set_content}}

## OUTPUT
Return the structured object with `outcomes`: a list of `lowercase_snake_case` outcome phrases.
