TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Tokenization
CONCEPT: understanding_tokenization_process
QUESTION_ID: 04cc3328-81d6-432a-9e63-5cc914433871
QUESTION_KEY: tokenization_subword_split_q1
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why might a single word like "Playing" be represented as more than one token?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_tokenization_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ad89be8a-c1b2-487f-9c27-ec6c0112699e
OPTION_1: Tokenizers always split words at vowel boundaries to reduce vocabulary size
OPTION_2_ID: e5d7b264-184d-40be-8838-e13c8da01b75
OPTION_2: Tokenization breaks text into smaller chunks such as subwords, so "Playing" becomes "Play" and "ing"
OPTION_3_ID: 36de77aa-20b0-418c-8d99-c326c4f2b1a4
OPTION_3: Each character in a word is always assigned its own token regardless of word length
OPTION_4_ID: 620156f1-65f7-4341-8e06-fcf4e50981fc
OPTION_4: Words are split only when they exceed a fixed character limit set by the model
CORRECT_OPTION: OPTION_2
EXPLANATION: Tokenization splits text into tokens that can be entire words, subwords, or single characters, so "Playing" is broken into the subword tokens "Play" and "ing" for easier processing and pattern recognition.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: LLM Pre-processing
SUB_TOPIC: Embeddings
CONCEPT: embeddings_capture_semantic_meaning
QUESTION_ID: 56434066-20a6-439c-baec-10341c176b99
QUESTION_KEY: embeddings_semantic_relationships_q2
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What property of `embeddings` allows a model to understand relationships between words such as "King", "Queen", "Man", and "Woman"?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_embedding_semantic_properties
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: dc954c14-00f5-4b57-baec-9b47deb56398
OPTION_1: Embeddings assign unique prime numbers so arithmetic comparisons reveal word frequency
OPTION_2_ID: 7f5e3936-a511-4e1a-bd13-5e93715e7990
OPTION_2: Embeddings store character counts, making length-based similarity calculations possible
OPTION_3_ID: c9ee99be-140c-47bc-8755-835d9e9915bd
OPTION_3: Embeddings place words in a multi-dimensional space where similar relationships point in the same direction
OPTION_4_ID: d14be383-06e5-44f3-9390-94cc783b255d
OPTION_4: Embeddings record each token's sentence position, enabling detection of grammatical roles
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct because embeddings are not random numbers — they place words in a multi-dimensional space where similar relationships point in the same direction, which is why the vector difference between "King" and "Queen" is comparable to that between "Man" and "Woman".
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Positional Encoding
CONCEPT: positional_encoding_purpose
QUESTION_ID: afe1dacd-f83c-43f9-878d-8b086c8ca2b9
QUESTION_KEY: positional_encoding_word_order_q3
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Without positional encoding, how would a Transformer treat "The dog chased the ball" versus "The ball chased the dog"?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: positional_encoding_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0b74ddf2-b63c-4898-9a63-bed655cc21cc
OPTION_1: As sentences with different embeddings because each word occupies a distinct vector slot
OPTION_2_ID: 9269405f-79dd-4fe8-86b4-cfe62402447a
OPTION_2: As identical inputs because it would see only the collection of words, not their sequence
OPTION_3_ID: 41073173-8967-40ac-8171-f7de4d5ea5e4
OPTION_3: As inputs of different lengths because token counts would differ after subword splitting
OPTION_4_ID: 203e9597-8c01-4d44-9e3d-8cb16434dca9
OPTION_4: As semantically opposite inputs because subject and object embeddings would be reversed
CORRECT_OPTION: OPTION_2
EXPLANATION: Because Transformers process the entire input simultaneously, without positional encoding they see only the collection of words and not their order, making both sentences appear identical despite having different meanings.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: High-Level Transformer Architecture
SUB_TOPIC: Encoder and Decoder Roles
CONCEPT: transformer_encoder_decoder_roles
QUESTION_ID: 3da4b24b-39b3-4efa-be65-ee923d5816ba
QUESTION_KEY: encoder_decoder_distinct_roles_q4
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: How do the encoder and decoder differ in their roles within a Transformer?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: transformer_encoder_decoder_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0d6001ad-58a3-4993-92c2-7f6e583a3dc3
OPTION_1: The encoder generates output tokens sequentially, while the decoder reads and compresses the input into a fixed vector
OPTION_2_ID: 094197bd-552b-43bb-845e-948e045f191a
OPTION_2: The encoder reads and processes contextual embeddings to understand meaning and intent, while the decoder uses that understanding to generate the next output token sequentially
OPTION_3_ID: 5607a1dd-6ff7-4b1a-b893-159038f0b9f9
OPTION_3: The encoder applies positional encoding to raw tokens, while the decoder converts those tokens back into plain text
OPTION_4_ID: 78f7b4f6-f05e-42a1-9846-fb8f77fddc7c
OPTION_4: The encoder selects the most probable next token from the vocabulary, while the decoder refines that selection using grammatical rules
CORRECT_OPTION: OPTION_2
EXPLANATION: The encoder is responsible for reading and processing contextual embeddings to understand the meaning and intent of the input, while the decoder uses the encoder's understanding to decide what token to generate next, producing output sequentially.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Pre-processing Pipeline Overview
CONCEPT: preprocessing_steps_overview
QUESTION_ID: f0e333a7-0468-4049-a042-4a1de352805f
QUESTION_KEY: preprocessing_pipeline_order_purpose_q5
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why must text go through tokenization, embedding, and positional encoding before reaching a Transformer's core components?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: preprocessing_steps_overview
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2612b16c-e410-4641-adc5-67731443d42e
OPTION_1: LLMs operate on numbers, so text must be converted into numerical representations that also carry meaning and word-order information
OPTION_2_ID: cdce7fe2-0954-4ee6-b393-2c4d30aaba06
OPTION_2: Transformers require plain text to be compressed into a single fixed-length string before parallel processing can begin
OPTION_3_ID: b6e4d6c0-e7cc-40a4-8cf9-b9f7442211e6
OPTION_3: Pre-processing removes stop words and punctuation so the model focuses only on content-bearing tokens
OPTION_4_ID: 264375c5-84da-4b73-ac70-f48672512efa
OPTION_4: Tokenization encrypts the input text, and embeddings then decrypt it into a format the attention mechanism can read
CORRECT_OPTION: OPTION_1
EXPLANATION: LLMs do not directly understand text and operate on numbers, so the pre-processing pipeline converts text into tokens, maps those tokens to meaning-bearing numeric vectors (embeddings), and then adds positional data — producing numerical representations that the Transformer's encoder and decoder can process.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Tokenization
CONCEPT: understanding_tokenization_process
QUESTION_ID: 9fe947dc-6909-47e9-b31d-b83ffd0c96ad
QUESTION_KEY: tokenization_subword_split_q1_v2
BASE_QUESTION_KEYS: tokenization_subword_split_q1
QUESTION_TEXT: Which of the following correctly describes what a token can be in the tokenization process?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_tokenization_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cf9fb09a-7fe0-46d8-9558-fa05c7187f0b
OPTION_1: A token can be an entire word, a subword part, or a single character
OPTION_2_ID: 83169fba-cee8-441d-9b54-e29815a638e6
OPTION_2: A token is always a complete word and never smaller than that
OPTION_3_ID: 1fd8c799-b792-4a3e-b241-34e3a89bcb46
OPTION_3: A token is a fixed-length sequence of exactly five characters
OPTION_4_ID: 56d316bb-5556-4fb5-9280-07394253022d
OPTION_4: A token is a numerical vector assigned to each sentence
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because tokenization splits text into tokens that can be entire words (e.g., "I", "love"), subword parts (e.g., "Play" + "ing"), or even single characters (e.g., "?").
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Large Language Models
SUB_TOPIC: Pre-processing Steps
CONCEPT: Tokenization
QUESTION_ID: c2794584-1508-4687-8b3f-774b631b7dde
QUESTION_KEY: tokenization_subword_split_q1_fill
BASE_QUESTION_KEYS: tokenization_subword_split_q1
QUESTION_TEXT: A developer is building an LLM pipeline and notices that the word "Playing" is split into "Play" and "ing" before being converted to numbers. Which pre-processing step is responsible for this splitting, and what are the resulting units called \_\_\_\_\_\_\_?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_tokenization_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bfa69e3c-d64a-458c-a5a8-062a4190f190
OPTION_1: Tokenization; the resulting units are called tokens
OPTION_2_ID: 57f2fe45-6626-4b41-b363-881da9307134
OPTION_2: Embedding; the resulting units are called vectors
OPTION_3_ID: 288b1a2d-4bc1-4c65-b472-bd96a83af55f
OPTION_3: Positional Encoding; the resulting units are called encodings
OPTION_4_ID: 9821b27c-be85-4f25-9337-6d63547817df
OPTION_4: Tokenization; the resulting units are called embeddings
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because tokenization is the step that splits text into smaller units called tokens — including subword splits like "Play" and "ing" from "Playing". Embedding converts tokens to numeric vectors, and positional encoding adds order information; neither performs the splitting.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Tokenization
CONCEPT: understanding_tokenization_process
QUESTION_ID: ba6740a9-d8c6-4f92-9510-2a67826a8354
QUESTION_KEY: tokenization_subword_split_q1_tf_true
BASE_QUESTION_KEYS: tokenization_subword_split_q1
QUESTION_TEXT: A single word can sometimes be broken into multiple tokens during the tokenization process.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_tokenization_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d711e5f8-6437-49b3-943e-702ce9848d9a
OPTION_1: True
OPTION_2_ID: 777941bb-2b5a-4594-b1ab-35780eb8b355
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct because tokenization can split a single word into subword tokens — for example, "Playing" is broken into "Play" and "ing".
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Tokenization
CONCEPT: understanding_tokenization_process
QUESTION_ID: b2f58e99-9d05-4211-9040-09e87bf1f018
QUESTION_KEY: tokenization_subword_split_q1_tf_false
BASE_QUESTION_KEYS: tokenization_subword_split_q1
QUESTION_TEXT: Tokenization always assigns exactly one token per word, regardless of the word's structure.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_tokenization_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 70949218-be66-4836-afb4-d73585e4d081
OPTION_1: True
OPTION_2_ID: c2d5cc13-ec16-4170-ac34-08ac0e5c2c30
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct because a single word can be split into multiple tokens — for example, "Playing" becomes two tokens: "Play" and "ing".
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Tokenization
CONCEPT: understanding_tokenization_process
QUESTION_ID: 4f3abd7f-9703-45ee-91f7-7e8bf5765478
QUESTION_KEY: tokenization_subword_split_q1_sb_two
BASE_QUESTION_KEYS: tokenization_subword_split_q1
QUESTION_TEXT: Statement I: Tokens can be subword parts, meaning a single word may produce more than one token.\nStatement II: Different models always use the same tokenizer and produce identical tokens for the same input.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_tokenization_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9364c006-d72c-478b-ba70-d4c73dd5f2a0
OPTION_1: Only Statement I
OPTION_2_ID: 6b6182b3-f4e6-47c9-81f1-dca106c2e560
OPTION_2: Only Statement II
OPTION_3_ID: ec5431b7-46a4-45dc-bcab-94c57f1c5e96
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 1cbbe516-3937-4982-8a36-ea8a9609e0eb
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because Statement I is true — tokens can be subwords and a word like "Playing" splits into "Play" and "ing". Statement II is false because different models use different tokenizers and techniques.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Tokenization
CONCEPT: understanding_tokenization_process
QUESTION_ID: 7972fc3f-d8eb-49bd-9397-a51e5ef6d1fe
QUESTION_KEY: tokenization_subword_split_q1_multi
BASE_QUESTION_KEYS: tokenization_subword_split_q1
QUESTION_TEXT: Which of the following are valid examples of tokens that can result from tokenization?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_tokenization_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9246887f-4666-4463-b3e1-99233ae78cf8
OPTION_1: A single character such as "?"
OPTION_2_ID: c4dd51ca-3a4e-449d-81e5-3fa2fadb555b
OPTION_2: A subword part such as "ing" from "Playing"
OPTION_3_ID: 573196d1-041c-41ae-99bc-f4a63f125bdb
OPTION_3: A complete sentence treated as one token
OPTION_4_ID: f7ff9ff7-1c32-4688-916c-44a7fb545131
OPTION_4: An entire word such as "love"
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are correct because tokens can be single characters (e.g., "?"), subword parts (e.g., "ing"), or entire words (e.g., "love"). A complete sentence treated as one token is not described in the tokenization process.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Tokenization
CONCEPT: understanding_tokenization_process
QUESTION_ID: 8133e6d0-f84b-4aca-a100-2f21173c904a
QUESTION_KEY: tokenization_subword_split_q1_all
BASE_QUESTION_KEYS: tokenization_subword_split_q1
QUESTION_TEXT: Which of the following statements about tokenization are correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_tokenization_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 58a65f90-8a01-40a0-930a-1b700d7b0c95
OPTION_1: Tokenization breaks text into smaller units for easier processing and pattern recognition
OPTION_2_ID: 22ecba4d-d3fb-4fa9-818d-04cb818dceff
OPTION_2: Tokens can be entire words, subword parts, or single characters
OPTION_3_ID: c3dcaab1-8074-4143-96c3-c08f034df339
OPTION_3: A word like "Playing" can be split into subword tokens such as "Play" and "ing"
OPTION_4_ID: dbd14c45-a528-4586-a993-c77f74857976
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct because all three preceding statements are accurate: tokenization breaks text into smaller units, tokens can be words, subwords, or characters, and "Playing" is a direct example of subword splitting into "Play" and "ing".
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Tokenization
CONCEPT: understanding_tokenization_process
QUESTION_ID: 89152b48-39ea-4a14-bbd0-af83cb94126e
QUESTION_KEY: tokenization_subword_split_q1_none
BASE_QUESTION_KEYS: tokenization_subword_split_q1
QUESTION_TEXT: Which of the following statements about tokenization is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_tokenization_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1382c385-d65d-4f93-807e-3e80a7693e5e
OPTION_1: Tokenizers split words strictly at vowel boundaries to reduce vocabulary size
OPTION_2_ID: cc5787a8-9312-49c5-9379-45ea7761d076
OPTION_2: Every word is always tokenized into exactly one token regardless of its structure
OPTION_3_ID: af61627b-e712-4edd-8d20-178696ff2e36
OPTION_3: All models share a universal tokenizer that produces identical tokens for any input
OPTION_4_ID: 2cffd0f2-f23c-4a4c-a8e4-49c55d67c908
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct because all three preceding options are false: tokenizers do not split at vowel boundaries, a single word can produce multiple tokens, and different models use different tokenizers.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Large Language Models
SUB_TOPIC: Pre-processing Steps
CONCEPT: Tokenization
QUESTION_ID: fb9b8f20-e1a8-4228-9f64-e951f2862e1d
QUESTION_KEY: tokenization_subword_split_q1_match
BASE_QUESTION_KEYS: tokenization_subword_split_q1
QUESTION_TEXT: Match each example in **List I** with the token type it represents in **List II**.\n\n| **List I** | **List II** |\n|---|---|\n| A. "?" | 1. Entire word token |\n| B. "Play" (from "Playing") | 2. Single character token |\n| C. "love" | 3. Subword token |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_tokenization_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3af35529-da14-406d-9090-6a3af0a897a0
OPTION_1: A → Single character token, B → Subword token, C → Entire word token
OPTION_2_ID: a432d890-4c18-4b5f-97bf-c8b27b6ac082
OPTION_2: A → Subword token, B → Entire word token, C → Single character token
OPTION_3_ID: ca61cc00-6a70-46eb-b666-4fedb6f903a9
OPTION_3: A → Entire word token, B → Single character token, C → Subword token
OPTION_4_ID: 9db6fc1d-5009-49a0-8314-670d1fb7f21b
OPTION_4: A → Single character token, B → Entire word token, C → Subword token
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because "?" is a single character token, "Play" is a subword token produced by splitting "Playing", and "love" is an entire word token — all consistent with the three token types described in the tokenization step.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: LLM Pre-processing
SUB_TOPIC: Embeddings
CONCEPT: embeddings_capture_semantic_meaning
QUESTION_ID: dd69ca2f-c0e4-4e70-9257-af7b4e3809d1
QUESTION_KEY: embeddings_semantic_relationships_q2_v2
BASE_QUESTION_KEYS: embeddings_semantic_relationships_q2
QUESTION_TEXT: Why are embeddings described as "not random numbers"?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_embedding_semantic_properties
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bb5a4a6c-60ab-43b4-9718-51447a11a188
OPTION_1: They encode the token's position in the sentence for ordering purposes
OPTION_2_ID: 92cc83e3-b02f-43ce-a024-b157bad70a1a
OPTION_2: They capture the meaning of a token so similar words cluster meaningfully
OPTION_3_ID: 88e96dde-390e-419c-94ec-2a7a4a5b575f
OPTION_3: They store the character frequency of each token for pattern matching
OPTION_4_ID: ee9582ca-0b4e-4b25-90f5-5a5b98016bd2
OPTION_4: They record grammatical labels such as noun or verb for each token
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct because embeddings capture the meaning of a token in numeric form, placing words in a multi-dimensional space where similar relationships point in the same direction — making them meaningful rather than arbitrary.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: LLM Pre-processing
SUB_TOPIC: Embeddings
CONCEPT: embeddings_capture_semantic_meaning
QUESTION_ID: c34830ff-ed1c-4c38-a9a8-6cfc8c4c4417
QUESTION_KEY: embeddings_semantic_relationships_q2_fill
BASE_QUESTION_KEYS: embeddings_semantic_relationships_q2
QUESTION_TEXT: Embeddings place words in a \_\_\_\_\_\_\_ where similar relationships point in the same direction, enabling the model to understand word relationships.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_embedding_semantic_properties
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6ed3f689-26d6-4a67-9b63-1e9d41f0631e
OPTION_1: multi-dimensional space
OPTION_2_ID: 7664f845-847c-48bc-9145-05801c0d02df
OPTION_2: sequential token list
OPTION_3_ID: 85fa5423-f87c-46e9-82c2-63ecd3a115e6
OPTION_3: positional encoding table
OPTION_4_ID: 9f9b6c73-c0ad-4c59-b097-1d7fa74930ca
OPTION_4: character frequency matrix
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because embeddings place words in a multi-dimensional space where similar relationships point in the same direction, allowing the model to understand relationships between words.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: LLM Pre-processing
SUB_TOPIC: Embeddings
CONCEPT: embeddings_capture_semantic_meaning
QUESTION_ID: af0fb9b0-2c61-4045-821c-2a1708ed7a19
QUESTION_KEY: embeddings_semantic_relationships_q2_tf_true
BASE_QUESTION_KEYS: embeddings_semantic_relationships_q2
QUESTION_TEXT: The vector difference between "King" and "Queen" is comparable to the vector difference between "Man" and "Woman" because embeddings capture semantic relationships in a multi-dimensional space.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_embedding_semantic_properties
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fdac9da4-b91a-470d-beb7-4ed78cd3ffb4
OPTION_1: True
OPTION_2_ID: 867eda3b-29bc-4b6b-a6b3-373c609f7c3a
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct because embeddings place words in a multi-dimensional space where similar relationships point in the same direction, which is why the vector difference between "King" and "Queen" is similar to that between "Man" and "Woman".
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: LLM Pre-processing
SUB_TOPIC: Embeddings
CONCEPT: embeddings_capture_semantic_meaning
QUESTION_ID: 34e4c3c9-7eb1-41c8-a31f-71484c9c4795
QUESTION_KEY: embeddings_semantic_relationships_q2_tf_false
BASE_QUESTION_KEYS: embeddings_semantic_relationships_q2
QUESTION_TEXT: Embeddings are random numbers assigned to tokens that have no relationship to the meaning of the words they represent.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_embedding_semantic_properties
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 71418dba-e255-45b7-b9f2-2aabdd5612df
OPTION_1: True
OPTION_2_ID: 5a16d68a-5fb0-48ed-a4f8-89efddc96999
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct because embeddings are explicitly not random numbers — they capture the meaning of a token in numeric form and place words in a multi-dimensional space where similar relationships point in the same direction.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Large Language Models
SUB_TOPIC: Pre-processing Steps
CONCEPT: Embeddings
QUESTION_ID: 0a123210-d485-47f2-a2c5-1b4dcfdaae3e
QUESTION_KEY: embeddings_semantic_relationships_q2_sb_two
BASE_QUESTION_KEYS: embeddings_semantic_relationships_q2
QUESTION_TEXT: Statement I: Embeddings place tokens in a multi-dimensional space where words with similar relationships point in the same direction.\n\nStatement II: The numeric values that make up an embedding are assigned based on token meaning, not on the token's position in the input sequence.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_embedding_semantic_properties
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bddd39e7-decf-4850-81ce-1f0ba89b7756
OPTION_1: Only Statement I is correct
OPTION_2_ID: e6ea3c14-d385-4247-81ae-f95927ea4aef
OPTION_2: Only Statement II is correct
OPTION_3_ID: 3fe6c158-7840-4698-9bc5-2ac3313d80da
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: c34d930b-2dd1-48f6-8b61-7b1b9dde42ea
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct because both statements are independently accurate. Statement I reflects that embeddings place words in a multi-dimensional space where similar relationships point in the same direction. Statement II reflects that embedding values are derived from token meaning — a property distinct from positional encoding, which handles sequence position separately.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: LLM Pre-processing
SUB_TOPIC: Embeddings
CONCEPT: embeddings_capture_semantic_meaning
QUESTION_ID: 1dad61de-6784-4bda-a80c-d6dee986c0d9
QUESTION_KEY: embeddings_semantic_relationships_q2_multi
BASE_QUESTION_KEYS: embeddings_semantic_relationships_q2
QUESTION_TEXT: Which of the following statements correctly describe embeddings? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_embedding_semantic_properties
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4504897e-f86f-4371-abe1-98cdddaa9c26
OPTION_1: Embeddings capture the meaning of a token in numeric form
OPTION_2_ID: abf91be3-9a75-49d3-8dc1-78d0af9f4b84
OPTION_2: Embeddings place words in a multi-dimensional space for relational understanding
OPTION_3_ID: 8b2fe2a5-9658-4e07-a74d-1f8a5cfcaec5
OPTION_3: Embeddings store the sentence position of each token for ordering
OPTION_4_ID: 86162ace-a0d9-4b17-aecf-9419783bbce5
OPTION_4: Embeddings assign numbers based on character count within each token
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: OPTION_1 and OPTION_2 are correct because embeddings capture the meaning of a token in numeric form and place words in a multi-dimensional space where similar relationships point in the same direction. OPTION_3 describes positional encoding, not embeddings, and OPTION_4 is not supported by the material.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: LLM Pre-processing
SUB_TOPIC: Embeddings
CONCEPT: embeddings_capture_semantic_meaning
QUESTION_ID: c2bd4a43-7e32-475f-8811-96164d0c8d18
QUESTION_KEY: embeddings_semantic_relationships_q2_all
BASE_QUESTION_KEYS: embeddings_semantic_relationships_q2
QUESTION_TEXT: Which of the following are true about embeddings?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_embedding_semantic_properties
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2ef387dc-8c4b-45bf-b88f-31190d5fe9f6
OPTION_1: Embeddings convert each token into a list of numbers called a vector
OPTION_2_ID: 795c2537-6c26-4f05-aef1-faaa9b2cef9a
OPTION_2: Embeddings capture the meaning of a token in numeric form
OPTION_3_ID: b61ec2a6-9e98-410f-b58e-46b3406ce003
OPTION_3: Embeddings place words so similar relationships point in the same direction
OPTION_4_ID: 817735ef-897b-44f7-8757-c2f59b04128a
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct because all three preceding options are accurate descriptions of embeddings — they convert tokens to vectors, capture meaning numerically, and position words in a multi-dimensional space where similar relationships align directionally.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: LLM Pre-processing
SUB_TOPIC: Embeddings
CONCEPT: embeddings_capture_semantic_meaning
QUESTION_ID: 48c0f873-42ec-4c28-bc3f-ad7bb250060f
QUESTION_KEY: embeddings_semantic_relationships_q2_none
BASE_QUESTION_KEYS: embeddings_semantic_relationships_q2
QUESTION_TEXT: Which of the following correctly describes how embeddings enable understanding of word relationships?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_embedding_semantic_properties
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bb4aa1ed-3dec-4532-827d-9cee7bab1e0f
OPTION_1: Embeddings assign prime numbers to tokens so arithmetic reveals word frequency
OPTION_2_ID: 0614aeb5-63b8-4c9e-81c9-fe88e4fd2592
OPTION_2: Embeddings record character counts to enable length-based similarity scoring
OPTION_3_ID: 97d15e8d-60b3-44e8-8348-1ebb9b6a35c3
OPTION_3: Embeddings store each token's sentence position to detect grammatical roles
OPTION_4_ID: afeb8399-e99b-4164-86c0-193459d904ab
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct because all preceding options are false — embeddings work by placing words in a multi-dimensional space where similar relationships point in the same direction, none of which is described by the other options.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Large Language Models
SUB_TOPIC: Pre-processing Steps
CONCEPT: Embeddings
QUESTION_ID: 10b4f06b-e88b-4dd2-9700-4f1c677328f5
QUESTION_KEY: embeddings_semantic_relationships_q2_match
BASE_QUESTION_KEYS: embeddings_semantic_relationships_q2
QUESTION_TEXT: Match each pre-processing step in **List I** with its correct description in **List II**.\n\n| **List I** | **List II** |\n|---|---|\n| A. Tokenization | 1. Adds order information to each vector so word sequence is preserved |\n| B. Embedding | 2. Converts each token into a numeric vector that captures its meaning |\n| C. Positional Encoding | 3. Splits input text into smaller units such as words or subwords |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_embedding_semantic_properties
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 37823b84-25aa-4875-a7fb-1119d43124d2
OPTION_1: A → Splits text into smaller units, B → Converts tokens to meaning-bearing vectors, C → Adds order information to each vector
OPTION_2_ID: 3717beb7-aecc-4467-88b1-e847da5b0de6
OPTION_2: A → Converts tokens to meaning-bearing vectors, B → Adds order information to each vector, C → Splits text into smaller units
OPTION_3_ID: 008c316b-2d99-48a5-9071-4965dcf506d7
OPTION_3: A → Adds order information to each vector, B → Splits text into smaller units, C → Converts tokens to meaning-bearing vectors
OPTION_4_ID: fc8f8475-f6ba-42df-9513-d93a5a81bc1d
OPTION_4: A → Splits text into smaller units, B → Adds order information to each vector, C → Converts tokens to meaning-bearing vectors
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because Tokenization splits text into smaller units such as words or subwords, Embedding converts each token into a numeric vector that captures its meaning, and Positional Encoding adds order information to each vector so the model understands word sequence.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Positional Encoding
CONCEPT: positional_encoding_purpose
QUESTION_ID: 13d38493-9938-4d8f-b010-668d79aa78d9
QUESTION_KEY: positional_encoding_word_order_q3_v2
BASE_QUESTION_KEYS: positional_encoding_word_order_q3
QUESTION_TEXT: What specific information does positional encoding add to each token embedding before it enters the Transformer?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: positional_encoding_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 154287cf-79b0-42af-9071-394f923bc73f
OPTION_1: The token's frequency of occurrence across the entire input
OPTION_2_ID: 44dae5e5-d290-44bd-8787-ff6e84e618d1
OPTION_2: The token's position within the sentence
OPTION_3_ID: acc775eb-89d2-4c2d-a8c0-bcb3caac3cfa
OPTION_3: The token's semantic similarity to neighbouring tokens
OPTION_4_ID: e4e1a101-18e1-4683-bdc2-671adb9b35cb
OPTION_4: The token's subword split index from tokenization
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct. Positional encoding adds positional data to each embedding, informing the model about where in the sentence each word appears, which is essential because Transformers process all tokens simultaneously and cannot infer order on their own.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Positional Encoding
CONCEPT: positional_encoding_purpose
QUESTION_ID: 584ee868-8453-4bb9-be76-fa41f768548a
QUESTION_KEY: positional_encoding_word_order_q3_fill
BASE_QUESTION_KEYS: positional_encoding_word_order_q3
QUESTION_TEXT: Without positional encoding, a Transformer would consider "The dog chased the ball" and "The ball chased the dog" to be \_\_\_\_\_\_\_, because it sees only the collection of words and not their sequence.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: positional_encoding_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6714418c-a363-46bc-b4dd-8336bbb64478
OPTION_1: identical inputs
OPTION_2_ID: a2fb1118-18ad-4cc2-9d9d-4a93c48e3ec7
OPTION_2: semantically opposite inputs
OPTION_3_ID: bbd773cd-7a73-4b19-a8be-30371c12a39d
OPTION_3: inputs of different lengths
OPTION_4_ID: d5fcafaf-0d70-4305-a0ea-2ed4a0aba895
OPTION_4: inputs with different embeddings
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Without positional encoding, a Transformer processes only the set of words present, not their order, so both sentences appear as identical inputs despite having different meanings.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Positional Encoding
CONCEPT: positional_encoding_purpose
QUESTION_ID: 028d583f-c50c-4103-ad63-3f6ea0b5f3aa
QUESTION_KEY: positional_encoding_word_order_q3_tf_true
BASE_QUESTION_KEYS: positional_encoding_word_order_q3
QUESTION_TEXT: Positional encoding is necessary because Transformers process the entire input simultaneously and cannot otherwise determine word order.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: positional_encoding_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b853d45e-fe1e-4f04-8323-b6007e83b28d
OPTION_1: True
OPTION_2_ID: 14a4c91c-4b98-4923-992f-2a1ebfa4f891
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. Transformers process all tokens in parallel rather than sequentially, so positional encoding is required to supply each token with its position in the sentence; without it, word order would be invisible to the model.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Positional Encoding
CONCEPT: positional_encoding_purpose
QUESTION_ID: 470a37a6-dd9b-496f-a936-35e4b007af83
QUESTION_KEY: positional_encoding_word_order_q3_tf_false
BASE_QUESTION_KEYS: positional_encoding_word_order_q3
QUESTION_TEXT: Positional encoding is unnecessary because Transformers process tokens sequentially and naturally track word order.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: positional_encoding_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b22f6f17-698f-47ba-8526-839ce8de72a6
OPTION_1: True
OPTION_2_ID: cd6c0415-48c4-4f4e-83b0-4317d5f16bb2
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. Transformers process the entire input simultaneously, not sequentially, which means they cannot naturally track word order — positional encoding must be explicitly added to each embedding to supply that information.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Large Language Models
SUB_TOPIC: Pre-processing Steps
CONCEPT: Positional Encoding
QUESTION_ID: ee882aec-2521-4e4f-9291-3801e3d85afd
QUESTION_KEY: positional_encoding_word_order_q3_sb_two
BASE_QUESTION_KEYS: positional_encoding_word_order_q3
QUESTION_TEXT: Statement I: Positional encoding adds order information to each token embedding so the Transformer can distinguish word sequence.\n\nStatement II: Embeddings alone, before positional encoding is applied, do not carry information about where a token appears in the input sequence.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: positional_encoding_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9976421e-b667-43b0-a036-83aeb04b57c7
OPTION_1: Only Statement I is correct
OPTION_2_ID: 5510428c-664d-44dd-9aae-b36e46690cec
OPTION_2: Only Statement II is correct
OPTION_3_ID: ca02dd03-38b9-46e0-93ba-57952ec8d0c0
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: b6b9f90c-a7a8-4642-9615-d2ae0397079d
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct because both statements are independently verifiable. Statement I directly describes what positional encoding does — it adds order data to embeddings. Statement II is a separate, independently supported claim: embeddings capture token meaning but not sequence position, which is precisely why positional encoding must be added as a distinct step.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Positional Encoding
CONCEPT: positional_encoding_purpose
QUESTION_ID: 071e382f-a77f-4a63-b9cc-57fc142aad22
QUESTION_KEY: positional_encoding_word_order_q3_multi
BASE_QUESTION_KEYS: positional_encoding_word_order_q3
QUESTION_TEXT: Which of the following are true about positional encoding in Transformers? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: positional_encoding_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a5f7a5df-31e8-40ce-9da4-5ee87c99c74b
OPTION_1: Positional data is added to each token embedding to convey word order
OPTION_2_ID: 7d5a70a1-3a32-4651-a523-fc0081cba85e
OPTION_2: Without it, sentences with the same words in different orders look identical
OPTION_3_ID: f772d210-92f1-4413-9803-58c35af5d80a
OPTION_3: It enables the Transformer to process tokens one at a time sequentially
OPTION_4_ID: 5b124272-2bf6-43dd-a972-f2fd1daf6388
OPTION_4: It allows the model to distinguish "The dog chased the ball" from "The ball chased the dog"
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are correct. Positional encoding adds position data to each embedding, ensures same-word differently-ordered sentences are not treated as identical, and allows the model to differentiate sentences like the two examples given. OPTION_3 is incorrect because Transformers process the entire input simultaneously, not sequentially.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Positional Encoding
CONCEPT: positional_encoding_purpose
QUESTION_ID: 13081412-578c-4c5c-8868-398ed9d6b0cb
QUESTION_KEY: positional_encoding_word_order_q3_all
BASE_QUESTION_KEYS: positional_encoding_word_order_q3
QUESTION_TEXT: Which of the following correctly describe what happens when positional encoding is applied to token embeddings?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: positional_encoding_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f9fe9405-3457-463d-99cb-399001be7ab5
OPTION_1: Each embedding is updated with data about the token's position in the sentence
OPTION_2_ID: d00acf36-da0c-471c-8a3b-3aa48c6d0d71
OPTION_2: The Transformer can distinguish sentences that share the same words but differ in order
OPTION_3_ID: b405c23a-1e59-4e23-89a4-39f50752db6b
OPTION_3: Word sequence becomes visible to a model that otherwise processes all tokens in parallel
OPTION_4_ID: 7950c801-c647-4afd-bb58-917d275c9687
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. Positional encoding adds position data to every embedding, enables the model to tell apart same-word differently-ordered sentences, and makes word sequence available to a Transformer that processes all tokens simultaneously — all three descriptions are accurate.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Positional Encoding
CONCEPT: positional_encoding_purpose
QUESTION_ID: 8b12aaff-4004-43c7-bdf3-c278c6c50580
QUESTION_KEY: positional_encoding_word_order_q3_none
BASE_QUESTION_KEYS: positional_encoding_word_order_q3
QUESTION_TEXT: Which of the following correctly describes the role of positional encoding in a Transformer?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: positional_encoding_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 42312dc8-81a5-452b-b6d2-3e474a1a6a3f
OPTION_1: It converts tokens into embeddings by mapping each word to a numeric vector
OPTION_2_ID: 643fa67d-263a-49df-b220-53c499c59427
OPTION_2: It allows the Transformer to process tokens one at a time in sequential order
OPTION_3_ID: 5dea1e72-7c7b-4744-b396-81ee331ea74b
OPTION_3: It removes duplicate tokens so the model sees only unique words in the input
OPTION_4_ID: c7f52e04-d329-41cf-8cb7-44a6900b22e7
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct. Converting tokens to numeric vectors is the role of embeddings, not positional encoding. Transformers process tokens in parallel, not sequentially. Positional encoding does not remove duplicates — it adds position data to each embedding so the model can track word order.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Large Language Models
SUB_TOPIC: Pre-processing Steps
CONCEPT: Positional Encoding
QUESTION_ID: 8f5cfecd-7feb-4780-a3e6-cf06454fb2f2
QUESTION_KEY: positional_encoding_word_order_q3_match
BASE_QUESTION_KEYS: positional_encoding_word_order_q3
QUESTION_TEXT: A student is studying LLM pre-processing and wants to understand what problem each step solves. Match each pre-processing step in **List I** with the problem it solves in **List II**.\n\n| **List I** | **List II** |\n|---|---|\n| A. Tokenization | 1. The model cannot track where each token appears in the sequence |\n| B. Embedding | 2. Raw text cannot be processed as numbers by the model |\n| C. Positional Encoding | 3. The model has no manageable units to process from raw text |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: positional_encoding_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 32ba759e-da2a-403f-897d-ad920471be4d
OPTION_1: A → No manageable units from raw text, B → Raw text cannot be processed as numbers, C → Model cannot track token position in sequence
OPTION_2_ID: 439fcbbc-5ab1-4c5b-b2ff-bb833be6e9d1
OPTION_2: A → Raw text cannot be processed as numbers, B → No manageable units from raw text, C → Model cannot track token position in sequence
OPTION_3_ID: 67210189-eaf0-401a-9f6f-7bd43d00a590
OPTION_3: A → Model cannot track token position in sequence, B → No manageable units from raw text, C → Raw text cannot be processed as numbers
OPTION_4_ID: e17309af-1730-4b17-8c1f-6f8f6a0bddef
OPTION_4: A → No manageable units from raw text, B → Model cannot track token position in sequence, C → Raw text cannot be processed as numbers
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because Tokenization solves the problem of having no manageable units by splitting raw text into tokens, Embedding solves the problem of text not being numeric by converting tokens into meaning-bearing vectors, and Positional Encoding solves the problem of the model not knowing token order by adding sequence position data to each embedding.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: High-Level Transformer Architecture
SUB_TOPIC: Encoder and Decoder Roles
CONCEPT: transformer_encoder_decoder_roles
QUESTION_ID: fdc83724-a8da-45df-9ba0-7b999412cd78
QUESTION_KEY: encoder_decoder_distinct_roles_q4_v2
BASE_QUESTION_KEYS: encoder_decoder_distinct_roles_q4
QUESTION_TEXT: What is the primary responsibility of the decoder in a Transformer?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: transformer_encoder_decoder_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b0903e08-2be5-4de4-9f6d-fcb0f7372ff2
OPTION_1: Reading and processing contextual embeddings to understand input meaning
OPTION_2_ID: 2836bd20-fde4-4712-ac46-a139db1d181c
OPTION_2: Adding positional data to each token before passing it to the encoder
OPTION_3_ID: e3008590-8dac-4f6f-930a-4eba211e53c2
OPTION_3: Using the encoder's understanding to generate the next output token sequentially
OPTION_4_ID: aeb1ce5e-6398-4ab5-9864-216cd4617215
OPTION_4: Converting raw input text into numerical vectors called embeddings
CORRECT_OPTION: OPTION_3
EXPLANATION: The decoder uses the encoder's understanding to decide what token should be generated next, producing the output sequentially. OPTION_3 correctly captures this role.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: High-Level Transformer Architecture
SUB_TOPIC: Encoder and Decoder Roles
CONCEPT: transformer_encoder_decoder_roles
QUESTION_ID: 3e79cd03-2f07-475c-9db9-51b5e29f24ef
QUESTION_KEY: encoder_decoder_distinct_roles_q4_fill
BASE_QUESTION_KEYS: encoder_decoder_distinct_roles_q4
QUESTION_TEXT: In a Transformer, the encoder is responsible for reading and processing contextual embeddings, while the decoder uses that understanding to \_\_\_\_\_\_\_.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: transformer_encoder_decoder_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 68c0ca0c-7055-44b5-a4e5-2dbf26be2658
OPTION_1: generate the next output token sequentially
OPTION_2_ID: 72e0b082-3a63-4289-b83a-55fe284661f4
OPTION_2: apply positional encoding to the input embeddings
OPTION_3_ID: 3ac36390-734c-4f25-9369-5bee6d09b780
OPTION_3: convert input tokens into numerical vector representations
OPTION_4_ID: 6b9f4b79-8eac-4916-b22b-357984dceb77
OPTION_4: compress the input into a fixed-length summary vector
CORRECT_OPTION: OPTION_1
EXPLANATION: The decoder uses the encoder's understanding to decide what token should be generated next, producing output sequentially. OPTION_1 correctly completes the statement.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Large Language Models
SUB_TOPIC: Transformer Architecture
CONCEPT: Encoder and Decoder Roles
QUESTION_ID: c27b645b-b772-41e6-af14-ed1c698d6b6c
QUESTION_KEY: encoder_decoder_distinct_roles_q4_tf_true
BASE_QUESTION_KEYS: encoder_decoder_distinct_roles_q4
QUESTION_TEXT: A Transformer is given the sentence "Translate this text to French." The encoder processes the contextual embeddings of this sentence, while the decoder generates the French translation token by token. This division of labour means the encoder's output directly influences what the decoder produces.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: transformer_encoder_decoder_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 60b33b28-afc3-4e59-ab7d-d970c066cee5
OPTION_1: True
OPTION_2_ID: d70297b1-a2f5-48b7-958e-9f8ac07137e2
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The encoder reads and processes contextual embeddings to understand the meaning and intent of the input, and the decoder uses that understanding to generate output tokens sequentially — so the encoder's output directly shapes what the decoder produces.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Large Language Models
SUB_TOPIC: Transformer Architecture
CONCEPT: Encoder and Decoder Roles
QUESTION_ID: fc1900f4-22c8-45ca-8514-bb88dfe4624b
QUESTION_KEY: encoder_decoder_distinct_roles_q4_tf_false
BASE_QUESTION_KEYS: encoder_decoder_distinct_roles_q4
QUESTION_TEXT: In a Transformer, the decoder reads and processes the input's contextual embeddings to understand meaning and intent, then passes that understanding to the encoder to generate output tokens sequentially.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: transformer_encoder_decoder_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e0190de4-0b1e-4bc3-9d13-16ae10e2f773
OPTION_1: True
OPTION_2_ID: d6dd252b-4055-4b3e-a5f3-a84e2cd34868
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct because the roles described are reversed. It is the encoder that reads and processes contextual embeddings to understand meaning and intent, and the decoder that uses the encoder's understanding to generate output tokens sequentially — not the other way around.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Large Language Models
SUB_TOPIC: Transformer Architecture
CONCEPT: Encoder and Decoder Roles
QUESTION_ID: 7b6d2a25-5f73-41ff-b293-80e7e22cb20d
QUESTION_KEY: encoder_decoder_distinct_roles_q4_sb_two
BASE_QUESTION_KEYS: encoder_decoder_distinct_roles_q4
QUESTION_TEXT: Statement I: The encoder's role is to process contextual embeddings and build an understanding of the input's meaning and intent.\n\nStatement II: If the encoder were removed from a Transformer, the decoder would have no basis from which to generate meaningful output tokens.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: transformer_encoder_decoder_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f6b3f1fc-3fa5-4cc5-968a-922862a6f6a8
OPTION_1: Only Statement I is correct
OPTION_2_ID: d698d592-59a8-40be-a2f4-dbc047ac2f7b
OPTION_2: Only Statement II is correct
OPTION_3_ID: 1a9c4525-89a3-4626-a286-27b8f21fc01d
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: aa98c509-89b4-424d-bd26-c3eb45390c5a
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct. Statement I accurately describes the encoder's defined role of reading and processing contextual embeddings to understand meaning and intent. Statement II is an independently verifiable analytical inference: since the decoder uses the encoder's understanding to generate output, removing the encoder would eliminate the foundation the decoder relies on.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: High-Level Transformer Architecture
SUB_TOPIC: Encoder and Decoder Roles
CONCEPT: transformer_encoder_decoder_roles
QUESTION_ID: 755ea976-8498-46ae-a15f-9875594a549e
QUESTION_KEY: encoder_decoder_distinct_roles_q4_multi
BASE_QUESTION_KEYS: encoder_decoder_distinct_roles_q4
QUESTION_TEXT: Which of the following statements correctly describe the roles of the encoder and decoder in a Transformer? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: transformer_encoder_decoder_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f5f7dcb1-bf95-46fd-bc57-5afde8d8154d
OPTION_1: The encoder helps understand the meaning and intent behind the input
OPTION_2_ID: 689f8a63-2b33-4bf1-afd9-1bf93c7f69ed
OPTION_2: The decoder uses the encoder's understanding to generate output tokens
OPTION_3_ID: 8764b6e5-f12a-40a6-8640-c5f2b16f400c
OPTION_3: The encoder selects the most probable next token from the vocabulary
OPTION_4_ID: 5bb813a7-a0b6-491c-a089-7345d1c4beeb
OPTION_4: The decoder reads raw input text and converts it into embeddings
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: OPTION_1 is correct because the encoder reads and processes contextual embeddings to understand meaning and intent. OPTION_2 is correct because the decoder uses the encoder's understanding to decide what token to generate next, producing output sequentially. OPTION_3 and OPTION_4 describe incorrect roles.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Large Language Models
SUB_TOPIC: Transformer Architecture
CONCEPT: Encoder and Decoder Roles
QUESTION_ID: 82f45ce7-6f40-4522-a9c5-40b3c508cf96
QUESTION_KEY: encoder_decoder_distinct_roles_q4_all
BASE_QUESTION_KEYS: encoder_decoder_distinct_roles_q4
QUESTION_TEXT: Which of the following correctly describe the encoder's role in a Transformer?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: transformer_encoder_decoder_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 87f450fe-f2a3-4ea7-8ded-f73266575a5b
OPTION_1: It reads and processes contextual embeddings from the pre-processing stage
OPTION_2_ID: 847740d2-5b9b-46c4-9bff-5398fe611415
OPTION_2: It builds an understanding of the meaning and intent behind the input
OPTION_3_ID: 37c7a900-0d43-468b-9cf2-3c68c3fee21e
OPTION_3: It generates output tokens sequentially based on the input embeddings
OPTION_4_ID: 092391f0-803e-4f07-b828-0d623fe4a6e4
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. The encoder reads and processes contextual embeddings (OPTION_1), uses them to understand the meaning and intent of the input (OPTION_2), and — as part of the encoder-decoder flow — its understanding drives the sequential generation of output tokens (OPTION_3). All three statements accurately describe aspects of the encoder's role within the Transformer architecture.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: High-Level Transformer Architecture
SUB_TOPIC: Encoder and Decoder Roles
CONCEPT: transformer_encoder_decoder_roles
QUESTION_ID: 4e56eef3-40ed-4f47-8150-2cd889cee131
QUESTION_KEY: encoder_decoder_distinct_roles_q4_none
BASE_QUESTION_KEYS: encoder_decoder_distinct_roles_q4
QUESTION_TEXT: Which of the following correctly describes the decoder's role in a Transformer?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: transformer_encoder_decoder_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4e29ffa3-5ec0-41ac-97f4-a46532a60060
OPTION_1: It reads and processes contextual embeddings to understand input meaning
OPTION_2_ID: d995ef31-6abf-4b82-ab3e-0b50740c3ba5
OPTION_2: It applies positional encoding to raw tokens before passing them forward
OPTION_3_ID: 39f8bb8a-3d72-4904-a616-c4a969e8b6fd
OPTION_3: It converts input tokens into numerical vector representations
OPTION_4_ID: 7e95fdbb-755b-4034-b708-3748f6d62f22
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the options correctly describe the decoder's role. The decoder uses the encoder's understanding to generate the next output token sequentially. All three options describe functions of the encoder or pre-processing steps, not the decoder.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Large Language Models
SUB_TOPIC: Transformer Architecture
CONCEPT: Encoder and Decoder Roles
QUESTION_ID: abc7cb99-8cb3-4ffc-86a9-32d56017bc4f
QUESTION_KEY: encoder_decoder_distinct_roles_q4_match
BASE_QUESTION_KEYS: encoder_decoder_distinct_roles_q4
QUESTION_TEXT: Match each Transformer component in **List I** with its correct role in **List II**.\n\n| **List I** | **List II** |\n|---|---|\n| A. Encoder | 1. Generates output tokens sequentially using the encoder's understanding |\n| B. Decoder | 2. Reads and processes contextual embeddings to understand meaning and intent |\n| C. Encoder-Decoder flow | 3. Enables the Transformer to both understand and generate language effectively |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: transformer_encoder_decoder_roles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c8d3f079-00f5-453a-8db8-0c5f35c53fbe
OPTION_1: A → Reads and processes contextual embeddings, B → Generates output tokens sequentially, C → Enables understanding and generation of language
OPTION_2_ID: c252f8e0-f12c-4f7b-9744-a4ab713e17ca
OPTION_2: A → Generates output tokens sequentially, B → Reads and processes contextual embeddings, C → Enables understanding and generation of language
OPTION_3_ID: 2d44bc63-9ad8-4764-9558-3c40484abba0
OPTION_3: A → Reads and processes contextual embeddings, B → Enables understanding and generation of language, C → Generates output tokens sequentially
OPTION_4_ID: 2b24f27e-5716-40eb-99f9-182dde1ee43a
OPTION_4: A → Enables understanding and generation of language, B → Generates output tokens sequentially, C → Reads and processes contextual embeddings
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The encoder reads and processes contextual embeddings to understand meaning and intent, the decoder uses that understanding to generate output tokens sequentially, and the encoder-decoder flow together is what allows the Transformer to both understand and generate language effectively.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Large Language Models
SUB_TOPIC: Pre-processing Steps
CONCEPT: Pre-processing Pipeline
QUESTION_ID: e6a3628f-1ebb-443c-8f3a-95fa9d58074f
QUESTION_KEY: preprocessing_pipeline_order_purpose_q5_v2
BASE_QUESTION_KEYS: preprocessing_pipeline_order_purpose_q5
QUESTION_TEXT: A Transformer receives the sentence "The cat sat." and must convert it into a form it can process. At which stage does the model first gain awareness of the order in which words appear in the sentence?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: preprocessing_steps_overview
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ae90991f-f956-4bde-bc17-3ba18f05e9b5
OPTION_1: During Positional Encoding, when order data is added to each embedding
OPTION_2_ID: 023030b2-5984-4489-9935-4a5a8cc8db4c
OPTION_2: During Tokenization, when the sentence is split into individual tokens
OPTION_3_ID: 8213c1ec-f0ce-41fb-96ac-6ad19d689154
OPTION_3: During Embedding, when each token is converted into a numeric vector
OPTION_4_ID: e3b2d98a-f291-4e2c-a4ff-5c55df881757
OPTION_4: During Encoding, when the encoder reads the contextual embeddings
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because positional encoding is the step that explicitly adds order information to each embedding, giving the model its first awareness of word sequence. Tokenization splits text into units without encoding position, and embedding converts tokens to meaning-bearing vectors without capturing sequence order — making positional encoding the step where word order first becomes available to the model.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Pre-processing Pipeline Overview
CONCEPT: preprocessing_steps_overview
QUESTION_ID: ec20ebe9-0f8a-45f2-a8b7-d79e099df0a3
QUESTION_KEY: preprocessing_pipeline_order_purpose_q5_fill
BASE_QUESTION_KEYS: preprocessing_pipeline_order_purpose_q5
QUESTION_TEXT: After tokenization converts text into tokens, each token is mapped to a list of numbers called a \_\_\_\_\_\_\_, which captures the token's meaning in numeric form.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: preprocessing_steps_overview
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e138c1b5-6cfd-4a97-939c-2fd2cf993357
OPTION_1: embedding
OPTION_2_ID: a394a0d7-c450-46b6-9eca-dcdf8337c454
OPTION_2: positional encoding
OPTION_3_ID: fcc8ab47-a091-4ee6-9b2c-f8477d7e1c3c
OPTION_3: cipher vector
OPTION_4_ID: db016a71-7600-4733-87d0-4d0f80eb2189
OPTION_4: compressed string
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. An embedding is the numerical vector representation assigned to each token after tokenization; it captures the meaning of the token in numeric form and is not a random set of numbers.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Pre-processing Pipeline Overview
CONCEPT: preprocessing_steps_overview
QUESTION_ID: a2b7d584-033f-4b33-896e-67b1bf8c39d7
QUESTION_KEY: preprocessing_pipeline_order_purpose_q5_tf_true
BASE_QUESTION_KEYS: preprocessing_pipeline_order_purpose_q5
QUESTION_TEXT: Positional encoding is necessary because Transformers process the entire input simultaneously and would otherwise be unable to distinguish word order.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: preprocessing_steps_overview
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7765f0dc-92a8-497e-af67-cf09b35e1180
OPTION_1: True
OPTION_2_ID: 8ab1cdfc-5ecb-49c5-ac60-cca5a9d564c7
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. Transformers process all tokens in parallel, so without positional encoding they would treat sentences with the same words in different orders as identical; positional encoding adds order information to each embedding to prevent this.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Pre-processing Pipeline Overview
CONCEPT: preprocessing_steps_overview
QUESTION_ID: 4f4246e4-e16a-47b9-9c50-a5c00d361a61
QUESTION_KEY: preprocessing_pipeline_order_purpose_q5_tf_false
BASE_QUESTION_KEYS: preprocessing_pipeline_order_purpose_q5
QUESTION_TEXT: Embeddings are random numbers assigned to tokens solely to reduce memory usage during Transformer processing.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: preprocessing_steps_overview
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ecd641db-f6c1-481a-b200-e682d5f10962
OPTION_1: True
OPTION_2_ID: 24969309-b64a-49be-b8f4-209db3588e41
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. Embeddings are not random numbers and are not assigned for memory reduction; they are meaningful numeric vectors that capture the semantic relationships between tokens, placing similar words in comparable positions in a multi-dimensional space.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Pre-processing Steps for LLMs
SUB_TOPIC: Pre-processing Pipeline Overview
CONCEPT: preprocessing_steps_overview
QUESTION_ID: c210df63-0434-4ad0-969d-63649dc59141
QUESTION_KEY: preprocessing_pipeline_order_purpose_q5_sb_two
BASE_QUESTION_KEYS: preprocessing_pipeline_order_purpose_q5
QUESTION_TEXT: Statement I: A single word can be broken into multiple tokens during tokenization.\nStatement II: Positional encoding is added to each token before it is converted into an embedding.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: preprocessing_steps_overview
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9feba0ed-2055-4eb5-8596-1e8161899b7d
OPTION_1: Only Statement I
OPTION_2_ID: 13abaded-50de-421c-9fd7-72efad6a9583
OPTION_2: Only Statement II
OPTION_3_ID: 5898bb97-10af-41b8-a1d6-fa4353ceac95
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: d8a9890a-71f4-4b60-8249-7405711f5ffc
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I is true — the material explicitly states that a single word can sometimes be broken into multiple tokens (e.g., "Playing" → "Play" + "ing"). Statement II is false — positional encoding is added after embedding, not before it.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Large Language Models
SUB_TOPIC: Pre-processing Steps
CONCEPT: Tokenization
QUESTION_ID: cf124905-2e8b-48e3-abab-e97a0c48227c
QUESTION_KEY: preprocessing_pipeline_order_purpose_q5_multi
BASE_QUESTION_KEYS: preprocessing_pipeline_order_purpose_q5
QUESTION_TEXT: Which of the following are valid forms that a token can take during tokenization?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: preprocessing_steps_overview
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1db960d7-1c2e-4959-9c79-cd30c7d4ba83
OPTION_1: An entire word (e.g., "love" from "I love Tennis")
OPTION_2_ID: ca97cab5-c8bd-4b7b-848a-0da0324f1832
OPTION_2: A subword or part of a word (e.g., "Play" from "Playing")
OPTION_3_ID: 4f16aa83-b4ab-428f-987b-d02950fa8720
OPTION_3: A single character (e.g., "?" from "Playing?")
OPTION_4_ID: 39bc29e9-a954-4b3a-80bd-5da3b010bee3
OPTION_4: A numeric vector capturing the meaning of a full sentence
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are correct because tokenization produces units that can be entire words, parts of words (subwords), or single characters. OPTION_4 is incorrect because a numeric vector capturing sentence meaning describes an embedding, not a token — tokenization splits text into smaller units and does not produce numeric representations.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Large Language Models
SUB_TOPIC: Pre-processing Steps
CONCEPT: Embeddings
QUESTION_ID: bf8a5df2-bfa4-4c6d-95c5-c6bcfaca8337
QUESTION_KEY: preprocessing_pipeline_order_purpose_q5_all
BASE_QUESTION_KEYS: preprocessing_pipeline_order_purpose_q5
QUESTION_TEXT: A student claims: "Embeddings are just random numbers assigned to tokens so the model has something numeric to work with." Which of the following responses correctly challenge this claim?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: preprocessing_steps_overview
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1cbbaf8e-ea96-4a5f-acb2-fc8bc86a770a
OPTION_1: Embeddings are not random — they capture the meaning of each token in numeric form
OPTION_2_ID: c4732726-f233-4165-8b58-84a753cace02
OPTION_2: Embeddings place tokens in a multi-dimensional space where similar relationships point in the same direction
OPTION_3_ID: eb456419-a930-4553-851e-b2008c29cbf4
OPTION_3: The vector difference between related word pairs (e.g., "King"–"Queen") mirrors that of analogous pairs (e.g., "Man"–"Woman")
OPTION_4_ID: ce5910ce-c5a9-4ddc-815e-52119d1b6299
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. All three options correctly challenge the student's claim. Embeddings are not random — they encode token meaning (OPTION_1), they position tokens in a multi-dimensional space where relational direction is meaningful (OPTION_2), and the geometric relationships between word pairs like "King"–"Queen" and "Man"–"Woman" demonstrate that embedding values reflect semantic structure (OPTION_3).
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Large Language Models
SUB_TOPIC: Pre-processing Steps
CONCEPT: Positional Encoding
QUESTION_ID: ad7f1121-798c-4dc2-8e6e-90f1be15a3f5
QUESTION_KEY: preprocessing_pipeline_order_purpose_q5_none
BASE_QUESTION_KEYS: preprocessing_pipeline_order_purpose_q5
QUESTION_TEXT: Which of the following correctly describes the role of positional encoding in the pre-processing pipeline?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: preprocessing_steps_overview
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 289cfdba-73a0-4a17-a632-114aa33b1e5c
OPTION_1: Positional encoding converts each token into a numeric vector that captures its semantic meaning
OPTION_2_ID: 4f26ad5f-5a09-4c5b-9e7a-bac1b67c7ac0
OPTION_2: Positional encoding splits the input text into smaller units before embedding takes place
OPTION_3_ID: 18c45d60-ff99-4534-847a-d34425a31a6d
OPTION_3: Positional encoding selects which tokens are most important and discards the rest
OPTION_4_ID: e8bae579-a41c-4d70-9e57-6451616e9ca3
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. Positional encoding adds order information to existing embeddings so the Transformer can distinguish word sequence — none of the preceding options describe this. OPTION_1 describes embedding (not positional encoding), OPTION_2 describes tokenization, and OPTION_3 describes a filtering process that does not exist in the pre-processing pipeline.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Large Language Models
SUB_TOPIC: Pre-processing Steps
CONCEPT: Pre-processing Pipeline
QUESTION_ID: 22fff654-d34e-41eb-bd99-1fee3cc5d180
QUESTION_KEY: preprocessing_pipeline_order_purpose_q5_match
BASE_QUESTION_KEYS: preprocessing_pipeline_order_purpose_q5
QUESTION_TEXT: A Transformer processes the sentence "Dogs run fast." Consider what would break if each pre-processing step were skipped. Match each pre-processing step in **List I** with the consequence of removing it in **List II**.\n\n| **List I** | **List II** |\n|---|---|\n| A. Tokenization | 1. The model cannot distinguish "Dogs run fast" from "Fast run dogs" |\n| B. Embedding | 2. The model has no numeric representation to compute with |\n| C. Positional Encoding | 3. The model has no discrete units to convert into numbers |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: preprocessing_steps_overview
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 08ced391-a2bd-4650-b1e5-3ea6316e7c9c
OPTION_1: A → No discrete units to convert into numbers, B → No numeric representation to compute with, C → Cannot distinguish different word orders
OPTION_2_ID: 2f676bcc-1d49-4547-b717-ca4f921087e0
OPTION_2: A → No numeric representation to compute with, B → No discrete units to convert into numbers, C → Cannot distinguish different word orders
OPTION_3_ID: efa9acc8-0904-413d-9efd-346dd62e38ce
OPTION_3: A → Cannot distinguish different word orders, B → No discrete units to convert into numbers, C → No numeric representation to compute with
OPTION_4_ID: 5c54b5e5-b0db-4183-8d0a-d14d7e9d1411
OPTION_4: A → No discrete units to convert into numbers, B → Cannot distinguish different word orders, C → No numeric representation to compute with
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Without Tokenization, there are no discrete units to convert into numbers. Without Embedding, there is no numeric representation for the model to compute with. Without Positional Encoding, the model cannot distinguish sentences with the same words in different orders, such as "Dogs run fast" versus "Fast run dogs."
BLOOM_LEVEL: ANALYZE
-END-
