TOPIC: LLM Evaluation
SUB_TOPIC: LLM-as-a-Judge
CONCEPT: why_llm_outputs_are_hard_to_score
QUESTION_ID: 602b35ae-211d-420a-9116-9c3a606cb46e
QUESTION_KEY: llm_judge_q1_hard_to_score
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why do traditional automated metrics like `BLEU` and `BERTScore` struggle to evaluate LLM-generated responses?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: limitations_of_traditional_metrics
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 34a852f7-10a4-4a28-b0cc-da5b18c15e14
OPTION_1: LLM responses are open-ended and context-dependent, with no fixed answer
OPTION_2_ID: 45e4ec0e-0e92-4195-9de7-445f32075dff
OPTION_2: Traditional metrics require identical wording between response and reference
OPTION_3_ID: bee98edd-7871-44e3-b526-89136b5df28f
OPTION_3: Traditional metrics can only measure response length, not content quality
OPTION_4_ID: ac83253e-7f10-4fc7-82e4-b132c79e9088
OPTION_4: Traditional metrics need human evaluators to interpret their numeric scores
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because LLM outputs are open-ended, diverse, creative, context-dependent, and tone-sensitive, meaning there is no single fixed correct answer to compare against, which is exactly what traditional reference-matching metrics need to compute a score.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM-as-a-Judge
SUB_TOPIC: Definition of LLM-as-a-Judge
CONCEPT: defining_llm_as_a_judge
QUESTION_ID: 1bbc8600-9432-4bf4-bf47-097d4605e78f
QUESTION_KEY: llm_judge_q2_definition
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What best describes the LLM-as-a-Judge approach to evaluating AI system outputs?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_llm_as_a_judge
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2abe86d6-e87c-494f-96b4-f5052fd37bfc
OPTION_1: A rule-based script that matches keywords in a response against a fixed answer key
OPTION_2_ID: 93d09780-eb1b-47a3-96e1-dc42826fba2b
OPTION_2: A separate LLM that reviews an AI application's response, assigns a score, and explains its reasoning
OPTION_3_ID: dfe00129-2478-4570-baa6-d1fe86e37a3b
OPTION_3: The same LLM re-running its own prompt multiple times to check output consistency
OPTION_4_ID: ee90882a-121d-4b48-ad17-1c9842b1c95c
OPTION_4: A human reviewer who manually reads and grades every generated response
CORRECT_OPTION: OPTION_2
EXPLANATION: LLM-as-a-Judge is the process of using a separate judge LLM to review an AI application's response, give it a score, and explain why, leveraging the judge's ability to understand context and provide reasoning.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: LLM-as-a-Judge
SUB_TOPIC: Types of LLM-as-a-Judge Evaluation
CONCEPT: types_of_judge_evaluation
QUESTION_ID: 2f91a01b-0cb7-4493-aeab-210f4d9dac7c
QUESTION_KEY: llm_judge_q3_types
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: When two model outputs must be ranked against each other and there is no single ideal answer to compare to, which LLM-as-a-Judge evaluation type applies?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: types_of_judge_evaluation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e04477b3-680d-4e3d-acfe-5a1ed9dc2efd
OPTION_1: Reference-Based Evaluation
OPTION_2_ID: e017dad3-cb0a-412b-bf48-80fdd6c76a57
OPTION_2: Single Rating
OPTION_3_ID: a2132790-c9a0-477e-b9be-e90269b4e662
OPTION_3: Pairwise Comparison
OPTION_4_ID: 333fbae7-048c-487e-b352-af1d40b58673
OPTION_4: Persona Consistency Scoring
CORRECT_OPTION: OPTION_3
EXPLANATION: Pairwise Comparison is the evaluation type where the judge compares two responses directly and picks the better one, unlike Reference-Based Evaluation, which needs an ideal answer, or Single Rating, which scores only one response.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Evaluating Study Assistant Using LLM-as-a-Judge
SUB_TOPIC: Designing the Evaluation Prompt
CONCEPT: designing_evaluation_prompt_criteria
QUESTION_ID: 0e5b9e86-60b0-4f56-85f4-351f0fa92803
QUESTION_KEY: llm_judge_q4_prompt_criteria
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why does the study assistant evaluation prompt define explicit anchors for each criterion, such as 5 meaning excellent and 1 meaning poor?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: designing_evaluation_prompt_criteria
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9cc402a5-0a2c-4a83-b348-cda01069a272
OPTION_1: To let the judge LLM decide which criteria matter most for each response
OPTION_2_ID: 9d896033-8c98-45fb-b428-b740ee32dc95
OPTION_2: To give the judge LLM a consistent standard for assigning scores across every criterion and response
OPTION_3_ID: d81d6a3e-86b2-4a9f-a354-dd705cd20e5d
OPTION_3: To guarantee that every response receives the maximum score of 5
OPTION_4_ID: 1354f468-d647-429f-88be-f4c1962671f8
OPTION_4: To remove the need for separate criteria like Accuracy, Clarity, and Relevance
CORRECT_OPTION: OPTION_2
EXPLANATION: Defining score anchors like 5 = excellent, 3 = acceptable, and 1 = poor for each criterion gives the judge LLM clear, consistent standards so scores are assigned uniformly rather than arbitrarily across different evaluations.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: Evaluating Study Assistant Using LLM-as-a-Judge
SUB_TOPIC: Limitations of Building Judge Evaluation from Scratch
CONCEPT: limitations_of_manual_judging
QUESTION_ID: 1347cfa9-5d7b-457f-99cc-cf8b90529b8a
QUESTION_KEY: llm_judge_q5_limitations
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What is a key limitation of building an LLM-as-a-Judge evaluation pipeline from scratch, without a dedicated evaluation framework?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: limitations_of_manual_judging
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5dd51fc5-5845-459b-8583-79a465ff74d6
OPTION_1: The judge LLM cannot provide any reasoning behind its assigned scores
OPTION_2_ID: 0b092527-efc8-4fc4-af82-b29eef0af44e
OPTION_2: Extracting scores from the judge LLM's text output is tedious since the output format may vary
OPTION_3_ID: 67849e07-b2ab-48ee-859c-6a02416e4c7f
OPTION_3: Multiple test questions get evaluated automatically in a single batch run
OPTION_4_ID: 32ea4de5-091e-4d01-a960-ffe1a5569221
OPTION_4: A different LLM model cannot be used as the judge for evaluation
CORRECT_OPTION: OPTION_2
EXPLANATION: Building the evaluation pipeline from scratch requires manually parsing scores out of raw text, and this is tedious partly because the judge LLM's output format can vary inconsistently, unlike a framework that standardizes reporting and enables batch processing.
BLOOM_LEVEL: EVALUATE
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: LLM-as-a-Judge
CONCEPT: why_llm_outputs_are_hard_to_score
QUESTION_ID: ea029600-67e0-4467-b15a-da1c7e32e52b
QUESTION_KEY: llm_judge_q1_hard_to_score_v2
BASE_QUESTION_KEYS: llm_judge_q1_hard_to_score
QUESTION_TEXT: Why do criteria like helpfulness and tone resist scoring by BLEU or BERTScore?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: limitations_of_traditional_metrics
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8378d683-ad52-4991-9158-9ff6b34aa470
OPTION_1: They need judgment beyond comparing text to a fixed reference answer
OPTION_2_ID: 9ca71e74-4213-4aa5-b03c-470e0c7bc51a
OPTION_2: They are too simple for any automated metric to ever compute
OPTION_3_ID: d5b0cb1a-c5dd-4b98-b46c-1f0e797fe462
OPTION_3: They apply only to human evaluators, never to automated tools
OPTION_4_ID: 46885630-7f37-4932-bcf7-321233ddfea2
OPTION_4: They only matter for short responses, not longer ones
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because helpfulness and tone are open-ended, context-dependent qualities that require nuanced judgment, unlike reference-matching metrics such as BLEU or BERTScore which need a fixed correct answer to compare against.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: LLM-as-a-Judge
CONCEPT: why_llm_outputs_are_hard_to_score
QUESTION_ID: 49da8c23-1ce5-4cbd-8318-f4e61073c409
QUESTION_KEY: llm_judge_q1_hard_to_score_fill
BASE_QUESTION_KEYS: llm_judge_q1_hard_to_score
QUESTION_TEXT: LLM responses are open-ended, diverse, creative, context-dependent, and \_\_\_\_\_\_\_, making them hard to score with fixed references.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: limitations_of_traditional_metrics
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2082aea8-7df6-4227-8f10-0140e555674f
OPTION_1: tone-sensitive
OPTION_2_ID: 359a16be-8d2d-43bd-ab50-df6598572768
OPTION_2: metric-friendly
OPTION_3_ID: 1a385f81-5cb8-45e2-a7ed-e45b8782e1aa
OPTION_3: template-based
OPTION_4_ID: 2e58c3ab-f4a9-4328-a7cf-1c1a65ada332
OPTION_4: reference-matching
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because LLM responses are described as tone-sensitive, meaning their validity depends on style and audience, alongside being open-ended, diverse, creative, and context-dependent.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: LLM-as-a-Judge
CONCEPT: why_llm_outputs_are_hard_to_score
QUESTION_ID: 394f94e5-c651-4895-9230-74c0e3c37b4c
QUESTION_KEY: llm_judge_q1_hard_to_score_tf_true
BASE_QUESTION_KEYS: llm_judge_q1_hard_to_score
QUESTION_TEXT: LLM responses are context-dependent, meaning their correctness can vary by situation.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: limitations_of_traditional_metrics
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2b388458-e0ea-4b83-b74c-1f0ad2a709d4
OPTION_1: True
OPTION_2_ID: f1b6c6fc-066d-436e-bfd2-83f5a78b4f6e
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This is True because LLM responses are explicitly described as context-dependent, with correctness varying by situation, unlike answers that traditional metrics can score against a fixed reference.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: LLM-as-a-Judge
CONCEPT: why_llm_outputs_are_hard_to_score
QUESTION_ID: a9d9b2ed-0211-4d95-870a-e50a5f471911
QUESTION_KEY: llm_judge_q1_hard_to_score_tf_false
BASE_QUESTION_KEYS: llm_judge_q1_hard_to_score
QUESTION_TEXT: BLEU and BERTScore can fully capture whether a response struck the right tone.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: limitations_of_traditional_metrics
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 42150dba-5783-40db-9433-c43096834d60
OPTION_1: True
OPTION_2_ID: c3e204e5-c5ac-4620-af26-4e416a0c3554
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This is False because tone is listed as one of the criteria that is difficult to score with traditional metrics like BLEU and BERTScore, since it depends on style and audience rather than fixed wording.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: Evaluating LLM Applications
CONCEPT: Characteristics of LLM outputs that make traditional metrics insufficient
QUESTION_ID: 0fa52ef8-e4e6-4134-8656-46c3d9e0de41
QUESTION_KEY: llm_judge_q1_hard_to_score_sb_two
BASE_QUESTION_KEYS: llm_judge_q1_hard_to_score
QUESTION_TEXT: Statement I: A story-writing assistant asked to write a bedtime story for a child produces a different valid story every time it runs, so there is no single reference story to compare it against. Statement II: Using BLEU score to check whether a chatbot's reply strikes the right tone gives a reliable measure of tone appropriateness. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: limitations_of_traditional_metrics
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6e4722b2-e95d-4c9b-8b08-f2fb6a8ce5c5
OPTION_1: Only Statement I
OPTION_2_ID: 30066239-7496-4ca7-bd1f-192d7ff29862
OPTION_2: Only Statement II
OPTION_3_ID: ba7c8ca5-b2f6-4cc2-bdd7-1528c7365e5d
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: c4e1830e-e7a8-4de2-9fa3-e9e8ab9a611c
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Statement I is correct because open-ended tasks like story generation produce different valid outputs each time with no fixed answer to compare against, while Statement II is incorrect because tone is a criterion that traditional metrics like BLEU cannot reliably score.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: LLM-as-a-Judge
CONCEPT: why_llm_outputs_are_hard_to_score
QUESTION_ID: 09ff9dfc-5303-41cc-b9d5-3aee2f2f67f2
QUESTION_KEY: llm_judge_q1_hard_to_score_multi
BASE_QUESTION_KEYS: llm_judge_q1_hard_to_score
QUESTION_TEXT: Which of these describe why LLM outputs are hard to score with traditional metrics?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: limitations_of_traditional_metrics
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9406315d-3668-4170-9707-68d37e91f4b3
OPTION_1: Responses are open-ended, with no single correct answer
OPTION_2_ID: 783f5d39-3da2-46b6-95f3-7d954fdd493c
OPTION_2: Responses are diverse, so the same input can produce different valid outputs
OPTION_3_ID: 42bbd771-af57-4886-8384-a137d7f3cacb
OPTION_3: Responses are tone-sensitive, with validity depending on style and audience
OPTION_4_ID: 901b2d16-c60c-4d1b-8b59-90828dff5b94
OPTION_4: Responses always exceed the word limits automated metrics can process
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are correct because LLM responses are explicitly described as open-ended, diverse, and tone-sensitive, all of which make fixed-reference scoring by traditional metrics difficult.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: LLM-as-a-Judge
CONCEPT: why_llm_outputs_are_hard_to_score
QUESTION_ID: 8e304ebe-6340-4df6-913d-802099310bcd
QUESTION_KEY: llm_judge_q1_hard_to_score_all
BASE_QUESTION_KEYS: llm_judge_q1_hard_to_score
QUESTION_TEXT: Which statements correctly describe LLM-generated responses?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: limitations_of_traditional_metrics
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a18d4a71-6861-4334-98ad-9b1000d15844
OPTION_1: They are open-ended, with no single correct answer
OPTION_2_ID: 4477b480-dfc8-4fe3-b8d3-40916a63030a
OPTION_2: They are diverse, producing different valid outputs from the same input
OPTION_3_ID: b9bf1b81-2673-4508-937c-5fe8ea3676bc
OPTION_3: They are context-dependent, with correctness varying by situation
OPTION_4_ID: ecd53a23-c967-463c-ac43-7ad09d325745
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options is correct because LLM responses are explicitly described as open-ended, diverse, and context-dependent, all contributing to why traditional metrics struggle to score them.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: LLM-as-a-Judge
CONCEPT: why_llm_outputs_are_hard_to_score
QUESTION_ID: 68a93b15-ebbe-437a-9ba1-99daa149437b
QUESTION_KEY: llm_judge_q1_hard_to_score_none
BASE_QUESTION_KEYS: llm_judge_q1_hard_to_score
QUESTION_TEXT: Which statement about BLEU and BERTScore is correct for evaluating LLM outputs?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: limitations_of_traditional_metrics
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cfdb2a09-2748-41b7-8398-95bac21d8281
OPTION_1: They score helpfulness and tone directly and reliably
OPTION_2_ID: 2ba9c07e-78eb-41d2-a20b-851fd0b068fd
OPTION_2: They adapt their scoring criteria automatically based on context
OPTION_3_ID: f5978bd7-8718-4fff-aea3-225c37f10878
OPTION_3: They capture creative and novel responses effectively
OPTION_4_ID: 1e32ca28-92dd-43f1-95f7-fed03a600c68
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because helpfulness, tone, context-adaptation, and creativity are exactly the qualities that traditional metrics like BLEU and BERTScore struggle to evaluate.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: Evaluating LLM Applications
CONCEPT: Characteristics of LLM outputs (open-ended, diverse, context-dependent, tone-sensitive)
QUESTION_ID: 141e4c35-f72a-4d6e-beae-679272b59c60
QUESTION_KEY: llm_judge_q1_hard_to_score_match
BASE_QUESTION_KEYS: llm_judge_q1_hard_to_score
QUESTION_TEXT: Match each characteristic of LLM responses in List I with its description in List II.
List I:
A. Open-ended
B. Diverse
C. Context-dependent
D. Tone-sensitive
List II:
1. No single correct answer exists
2. Same input produces different valid outputs
3. Correctness varies by situation
4. Validity depends on style and audience
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: limitations_of_traditional_metrics
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 00a15570-cc01-4b46-aa48-571687978815
OPTION_1: Open-ended → No single correct answer exists; Diverse → Same input produces different valid outputs; Context-dependent → Correctness varies by situation; Tone-sensitive → Validity depends on style and audience
OPTION_2_ID: b1022a8e-bcd2-4c3a-8570-59cd94d1535d
OPTION_2: Open-ended → Same input produces different valid outputs; Diverse → No single correct answer exists; Context-dependent → Validity depends on style and audience; Tone-sensitive → Correctness varies by situation
OPTION_3_ID: 01e57a5f-534e-45ad-b8f7-ed2b6da008ad
OPTION_3: Open-ended → Correctness varies by situation; Diverse → Validity depends on style and audience; Context-dependent → Same input produces different valid outputs; Tone-sensitive → No single correct answer exists
OPTION_4_ID: 6c50099c-44d1-4d37-8d82-7087270dbb55
OPTION_4: Open-ended → Validity depends on style and audience; Diverse → Correctness varies by situation; Context-dependent → No single correct answer exists; Tone-sensitive → Same input produces different valid outputs
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because Open-ended means no single correct answer exists, Diverse means the same input produces different valid outputs, Context-dependent means correctness varies by situation, and Tone-sensitive means validity depends on style and audience.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: LLM-as-a-Judge
SUB_TOPIC: Definition of LLM-as-a-Judge
CONCEPT: defining_llm_as_a_judge
QUESTION_ID: 8c3a26ac-3b72-459e-aa64-8c5f5976f101
QUESTION_KEY: llm_judge_q2_definition_v2
BASE_QUESTION_KEYS: llm_judge_q2_definition
QUESTION_TEXT: In the LLM-as-a-Judge process, what does the judge LLM produce after reviewing a response?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_llm_as_a_judge
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ca055a1a-1750-47e2-8d88-6289b49cbf62
OPTION_1: A score along with an explanation of the reasoning behind it
OPTION_2_ID: 8e59105b-4224-495b-b72c-5337b220bd76
OPTION_2: A rewritten version of the original response
OPTION_3_ID: 4f989d16-e407-4635-928b-20515859d71e
OPTION_3: A BLEU score comparing the response to a reference
OPTION_4_ID: b3d300d5-83ee-463d-b2fe-47bb85524298
OPTION_4: A new prompt for the AI application to try again
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because the judge LLM gives a score and explains why, as part of the judgment step in LLM-as-a-Judge
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: LLM-as-a-Judge
SUB_TOPIC: Definition of LLM-as-a-Judge
CONCEPT: defining_llm_as_a_judge
QUESTION_ID: a932d9be-e315-4889-b3e5-16e4c8900bf5
QUESTION_KEY: llm_judge_q2_definition_fill
BASE_QUESTION_KEYS: llm_judge_q2_definition
QUESTION_TEXT: In LLM-as-a-Judge, a separate judge LLM reviews a response and provides a score along with \_\_\_\_\_\_\_ for that score.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_llm_as_a_judge
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4ed3da69-97d7-4200-892d-4f2ff3d035d5
OPTION_1: an explanation of the reasoning
OPTION_2_ID: eb7b63a8-7f96-4f9c-bfbf-6ace3b3c4da7
OPTION_2: a rewritten response
OPTION_3_ID: b0d13e71-5a39-49f0-a3cc-2c82581158f0
OPTION_3: a BLEU score
OPTION_4_ID: 65b6afdc-37c4-43d6-8147-d923cede8d95
OPTION_4: a human approval signature
CORRECT_OPTION: OPTION_1
EXPLANATION: The correct fill-in is "an explanation of the reasoning" because the judge LLM gives a score and explains why it gave that score
BLOOM_LEVEL: REMEMBER
TOUGHNESS: EASY
-END-
TOPIC: LLM-as-a-Judge
SUB_TOPIC: Definition of LLM-as-a-Judge
CONCEPT: defining_llm_as_a_judge
QUESTION_ID: 9849d8b1-8932-4805-9a5a-23c0fc6a6e64
QUESTION_KEY: llm_judge_q2_definition_tf_true
BASE_QUESTION_KEYS: llm_judge_q2_definition
QUESTION_TEXT: In LLM-as-a-Judge, a separate LLM reviews the output of another AI application and scores it.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_llm_as_a_judge
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3bae21b4-7746-4866-bf2a-27e96c18494b
OPTION_1: True
OPTION_2_ID: ec47c0f1-f544-4dfd-bd7f-ec6b61824129
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This is True because LLM-as-a-Judge involves a separate judge LLM reviewing an AI application's response and giving it a score
BLOOM_LEVEL: REMEMBER
TOUGHNESS: EASY
-END-
TOPIC: LLM-as-a-Judge
SUB_TOPIC: Definition of LLM-as-a-Judge
CONCEPT: defining_llm_as_a_judge
QUESTION_ID: 5cd11bae-a578-4f1b-aa46-035041c63508
QUESTION_KEY: llm_judge_q2_definition_tf_false
BASE_QUESTION_KEYS: llm_judge_q2_definition
QUESTION_TEXT: In LLM-as-a-Judge, the same LLM that generated the response also acts as its own judge.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_llm_as_a_judge
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3bb94ab9-e5a9-4b7b-be1d-42f62162ce92
OPTION_1: True
OPTION_2_ID: da055a51-3121-49b1-93a7-9f9d82b5ba03
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This is False because LLM-as-a-Judge uses a separate "judge" LLM, different from the one that generated the original response, to review it
BLOOM_LEVEL: REMEMBER
TOUGHNESS: EASY
-END-
TOPIC: LLM-as-a-Judge
SUB_TOPIC: Definition of LLM-as-a-Judge
CONCEPT: defining_llm_as_a_judge
QUESTION_ID: 5345bdc7-4d37-4dce-b372-9dea020f9ac5
QUESTION_KEY: llm_judge_q2_definition_sb_two
BASE_QUESTION_KEYS: llm_judge_q2_definition
QUESTION_TEXT: Statement I: A separate judge LLM reviews the response generated by an AI application. Statement II: The judge LLM only assigns a numeric score without explaining its reasoning. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_llm_as_a_judge
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2c4cfb97-31c8-4464-a25c-57e76b3867f6
OPTION_1: Only Statement I
OPTION_2_ID: 08f0db16-233d-403e-9e5c-75b536b38e37
OPTION_2: Only Statement II
OPTION_3_ID: a81e509d-ac04-49b7-b1d4-3583af2db535
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: ce822d37-03bc-4ea2-a5ec-6d26e6819ef7
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because the judge LLM does review the response, but it also explains its reasoning, so Statement II is false
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: LLM-as-a-Judge
SUB_TOPIC: Definition of LLM-as-a-Judge
CONCEPT: defining_llm_as_a_judge
QUESTION_ID: a1faabd1-2f17-42e3-ad0e-0a72167a4fa4
QUESTION_KEY: llm_judge_q2_definition_multi
BASE_QUESTION_KEYS: llm_judge_q2_definition
QUESTION_TEXT: In LLM-as-a-Judge, which of the following actions does the judge LLM perform?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_llm_as_a_judge
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3165d4e0-1193-4ee2-b8d2-2352d7d510ed
OPTION_1: Reviews the AI application's generated response
OPTION_2_ID: d80ceb76-aa8a-41be-832e-258d9aa8d542
OPTION_2: Assigns a score to the response
OPTION_3_ID: 458ba21e-b748-4fa8-91fd-0cb0bf2f9a16
OPTION_3: Explains the reasoning behind its score
OPTION_4_ID: 5669e020-9d31-40c4-8d16-deca1c474dc4
OPTION_4: Rewrites the response to remove all errors
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Options 1, 2, and 3 are correct because the judge LLM reviews the response, gives it a score, and explains why; it does not rewrite the response
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: LLM-as-a-Judge
SUB_TOPIC: Definition of LLM-as-a-Judge
CONCEPT: defining_llm_as_a_judge
QUESTION_ID: b185350c-8d67-44bb-bb32-955931c692fd
QUESTION_KEY: llm_judge_q2_definition_all
BASE_QUESTION_KEYS: llm_judge_q2_definition
QUESTION_TEXT: Which of the following correctly describes a step performed by the judge LLM in LLM-as-a-Judge?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_llm_as_a_judge
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7d5bea3b-f4ea-4e6d-99b9-c9ba29e7bdd0
OPTION_1: It reviews the response generated by the AI application
OPTION_2_ID: 9b88e48a-37b3-4032-a61d-151ba29c36c1
OPTION_2: It assigns a score to the response
OPTION_3_ID: e567922e-69e1-4845-830c-f5fbec481ff7
OPTION_3: It explains the reasoning behind the score it gives
OPTION_4_ID: f46e2b15-e28e-4b3d-9fcf-fd69b3f3dc5a
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct because the judge LLM reviews the response, assigns it a score, and explains its reasoning, making Option 4 the right choice
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: LLM-as-a-Judge
SUB_TOPIC: Definition of LLM-as-a-Judge
CONCEPT: defining_llm_as_a_judge
QUESTION_ID: ce6edf20-0d5f-46c1-a9ee-21bffa4bdbce
QUESTION_KEY: llm_judge_q2_definition_none
BASE_QUESTION_KEYS: llm_judge_q2_definition
QUESTION_TEXT: Which of the following correctly describes LLM-as-a-Judge?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_llm_as_a_judge
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6c97c921-7c59-47ab-88eb-c1a09734d730
OPTION_1: The judge LLM must be the exact same model as the one being evaluated
OPTION_2_ID: 9dcd0a97-42fa-46de-a650-bd77320df40d
OPTION_2: The judge LLM only measures overlap with reference text using BLEU
OPTION_3_ID: 0d774ffd-72f9-480d-ab97-5d06ec10ae0b
OPTION_3: The judge LLM cannot provide any reasoning for its score
OPTION_4_ID: 27ad70fa-5c6c-4f11-98e4-862611dd0848
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options are correct because the judge LLM is a separate model, does not use BLEU, and does explain its reasoning for the score
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: LLM-as-a-Judge
CONCEPT: Types of LLM-as-a-Judge evaluation
QUESTION_ID: 234306ad-70d0-4cfa-afda-6927ef8e782f
QUESTION_KEY: llm_judge_q2_definition_match
BASE_QUESTION_KEYS: llm_judge_q2_definition
QUESTION_TEXT: Match the LLM-as-a-Judge evaluation type in List I with its description in List II.
List I:
A. Reference-Based Evaluation
B. Single Rating
C. Pairwise Comparison
List II:
1. Compares the response to an ideal answer
2. Gives a score to one response
3. Compares two responses and picks the better one
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_llm_as_a_judge
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a651f4d5-d828-421c-b17a-cbadfca8984f
OPTION_1: Reference-Based Evaluation → Compares the response to an ideal answer; Single Rating → Gives a score to one response; Pairwise Comparison → Compares two responses and picks the better one
OPTION_2_ID: 15a05f68-529e-48f6-ba85-7e3a4f7d09b6
OPTION_2: Reference-Based Evaluation → Gives a score to one response; Single Rating → Compares the response to an ideal answer; Pairwise Comparison → Compares two responses and picks the better one
OPTION_3_ID: 6e201124-d067-4077-a796-07d6fade74fc
OPTION_3: Reference-Based Evaluation → Compares two responses and picks the better one; Single Rating → Gives a score to one response; Pairwise Comparison → Compares the response to an ideal answer
OPTION_4_ID: 90c942fe-a3db-492c-af87-a0c26ba8710f
OPTION_4: Reference-Based Evaluation → Compares the response to an ideal answer; Single Rating → Compares two responses and picks the better one; Pairwise Comparison → Gives a score to one response
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because Reference-Based Evaluation compares to an ideal answer, Single Rating gives a score to one response, and Pairwise Comparison compares two responses and picks the better one.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: LLM-as-a-Judge
CONCEPT: Applying the right LLM-as-a-Judge evaluation type to a scenario
QUESTION_ID: 28f6d2d3-d5bc-4275-ae9c-ebc94aeff222
QUESTION_KEY: llm_judge_q3_types_v2
BASE_QUESTION_KEYS: llm_judge_q3_types
QUESTION_TEXT: A team wants to check a new AI response against a previously approved gold-standard answer to see if it matches that quality. Which LLM-as-a-Judge evaluation type fits this need?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: types_of_judge_evaluation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8eef3c99-37ff-41f7-9114-34c762013659
OPTION_1: Reference-Based Evaluation
OPTION_2_ID: b128b5f2-a7a3-4c95-9067-dfa58c589905
OPTION_2: Single Rating
OPTION_3_ID: b3b1072f-05a7-465b-b244-87b0417efdf6
OPTION_3: Pairwise Comparison
OPTION_4_ID: a25fa788-e70a-4112-8fe4-57f9113d048d
OPTION_4: Persona Consistency Scoring
CORRECT_OPTION: OPTION_1
EXPLANATION: Reference-Based Evaluation is correct because it compares a response against an ideal answer, matching the team's need to check quality against a gold-standard reference, unlike Single
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: UNSPECIFIED
-END-
TOPIC: LLM-as-a-Judge
SUB_TOPIC: Types of LLM-as-a-Judge Evaluation
CONCEPT: types_of_judge_evaluation
QUESTION_ID: 3dfc03ef-6c6c-40f1-bdf0-6eb1055cb6fd
QUESTION_KEY: llm_judge_q3_types_fill
BASE_QUESTION_KEYS: llm_judge_q3_types
QUESTION_TEXT: In \_\_\_\_\_\_\_ evaluation, the judge LLM scores a single response without comparing it to another response or an ideal answer.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: types_of_judge_evaluation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 55e6c6dc-f85f-436b-b89e-484bf66d7b9d
OPTION_1: Single Rating
OPTION_2_ID: 99f83950-fc15-4ddc-bcb5-7f1166ab07e7
OPTION_2: Reference-Based
OPTION_3_ID: d4b2e5a9-2421-4e76-8d21-b17275926eff
OPTION_3: Pairwise Comparison
OPTION_4_ID: c286936c-87f1-4d4f-b653-2a4bd24c4759
OPTION_4: Persona Consistency
CORRECT_OPTION: OPTION_1
EXPLANATION: Single Rating is the type of evaluation where the judge gives a score to one response, without comparing it to an ideal answer or another response.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM-as-a-Judge
SUB_TOPIC: Types of LLM-as-a-Judge Evaluation
CONCEPT: types_of_judge_evaluation
QUESTION_ID: c880d072-2096-4e8f-a0d9-52404b8a2660
QUESTION_KEY: llm_judge_q3_types_tf_true
BASE_QUESTION_KEYS: llm_judge_q3_types
QUESTION_TEXT: Pairwise Comparison is the LLM-as-a-Judge evaluation type where the judge compares two responses and picks the better one.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: types_of_judge_evaluation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 913bb95f-eeab-443a-9460-d06275ec5a96
OPTION_1: True
OPTION_2_ID: ba775b06-2b7c-4662-b076-81e0b3375cb3
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true because Pairwise Comparison has the judge compare two responses directly and select the better one.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM-as-a-Judge
SUB_TOPIC: Types of LLM-as-a-Judge Evaluation
CONCEPT: types_of_judge_evaluation
QUESTION_ID: 43ec793c-414a-4166-8e9c-3855f827b3a4
QUESTION_KEY: llm_judge_q3_types_tf_false
BASE_QUESTION_KEYS: llm_judge_q3_types
QUESTION_TEXT: Reference-Based Evaluation involves the judge comparing two responses to each other without using any ideal answer.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: types_of_judge_evaluation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bc7cc59e-351d-45a3-8121-abe402d8df33
OPTION_1: True
OPTION_2_ID: 3a86aa4c-f044-4fe2-a783-81fe0d5ac1b8
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false because Reference-Based Evaluation compares a response to an ideal answer, not to another response.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM-as-a-Judge
SUB_TOPIC: Types of LLM-as-a-Judge Evaluation
CONCEPT: types_of_judge_evaluation
QUESTION_ID: 92f00e69-48ab-4da0-bfbb-330bf0335153
QUESTION_KEY: llm_judge_q3_types_sb_two
BASE_QUESTION_KEYS: llm_judge_q3_types
QUESTION_TEXT: Statement I: Single Rating evaluation gives a score to one response. Statement II: Pairwise Comparison evaluates two responses and picks the better one. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: types_of_judge_evaluation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 73fa928e-ec77-4201-8861-bf19d89e344e
OPTION_1: Only Statement I
OPTION_2_ID: dda7e51e-e5af-4da8-8484-19962ffc1bd4
OPTION_2: Only Statement II
OPTION_3_ID: dddf94f5-5dba-480d-bee5-80cd96f62d44
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 8f8c80a3-922c-40f6-a217-6dd0eb0d7c7e
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct — Single Rating scores one response, and Pairwise Comparison compares two responses to pick the better one.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM-as-a-Judge
SUB_TOPIC: Types of LLM-as-a-Judge Evaluation
CONCEPT: types_of_judge_evaluation
QUESTION_ID: 9dab3297-98ab-4990-90d0-af2373344bf2
QUESTION_KEY: llm_judge_q3_types_multi
BASE_QUESTION_KEYS: llm_judge_q3_types
QUESTION_TEXT: Which of the following are types of LLM-as-a-Judge evaluation?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: types_of_judge_evaluation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fc4a9618-64ba-4d31-b163-c0979ea4be54
OPTION_1: Reference-Based Evaluation
OPTION_2_ID: 9455efe3-c990-4e26-ae92-4548d2b7b52d
OPTION_2: Single Rating
OPTION_3_ID: 14d39efd-4000-4ed4-b2d6-2dc1ea07f0d1
OPTION_3: Pairwise Comparison
OPTION_4_ID: 1e0c5c29-6430-4b87-90c8-7500a7804ab7
OPTION_4: Persona Consistency Scoring
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Reference-Based Evaluation, Single Rating, and Pairwise Comparison are the three types of LLM-as-a-Judge evaluation, while Persona Consistency Scoring is not one of these types.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM-as-a-Judge
SUB_TOPIC: Types of LLM-as-a-Judge Evaluation
CONCEPT: types_of_judge_evaluation
QUESTION_ID: 6ae51a93-c566-48d0-abbf-87a87797194b
QUESTION_KEY: llm_judge_q3_types_all
BASE_QUESTION_KEYS: llm_judge_q3_types
QUESTION_TEXT: Which statement accurately describes a type of LLM-as-a-Judge evaluation?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: types_of_judge_evaluation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 47c265ad-5816-4d30-a87c-2ba18af7b9ea
OPTION_1: Reference-Based Evaluation compares a response to an ideal answer
OPTION_2_ID: 21263f44-e03c-4020-9540-5655ad5b6b5c
OPTION_2: Single Rating assigns a score to one response
OPTION_3_ID: c5579fee-5a4b-4f4c-afdd-409aa7cc1ff1
OPTION_3: Pairwise Comparison picks the better of two responses
OPTION_4_ID: dc179694-4eb5-4451-8561-ef1e4f91b81e
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three descriptions are correct — Reference-Based Evaluation compares to an ideal answer, Single Rating scores one response, and Pairwise Comparison picks the better of two responses.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM-as-a-Judge
SUB_TOPIC: Types of LLM-as-a-Judge Evaluation
CONCEPT: types_of_judge_evaluation
QUESTION_ID: 60deb184-b162-4fc5-b39b-52cdb81f8ad8
QUESTION_KEY: llm_judge_q3_types_none
BASE_QUESTION_KEYS: llm_judge_q3_types
QUESTION_TEXT: Which statement accurately describes a type of LLM-as-a-Judge evaluation?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: types_of_judge_evaluation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: da7308bb-8b23-4cf6-b3f0-4b051b7fff82
OPTION_1: Reference-Based Evaluation compares two responses without any ideal answer
OPTION_2_ID: 226a24bf-fc3b-4d12-9351-7c085fc8ed1b
OPTION_2: Single Rating requires two responses to be compared against each other
OPTION_3_ID: a29a0cb2-b383-4304-8734-111fc0fa4d93
OPTION_3: Pairwise Comparison scores a single response in isolation
OPTION_4_ID: 5937f493-0930-4b12-90a5-c6351b48e559
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three descriptions are incorrect — Reference-Based Evaluation actually compares a response to an ideal answer, Single Rating scores only one response, and Pairwise Comparison compares two responses rather than scoring one alone.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM-as-a-Judge
SUB_TOPIC: Types of LLM-as-a-Judge Evaluation
CONCEPT: types_of_judge_evaluation
QUESTION_ID: ef623d80-6dd9-4d79-8e5e-8c9092e01525
QUESTION_KEY: llm_judge_q3_types_match
BASE_QUESTION_KEYS: llm_judge_q3_types
QUESTION_TEXT: Match the LLM-as-a-Judge evaluation type in List I with its description in List II. List I: A. Reference-Based Evaluation, B. Single Rating, C. Pairwise Comparison. List II: 1. Compares a response to an ideal answer, 2. Scores one response on its own, 3. Compares two responses and picks the better one.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: types_of_judge_evaluation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c124d02a-5333-4e29-93a1-8e80767d1a1d
OPTION_1: A-1, B-2, C-3
OPTION_2_ID: 4ba5065c-3faa-4beb-b8ce-bf7085d68e1a
OPTION_2: A-2, B-1, C-3
OPTION_3_ID: 0df151ac-3ff5-41bb-be24-080d7c7a8fc8
OPTION_3: A-3, B-2, C-1
OPTION_4_ID: fcf1876a-a33d-4e90-af6e-f6307d07d751
OPTION_4: A-1, B-3, C-2
CORRECT_OPTION: OPTION_1
EXPLANATION: Reference-Based Evaluation (A) compares to an ideal answer (1), Single Rating (B) scores one response alone (2), and Pairwise Comparison (C) picks the better of two responses (3).
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Evaluating Study Assistant Using LLM-as-a-Judge
SUB_TOPIC: Designing the Evaluation Prompt
CONCEPT: designing_evaluation_prompt_criteria
QUESTION_ID: 6ed1ee33-62a7-4fa4-b628-ab595777932f
QUESTION_KEY: llm_judge_q4_prompt_criteria_v2
BASE_QUESTION_KEYS: llm_judge_q4_prompt_criteria
QUESTION_TEXT: What is achieved by including detailed score descriptions, such as "5: Completely accurate, no errors", for each criterion in the evaluation prompt?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: designing_evaluation_prompt_criteria
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fb330aa9-fc78-49d2-8bb8-1fa62960fd07
OPTION_1: It ensures the judge LLM applies the same scoring standard consistently across responses
OPTION_2_ID: 3cebbf1f-4019-406b-8ea2-d050bf016bc7
OPTION_2: It allows the judge LLM to skip generating a numeric score
OPTION_3_ID: d1910b7f-9bb0-438b-9e11-facf42bbc163
OPTION_3: It forces every response to receive an identical score for all criteria
OPTION_4_ID: f16529de-a56e-4526-8fdd-22d58f53a9d7
OPTION_4: It removes the need to list separate criteria like Clarity and Relevance
CORRECT_OPTION: OPTION_1
EXPLANATION: Detailed score descriptions for each level give the judge LLM a consistent, well-defined standard to apply across responses, which is exactly what Option 1 describes.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: Evaluating Study Assistant Using LLM-as-a-Judge
SUB_TOPIC: Designing the Evaluation Prompt
CONCEPT: designing_evaluation_prompt_criteria
QUESTION_ID: d1f60331-65e7-4888-b1e6-8973dbd584cf
QUESTION_KEY: llm_judge_q4_prompt_criteria_fill
BASE_QUESTION_KEYS: llm_judge_q4_prompt_criteria
QUESTION_TEXT: In the evaluation prompt, each criterion is scored from 1 to 5, where 5 means \_\_\_\_\_\_\_ and 1 means poor.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: designing_evaluation_prompt_criteria
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 07c31bba-9e56-45a9-b1a9-fb47c84448f5
OPTION_1: excellent
OPTION_2_ID: 14958d2d-2998-4b2d-8a71-5fca5d4ec135
OPTION_2: acceptable
OPTION_3_ID: b7164d78-c0a6-4064-bb3c-14005c82e87a
OPTION_3: average
OPTION_4_ID: 2f4f3aa5-22a5-4069-b531-e1e8391099d6
OPTION_4: moderate
CORRECT_OPTION: OPTION_1
EXPLANATION: The evaluation prompt defines 5 as excellent, 3 as acceptable, and 1 as poor for each criterion, so "excellent" correctly fills the blank.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Evaluating Study Assistant Using LLM-as-a-Judge
SUB_TOPIC: Designing the Evaluation Prompt
CONCEPT: designing_evaluation_prompt_criteria
QUESTION_ID: d3dc3b05-81f8-4993-b314-e4088f0ef273
QUESTION_KEY: llm_judge_q4_prompt_criteria_tf_true
BASE_QUESTION_KEYS: llm_judge_q4_prompt_criteria
QUESTION_TEXT: The evaluation prompt defines score anchors such as 5 meaning excellent and 1 meaning poor for each criterion.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: designing_evaluation_prompt_criteria
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fef172d4-650a-432b-ba19-6bb77c414b06
OPTION_1: True
OPTION_2_ID: 356c2645-0446-4da0-8f93-9faead6012c1
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: The evaluation prompt explicitly defines anchors like 5 = excellent, 3 = acceptable, and 1 = poor for every criterion, making this statement true.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: EASY
-END-
TOPIC: Evaluating Study Assistant Using LLM-as-a-Judge
SUB_TOPIC: Designing the Evaluation Prompt
CONCEPT: designing_evaluation_prompt_criteria
QUESTION_ID: bbe12bb8-04aa-4aac-89bd-98a5505476ed
QUESTION_KEY: llm_judge_q4_prompt_criteria_tf_false
BASE_QUESTION_KEYS: llm_judge_q4_prompt_criteria
QUESTION_TEXT: The evaluation prompt leaves the judge LLM free to choose its own scoring scale for each criterion.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: designing_evaluation_prompt_criteria
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9c9e169f-2d14-4c35-9c84-ff516b3c417f
OPTION_1: True
OPTION_2_ID: 4ec68192-5a13-462e-b892-7ac4b07ba1e4
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: The evaluation prompt fixes a 1-5 scale with explicit anchors for each criterion, so the judge LLM does not choose its own scale, making this statement false.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Evaluating Study Assistant Using LLM-as-a-Judge
SUB_TOPIC: Designing the Evaluation Prompt
CONCEPT: designing_evaluation_prompt_criteria
QUESTION_ID: 46eae786-f9d4-4b6c-9738-0cf3797018a5
QUESTION_KEY: llm_judge_q4_prompt_criteria_sb_two
BASE_QUESTION_KEYS: llm_judge_q4_prompt_criteria
QUESTION_TEXT: Statement I: Score anchors give the judge LLM a consistent standard for scoring each criterion. Statement II: Score anchors let the judge LLM skip giving a reason for its scores. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: designing_evaluation_prompt_criteria
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cb7ab75f-1b07-44e9-b45d-eb696caf71e8
OPTION_1: Only Statement I
OPTION_2_ID: ee6839a6-f0e5-46dd-8007-91e188afe02f
OPTION_2: Only Statement II
OPTION_3_ID: 27c0f700-2004-4834-ad00-2ca8a4a16453
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: d2b61180-3ea5-45e7-85f7-069c26d2ae8f
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Score anchors give the judge LLM a consistent standard for scoring, so Statement I is true, but the required output format still asks for a one-line reason for every score, so Statement II is false.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: Evaluating Study Assistant Using LLM-as-a-Judge
SUB_TOPIC: Designing the Evaluation Prompt
CONCEPT: designing_evaluation_prompt_criteria
QUESTION_ID: c6cdf970-f478-43ed-b116-8dbaf8093353
QUESTION_KEY: llm_judge_q4_prompt_criteria_multi
BASE_QUESTION_KEYS: llm_judge_q4_prompt_criteria
QUESTION_TEXT: Which outcomes result from defining explicit score anchors for each criterion in the evaluation prompt?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: designing_evaluation_prompt_criteria
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f68c0ed1-5bce-43b9-884f-b411ba09e21f
OPTION_1: The judge LLM applies a consistent scoring standard across criteria and responses
OPTION_2_ID: d3a49066-89b4-4102-af3d-dd33f9f07e52
OPTION_2: Arbitrary or inconsistent scoring is reduced across evaluations
OPTION_3_ID: 34fea487-d9be-4c11-953e-79ed767e96ca
OPTION_3: The judge LLM can invent new criteria beyond the six listed
OPTION_4_ID: 3fe3eead-1d4a-4bb0-bff6-b89440bceb12
OPTION_4: Every response is guaranteed to score a 5 on all criteria
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: Defining explicit anchors gives the judge LLM a consistent standard, Option 1, and reduces arbitrary variation in scoring, Option 2; it does not let the judge invent criteria or guarantee top scores.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: Evaluating Study Assistant Using LLM-as-a-Judge
SUB_TOPIC: Designing the Evaluation Prompt
CONCEPT: designing_evaluation_prompt_criteria
QUESTION_ID: cf331188-593c-4299-a51c-e22fc4e22cb9
QUESTION_KEY: llm_judge_q4_prompt_criteria_all
BASE_QUESTION_KEYS: llm_judge_q4_prompt_criteria
QUESTION_TEXT: What do the score anchors defined for each criterion in the evaluation prompt provide?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: designing_evaluation_prompt_criteria
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2386f868-4cb8-4ad3-90ec-6b5ef93eb5fb
OPTION_1: A consistent standard the judge LLM uses to assign scores
OPTION_2_ID: 6f39147d-c440-45e2-827c-3a5f6d6c8eb6
OPTION_2: A clear description of what qualifies as an excellent versus poor response
OPTION_3_ID: 77e1be9c-1c64-4d0d-b3cf-7659b4f30712
OPTION_3: A basis of comparison that reduces arbitrary differences between scores
OPTION_4_ID: 5bd6fca4-5987-4b01-a6b2-aed711706426
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: Score anchors give the judge LLM a consistent standard for scoring, clearly describe what excellent versus poor looks like for each criterion, and provide a basis of comparison that reduces arbitrary scoring differences, so All of the given options is correct.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: Evaluating Study Assistant Using LLM-as-a-Judge
SUB_TOPIC: Designing the Evaluation Prompt
CONCEPT: designing_evaluation_prompt_criteria
QUESTION_ID: 5495e0e6-90f7-4a7a-b015-877425842d01
QUESTION_KEY: llm_judge_q4_prompt_criteria_none
BASE_QUESTION_KEYS: llm_judge_q4_prompt_criteria
QUESTION_TEXT: What is the purpose of defining score anchors for each criterion in the evaluation prompt?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: designing_evaluation_prompt_criteria
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9af50ec8-f1af-4da5-b6db-c03021c69c16
OPTION_1: To let the judge LLM assign a different scoring scale for each criterion
OPTION_2_ID: d248cbfc-0809-4427-b5a3-c13a1a42d493
OPTION_2: To guarantee that every response receives the same score across all criteria
OPTION_3_ID: 38d48bc5-88f2-40ff-80a4-90c807e1488f
OPTION_3: To eliminate the need for the judge LLM to explain its scores
OPTION_4_ID: 595d2d65-6712-46b8-a28f-62236a191dcd
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: The anchors fix a single 1-5 scale for all criteria, do not guarantee identical scores across criteria, and the required format still asks for a one-line reason for every score, so none of the listed options describe their purpose.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: Evaluating Study Assistant Using LLM-as-a-Judge
SUB_TOPIC: Designing the Evaluation Prompt
CONCEPT: designing_evaluation_prompt_criteria
QUESTION_ID: bb9696cc-a130-400f-b74e-7e98d82503e3
QUESTION_KEY: llm_judge_q4_prompt_criteria_match
BASE_QUESTION_KEYS: llm_judge_q4_prompt_criteria
QUESTION_TEXT: Match each criterion in List I with its score-5 (excellent) description in List II.
List I:
A. Accuracy
B. Clarity
C. Use of Analogies
D. Follow-up Question
List II:
1. Completely accurate, no errors
2. Crystal clear, perfect for beginners
3. Excellent analogies that aid understanding
4. Thoughtful follow-up question that tests understanding
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: designing_evaluation_prompt_criteria
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b9eeb589-a6c5-4860-84dc-536bce9a3ab3
OPTION_1: A-1, B-2, C-3, D-4
OPTION_2_ID: e6ca8eb7-76f6-4666-999f-47092bfbc5b7
OPTION_2: A-2, B-1, C-4, D-3
OPTION_3_ID: 6ea812b2-a512-4c50-a9c0-4650e87cfe30
OPTION_3: A-1, B-3, C-2, D-4
OPTION_4_ID: ec093ac6-bce8-4b08-a3ee-df9df2ed4b12
OPTION_4: A-4, B-2, C-1, D-3
CORRECT_OPTION: OPTION_1
EXPLANATION: Accuracy's excellent anchor is "Completely accurate, no errors", Clarity's is "Crystal clear, perfect for beginners", Use of Analogies' is "Excellent analogies that aid understanding", and Follow-up Question's is "Thoughtful follow-up question that tests understanding", matching A-1, B-2, C-3, D-4.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Evaluating Study Assistant Using LLM-as-a-Judge
SUB_TOPIC: Limitations of Building Judge Evaluation from Scratch
CONCEPT: limitations_of_manual_judging
QUESTION_ID: 3f238bb3-cf7f-4f47-a471-75abc92540a9
QUESTION_KEY: llm_judge_q5_limitations_v2
BASE_QUESTION_KEYS: llm_judge_q5_limitations
QUESTION_TEXT: Which limitation makes it hard to test many questions efficiently in a from-scratch LLM-as-a-Judge pipeline?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: limitations_of_manual_judging
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fa27b434-8a46-4b6a-a729-64eaf5ffa3a2
OPTION_1: Lack of batch processing support for evaluating many questions
OPTION_2_ID: 04bea1ff-8221-47bf-90ca-77af98738228
OPTION_2: The judge LLM refusing to score more than one response
OPTION_3_ID: 937f4eea-8825-49cd-8ba3-3965745e948b
OPTION_3: The judge LLM being unable to understand context or nuance
OPTION_4_ID: 8d981ef2-ce8a-44fa-8eb1-1d6ffc265868
OPTION_4: The inability to use a different model as the judge
CORRECT_OPTION: OPTION_1
EXPLANATION: A from-scratch pipeline lacks batch processing, which makes it hard to efficiently test many questions at once
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Evaluating Study Assistant Using LLM-as-a-Judge
SUB_TOPIC: Limitations of Building Judge Evaluation from Scratch
CONCEPT: limitations_of_manual_judging
QUESTION_ID: 59cc0313-32a7-4057-8917-bde99bc02eda
QUESTION_KEY: llm_judge_q5_limitations_fill
BASE_QUESTION_KEYS: llm_judge_q5_limitations
QUESTION_TEXT: A from-scratch LLM-as-a-Judge pipeline produces raw text output with no \_\_\_\_\_\_\_, unlike a dedicated evaluation framework.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: limitations_of_manual_judging
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 979a9f6e-aaf0-47d1-b14d-71f525b2ccf9
OPTION_1: Structured reports
OPTION_2_ID: 0687345f-22cd-4d80-997d-49124f1c21a7
OPTION_2: Evaluation criteria
OPTION_3_ID: 70cc0b90-14f8-4219-bdc1-23b99de19cde
OPTION_3: Judge LLM reasoning
OPTION_4_ID: 41e7d9da-dc07-4354-a819-21fd9b3a5193
OPTION_4: Input-output pairs
CORRECT_OPTION: OPTION_1
EXPLANATION: Building from scratch gives only raw text output with no structured reports, one of its key limitations
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Evaluating Study Assistant Using LLM-as-a-Judge
SUB_TOPIC: Limitations of Building Judge Evaluation from Scratch
CONCEPT: limitations_of_manual_judging
QUESTION_ID: bfc32833-78db-4d0b-8c68-09b13a6417f2
QUESTION_KEY: llm_judge_q5_limitations_tf_true
BASE_QUESTION_KEYS: llm_judge_q5_limitations
QUESTION_TEXT: Manually extracting scores from a judge LLM's text output is tedious because the output format can vary
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: limitations_of_manual_judging
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e6e2110c-9fce-46f8-8a57-5ace2bb683f0
OPTION_1: True
OPTION_2_ID: 91a24207-93cd-45d5-a299-66f2631400d8
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true since manual parsing is tedious and the judge LLM's output format is inconsistent
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Evaluating Study Assistant Using LLM-as-a-Judge
SUB_TOPIC: Limitations of Building Judge Evaluation from Scratch
CONCEPT: limitations_of_manual_judging
QUESTION_ID: 0cb47a3a-da46-41a4-b24a-6cc8453af19c
QUESTION_KEY: llm_judge_q5_limitations_tf_false
BASE_QUESTION_KEYS: llm_judge_q5_limitations
QUESTION_TEXT: Building an LLM-as-a-Judge pipeline from scratch makes it easy to run batch evaluations across many questions
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: limitations_of_manual_judging
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 39961018-f73e-4b32-bff9-e1b8815999e5
OPTION_1: True
OPTION_2_ID: 172bc519-a47d-4e2d-8ff4-d6c16856f4fb
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false because no batch processing is a stated limitation of building the pipeline from scratch
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Evaluating Study Assistant Using LLM-as-a-Judge
SUB_TOPIC: Limitations of Building Judge Evaluation from Scratch
CONCEPT: limitations_of_manual_judging
QUESTION_ID: 16ec9f89-55a6-4cdc-bcb5-1198694bc857
QUESTION_KEY: llm_judge_q5_limitations_sb_two
BASE_QUESTION_KEYS: llm_judge_q5_limitations
QUESTION_TEXT: Statement I: Extracting scores manually from a judge LLM's text output is tedious. Statement II: A from-scratch pipeline makes batch testing of many questions easy.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: limitations_of_manual_judging
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c548aa92-406b-4b97-a863-e21cfac4f9b9
OPTION_1: Only Statement I
OPTION_2_ID: 08d220db-74e2-441c-a925-bfccaa8af170
OPTION_2: Only Statement II
OPTION_3_ID: fe57b918-5fec-40b7-8736-92c04106911b
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 2b671f47-f54b-48c1-82ae-9c5fc4ffa8dd
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct since manual score extraction is tedious, while batch testing is actually difficult, not easy, from scratch
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Evaluating Study Assistant Using LLM-as-a-Judge
SUB_TOPIC: Limitations of Building Judge Evaluation from Scratch
CONCEPT: limitations_of_manual_judging
QUESTION_ID: 3d682e80-c798-49de-88a8-966a7ce3726b
QUESTION_KEY: llm_judge_q5_limitations_multi
BASE_QUESTION_KEYS: llm_judge_q5_limitations
QUESTION_TEXT: Which of the following are limitations of building an LLM-as-a-Judge pipeline from scratch?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: limitations_of_manual_judging
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d51307df-c2e5-4671-b854-c7d0465fa80c
OPTION_1: Manually extracting scores from text output is tedious
OPTION_2_ID: ddec090e-a9fa-49e5-bdec-0a6774e2b1ba
OPTION_2: The judge LLM's output format can vary inconsistently
OPTION_3_ID: fdeddaed-46a0-4dc7-b242-b7180f975703
OPTION_3: Testing many questions in batch is hard to achieve
OPTION_4_ID: 7fa6abdf-4b36-4d9a-a820-316f06aa385d
OPTION_4: A separate judge LLM can review the application's response
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Tedious manual parsing, inconsistent output format, and lack of batch processing are all limitations, while a separate judge LLM reviewing responses is simply how the approach works
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Evaluating Study Assistant Using LLM-as-a-Judge
SUB_TOPIC: Limitations of Building Judge Evaluation from Scratch
CONCEPT: limitations_of_manual_judging
QUESTION_ID: d470c83d-4117-4a1d-9d63-e3df01e038e5
QUESTION_KEY: llm_judge_q5_limitations_all
BASE_QUESTION_KEYS: llm_judge_q5_limitations
QUESTION_TEXT: Which of the following is a limitation of building an LLM-as-a-Judge pipeline from scratch?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: limitations_of_manual_judging
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a49f37e5-f56f-458e-8549-2668216a42c4
OPTION_1: Manually extracting scores from text output is tedious
OPTION_2_ID: 51b906bf-0985-43e5-9716-45025dfe057b
OPTION_2: The judge LLM's output format can vary inconsistently
OPTION_3_ID: f57d46da-ea46-4479-9386-6bd0ffc78126
OPTION_3: Only raw text output is produced, with no structured reports
OPTION_4_ID: 483869bf-4d00-484a-ae00-374ac195a2e2
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are true limitations of building from scratch — tedious manual parsing, inconsistent output format, and no structured reports
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Evaluating Study Assistant Using LLM-as-a-Judge
SUB_TOPIC: Limitations of Building Judge Evaluation from Scratch
CONCEPT: limitations_of_manual_judging
QUESTION_ID: 7b055c47-36a7-4fba-a468-43c3a9c73d0b
QUESTION_KEY: llm_judge_q5_limitations_none
BASE_QUESTION_KEYS: llm_judge_q5_limitations
QUESTION_TEXT: Which of the following is an advantage of building an LLM-as-a-Judge pipeline from scratch, without a dedicated framework?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: limitations_of_manual_judging
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7dcd1ee3-ccfe-473a-8a6b-d9ebaa4c16ce
OPTION_1: It automatically generates structured evaluation reports
OPTION_2_ID: 7b7214c8-1f5d-4df3-901b-450c6be280a8
OPTION_2: It supports efficient batch processing of many questions
OPTION_3_ID: 073860c7-f621-41c7-a7df-a29eb8f4dc51
OPTION_3: It ensures a consistent output format from the judge LLM
OPTION_4_ID: bd64ca07-8bb4-4de3-b866-c9c81916d27a
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the options are correct since building from scratch has no reports, no batch processing, and inconsistent output format as stated limitations
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Evaluating Study Assistant Using LLM-as-a-Judge
SUB_TOPIC: Limitations of Building Judge Evaluation from Scratch
CONCEPT: limitations_of_manual_judging
QUESTION_ID: 9b128d60-b3c3-4506-8530-38a7c10a2938
QUESTION_KEY: llm_judge_q5_limitations_match
BASE_QUESTION_KEYS: llm_judge_q5_limitations
QUESTION_TEXT: Match the limitations in List I with their descriptions in List II. List I: A. Manual Parsing, B. Inconsistent Format, C. No Batch Processing, D. No Reports. List II: 1. Extracting scores from text output is tedious, 2. The judge LLM's output structure may vary, 3. Testing many questions efficiently is difficult, 4. Only raw text output is produced, without summaries
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: limitations_of_manual_judging
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 59dc0a64-e9ec-4334-bee5-8592d03f6e4e
OPTION_1: A-1, B-2, C-3, D-4
OPTION_2_ID: e79bd934-fc51-416e-9a8f-9e9b7f30c7df
OPTION_2: A-2, B-1, C-4, D-3
OPTION_3_ID: 934d178b-77b5-4353-9f1e-286fc45a485d
OPTION_3: A-3, B-4, C-1, D-2
OPTION_4_ID: f90666c9-3095-4461-a57d-b99963d36552
OPTION_4: A-4, B-3, C-2, D-1
CORRECT_OPTION: OPTION_1
EXPLANATION: Manual Parsing means extracting scores is tedious, Inconsistent Format means output structure may vary, No Batch Processing means testing many questions is difficult, and No Reports means only raw text is produced without summaries, matching A-1, B-2, C-3, D-4
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
