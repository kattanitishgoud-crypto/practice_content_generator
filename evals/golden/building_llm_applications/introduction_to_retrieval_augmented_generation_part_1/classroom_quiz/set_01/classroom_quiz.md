TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: LLM Limitations
CONCEPT: identifying_llm_knowledge_limitations
QUESTION_ID: dbf5b23b-9562-48b1-98aa-ac62009c8168
QUESTION_KEY: rag_llm_limitations_q1
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: When an LLM lacks reliable information on a topic, why might it still produce a confident-sounding answer that turns out to be factually wrong?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_llm_hallucination_cause
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 66ad1832-2b07-4350-82a9-e3f137d5c369
OPTION_1: It hallucinates, producing confident text not grounded in facts
OPTION_2_ID: 005b3607-7999-4c35-a7a3-cc7a8ca0f134
OPTION_2: Its knowledge cutoff stops it from discussing very recent topics
OPTION_3_ID: 6e597fa0-0cb2-407b-9a36-93ae75cb09b5
OPTION_3: It refuses to answer since it lacks access to local files
OPTION_4_ID: 48828ed8-b5a3-47b1-abcd-e1a408492735
OPTION_4: It shortens its context window whenever information is missing
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because when reliable information is missing, the LLM hallucinates, producing a response that sounds confident but is not actually grounded in real data.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: Prompt Context Limitations
CONCEPT: limitations_of_prompt_context
QUESTION_ID: ecddcac4-78a1-4fce-b7a2-658756ebe218
QUESTION_KEY: rag_prompt_context_limits_q3
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why is manually pasting document text into a prompt an impractical long-term approach when working with multiple lengthy documents?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognize_prompt_context_limitation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1bec5769-0332-431e-8f14-511d03b5d572
OPTION_1: LLMs have a limited context size that documents can exceed
OPTION_2_ID: e1b93ac7-13da-4963-b9b4-7d0668304b9a
OPTION_2: Adding context to a prompt automatically fine-tunes the LLM
OPTION_3_ID: b6185bf6-ffdc-49b9-934c-1bd0591dd7bd
OPTION_3: Adding context to a prompt extends the LLM's knowledge cutoff
OPTION_4_ID: bb4f9bad-ca70-4462-bbfc-9e9ca91e1760
OPTION_4: Context pasted into a prompt is discarded before generation
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because LLMs have a limited context size, so long or numerous documents cannot all fit into a single prompt, making this approach impractical for multiple lengthy documents.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: RAG Definition
CONCEPT: defining_rag_concept
QUESTION_ID: 87bee0d4-9718-4329-97cc-19e0b61f394f
QUESTION_KEY: rag_definition_q4
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A team wants an LLM to answer questions using their internal documents without fine-tuning the model or pasting entire files into every prompt. Which approach matches `Retrieval-Augmented Generation (RAG)`?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognize_rag_core_approach
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 07b928d3-aec2-4eea-b1e2-773148ac6dd7
OPTION_1: Retrieving relevant information from documents before generating an answer
OPTION_2_ID: e6ca1250-2f07-481a-87ab-8dc87cd34886
OPTION_2: Fine-tuning the LLM permanently on the team's private documents
OPTION_3_ID: 6248dbc8-0a0b-49f4-87e5-9c77b41af66d
OPTION_3: Increasing the LLM's context window to fit all documents
OPTION_4_ID: 59fd96a3-6b1a-4bda-8805-a5efe7e57958
OPTION_4: Manually pasting all document text into every single prompt
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because RAG works by retrieving the most relevant information from documents and using it to augment the question before the LLM generates its answer, avoiding fine-tuning or manual pasting of full documents.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: RAG Process - Augment Step
CONCEPT: rag_three_step_process
QUESTION_ID: f4de33e8-34a9-4cc1-927f-d02fc26d8721
QUESTION_KEY: rag_process_augment_q5
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why does the RAG process combine retrieved information with the user's original question before the LLM generates its final answer?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_rag_augment_step
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 233f8555-857a-451f-aa51-e6617f0c0ad9
OPTION_1: The LLM combines retrieved facts with its own knowledge to answer
OPTION_2_ID: 6f64850f-5c7d-452b-a1ff-6185ac6ea027
OPTION_2: The retrieved information must first be fine-tuned into the LLM
OPTION_3_ID: 5a0df77f-34ea-4e7b-ae71-6669ad449d91
OPTION_3: The question can only be understood after retrieval finishes
OPTION_4_ID: 2b362a48-1ca3-42c0-a3ec-4c15ff11a07e
OPTION_4: Combining the two extends the LLM's original training cutoff
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because the Augment step adds retrieved information to the user's question so the Generate step can produce a better answer using both the retrieved facts and the LLM's own knowledge.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation (RAG)
SUB_TOPIC: Benefits of RAG
CONCEPT: benefits_of_rag
QUESTION_ID: 1d2b3da9-8fab-4f52-be5d-5868910e8945
QUESTION_KEY: rag_benefits_trust_q6
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which benefit of RAG results specifically from users being able to see the source documents behind an answer?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_rag
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bba46613-9b90-4170-b0d3-1043e8a38b20
OPTION_1: Current information
OPTION_2_ID: 83594621-a4e6-4c03-a6fb-1041ed6aa5c0
OPTION_2: Decreased hallucinations
OPTION_3_ID: d60d5cc7-db0b-43cd-b3de-a9104a20753b
OPTION_3: Increased user trust
OPTION_4_ID: cde76f23-d1bb-44f7-a292-f71bc562fb5d
OPTION_4: Domain-specific expertise
CORRECT_OPTION: OPTION_3
EXPLANATION: Increased user trust comes from users being able to see the source of the information behind an answer, distinct from benefits like reduced hallucinations or domain expertise.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: LLM Limitations
CONCEPT: identifying_llm_knowledge_limitations
QUESTION_ID: 48e3c7ef-da82-4da7-91e6-431f3b4d41ed
QUESTION_KEY: rag_llm_limitations_q1_v2
BASE_QUESTION_KEYS: rag_llm_limitations_q1
QUESTION_TEXT: According to the material, what happens when an LLM generates a hallucination?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_llm_hallucination_cause
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9017f681-41e6-4b54-bfa8-58e5d92eecf8
OPTION_1: It generates confident text ungrounded in factual information
OPTION_2_ID: 542c3ab7-bf0a-4b24-b25a-4320408978d1
OPTION_2: It refuses to respond due to its knowledge cutoff limit
OPTION_3_ID: a2ba9e28-d40f-47e0-a228-54a60cb7589c
OPTION_3: It retrieves accurate data from private local files instead
OPTION_4_ID: 533a390a-bba0-4434-8895-d28c26bfc117
OPTION_4: It shortens its context window to hide the missing data
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because a hallucination is a response that sounds confident but is not actually grounded in real data.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: LLM Limitations
CONCEPT: identifying_llm_knowledge_limitations
QUESTION_ID: e2efdf40-7425-4e45-a95f-2b57a0c90806
QUESTION_KEY: rag_llm_limitations_q1_fill
BASE_QUESTION_KEYS: rag_llm_limitations_q1
QUESTION_TEXT: When reliable information is missing, an LLM may produce a \_\_\_\_\_\_\_ that sounds confident but is not grounded in real data.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_llm_hallucination_cause
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9aafe9e1-a51a-4bab-9498-f3c44e5c87cd
OPTION_1: hallucination
OPTION_2_ID: 1cb2fe0e-8fba-4ab7-8795-585764e1f179
OPTION_2: knowledge cutoff
OPTION_3_ID: ad84269e-c1a8-48b9-8c33-35bad7d5517a
OPTION_3: fine-tuned response
OPTION_4_ID: 9f71b697-430c-461b-90b6-953b587ab2fe
OPTION_4: retrieved document
CORRECT_OPTION: OPTION_1
EXPLANATION: The correct term is hallucination, since the material states LLMs hallucinate when reliable information is missing, producing confident but ungrounded text.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: LLM Limitations
CONCEPT: identifying_llm_knowledge_limitations
QUESTION_ID: dd945def-9c12-455f-baa8-c0249ef759da
QUESTION_KEY: rag_llm_limitations_q1_tf_true
BASE_QUESTION_KEYS: rag_llm_limitations_q1
QUESTION_TEXT: Hallucinations occur when an LLM generates confident-sounding responses that are not grounded in real data.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_llm_hallucination_cause
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 37c66e57-ff84-4a38-8088-c3f43e729f2f
OPTION_1: True
OPTION_2_ID: df2feb7e-9b12-40c8-a8a3-4ca2a3119230
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: True, because the material defines hallucination as a confident-sounding response that is not grounded in real data.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: LLM Limitations
CONCEPT: identifying_llm_knowledge_limitations
QUESTION_ID: 25869414-5654-4cca-8410-2fb55f3d2619
QUESTION_KEY: rag_llm_limitations_q1_tf_false
BASE_QUESTION_KEYS: rag_llm_limitations_q1
QUESTION_TEXT: According to the material, an LLM hallucinates because its knowledge cutoff prevents it from accessing recent information.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_llm_hallucination_cause
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4ae392fa-ae49-408f-b3e2-654dd373878e
OPTION_1: True
OPTION_2_ID: 263ded1b-91be-4712-95ce-e5f830b9fec8
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: False, because hallucination is caused by missing reliable information, not by the separate knowledge cutoff limitation.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: LLM Limitations
CONCEPT: identifying_llm_knowledge_limitations
QUESTION_ID: b0ae0316-7626-4ba8-b1da-87984cf81f7c
QUESTION_KEY: rag_llm_limitations_q1_sb_two
BASE_QUESTION_KEYS: rag_llm_limitations_q1
QUESTION_TEXT: Statement I: Hallucinations occur when reliable information is missing, causing the LLM to generate confident but incorrect responses.
Statement II: Knowledge cutoff refers to an LLM's inability to access private local files and databases.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_llm_hallucination_cause
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f4d5d7e4-7eb0-45de-aaed-d59fe70a7076
OPTION_1: Only Statement I
OPTION_2_ID: 37778b9d-cae2-4c94-b345-11566ab3ab46
OPTION_2: Only Statement II
OPTION_3_ID: 9c40bebc-0110-44e3-872a-8398a4dee4e8
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 2b543aee-9914-48b4-8c3a-b7db3d67e078
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because hallucination stems from missing information, while Statement II wrongly describes knowledge cutoff, which is actually about training data being limited to a certain time period, not private file access.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: LLM Limitations
CONCEPT: identifying_llm_knowledge_limitations
QUESTION_ID: 630eeef5-738d-4c7b-b561-e9ec653dddca
QUESTION_KEY: rag_llm_limitations_q1_none
BASE_QUESTION_KEYS: rag_llm_limitations_q1
QUESTION_TEXT: Which of the following correctly explains why LLMs hallucinate?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_llm_hallucination_cause
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e6bc61bd-e7f9-491f-88af-9737b0c4ad89
OPTION_1: They have unrestricted access to private databases
OPTION_2_ID: 1df8860d-4a7e-4cbf-ad51-a9eabc2cfa81
OPTION_2: Their context window expands indefinitely when needed
OPTION_3_ID: 6058430e-4310-47fb-8e0b-7220b9bb76d1
OPTION_3: They refuse to generate any response without context
OPTION_4_ID: 8bef5038-a984-4075-8892-1b487292cfa1
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because the material states hallucination happens when reliable information is missing, not due to unrestricted database access, an expanding context window, or refusal to respond.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: LLM Limitations
CONCEPT: identifying_llm_knowledge_limitations
QUESTION_ID: 2ae62745-9143-4e20-a75c-315fd5b37b6c
QUESTION_KEY: rag_llm_limitations_q1_match
BASE_QUESTION_KEYS: rag_llm_limitations_q1
QUESTION_TEXT: Match the LLM limitation in List I with its correct description in List II.
List I
A. Knowledge Cutoff
B. Hallucinations
C. No Access to Private Data
List II
1. Confident responses that are not grounded in real facts
2. Training data limited up to a certain point in time
3. Inability to access local files, wikis, or databases
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_llm_hallucination_cause
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 59d444c6-5471-40b3-bbf9-5e569cd7ecc7
OPTION_1: A-2, B-1, C-3
OPTION_2_ID: e3c2c01d-9a71-463a-8d94-ccda116a7a22
OPTION_2: A-1, B-2, C-3
OPTION_3_ID: d39c91e2-b075-4367-8d56-ad3c80ff26cf
OPTION_3: A-3, B-1, C-2
OPTION_4_ID: a3ceb126-fd37-47a3-ad7b-64f2c67e3aa8
OPTION_4: A-2, B-3, C-1
CORRECT_OPTION: OPTION_1
EXPLANATION: A-2, B-1, C-3 is correct because knowledge cutoff means training data is limited to a certain time, hallucinations mean confident but ungrounded responses, and no access to private data means inability to reach local files or databases.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: Prompt Context Limitations
CONCEPT: limitations_of_prompt_context
QUESTION_ID: 68026af1-8e9d-4689-bd43-62d346b5cacf
QUESTION_KEY: rag_prompt_context_limits_q3_v2
BASE_QUESTION_KEYS: rag_prompt_context_limits_q3
QUESTION_TEXT: Which of the following is listed as a disadvantage of giving context in a prompt?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognize_prompt_context_limitation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5f6907a7-137b-419c-b23a-5b4397bdcda8
OPTION_1: Not practical when you have multiple documents
OPTION_2_ID: 75183d89-9087-4666-a665-a13dd7cd7d6f
OPTION_2: No setup needed, works immediately
OPTION_3_ID: 35f643c5-93a7-4e46-a29c-824cc83f64da
OPTION_3: Model becomes an expert on the documents
OPTION_4_ID: 3395a46c-14a1-4e68-bda4-12cb6a98da23
OPTION_4: Fast responses because knowledge is already built-in
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because the material lists "not practical when you have multiple documents" as a disadvantage of giving context in the prompt.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: Prompt Context Limitations
CONCEPT: limitations_of_prompt_context
QUESTION_ID: 6d1bbb39-d6c6-4cad-a44d-1b72dc3d7445
QUESTION_KEY: rag_prompt_context_limits_q3_fill
BASE_QUESTION_KEYS: rag_prompt_context_limits_q3
QUESTION_TEXT: Giving context in a prompt is not practical when you have \_\_\_\_\_\_\_ documents.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognize_prompt_context_limitation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b9a7e685-b53e-4656-89a7-1b9de4687c18
OPTION_1: multiple
OPTION_2_ID: 3ae8dd3b-1569-47e5-9682-9bc953e50d0e
OPTION_2: fine-tuned
OPTION_3_ID: ba191498-5b14-42a0-8852-c112d481974c
OPTION_3: retrieved
OPTION_4_ID: 32b13af1-c9e0-4edf-b096-36d09de549c9
OPTION_4: augmented
CORRECT_OPTION: OPTION_1
EXPLANATION: "multiple" is correct because the material states that giving context in a prompt is not practical when you have multiple documents.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: Prompt Context Limitations
CONCEPT: limitations_of_prompt_context
QUESTION_ID: 2291b483-78f4-41ab-9040-75a2210584ee
QUESTION_KEY: rag_prompt_context_limits_q3_tf_true
BASE_QUESTION_KEYS: rag_prompt_context_limits_q3
QUESTION_TEXT: LLMs have a limited context size, restricting how much document text can be pasted into a prompt.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognize_prompt_context_limitation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 79dfcbc4-c046-4925-8c19-f1575c37dece
OPTION_1: True
OPTION_2_ID: 3b88b599-673a-4014-89dd-8e2c2fbab815
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: True is correct because the material explicitly states that LLMs have a limited context size, so pasted document text is restricted.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: Prompt Context Limitations
CONCEPT: limitations_of_prompt_context
QUESTION_ID: 2cae1d73-6a11-4177-a592-5c3884fa70cb
QUESTION_KEY: rag_prompt_context_limits_q3_tf_false
BASE_QUESTION_KEYS: rag_prompt_context_limits_q3
QUESTION_TEXT: Pasting document text into a prompt lets you include documents of any length without restriction.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognize_prompt_context_limitation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 98a7684e-e148-48cd-bc74-a7b9cc5f30d4
OPTION_1: True
OPTION_2_ID: 11ebf3d1-c000-4a76-9d69-cc2bc0768e96
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: False is correct because documents can be very long and LLMs have a limited context size, so not everything can be pasted into a prompt.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: Prompt Context Limitations
CONCEPT: limitations_of_prompt_context
QUESTION_ID: 942b9e30-6d29-4c68-8b7a-6dccb8e38f50
QUESTION_KEY: rag_prompt_context_limits_q3_sb_two
BASE_QUESTION_KEYS: rag_prompt_context_limits_q3
QUESTION_TEXT: Statement I: Documents can be very long, so you cannot paste everything into a prompt. Statement II: Adding context to a prompt permanently fine-tunes the LLM. Which statement(s) are true?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognize_prompt_context_limitation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6587c578-7a6b-4555-8241-fc28ece1cf3f
OPTION_1: Only Statement I
OPTION_2_ID: 5ddc5d38-2ce0-4d1e-83b1-d24c78727c1c
OPTION_2: Only Statement II
OPTION_3_ID: 4e9bcacc-bd3b-41c4-a847-ccabcb1d2b0e
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: ffefa2ca-3016-4786-b31a-110cca368542
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because the material states documents can be very long so you cannot paste everything, while fine-tuning is a separate approach, not a result of adding context to a prompt.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: Prompt Context Limitations
CONCEPT: limitations_of_prompt_context
QUESTION_ID: 23412e93-4bb0-4875-9a1f-565f0c4a3456
QUESTION_KEY: rag_prompt_context_limits_q3_multi
BASE_QUESTION_KEYS: rag_prompt_context_limits_q3
QUESTION_TEXT: Which of the following are disadvantages of giving context in a prompt?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: recognize_prompt_context_limitation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8694a8d9-e71f-4300-8766-b07486581100
OPTION_1: Documents can be very long, you cannot paste everything
OPTION_2_ID: f46e48f9-bc15-4b43-9a3a-6b0aee820f8e
OPTION_2: LLMs have a limited context size
OPTION_3_ID: 29f25127-276d-4ce1-b789-1238f03e61aa
OPTION_3: Not practical when you have multiple documents
OPTION_4_ID: 4b2c7215-f83c-4194-9495-a34c045f815b
OPTION_4: No setup needed, works immediately
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Options 1, 2, and 3 are correct because the material lists all three as disadvantages of giving context in a prompt, while working immediately without setup is listed as an advantage.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: Prompt Context Limitations
CONCEPT: limitations_of_prompt_context
QUESTION_ID: cd7fe3fd-5b68-443d-9be2-94e5adc94ad7
QUESTION_KEY: rag_prompt_context_limits_q3_all
BASE_QUESTION_KEYS: rag_prompt_context_limits_q3
QUESTION_TEXT: Which of these describes a disadvantage of giving context in a prompt?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognize_prompt_context_limitation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6c2c52bd-91df-48c3-a406-827447a41743
OPTION_1: Documents can be very long, you cannot paste everything
OPTION_2_ID: 65082289-08f4-4f10-bca0-cd0b8d492eaf
OPTION_2: LLMs have a limited context size
OPTION_3_ID: e5a2f329-6e18-4520-bc81-fb3a59a84291
OPTION_3: Not practical when you have multiple documents
OPTION_4_ID: ebbfb5c5-afd0-4c7e-b93e-8758f580c28d
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options is correct because the material lists document length, limited context size, and impracticality with multiple documents as disadvantages of giving context in a prompt.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: Prompt Context Limitations
CONCEPT: limitations_of_prompt_context
QUESTION_ID: 5d404b73-aa42-4b8e-87bc-bea2bb2770fb
QUESTION_KEY: rag_prompt_context_limits_q3_none
BASE_QUESTION_KEYS: rag_prompt_context_limits_q3
QUESTION_TEXT: Which of these describes a disadvantage of giving context in a prompt?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognize_prompt_context_limitation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8149b1f6-508e-4d75-9686-391858f002be
OPTION_1: It extends the LLM's knowledge cutoff date
OPTION_2_ID: 132dcb59-aa82-4cc9-81a6-38a95e674b3d
OPTION_2: It permanently fine-tunes the underlying model
OPTION_3_ID: 2da9690d-6b69-419f-8537-eb78bf08b32a
OPTION_3: It is expensive and computationally intensive to set up
OPTION_4_ID: fb72ed55-9856-4816-afcc-575f3c28ee4b
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because giving context in a prompt is free, requires no setup, and does not fine-tune the model or extend its knowledge cutoff, per the material.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: Prompt Context Limitations
CONCEPT: limitations_of_prompt_context
QUESTION_ID: e9c7ad1d-2bbb-4802-bfc9-b39f585b4008
QUESTION_KEY: rag_prompt_context_limits_q3_match
BASE_QUESTION_KEYS: rag_prompt_context_limits_q3
QUESTION_TEXT: Match List I with List II. List I: A. Document length issue, B. Model context capacity issue, C. Multiple documents issue. List II: 1. Documents can be very long, you cannot paste everything, 2. LLMs have a limited context size, 3. Not practical when you have multiple documents
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognize_prompt_context_limitation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1008c321-b783-409a-90ce-b28c659fd404
OPTION_1: A-1, B-2, C-3
OPTION_2_ID: ba7df5a1-5d61-40a8-86dc-4bbd5434d061
OPTION_2: A-2, B-1, C-3
OPTION_3_ID: 89750853-cf51-41f3-ada4-a882654577e7
OPTION_3: A-3, B-2, C-1
OPTION_4_ID: 6e078e95-ebd9-40a1-9fe3-60ec694f5277
OPTION_4: A-1, B-3, C-2
CORRECT_OPTION: OPTION_1
EXPLANATION: A-1, B-2, C-3 is correct because document length maps to not being able to paste everything, model context capacity maps to limited context size, and multiple documents maps to impracticality with several files.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: RAG Definition
CONCEPT: defining_rag_concept
QUESTION_ID: 3479846c-b118-44e2-81c6-8cdc4e6d9519
QUESTION_KEY: rag_definition_q4_v2
BASE_QUESTION_KEYS: rag_definition_q4
QUESTION_TEXT: Which statement accurately describes how RAG lets an LLM answer questions about private documents?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognize_rag_core_approach
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2cdd7781-1ddc-4267-b11f-f1f1a9eadcb1
OPTION_1: It retrieves relevant document information and adds it to the prompt before generating a response
OPTION_2_ID: 8e68d468-898a-4b2b-8076-f1ff4db9d016
OPTION_2: It permanently updates the LLM's internal weights using the private documents
OPTION_3_ID: 328ec7b5-5832-4fd3-aa3b-6b3018f6ecdb
OPTION_3: It expands the LLM's context window so entire documents always fit
OPTION_4_ID: 183c8da4-8528-432d-9d15-34e8af5c64bb
OPTION_4: It requires uploading the complete document into the chat every time
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because RAG retrieves the most relevant information from documents and augments the user's question with it before the LLM generates its answer, without fine-tuning or expanding context windows.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: RAG Definition
CONCEPT: defining_rag_concept
QUESTION_ID: 440ec9fe-8f6e-4abc-8937-677f2d0186ca
QUESTION_KEY: rag_definition_q4_fill
BASE_QUESTION_KEYS: rag_definition_q4
QUESTION_TEXT: RAG uses \_\_\_\_\_\_\_ to fetch relevant document information before the LLM generates its answer.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognize_rag_core_approach
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 223123e3-6fc3-40d6-b3aa-18b214d31f0b
OPTION_1: retrieval
OPTION_2_ID: 7db16dd1-0d42-44d8-bd02-3347dbb81fe4
OPTION_2: fine-tuning
OPTION_3_ID: 73ce37f3-f1e4-4d67-9373-7213a7cf67fa
OPTION_3: context window expansion
OPTION_4_ID: 5476d45c-d635-4b54-91f1-7004aa38fc98
OPTION_4: manual prompt pasting
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1, retrieval, is correct because RAG's first step is retrieving the most relevant information from documents before augmenting the question and generating a response.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: RAG Definition
CONCEPT: defining_rag_concept
QUESTION_ID: 77a59b14-2cc5-4c7c-b3e0-d4e7c3076c46
QUESTION_KEY: rag_definition_q4_tf_true
BASE_QUESTION_KEYS: rag_definition_q4
QUESTION_TEXT: RAG retrieves relevant information from documents and augments the user's question with it before generating a response.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognize_rag_core_approach
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b8ea59ec-5355-4bff-8763-4b1ff777d537
OPTION_1: True
OPTION_2_ID: 9489fe0e-65ec-4efb-b09a-5534bf417b26
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This is True because RAG's process is defined as retrieving relevant information, augmenting the question with it, and then generating a better answer.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: RAG Definition
CONCEPT: defining_rag_concept
QUESTION_ID: 8184c4b9-a2ad-426e-840c-52c7d905570d
QUESTION_KEY: rag_definition_q4_tf_false
BASE_QUESTION_KEYS: rag_definition_q4
QUESTION_TEXT: RAG requires permanently fine-tuning the LLM on private documents before it can answer questions about them.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognize_rag_core_approach
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 013cbd67-5a48-4ef2-aeb3-978a9274e475
OPTION_1: True
OPTION_2_ID: 116d04c0-e2be-4032-b499-0c42b372fb8d
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This is False because RAG retrieves and augments information at query time instead of permanently fine-tuning the LLM on the documents.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: RAG Definition
CONCEPT: defining_rag_concept
QUESTION_ID: de3f133f-b6f7-4c3e-a704-8f6266ce3c1f
QUESTION_KEY: rag_definition_q4_sb_two
BASE_QUESTION_KEYS: rag_definition_q4
QUESTION_TEXT: Statement I: RAG retrieves relevant information from documents before generating an answer. Statement II: RAG requires the LLM to be fine-tuned on the documents every time they change. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognize_rag_core_approach
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fd2ae098-246a-428b-b380-3a565915424b
OPTION_1: Only Statement I
OPTION_2_ID: 3fbe11ba-dfcc-41a3-8ecb-bf457cf04bb4
OPTION_2: Only Statement II
OPTION_3_ID: 7976e70c-896b-47c3-b3ea-3f643e61e6a3
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 60782c73-3d1c-47c4-ba7a-ba4f3745351b
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because RAG retrieves relevant information before generating an answer, while fine-tuning is a separate approach, not part of RAG.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: RAG Definition
CONCEPT: defining_rag_concept
QUESTION_ID: 6f253d93-c71f-479d-a4a5-13abda3e40b8
QUESTION_KEY: rag_definition_q4_multi
BASE_QUESTION_KEYS: rag_definition_q4
QUESTION_TEXT: Which of the following are steps in the RAG process? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: recognize_rag_core_approach
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a554cdee-cb1f-47c3-ae5c-63346b14355c
OPTION_1: Retrieve the most relevant information from documents
OPTION_2_ID: 4e9135fd-2bdb-4c2f-93cc-766924c11b7c
OPTION_2: Augment the user's question with the retrieved information
OPTION_3_ID: 4f4b7382-487b-4462-935b-7833310a9a4c
OPTION_3: Generate an answer using retrieved information and the LLM's knowledge
OPTION_4_ID: 55a6c359-e17a-4663-965a-6da3d0bb45f4
OPTION_4: Fine-tune the LLM permanently on the documents
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Options 1, 2, and 3 are correct because RAG is broken into retrieve, augment, and generate steps; fine-tuning the LLM is a separate approach and not part of RAG.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: RAG Definition
CONCEPT: defining_rag_concept
QUESTION_ID: bec4e380-87c2-4f47-b54c-5f242a254299
QUESTION_KEY: rag_definition_q4_all
BASE_QUESTION_KEYS: rag_definition_q4
QUESTION_TEXT: Which of the following correctly describe the RAG process?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognize_rag_core_approach
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 97452681-04db-41c2-9317-cf8ca376af76
OPTION_1: Retrieval fetches the most relevant information from documents
OPTION_2_ID: 9f37f788-2d99-4f81-a672-0d75ad1b24aa
OPTION_2: Augmentation adds the retrieved information to the user's question
OPTION_3_ID: 032cea7d-84be-4584-af8b-823f7f2e7856
OPTION_3: Generation produces an answer using retrieved information and LLM knowledge
OPTION_4_ID: 2cb2cba1-2e62-44c4-8962-c786f5b834e7
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options is correct because RAG consists exactly of these three steps: retrieve, augment, and generate.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: RAG Definition
CONCEPT: defining_rag_concept
QUESTION_ID: 5981f2fe-1612-4a33-979c-b079b416c988
QUESTION_KEY: rag_definition_q4_none
BASE_QUESTION_KEYS: rag_definition_q4
QUESTION_TEXT: Which of the following describes how RAG enables an LLM to answer document-based questions?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognize_rag_core_approach
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3f1324d4-9736-43cb-aeaa-f05498debe0c
OPTION_1: RAG requires pasting the entire document into every single prompt
OPTION_2_ID: e0ea2fc8-07c4-48d3-af9c-3a9bdab7ebef
OPTION_2: RAG permanently fine-tunes the LLM's weights on the private documents
OPTION_3_ID: ed9067b2-9f6d-41eb-9083-4ac00d445726
OPTION_3: RAG expands the LLM's context window to fit unlimited documents
OPTION_4_ID: 804dae9e-14cd-4732-bfb2-94042484b2aa
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because RAG instead retrieves relevant information and augments the question with it, avoiding full-document pasting, fine-tuning, or context window expansion.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: RAG Definition
CONCEPT: defining_rag_concept
QUESTION_ID: 3d928669-80f5-4360-9713-67eaf5064b6e
QUESTION_KEY: rag_definition_q4_match
BASE_QUESTION_KEYS: rag_definition_q4
QUESTION_TEXT: Match the RAG step in List I with its description in List II. List I: A. Retrieve B. Augment C. Generate. List II: 1. Add retrieved information to the user's question 2. Fetch the most relevant information from documents 3. Produce an answer using retrieved information and the LLM's knowledge
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognize_rag_core_approach
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6413d840-a4a8-4e0c-97d8-5b707c69b5f5
OPTION_1: A-2, B-1, C-3
OPTION_2_ID: 170a6061-5183-4b6b-8642-18bbc61e0228
OPTION_2: A-1, B-2, C-3
OPTION_3_ID: a15ebd01-102d-43af-84a4-f2052c7dd942
OPTION_3: A-3, B-1, C-2
OPTION_4_ID: eb1a8e58-8359-4691-8295-701ad4d57c93
OPTION_4: A-2, B-3, C-1
CORRECT_OPTION: OPTION_1
EXPLANATION: A-2, B-1, C-3 is correct because Retrieve fetches relevant document information, Augment adds it to the user's question, and Generate produces the final answer using both.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: RAG Process - Augment Step
CONCEPT: rag_three_step_process
QUESTION_ID: eb8302c8-4a67-4f44-94ea-4e8a776bf244
QUESTION_KEY: rag_process_augment_q5_v2
BASE_QUESTION_KEYS: rag_process_augment_q5
QUESTION_TEXT: What does the Augment step of the RAG process specifically do?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_rag_augment_step
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 906fc951-666a-493a-9ba3-8677a9b47029
OPTION_1: Combines the retrieved information with the user's original question
OPTION_2_ID: 1466f6fc-0ac3-4ca1-974b-0f3254832bc8
OPTION_2: Fine-tunes the LLM permanently using the retrieved information
OPTION_3_ID: 51f90333-551f-4676-8617-a744e32e26d5
OPTION_3: Stores the retrieved information for future training cycles
OPTION_4_ID: 0be23161-9512-4cef-acf0-f6a48993dd6d
OPTION_4: Removes the retrieved information before the answer is generated
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because the Augment step adds the retrieved information to the user's question so the Generate step can use both to form its answer.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: RAG Process - Augment Step
CONCEPT: rag_three_step_process
QUESTION_ID: 2190ba25-8ddd-455d-8def-e294d1bbb628
QUESTION_KEY: rag_process_augment_q5_fill
BASE_QUESTION_KEYS: rag_process_augment_q5
QUESTION_TEXT: In RAG, the \_\_\_\_\_\_\_ step combines retrieved information with the user's question before the LLM generates its answer.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_rag_augment_step
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 85f334be-890f-4126-a58c-7e9c0c9106dc
OPTION_1: Augment
OPTION_2_ID: 974d4e35-7195-4fd8-8f55-7f28a47208f5
OPTION_2: Retrieve
OPTION_3_ID: ce6c0940-249a-411e-bfbe-1252126d335f
OPTION_3: Generate
OPTION_4_ID: b5fd19e1-b0f0-4580-9b99-4e37e8553ee9
OPTION_4: Fine-Tune
CORRECT_OPTION: OPTION_1
EXPLANATION: Augment is correct because this step adds the retrieved information to the user's question before the Generate step produces the final answer.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: RAG Process - Augment Step
CONCEPT: rag_three_step_process
QUESTION_ID: 715a9046-9f47-44ef-8240-b0e5f6174ea7
QUESTION_KEY: rag_process_augment_q5_tf_true
BASE_QUESTION_KEYS: rag_process_augment_q5
QUESTION_TEXT: The Augment step adds retrieved information to the user's original question before the answer is generated.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_rag_augment_step
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1007b5ec-6ff6-47d0-a979-15da96a29d44
OPTION_1: True
OPTION_2_ID: afb37b90-b120-45fd-8441-a497200bd4dd
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This is True because the Augment step combines the retrieved information with the user's question before the Generate step runs.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: RAG Process - Augment Step
CONCEPT: rag_three_step_process
QUESTION_ID: 135f27f8-82ff-4d9a-b87c-304b3162bdd1
QUESTION_KEY: rag_process_augment_q5_tf_false
BASE_QUESTION_KEYS: rag_process_augment_q5
QUESTION_TEXT: The Augment step permanently fine-tunes the LLM using the retrieved information.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_rag_augment_step
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 277babd5-f028-47ce-9d1c-bf9e0b9ea0b7
OPTION_1: True
OPTION_2_ID: 6662be8f-c2b2-4a56-a262-adf60798589d
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This is False because the Augment step only adds retrieved information to the user's question, it does not fine-tune the LLM.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: RAG Process - Augment Step
CONCEPT: rag_three_step_process
QUESTION_ID: d533bd4e-be07-4efc-91c8-bb0031ec7b37
QUESTION_KEY: rag_process_augment_q5_sb_two
BASE_QUESTION_KEYS: rag_process_augment_q5
QUESTION_TEXT: Statement I: The Retrieve step finds the most relevant information from the documents. Statement II: The Augment step adds that retrieved information to the user's question. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_rag_augment_step
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 452fccd3-5a29-4e03-9b7a-db392eb62600
OPTION_1: Only Statement I
OPTION_2_ID: e4fad999-67c8-4769-8fd3-b890cd04a28d
OPTION_2: Only Statement II
OPTION_3_ID: ecc86561-90d1-4c55-9b7a-6fe099ac1212
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 986a6c8e-3e97-4797-bdb4-2d28d9986ff9
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct because Retrieve finds the most relevant information and Augment adds that information to the user's question.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: RAG Process - Augment Step
CONCEPT: rag_three_step_process
QUESTION_ID: 840247b9-6f13-4e9d-9a7e-f5f1b91d2e40
QUESTION_KEY: rag_process_augment_q5_multi
BASE_QUESTION_KEYS: rag_process_augment_q5
QUESTION_TEXT: Which of these correctly describe the steps of the RAG process?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_rag_augment_step
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a3bafd16-7c2f-4b69-81ae-98c6bba7c318
OPTION_1: Retrieve finds the most relevant information from the documents
OPTION_2_ID: 5ddad945-fb9b-4009-8f78-99733abf5a14
OPTION_2: Augment adds the retrieved information to the user's question
OPTION_3_ID: d6559317-c4ef-4f17-a5fd-fe32879ff0b3
OPTION_3: Generate produces an answer using retrieved information and LLM knowledge
OPTION_4_ID: 32d86c19-0abe-4670-9a78-c05b064670e5
OPTION_4: Augment permanently fine-tunes the LLM with retrieved information
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Options 1, 2 and 3 are correct because Retrieve finds relevant information, Augment adds it to the question, and Generate produces the answer using both sources.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: RAG Process - Augment Step
CONCEPT: rag_three_step_process
QUESTION_ID: e870a247-ddb1-4b11-881f-b4f8d5664602
QUESTION_KEY: rag_process_augment_q5_all
BASE_QUESTION_KEYS: rag_process_augment_q5
QUESTION_TEXT: Which statements correctly describe the three steps of the RAG process?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_rag_augment_step
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1560d013-f82f-4f43-a1ce-c445b3db6a58
OPTION_1: Retrieve finds the most relevant information from the documents
OPTION_2_ID: cbfe4b67-df5d-4926-9e08-cc709f647ebc
OPTION_2: Augment adds the retrieved information to the user's question
OPTION_3_ID: 1dd33ebe-7702-43db-ab01-74c2e7ac2470
OPTION_3: Generate produces an answer using retrieved information and LLM knowledge
OPTION_4_ID: ee5e5f98-68ca-467a-ac52-43dfbf097127
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options is correct because Retrieve, Augment, and Generate are each accurately described, together forming the complete RAG process.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: RAG Process - Augment Step
CONCEPT: rag_three_step_process
QUESTION_ID: e99d16de-7880-4187-ac8a-e4fdac04833c
QUESTION_KEY: rag_process_augment_q5_none
BASE_QUESTION_KEYS: rag_process_augment_q5
QUESTION_TEXT: Which statement correctly describes what happens during the Augment step of RAG?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_rag_augment_step
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cef66a6e-3919-444f-9fa3-709c615f16f2
OPTION_1: Augment permanently fine-tunes the LLM using the retrieved information
OPTION_2_ID: 059df152-4d90-4659-9f16-ae1453167932
OPTION_2: Augment extends the LLM's original training cutoff date
OPTION_3_ID: 4a8b629c-4ab6-4366-be82-1aebf9875a3b
OPTION_3: Augment happens before the Retrieve step in the RAG process
OPTION_4_ID: 0a72cb91-7086-4127-a0c8-fbdac9d8fe74
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because Augment only adds retrieved information to the user's question, it does not fine-tune the LLM, extend its cutoff, or occur before Retrieve.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation
SUB_TOPIC: RAG Process - Augment Step
CONCEPT: rag_three_step_process
QUESTION_ID: 6ac98dde-ef0a-4816-a49e-135092db7726
QUESTION_KEY: rag_process_augment_q5_match
BASE_QUESTION_KEYS: rag_process_augment_q5
QUESTION_TEXT: Match the RAG step in List I with its function in List II.\n\nList I\nA. Retrieve\nB. Augment\nC. Generate\n\nList II\n1. Finds the most relevant information from the documents\n2. Adds the retrieved information to the user's question\n3. Produces an answer using retrieved information and LLM knowledge
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_rag_augment_step
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: adbbf41f-52ed-41c5-b761-ab60d9d5114e
OPTION_1: A-1, B-2, C-3
OPTION_2_ID: edb0934d-bd81-4fbe-8fd1-132fe60df268
OPTION_2: A-2, B-1, C-3
OPTION_3_ID: 19f1166c-cbdb-49eb-8078-d7a1a42274f5
OPTION_3: A-1, B-3, C-2
OPTION_4_ID: d636c699-5ab3-432c-be60-e2a887f03025
OPTION_4: A-3, B-1, C-2
CORRECT_OPTION: OPTION_1
EXPLANATION: A-1, B-2, C-3 is correct because Retrieve finds relevant information, Augment adds it to the question, and Generate produces the final answer.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval-Augmented Generation (RAG)
SUB_TOPIC: Benefits of RAG
CONCEPT: benefits_of_rag
QUESTION_ID: 73d87354-4b6a-424d-8fe3-339cd521241b
QUESTION_KEY: rag_benefits_trust_q6_v2
BASE_QUESTION_KEYS: rag_benefits_trust_q6
QUESTION_TEXT: Which benefit of RAG results from answers being grounded in up-to-date retrieved data?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_rag
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a27542b5-4ced-4037-b8b4-2738ed90a931
OPTION_1: Current information
OPTION_2_ID: 8f568f5a-0f21-4a54-8eab-be4d36fa5ad1
OPTION_2: Domain-specific expertise
OPTION_3_ID: 8cd610e5-ec62-457e-b8c6-ac6e8da7166b
OPTION_3: Decreased hallucinations
OPTION_4_ID: e9dc0dc3-c11a-4c5c-a831-f38bfa58e6b9
OPTION_4: Increased user trust
CORRECT_OPTION: OPTION_1
EXPLANATION: Current information is the benefit that comes from answers being based on up-to-date data retrieved from documents.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: Retrieval-Augmented Generation (RAG)
SUB_TOPIC: Benefits of RAG
CONCEPT: benefits_of_rag
QUESTION_ID: 931aa240-25db-4517-b273-f82b92eda710
QUESTION_KEY: rag_benefits_trust_q6_fill
BASE_QUESTION_KEYS: rag_benefits_trust_q6
QUESTION_TEXT: The RAG benefit called \_\_\_\_\_\_\_ means responses are grounded in provided facts, reducing incorrect outputs.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_rag
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 247465f4-f8b5-4450-a86c-b0ef3809f29c
OPTION_1: Current information
OPTION_2_ID: 1899364f-4971-4d1c-b008-4b57e4d7dc68
OPTION_2: Decreased hallucinations
OPTION_3_ID: a793524d-28ff-4f02-b769-0021510db3d8
OPTION_3: Increased user trust
OPTION_4_ID: 5d4737a6-248d-47df-876a-feaeedf7f9b3
OPTION_4: Domain-specific expertise
CORRECT_OPTION: OPTION_2
EXPLANATION: Decreased hallucinations is the benefit where responses are grounded in the facts provided through retrieval.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: Retrieval-Augmented Generation (RAG)
SUB_TOPIC: Benefits of RAG
CONCEPT: benefits_of_rag
QUESTION_ID: a17513ff-2159-487d-95a5-85e30ef1916d
QUESTION_KEY: rag_benefits_trust_q6_tf_true
BASE_QUESTION_KEYS: rag_benefits_trust_q6
QUESTION_TEXT: RAG delivers enhanced accuracy by providing more precise and relevant answers.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_rag
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2eb5ee6e-bfe3-429a-9589-741c72869de5
OPTION_1: True
OPTION_2_ID: 1428371f-ede8-4253-b1b3-2663325818e5
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This is true because enhanced accuracy is listed as a benefit of RAG, delivering more precise and relevant answers.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: Retrieval-Augmented Generation (RAG)
SUB_TOPIC: Benefits of RAG
CONCEPT: benefits_of_rag
QUESTION_ID: b9823219-37fd-4ac3-b13e-105b09a2056f
QUESTION_KEY: rag_benefits_trust_q6_tf_false
BASE_QUESTION_KEYS: rag_benefits_trust_q6
QUESTION_TEXT: The domain-specific benefit of RAG means it becomes an expert across every possible subject at once.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_rag
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4dacba03-7b42-4514-a712-a6cca01e73cf
OPTION_1: True
OPTION_2_ID: ccf6e534-298f-43d0-a0c7-65a57a79d1f2
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This is false because the domain-specific benefit means RAG becomes an expert on a specific subject matter, not on every subject at once.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: Retrieval-Augmented Generation (RAG)
SUB_TOPIC: Benefits of RAG
CONCEPT: benefits_of_rag
QUESTION_ID: 514451ba-84da-4ca0-af55-ea5ac83d1e34
QUESTION_KEY: rag_benefits_trust_q6_sb_two
BASE_QUESTION_KEYS: rag_benefits_trust_q6
QUESTION_TEXT: Statement I: Current information means answers are based on up-to-date data. Statement II: Increased user trust means users can see the source of the information.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_rag
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 58402c4e-46c3-4001-af05-42492713a2e0
OPTION_1: Only Statement I
OPTION_2_ID: 6ef7885e-910d-4944-8af7-661b0db112b9
OPTION_2: Only Statement II
OPTION_3_ID: 0bace8e0-bfbe-4d6a-ac77-d95b5cb76553
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 7b454838-43f0-4535-90c8-6e142692a036
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements correctly describe distinct benefits of RAG as stated in the material.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: Retrieval-Augmented Generation (RAG)
SUB_TOPIC: Benefits of RAG
CONCEPT: benefits_of_rag
QUESTION_ID: 449cf219-bb0f-4c32-9aa9-db9f3fe7d873
QUESTION_KEY: rag_benefits_trust_q6_multi
BASE_QUESTION_KEYS: rag_benefits_trust_q6
QUESTION_TEXT: Which of the following are listed as benefits of RAG?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_rag
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 35d36cc9-5825-4ba4-b641-fde1c367e7dc
OPTION_1: Current information
OPTION_2_ID: c7e607c6-a0c2-4f9e-8ff0-3ca6b338bf0a
OPTION_2: Decreased hallucinations
OPTION_3_ID: e857fd9c-db8b-4b76-8dc2-f0b2906960d7
OPTION_3: Enhanced accuracy
OPTION_4_ID: 8db79922-eb4e-4d3f-af29-20593ef99062
OPTION_4: Eliminates the retrieval step entirely
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Current information, decreased hallucinations, and enhanced accuracy are all listed benefits of RAG, while eliminating retrieval is not mentioned.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: Retrieval-Augmented Generation (RAG)
SUB_TOPIC: Benefits of RAG
CONCEPT: benefits_of_rag
QUESTION_ID: f0ac3fa0-a9c3-4632-9934-ac9b8d8ccc77
QUESTION_KEY: rag_benefits_trust_q6_all
BASE_QUESTION_KEYS: rag_benefits_trust_q6
QUESTION_TEXT: Which of the following is a benefit of RAG?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_rag
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ba617567-4483-413e-ac84-12629c27f814
OPTION_1: Current information
OPTION_2_ID: 8b90056f-b4d8-41e8-b9bc-b92938de93f8
OPTION_2: Decreased hallucinations
OPTION_3_ID: d8ded832-466a-441c-b5bd-0d45745d6c55
OPTION_3: Enhanced accuracy
OPTION_4_ID: 7bfabb72-14b5-47c1-b611-633795311800
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct because current information, decreased hallucinations, and enhanced accuracy are each listed benefits of RAG.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: Retrieval-Augmented Generation (RAG)
SUB_TOPIC: Benefits of RAG
CONCEPT: benefits_of_rag
QUESTION_ID: 6d12c5f9-9f35-449a-bbf7-1fbdf90d9d0c
QUESTION_KEY: rag_benefits_trust_q6_none
BASE_QUESTION_KEYS: rag_benefits_trust_q6
QUESTION_TEXT: Which of the following is a benefit of RAG?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_rag
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a1963d19-6254-4ad3-a90f-ac6654477b84
OPTION_1: Increased knowledge cutoff
OPTION_2_ID: 950cb30f-c99b-4a11-8e47-4e37fbf5bb03
OPTION_2: Increased hallucinations
OPTION_3_ID: 03485479-7342-447f-a205-c6e840653230
OPTION_3: Reduced accuracy
OPTION_4_ID: 31121c5a-ed7b-4440-903a-436f927f6e8e
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options are correct since RAG actually decreases hallucinations, enhances accuracy, and overcomes knowledge cutoff rather than increasing these issues.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: Retrieval-Augmented Generation (RAG)
SUB_TOPIC: Benefits of RAG
CONCEPT: benefits_of_rag
QUESTION_ID: b1f1587c-5a27-41eb-8dc6-8b02f39412eb
QUESTION_KEY: rag_benefits_trust_q6_match
BASE_QUESTION_KEYS: rag_benefits_trust_q6
QUESTION_TEXT: Match the RAG benefits in List I with their descriptions in List II.\n\nList I\nA. Current information\nB. Decreased hallucinations\nC. Increased user trust\n\nList II\n1. Users can see the source of the information\n2. Responses are grounded in provided facts\n3. Answers are based on up to date data
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_rag
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 40367dc1-3821-46a0-b1d4-8b8eb26b6226
OPTION_1: A-3, B-2, C-1
OPTION_2_ID: 5bac10e9-37b8-4e4f-a8eb-7b6d52b2dcf0
OPTION_2: A-1, B-3, C-2
OPTION_3_ID: c617b419-be56-437e-b27c-c28c8cada891
OPTION_3: A-2, B-1, C-3
OPTION_4_ID: 94b7033b-b855-4455-8530-d53c7dd55b88
OPTION_4: A-3, B-1, C-2
CORRECT_OPTION: OPTION_1
EXPLANATION: Current information matches with up-to-date data, decreased hallucinations matches with grounded facts, and increased user trust matches with users seeing the source of information.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
