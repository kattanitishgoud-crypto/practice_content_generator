TOPIC: Understanding How LLMs Work
SUB_TOPIC: LLM Key Characteristics
CONCEPT: defining_llm_characteristics
QUESTION_ID: cbaecb9b-b9ef-4b08-b807-89a2bc8669b6
QUESTION_KEY: llm_char_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A research team is comparing two LLMs: one with 7 billion parameters and one with 70 billion parameters, trained on the same dataset. Based on how parameters function in LLMs, what outcome would you most likely predict?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_parameter_scale_effects
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9a58a3aa-77e6-4285-bd48-aef58511cd6d
OPTION_1: The smaller model would produce higher-quality outputs due to less overfitting
OPTION_2_ID: acb705dc-e3d1-4206-97cf-42b5ad82fb44
OPTION_2: The larger model would likely deliver more efficient and higher-quality language outcomes
OPTION_3_ID: 6fce3362-fcad-4e68-94e7-9cba66053c96
OPTION_3: Both models would perform identically since they share the same training data
OPTION_4_ID: 1cf74019-fb61-4672-a25f-1bf730fa1927
OPTION_4: The larger model would process fewer languages due to parameter constraints
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct because a higher number of parameters generally leads to more efficient and higher-quality outcomes — the 70-billion-parameter model captures more complex language patterns than the 7-billion-parameter model.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: How LLMs Work: Next-Word Prediction
CONCEPT: understanding_next_word_prediction
QUESTION_ID: 36a90a1a-a4ad-4ee4-8862-966421cd8232
QUESTION_KEY: next_word_pred_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What makes next-word prediction an iterative process in an LLM?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_next_word_prediction
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 49902007-d5de-4c44-83c0-92ed1503192c
OPTION_1: The model generates all words in a sentence simultaneously before outputting any of them
OPTION_2_ID: 1b87abd3-4643-4b55-b4d5-31e6fd5c3289
OPTION_2: Each predicted word is appended to the input, and the expanded input is used to predict the following word
OPTION_3_ID: 1e91e7f0-9f43-420e-89eb-eaa395a25cb1
OPTION_3: The model selects the next word by randomly sampling from its entire training dataset
OPTION_4_ID: d0e1d632-a817-46de-a525-bb52717fe9bc
OPTION_4: Each word prediction is made independently, without reference to previously generated words
CORRECT_OPTION: OPTION_2
EXPLANATION: After predicting a word, the LLM appends it to the existing input and uses that expanded sequence to predict the next word, repeating this cycle until the sentence ends.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Foundation of Modern LLMs
CONCEPT: transformer_architecture_foundation
QUESTION_ID: 6940021a-7d28-4926-a76b-5b2d73302db4
QUESTION_KEY: transformer_arch_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: How does the Transformer architecture differ fundamentally from RNNs and LSTMs in the way it processes text?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: transformer_architecture_foundation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4d39270e-a8c4-49d8-984e-b5638544075c
OPTION_1: It processes text one word at a time, maintaining a running hidden state across the sequence
OPTION_2_ID: a29940a4-3c58-40b0-814f-f78d3d33efcc
OPTION_2: It looks at the entire sentence at once through parallel processing rather than sequentially word-by-word
OPTION_3_ID: cbf8b4fa-04b7-428e-a26d-f5182f41c316
OPTION_3: It breaks text into fixed-length chunks and processes each chunk in isolation
OPTION_4_ID: ddeaeb38-7a59-49ee-9a3b-d64e71194fde
OPTION_4: It converts text into numeric codes before passing them through recurrent layers
CORRECT_OPTION: OPTION_2
EXPLANATION: Unlike RNNs and LSTMs, which process text sequentially one word at a time, the Transformer looks at the entire sentence at once using parallel processing, enabling it to capture long-range relationships and train much faster.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: The Memory Fading Problem
CONCEPT: memory_fading_problem
QUESTION_ID: 904e6284-06ec-4cda-987b-6dfa14c2a8e3
QUESTION_KEY: mem_fading_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why did sequential architectures like RNNs struggle to understand long sentences?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: memory_fading_problem
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 86924e09-ab22-44f2-bfc0-33fb7bf1b47b
OPTION_1: They lacked enough parameters to store vocabulary from large training datasets
OPTION_2_ID: 5afbafa9-890b-46ad-a77a-74e4f94179ca
OPTION_2: They could only process text written in a single language at a time
OPTION_3_ID: d4fe716b-825e-4bf4-a33c-5b16ff337a4e
OPTION_3: Processing text word-by-word caused earlier words to be forgotten before the end of the sentence was reached
OPTION_4_ID: 175b4416-1a35-4fac-a31b-149a9021a425
OPTION_4: They required terabytes of memory that made loading long sequences impractical
CORRECT_OPTION: OPTION_3
EXPLANATION: RNNs and LSTMs processed text sequentially one word at a time, which led to memory fading — earlier words were effectively forgotten by the time the model reached the end of a long sentence, making long-range dependencies difficult to capture.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: LLM Key Characteristics
CONCEPT: defining_llm_characteristics
QUESTION_ID: 3b96ecf8-b8a8-4af8-af3a-e62aed934e9b
QUESTION_KEY: llm_char_001_v2
BASE_QUESTION_KEYS: llm_char_001
QUESTION_TEXT: Which statement best describes the relationship between parameter count and LLM performance?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_parameter_scale_effects
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 507bcd22-2194-4745-8e2c-e09be71f4522
OPTION_1: A higher number of parameters generally leads to more efficient and higher-quality outcomes
OPTION_2_ID: 85272f1b-f0c8-4b53-acf5-42b6be447da3
OPTION_2: Fewer parameters reduce training time and improve output quality equally
OPTION_3_ID: a2b65936-4a30-4b6b-bae1-a1ce164a5716
OPTION_3: Parameter count affects only language translation, not other capabilities
OPTION_4_ID: 30508007-63e1-4750-b69d-dd9eea727510
OPTION_4: Parameters determine training cost but have no effect on output quality
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because a higher number of parameters generally leads to more efficient and higher-quality outcomes, enabling the model to capture more complex language patterns.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: LLM Key Characteristics
CONCEPT: LLM Parameters
QUESTION_ID: 954ab267-edbf-418a-8295-4a699aac9fe9
QUESTION_KEY: llm_char_001_fill
BASE_QUESTION_KEYS: llm_char_001
QUESTION_TEXT: A higher number of parameters in an LLM generally leads to more \_\_\_\_\_\_\_ and higher-quality outcomes.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_parameter_scale_effects
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0cc39059-1562-4646-8cf6-630b166db0c9
OPTION_1: efficient
OPTION_2_ID: f8a00631-816b-4228-888d-25dffb17441c
OPTION_2: expensive
OPTION_3_ID: a8894096-9c6f-4886-826d-5f88b4ac7f93
OPTION_3: sequential
OPTION_4_ID: 98681b80-78f9-4b85-8930-d255518764cc
OPTION_4: restricted
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. A higher number of parameters generally leads to more efficient and higher-quality outcomes, enabling the model to handle language tasks more effectively.
BLOOM_LEVEL: REMEMBER
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: LLM Key Characteristics
CONCEPT: LLM Parameters
QUESTION_ID: f87994d0-2f0c-4897-9a52-b5209e3033fe
QUESTION_KEY: llm_char_001_tf_true
BASE_QUESTION_KEYS: llm_char_001
QUESTION_TEXT: An LLM with more parameters is generally capable of producing higher-quality language outcomes than a comparable model with fewer parameters.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_parameter_scale_effects
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d3f088d5-cec8-4244-bc2c-6af19106bf2f
OPTION_1: True
OPTION_2_ID: f6d04d37-a6b3-471d-b1fd-e93abe82f1cd
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. A higher number of parameters generally leads to more efficient and higher-quality outcomes, meaning a model with more parameters is better positioned to produce superior language results than one with fewer.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: LLM Key Characteristics
CONCEPT: LLM Parameters
QUESTION_ID: 7059fc41-c7f4-419c-9782-8b8293d509f9
QUESTION_KEY: llm_char_001_tf_false
BASE_QUESTION_KEYS: llm_char_001
QUESTION_TEXT: A model with fewer parameters produces the same quality of language outcomes as a model with a higher number of parameters, given identical training data.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_parameter_scale_effects
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 00eb098e-0fb6-48cd-872e-dc3a1fff600d
OPTION_1: True
OPTION_2_ID: e0726bb8-56e0-474e-a44c-81ba99b81861
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. A higher number of parameters generally leads to more efficient and higher-quality outcomes, so a model with fewer parameters would not be expected to match the quality of a higher-parameter model even on the same training data.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: LLM Key Characteristics
CONCEPT: LLM Parameters
QUESTION_ID: a24639e4-fd28-4859-93cc-a708c6938ae0
QUESTION_KEY: llm_char_001_sb_two
BASE_QUESTION_KEYS: llm_char_001
QUESTION_TEXT: Statement I: LLMs are composed of billions of parameters, which include weights and architecture components.\n\nStatement II: Training an LLM requires significant resources such as millions of CPU/GPU/TPU units, terabytes of memory, and months of training time.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_parameter_scale_effects
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: dc7b54d2-80d9-4f25-aa44-cbae15e83e1b
OPTION_1: Only Statement I is correct
OPTION_2_ID: 49e574bc-1579-4181-9c79-601f426678e4
OPTION_2: Only Statement II is correct
OPTION_3_ID: 9d82ed34-f7c6-4899-bbfa-34fb79ac545d
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: e5d273ed-da63-443d-a6b7-324c152960de
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct. Statement I accurately describes LLMs as being composed of billions of parameters including weights and architecture. Statement II accurately describes the substantial computational resources required to train an LLM. Both are independently verifiable facts from the material.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: LLM Key Characteristics
CONCEPT: LLM Parameters
QUESTION_ID: 9507fba9-5c02-4a10-a792-3755be2b6cf5
QUESTION_KEY: llm_char_001_multi
BASE_QUESTION_KEYS: llm_char_001
QUESTION_TEXT: Which of the following statements about LLM parameters are explicitly supported by the session material? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_parameter_scale_effects
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 73ce4b0e-f23d-40a3-b018-70c7f70b3e78
OPTION_1: LLMs are composed of billions of parameters including weights and architecture
OPTION_2_ID: 9f3c32e2-7ca3-474f-83cc-c241ce0aed50
OPTION_2: A higher number of parameters generally leads to more efficient and higher-quality outcomes
OPTION_3_ID: 4caaed5d-868d-4f69-a633-9020af6c4f1b
OPTION_3: Parameters are the sole factor that determines an LLM's overall performance
OPTION_4_ID: 9838ad57-3dc8-418f-ba16-b01eb6168e21
OPTION_4: Parameters are a core structural component that shapes how an LLM is built
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are correct. LLMs are composed of billions of parameters (weights and architecture), a higher parameter count generally leads to more efficient and higher-quality outcomes, and parameters form a core structural component of the LLM. OPTION_3 is incorrect — the material does not claim parameters are the sole determinant of performance.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: LLM Key Characteristics
CONCEPT: LLM Parameters
QUESTION_ID: 2190732e-74f3-4ea6-a60e-5b97b9d94baa
QUESTION_KEY: llm_char_001_all
BASE_QUESTION_KEYS: llm_char_001
QUESTION_TEXT: Which of the following correctly describe LLM parameters as stated in the session material?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_parameter_scale_effects
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4a5ceb9e-a9d1-49e9-a6bc-a142b8b46951
OPTION_1: LLMs are composed of billions of parameters including weights and architecture
OPTION_2_ID: c4f4373b-655a-439e-b009-f88f6df381df
OPTION_2: A higher parameter count generally leads to more efficient and higher-quality outcomes
OPTION_3_ID: 24348611-a846-4454-b2db-476dc2a96c75
OPTION_3: Parameters are a defining structural characteristic that distinguishes LLMs from simpler models
OPTION_4_ID: 5483deef-54c2-4df3-b1ca-6ad2ddcca63d
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. LLMs are composed of billions of parameters including weights and architecture, a higher parameter count generally leads to more efficient and higher-quality outcomes, and parameters are a defining structural characteristic of LLMs — all three statements are directly supported by the material.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: LLM Key Characteristics
CONCEPT: defining_llm_characteristics
QUESTION_ID: 76eaa495-c5b0-40b9-9a22-c0aaf03383c3
QUESTION_KEY: llm_char_001_none
BASE_QUESTION_KEYS: llm_char_001
QUESTION_TEXT: Which of the following correctly describes the effect of increasing parameter count in an LLM?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_parameter_scale_effects
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0d317217-fc26-463e-81ed-6f544df8cd8b
OPTION_1: More parameters reduce the amount of training data the model needs
OPTION_2_ID: fe2232ad-764f-47e0-927d-85042b3eb5d9
OPTION_2: More parameters guarantee the model supports fewer languages
OPTION_3_ID: b5daa323-4f1f-40d9-b6a4-e99e1cf4cb9f
OPTION_3: More parameters decrease the model's reasoning and summarization capabilities
OPTION_4_ID: 3a257d3b-beed-4d94-b972-30216fafd45a
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct. More parameters do not reduce training data needs, do not limit language support, and do not decrease capabilities — in fact, a higher parameter count generally leads to more efficient and higher-quality outcomes.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: LLM Key Characteristics
CONCEPT: LLM Parameters and Resources
QUESTION_ID: 0f85740f-9e42-4049-8e8b-9cba0d24faca
QUESTION_KEY: llm_char_001_match
BASE_QUESTION_KEYS: llm_char_001
QUESTION_TEXT: Match each LLM characteristic in Column A with its correct description in Column B.\n\n**Column A**\nA. Parameters\nB. Training data\nC. Resources required\n\n**Column B**\n1. Petabytes of datasets drawn from books, Wikipedia, and websites\n2. Billions of weights and architecture components that influence model quality\n3. Millions of CPU/GPU/TPU units, terabytes of memory, and months of training
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_parameter_scale_effects
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9a0af091-c86b-4290-bee8-3c36f63a227a
OPTION_1: A matches 2, B matches 1, C matches 3
OPTION_2_ID: d834e3ca-7772-4c3f-bd00-aa89add31eea
OPTION_2: A matches 1, B matches 3, C matches 2
OPTION_3_ID: 76d931d1-b981-4b57-96ee-6c93ec5715da
OPTION_3: A matches 3, B matches 2, C matches 1
OPTION_4_ID: eb4c3961-280b-4c8d-8300-c00d7b623185
OPTION_4: A matches 2, B matches 3, C matches 1
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Parameters (A) are billions of weights and architecture components that influence model quality (2); training data (B) consists of petabytes of datasets from books, Wikipedia, and websites (1); and resources required (C) include millions of CPU/GPU/TPU units, terabytes of memory, and months of training time (3).
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: How LLMs Work: Next-Word Prediction
CONCEPT: understanding_next_word_prediction
QUESTION_ID: faf3f437-b098-4565-8a26-a0e532302785
QUESTION_KEY: next_word_pred_001_v2
BASE_QUESTION_KEYS: next_word_pred_001
QUESTION_TEXT: When an LLM predicts the word "over" from the input "A quick brown fox jumps", what becomes the input for the next prediction step?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_next_word_prediction
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e472dd3b-e659-4a7f-8c58-e36174b72c59
OPTION_1: "A quick brown fox jumps over"
OPTION_2_ID: 9788bd32-68a7-41ba-aa1e-4e237f320cee
OPTION_2: "over" alone, discarding the original input
OPTION_3_ID: 0c59850a-80b4-46a7-bd7e-96738fdcff1a
OPTION_3: "A quick brown fox jumps" repeated unchanged
OPTION_4_ID: 61c9234c-8591-4eb1-8f9d-71960702668e
OPTION_4: The entire training dataset is re-scanned for context
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. After predicting "over", the LLM appends it to the existing input, making "A quick brown fox jumps over" the new input for the next prediction step.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: How LLMs Work: Next-Word Prediction
CONCEPT: understanding_next_word_prediction
QUESTION_ID: b88ec448-f6d0-414c-bad0-abcfbcf85b6a
QUESTION_KEY: next_word_pred_001_fill
BASE_QUESTION_KEYS: next_word_pred_001
QUESTION_TEXT: In next-word prediction, after each word is generated, it is \_\_\_\_\_\_\_ to the existing input before the next prediction is made.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_next_word_prediction
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 173a29c0-883e-4a01-a622-41694ecf18db
OPTION_1: appended
OPTION_2_ID: 58918535-60a8-4329-a941-f32ce42fc4ac
OPTION_2: discarded
OPTION_3_ID: c091694a-dcc6-4a93-b3ec-3af6f16e0943
OPTION_3: replaced
OPTION_4_ID: 1832f0b0-7e4d-4f20-95d2-be3265cff7b1
OPTION_4: randomised
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Each predicted word is appended to the existing input, creating an expanded sequence that the LLM uses to predict the following word.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: How LLMs Work: Next-Word Prediction
CONCEPT: understanding_next_word_prediction
QUESTION_ID: 8facc39a-2471-48df-8c66-e0defc511647
QUESTION_KEY: next_word_pred_001_tf_true
BASE_QUESTION_KEYS: next_word_pred_001
QUESTION_TEXT: An LLM stops generating words when it predicts an end-of-sentence signal rather than another word.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_next_word_prediction
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4c499b11-e7b5-412d-9746-5a71b049826c
OPTION_1: True
OPTION_2_ID: f065a263-5438-4a18-a6a4-959753929969
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. In the next-word prediction process, the LLM continues predicting words iteratively until it predicts a STOPS signal, indicating the end of the sentence.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: How LLMs Work: Next-Word Prediction
CONCEPT: understanding_next_word_prediction
QUESTION_ID: 84f8acb0-936f-439f-89e4-00d5897f226f
QUESTION_KEY: next_word_pred_001_tf_false
BASE_QUESTION_KEYS: next_word_pred_001
QUESTION_TEXT: In an LLM's next-word prediction process, each word is predicted independently without using any previously generated words as input.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_next_word_prediction
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cfd47a67-e726-41e4-9b17-f24778ed02b4
OPTION_1: True
OPTION_2_ID: 106dd62f-2d60-46e5-bd5c-f43205bc16b9
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. Each predicted word is appended to the prior input, so every new prediction uses the full accumulated sequence — predictions are not made independently.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: How LLMs Work: Next-Word Prediction
CONCEPT: understanding_next_word_prediction
QUESTION_ID: 4f2d6111-b605-4e98-8bff-11ff247c3d15
QUESTION_KEY: next_word_pred_001_sb_two
BASE_QUESTION_KEYS: next_word_pred_001
QUESTION_TEXT: Statement I: LLMs predict the next word by using the entire input sequence accumulated so far, including all previously predicted words. Statement II: LLMs generate all words in a response simultaneously in a single pass before outputting any of them.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_next_word_prediction
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 132172a9-9b99-4114-88b4-49d383b727cf
OPTION_1: Only Statement I
OPTION_2_ID: c99afaad-0278-415d-97e0-e912290646aa
OPTION_2: Only Statement II
OPTION_3_ID: 8cc73fb5-34b7-4a38-832d-04a3feff4bae
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: e5a8ebc9-6649-4ae9-b344-f50e7001e30e
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I accurately describes the iterative process where each predicted word is appended to the input for the next step. Statement II is false — LLMs predict one word at a time, not all words simultaneously.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: How LLMs Work: Next-Word Prediction
CONCEPT: understanding_next_word_prediction
QUESTION_ID: 4da770b8-14e9-4a57-a373-ee65ea4e879e
QUESTION_KEY: next_word_pred_001_multi
BASE_QUESTION_KEYS: next_word_pred_001
QUESTION_TEXT: Which of the following correctly describe the next-word prediction process in an LLM? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_next_word_prediction
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: efb44d34-39c1-4a7e-a027-0ae86ca4e298
OPTION_1: Each predicted word is appended to the input before the next prediction
OPTION_2_ID: 90a4fa02-6b54-4a8c-bc72-c04f2eb0cba0
OPTION_2: The process repeats until the model predicts an end-of-sentence signal
OPTION_3_ID: a8448570-8348-4a21-8e3e-e8578041fd53
OPTION_3: The model predicts all words at once before outputting the full sentence
OPTION_4_ID: be636944-c3fd-47a8-8707-e19dd422a534
OPTION_4: Each word is predicted using only the single word that preceded it
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: OPTION_1 and OPTION_2 are correct. The LLM appends each predicted word to the growing input sequence and continues this cycle until it predicts a STOPS signal marking the sentence's end. OPTION_3 and OPTION_4 are false — words are not generated simultaneously, and the full accumulated sequence (not just one prior word) is used at each step.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: How LLMs Work: Next-Word Prediction
CONCEPT: understanding_next_word_prediction
QUESTION_ID: 185d38b2-d570-44f2-93f4-63d62cc53dea
QUESTION_KEY: next_word_pred_001_all
BASE_QUESTION_KEYS: next_word_pred_001
QUESTION_TEXT: Which of the following statements about next-word prediction in LLMs are correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_next_word_prediction
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6c0f5bbf-b548-4812-87b9-f8797b6ee76e
OPTION_1: The predicted word is added to the input to form the next prediction's context
OPTION_2_ID: 76c8ca3f-1e59-41f2-a144-cea8d5f02c80
OPTION_2: The model predicts one word at a time in a sequential, iterative cycle
OPTION_3_ID: 6546dd35-e77a-43e3-8eb4-1f6c74cf8ed4
OPTION_3: The process terminates when the model predicts an end-of-sentence signal
OPTION_4_ID: 28ec644b-74c6-4e17-b0cd-a13ef2e5c25f
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. Each predicted word is appended to the input, predictions happen one word at a time iteratively, and the cycle ends when the model outputs a STOPS signal — all three statements accurately describe next-word prediction.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Next-Word Prediction
CONCEPT: Iterative Next-Word Prediction Process
QUESTION_ID: 8c75e73b-3238-448e-89de-115b88168a9e
QUESTION_KEY: next_word_pred_001_none
BASE_QUESTION_KEYS: next_word_pred_001
QUESTION_TEXT: Which of the following correctly describes the iterative next-word prediction process used by LLMs?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_next_word_prediction
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bd88518f-9cdf-4848-9936-f72bda8aa3e2
OPTION_1: The model uses only the most recently predicted word as input for each new prediction
OPTION_2_ID: 90b07f66-e359-47af-953a-3e746b17dcd3
OPTION_2: The model predicts all words simultaneously in a single pass before producing output
OPTION_3_ID: 18773cc4-f919-448c-9932-a30af53da103
OPTION_3: The model selects the next word by randomly picking from its training sentences
OPTION_4_ID: 5d0f19a8-5887-437e-85f1-02195eb2ab58
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct. The LLM appends each predicted word to the full accumulated input sequence and predicts the next word iteratively — it does not use only the last word, does not predict all words at once, and does not randomly sample from training sentences.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Next-Word Prediction
CONCEPT: Iterative Next-Word Prediction Process
QUESTION_ID: 5a199137-02aa-4334-b726-04b504d2d5c4
QUESTION_KEY: next_word_pred_001_match
BASE_QUESTION_KEYS: next_word_pred_001
QUESTION_TEXT: Match each element of the next-word prediction process in Column A with its correct description in Column B.\n\n**Column A**\nA. Initial input provided to the LLM\nB. Action taken after a word is predicted\nC. Condition that ends the prediction cycle\n\n**Column B**\n1. The predicted word is appended to the existing input sequence\n2. The model outputs a STOPS end-of-sentence signal\n3. A starting sequence of words is given to the model
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_next_word_prediction
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fb655271-65b5-4c15-8f35-05b6e4216321
OPTION_1: A matches 3, B matches 1, C matches 2
OPTION_2_ID: 50379ba6-73b6-4254-b384-6868acd7a425
OPTION_2: A matches 1, B matches 3, C matches 2
OPTION_3_ID: 1973c269-62bd-415f-8023-f2d4329bab39
OPTION_3: A matches 3, B matches 2, C matches 1
OPTION_4_ID: b9264577-ba8b-4772-b61b-e6c6f78ec268
OPTION_4: A matches 2, B matches 1, C matches 3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The initial input (A) is a starting sequence of words given to the model (3); after each prediction, the new word is appended to the existing input sequence (B matches 1); and the cycle ends when the model predicts a STOPS end-of-sentence signal (C matches 2).
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Foundation of Modern LLMs
CONCEPT: transformer_architecture_foundation
QUESTION_ID: 0983123a-564e-4db4-a49d-65f78d43ed4f
QUESTION_KEY: transformer_arch_001_v2
BASE_QUESTION_KEYS: transformer_arch_001
QUESTION_TEXT: What key advantage does parallel processing in the Transformer architecture provide over sequential processing in RNNs and LSTMs?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: transformer_architecture_foundation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 12de4957-b85e-4d64-a2ed-54ebd3999a67
OPTION_1: It enables the model to understand relationships in long sentences and train faster
OPTION_2_ID: f2bdf1a2-524f-4fe6-8109-7e846e603ea0
OPTION_2: It allows the model to process one word at a time with a hidden state
OPTION_3_ID: 4f433cb4-e8fb-48a4-9650-efd09d831f56
OPTION_3: It breaks sentences into fixed chunks to reduce memory usage
OPTION_4_ID: 41c79c5a-7271-4c0d-973f-8d7c66aede6d
OPTION_4: It converts words into numeric codes before sequential processing
CORRECT_OPTION: OPTION_1
EXPLANATION: Parallel processing in the Transformer allows it to look at the entire sentence at once, enabling it to understand long-range relationships (e.g., connecting "movie" to "amazing") and train and generate much faster than sequential architectures.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Foundation of Modern LLMs
CONCEPT: transformer_architecture_foundation
QUESTION_ID: fe6812d1-7997-4551-af1f-96fbe2b334f9
QUESTION_KEY: transformer_arch_001_fill
BASE_QUESTION_KEYS: transformer_arch_001
QUESTION_TEXT: Unlike RNNs and LSTMs, the Transformer architecture processes text by looking at the \_\_\_\_\_\_\_ at once, rather than word-by-word.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: transformer_architecture_foundation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ce3fdd39-a081-4513-b1cb-b5d8e10d0944
OPTION_1: entire sentence
OPTION_2_ID: 50e1b329-213a-4257-9e0a-4ed50a80cdf2
OPTION_2: first and last word only
OPTION_3_ID: f814e69e-1c7b-40a1-b36b-b3f134814996
OPTION_3: fixed-length chunks in isolation
OPTION_4_ID: 5905ba8d-722e-409d-b21c-c39b42c48e9c
OPTION_4: hidden state from previous words
CORRECT_OPTION: OPTION_1
EXPLANATION: The Transformer solves the memory fading problem by looking at the entire sentence at once through parallel processing, rather than processing text sequentially one word at a time as RNNs and LSTMs do.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture
CONCEPT: Introduction of the Transformer Architecture
QUESTION_ID: 19762827-851e-45dc-92e4-2570b15aea2e
QUESTION_KEY: transformer_arch_001_tf_true
BASE_QUESTION_KEYS: transformer_arch_001
QUESTION_TEXT: The Transformer architecture solved the memory fading problem of earlier models by processing the entire sentence at once rather than word by word.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: transformer_architecture_foundation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a6882623-3de3-4452-938f-1063237eb470
OPTION_1: True
OPTION_2_ID: e1bf2324-07c3-4521-8625-fabf69c06bce
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. Unlike RNNs and LSTMs that processed text sequentially and suffered from memory fading, the Transformer architecture looks at the entire sentence at once through parallel processing, enabling it to retain long-range dependencies.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Foundation of Modern LLMs
CONCEPT: transformer_architecture_foundation
QUESTION_ID: dabb4056-70ae-4f6b-8f2f-6cc3588848be
QUESTION_KEY: transformer_arch_001_tf_false
BASE_QUESTION_KEYS: transformer_arch_001
QUESTION_TEXT: RNNs and LSTMs solve the memory fading problem by processing the entire sentence at once through parallel processing.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: transformer_architecture_foundation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 039a6e72-fb2a-4b9a-88b6-520d118ee82a
OPTION_1: True
OPTION_2_ID: 8f88c947-f956-4fec-a326-ac4a52a1d0e0
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. It is the Transformer architecture, not RNNs or LSTMs, that solves the memory fading problem by processing the entire sentence at once. RNNs and LSTMs process text sequentially one word at a time, which causes memory fading in long sentences.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture
CONCEPT: Transformer vs Sequential Architectures
QUESTION_ID: 155b3000-0d6d-4055-96fa-1fb34c4857dd
QUESTION_KEY: transformer_arch_001_sb_two
BASE_QUESTION_KEYS: transformer_arch_001
QUESTION_TEXT: Statement I: RNNs and LSTMs process text sequentially, one word at a time, which causes them to forget earlier words in long sentences.\n\nStatement II: GPT is an example of a modern LLM built upon the Transformer architecture introduced in 2017.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: transformer_architecture_foundation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 256b6283-ff06-43f7-bc8e-902bc484df67
OPTION_1: Only Statement I is correct
OPTION_2_ID: ce5bc66d-fbca-4547-9d7b-c089509f9d38
OPTION_2: Only Statement II is correct
OPTION_3_ID: 327bf583-0890-4cc7-ada8-5c70a54ad3df
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: e9d36e94-c960-45f7-87fd-cdf937bb96f1
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct. Statement I accurately describes RNNs and LSTMs as sequential processors that suffer from memory fading in long sentences. Statement II accurately identifies GPT (Generative Pre-trained Transformer) as a modern LLM built on the Transformer architecture introduced in 2017. Both are independently verifiable claims from the material.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Foundation of Modern LLMs
CONCEPT: transformer_architecture_foundation
QUESTION_ID: 242046b7-e583-4bdf-ac05-5575d08986e3
QUESTION_KEY: transformer_arch_001_multi
BASE_QUESTION_KEYS: transformer_arch_001
QUESTION_TEXT: Which of the following are direct benefits of the Transformer's parallel processing approach? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: transformer_architecture_foundation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5bed33c6-cdb8-401e-b5c1-7afa167fb13d
OPTION_1: Ability to understand relationships between words in long sentences
OPTION_2_ID: 99d6a5e1-3a42-47fa-b5a3-40367847d3ad
OPTION_2: Faster training and text generation compared to sequential models
OPTION_3_ID: 8fa896ed-38cd-4cdb-a4fc-6d16a0854004
OPTION_3: Processing text one word at a time to maintain a running hidden state
OPTION_4_ID: b25138a4-c079-4bc4-afc4-29c9278dd047
OPTION_4: Retention of information from earlier words in a sentence
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: Options 1, 2, and 4 are correct. The Transformer's parallel processing enables it to understand relationships in long sentences, retain information from earlier words, and train and generate much faster. Option 3 describes sequential processing used by RNNs and LSTMs, not the Transformer.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Foundation of Modern LLMs
CONCEPT: transformer_architecture_foundation
QUESTION_ID: 2070c760-9f4b-47c0-9ab2-a00a983e0b70
QUESTION_KEY: transformer_arch_001_all
BASE_QUESTION_KEYS: transformer_arch_001
QUESTION_TEXT: Which of the following correctly describe limitations or characteristics of RNNs and LSTMs that the Transformer architecture was designed to overcome?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: transformer_architecture_foundation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cb79c0e9-a805-403e-b82e-3e39696526bc
OPTION_1: They process text sequentially, one word at a time
OPTION_2_ID: dd17ef48-e1a9-452f-b823-815a3deb7b3d
OPTION_2: They suffer from memory fading in long sentences
OPTION_3_ID: 5d0367ea-401c-4c42-9e67-5292d23d2ca6
OPTION_3: They struggle to understand long-range dependencies in text
OPTION_4_ID: 0db8a97b-37f2-498f-b624-b387aeeb2181
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct. RNNs and LSTMs process text sequentially one word at a time, suffer from memory fading in long sentences, and struggle to understand long-range dependencies — all of which the Transformer architecture was designed to overcome through parallel processing.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Foundation of Modern LLMs
CONCEPT: transformer_architecture_foundation
QUESTION_ID: a613617f-435e-44bc-8caa-09a8a10f9b1a
QUESTION_KEY: transformer_arch_001_none
BASE_QUESTION_KEYS: transformer_arch_001
QUESTION_TEXT: Which of the following accurately describes how the Transformer architecture processes text?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: transformer_architecture_foundation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6ca3d005-d838-4f45-99de-1baaecf9ddd9
OPTION_1: It processes text one word at a time, passing a hidden state forward
OPTION_2_ID: 54d2612b-a0d6-4268-b8e9-a88e0d227f6f
OPTION_2: It splits text into fixed-length chunks and processes each chunk separately
OPTION_3_ID: a324190c-40a2-42d8-9ede-1097d022f998
OPTION_3: It converts text into numeric codes and passes them through recurrent layers
OPTION_4_ID: c336ea78-f9a2-4bb5-b5c3-6422f4f45dc7
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options correctly describe the Transformer. Options 1 and 3 describe sequential architectures like RNNs and LSTMs, and Option 2 is not how Transformers work. The Transformer processes the entire sentence at once through parallel processing, which is not represented by any of the listed options.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture
CONCEPT: Transformer vs Sequential Architectures
QUESTION_ID: 9ba0c27a-6ee1-4a32-8ad4-29f4d25b5307
QUESTION_KEY: transformer_arch_001_match
BASE_QUESTION_KEYS: transformer_arch_001
QUESTION_TEXT: Match each architecture in Column A with its corresponding text-processing characteristic in Column B.\n\n**Column A**\nA. RNN / LSTM\nB. Transformer\nC. GPT\n\n**Column B**\n1. Built upon the Transformer architecture introduced in 2017\n2. Processes the entire sentence at once through parallel processing\n3. Processes text sequentially, one word at a time, leading to memory fading
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: transformer_architecture_foundation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2796df30-9087-4367-a371-64980f696d83
OPTION_1: A matches 3, B matches 2, C matches 1
OPTION_2_ID: 1834e721-74c5-4885-86b7-77fd3e4d4d3e
OPTION_2: A matches 2, B matches 1, C matches 3
OPTION_3_ID: afa7651d-2094-4405-ba98-6abd8f6e7cc0
OPTION_3: A matches 1, B matches 3, C matches 2
OPTION_4_ID: a60be715-0f2b-41c3-b9fc-fec754211efe
OPTION_4: A matches 3, B matches 1, C matches 2
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. RNNs and LSTMs (A) process text sequentially one word at a time, leading to memory fading (3); the Transformer (B) processes the entire sentence at once through parallel processing (2); and GPT (C) is built upon the Transformer architecture introduced in 2017 (1).
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: The Memory Fading Problem
CONCEPT: memory_fading_problem
QUESTION_ID: 7d52ef61-6658-463b-a551-da125b78f938
QUESTION_KEY: mem_fading_001_v2
BASE_QUESTION_KEYS: mem_fading_001
QUESTION_TEXT: What specific problem did the sequential word-by-word processing of RNNs and LSTMs cause when handling long sentences?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: memory_fading_problem
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: eacd47a4-ffd4-4105-bd1f-3be997cd188d
OPTION_1: The model forgot earlier words before reaching the end of the sentence
OPTION_2_ID: f0b1fa29-e097-42d2-bd18-c649b87f687f
OPTION_2: The model could not tokenize words from multiple languages at once
OPTION_3_ID: f862f866-bde2-4d52-90af-fa0785509f85
OPTION_3: The model ran out of GPU memory when sentences exceeded a fixed length
OPTION_4_ID: 46fa19ea-fbb9-4224-98b3-05997a077723
OPTION_4: The model generated duplicate words due to repeated pattern matching
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Sequential processing in RNNs and LSTMs caused memory fading — by the time the model reached the end of a long sentence, earlier words had effectively been forgotten, making long-range dependencies hard to capture.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: The Memory Fading Problem
CONCEPT: memory_fading_problem
QUESTION_ID: 922d5df3-da46-4656-bac9-84cb9458aae4
QUESTION_KEY: mem_fading_001_fill
BASE_QUESTION_KEYS: mem_fading_001
QUESTION_TEXT: In RNNs and LSTMs, processing text one word at a time led to a problem called \_\_\_\_\_\_\_, where the model lost track of earlier words in long sentences.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: memory_fading_problem
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 25e236fb-1c90-450a-b066-21c587583522
OPTION_1: memory fading
OPTION_2_ID: 8800179a-3ff4-4d53-8144-8827ad0b6f75
OPTION_2: parameter overflow
OPTION_3_ID: f73a3876-7f5e-4e74-941b-33c74cbb808f
OPTION_3: sequential bottleneck
OPTION_4_ID: 1b3ee97d-6b25-4db2-b4cb-40931c111f18
OPTION_4: context collapse
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The problem is called memory fading — sequential word-by-word processing in RNNs and LSTMs caused earlier words to be forgotten before the model reached the end of a long sentence.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: The Memory Fading Problem
CONCEPT: memory_fading_problem
QUESTION_ID: 8ded55de-e68d-428c-a25c-b4d852c3c9c7
QUESTION_KEY: mem_fading_001_tf_true
BASE_QUESTION_KEYS: mem_fading_001
QUESTION_TEXT: RNNs and LSTMs processed text sequentially, one word at a time, which made it difficult for them to retain information from earlier words in long sentences.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: memory_fading_problem
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9faeb29a-dbaa-410a-8cfe-592cbd80cb74
OPTION_1: True
OPTION_2_ID: a50b65a0-8122-4c47-be8f-5882d85d538c
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. RNNs and LSTMs did process text sequentially one word at a time, and this caused memory fading — earlier words were forgotten by the time the model reached the end of a long sentence, making long-range dependencies difficult to understand.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: The Memory Fading Problem
CONCEPT: memory_fading_problem
QUESTION_ID: 5abe1ef8-d635-4cf4-b966-739229b4edd2
QUESTION_KEY: mem_fading_001_tf_false
BASE_QUESTION_KEYS: mem_fading_001
QUESTION_TEXT: The Transformer architecture processes text sequentially, one word at a time, just like RNNs and LSTMs.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: memory_fading_problem
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9ce35ffa-e3c1-4151-b0b5-2d5be307a74b
OPTION_1: True
OPTION_2_ID: 34d49954-deee-4fd4-99ab-2dea1afd956f
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. Unlike RNNs and LSTMs, the Transformer architecture looks at the entire sentence at once using parallel processing, which is precisely what allows it to overcome the memory fading problem that plagued sequential architectures.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture
CONCEPT: Memory Fading in Sequential Models
QUESTION_ID: af1a9310-ffbe-440a-84cb-962b5fd4b9ae
QUESTION_KEY: mem_fading_001_sb_two
BASE_QUESTION_KEYS: mem_fading_001
QUESTION_TEXT: Statement I: Memory fading in RNNs and LSTMs occurred because they processed text sequentially, causing earlier words to be forgotten in long sentences.\n\nStatement II: The Transformer architecture was introduced by Google in 2017 in a paper titled "Attention Is All You Need."
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: memory_fading_problem
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c9df763d-b6b4-459f-b833-646d1fe1539a
OPTION_1: Only Statement I is correct
OPTION_2_ID: 42c682da-5f80-4588-8309-b5cae6ebfdb8
OPTION_2: Only Statement II is correct
OPTION_3_ID: 5b0df5b0-521b-4109-bf13-1fb27165132a
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: f89c092d-4d5e-4975-a2a0-7acc3f80aad1
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct. Statement I accurately describes memory fading as a consequence of sequential word-by-word processing in RNNs and LSTMs. Statement II accurately identifies the Transformer as introduced by Google in 2017 in the paper "Attention Is All You Need." Both are distinct, independently verifiable facts from the material.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: The Memory Fading Problem
CONCEPT: memory_fading_problem
QUESTION_ID: d89e3caf-84ed-4362-92ce-fc7eda5a6fb6
QUESTION_KEY: mem_fading_001_multi
BASE_QUESTION_KEYS: mem_fading_001
QUESTION_TEXT: Which of the following are true about the memory fading problem in sequential architectures like RNNs and LSTMs? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: memory_fading_problem
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 42a28cde-13a2-4a4b-933f-47d406d8063a
OPTION_1: It arose because text was processed one word at a time
OPTION_2_ID: bdd13d6e-4db1-467d-a086-0e1c83993876
OPTION_2: It made understanding long-range dependencies difficult
OPTION_3_ID: 95a3d227-3045-4fb0-a570-409c7ad7ddd9
OPTION_3: It was caused by insufficient training data in early models
OPTION_4_ID: bae708a7-03b5-44ea-bae1-507ef28f1fb4
OPTION_4: It was solved by the Transformer's parallel sentence processing
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are correct. Memory fading arose from sequential word-by-word processing (OPTION_1), which made long-range dependencies hard to capture (OPTION_2), and Transformers resolved this by looking at the entire sentence at once in parallel (OPTION_4). OPTION_3 is incorrect — memory fading was a structural limitation of sequential processing, not a consequence of insufficient training data.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: The Memory Fading Problem
CONCEPT: memory_fading_problem
QUESTION_ID: e3b50c16-c38f-41a3-af2e-6a7b3abc34d4
QUESTION_KEY: mem_fading_001_all
BASE_QUESTION_KEYS: mem_fading_001
QUESTION_TEXT: Which of the following correctly describe advantages the Transformer architecture has over sequential architectures like RNNs and LSTMs?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: memory_fading_problem
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0c5a6388-4d41-4b74-ab6a-e4c57fbcf805
OPTION_1: It retains information from earlier words in long sentences
OPTION_2_ID: e7e5ccd6-4a31-438e-83b7-944c36823311
OPTION_2: It understands relationships across distant parts of a sentence
OPTION_3_ID: 97c97539-599f-4595-a5fe-c2c1b7b0dd43
OPTION_3: It trains and generates text much faster through parallel processing
OPTION_4_ID: eaecb37a-5a8a-4345-a53f-960518869f6a
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. Transformers retain earlier word information (OPTION_1), understand long-range relationships within sentences (OPTION_2), and train and generate text faster due to parallel processing (OPTION_3) — all of which are explicitly stated as advantages over sequential architectures like RNNs and LSTMs.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: The Memory Fading Problem
CONCEPT: memory_fading_problem
QUESTION_ID: 5b92d3cf-0375-420c-901b-a18a31aa501b
QUESTION_KEY: mem_fading_001_none
BASE_QUESTION_KEYS: mem_fading_001
QUESTION_TEXT: Which of the following correctly describes why RNNs and LSTMs struggled with long sentences?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: memory_fading_problem
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4d9cf6c5-2d22-456c-af6a-34b9b1d17dff
OPTION_1: They lacked enough parameters to store patterns from long sequences
OPTION_2_ID: 7161dcae-fa77-4a90-b78e-df5254bd3bda
OPTION_2: They could only process sentences written in a single language
OPTION_3_ID: b077b87c-22a7-40ad-9d07-23ea01e377f2
OPTION_3: They required terabytes of memory that made long sequences impractical
OPTION_4_ID: a42ba699-c921-4cc0-ba76-dc3617cd2717
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct. The actual reason RNNs and LSTMs struggled with long sentences was memory fading caused by sequential word-by-word processing — none of the other options describe this correctly. Insufficient parameters, single-language limitation, and memory hardware constraints are not cited as causes of the memory fading problem.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture
CONCEPT: Memory Fading and Transformer Solution
QUESTION_ID: bd95b9d7-6e9c-45d9-8edc-4b835a1aa8e7
QUESTION_KEY: mem_fading_001_match
BASE_QUESTION_KEYS: mem_fading_001
QUESTION_TEXT: Match each architecture or concept in Column A with its correct description in Column B.\n\n**Column A**\nA. RNNs and LSTMs\nB. Memory fading\nC. Transformer architecture\n\n**Column B**\n1. Processes the entire sentence at once using parallel processing\n2. The problem of forgetting earlier words during long sequential processing\n3. Process text sequentially, one word at a time
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: memory_fading_problem
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 159d5c9a-1ab1-4394-bb51-a3a89e09f93f
OPTION_1: A matches 3, B matches 2, C matches 1
OPTION_2_ID: b7d74a5b-5309-4dfa-b5e5-4bd4b08e0059
OPTION_2: A matches 1, B matches 3, C matches 2
OPTION_3_ID: 36b04ccd-55db-4c9b-9466-932584f96aeb
OPTION_3: A matches 2, B matches 1, C matches 3
OPTION_4_ID: 4c52c818-52e9-48b2-9924-143f2c93f495
OPTION_4: A matches 3, B matches 1, C matches 2
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. RNNs and LSTMs (A) process text sequentially one word at a time (3); memory fading (B) is the problem of forgetting earlier words during long sequential processing (2); and the Transformer architecture (C) processes the entire sentence at once using parallel processing (1).
BLOOM_LEVEL: UNDERSTAND
-END-
