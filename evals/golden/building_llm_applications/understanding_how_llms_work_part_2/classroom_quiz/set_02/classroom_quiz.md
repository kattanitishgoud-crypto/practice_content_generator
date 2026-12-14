TOPIC: Transformer Architecture
SUB_TOPIC: Masked Multi-Head Attention
CONCEPT: masked_attention_prevents_lookahead
QUESTION_ID: 9ad84169-71e0-43d9-b806-a5778e7022b1
QUESTION_KEY: masked_attention_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why does the decoder's self-attention layer use masking during training?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: masked_attention_prevents_lookahead
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b541199c-28a8-49fa-a224-938f344fc4a8
OPTION_1: To prevent the decoder from attending to encoder output before processing all input tokens
OPTION_2_ID: c7bd7649-9fbf-45f0-916b-0eced3fe4528
OPTION_2: To restrict the decoder to attending only to previously generated tokens, blocking access to future target tokens
OPTION_3_ID: fefd4d15-3179-416e-9708-05d6d9ceb20a
OPTION_3: To reduce the number of attention heads so that training is computationally efficient
OPTION_4_ID: a390548b-f730-4c4f-9713-2f782ad67878
OPTION_4: To normalize attention scores so that no single token dominates the contextual embedding
CORRECT_OPTION: OPTION_2
EXPLANATION: Masking prevents the decoder from "looking ahead" at future tokens in the target sequence, ensuring it can only attend to tokens that have already been generated.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Multi-Head Attention (Cross-Attention)
CONCEPT: cross_attention_encoder_output
QUESTION_ID: 66640586-4cc9-4ff8-860f-21ee9782f72a
QUESTION_KEY: cross_attention_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What does the decoder's Cross-Attention mechanism use as its source of information when generating each token?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: cross_attention_encoder_output
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6b807518-16e4-470d-858b-af3af5376364
OPTION_1: The raw input token embeddings before positional encoding is applied
OPTION_2_ID: 8e4ef61a-b7f8-447f-9979-2025c3be18e3
OPTION_2: The decoder's own previously generated output embeddings
OPTION_3_ID: 30b5e947-36ec-43c4-a8b8-c6e1a43cf4f0
OPTION_3: The contextual embeddings produced by the encoder's output
OPTION_4_ID: eef187ec-eb40-4aef-87a9-6ead45f2c019
OPTION_4: The normalized activations from the decoder's Feed-Forward Network
CORRECT_OPTION: OPTION_3
EXPLANATION: Cross-Attention allows the decoder to focus on relevant parts of the encoder's output — the contextual embeddings — asking what is most important from the input for each token it generates.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: How LLMs Work
SUB_TOPIC: LLM Generation Flow
CONCEPT: llm_generation_flow_steps
QUESTION_ID: 5d1ca762-2ae2-42f7-b904-49680c270c0d
QUESTION_KEY: llm_flow_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: At which step in the LLM generation flow are the decoder's output embeddings converted into actual words?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: llm_generation_flow_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4909e644-5e85-4e5a-afdc-81b7220afe5c
OPTION_1: During Input Processing, when positional encodings are added to token embeddings
OPTION_2_ID: 04a384f0-0490-4b20-a09c-c271344e4716
OPTION_2: During Encoder Context Capture, when Multi-Head Attention builds contextual representations
OPTION_3_ID: 09ca10e1-5115-4e7c-8df0-3bc992f44a80
OPTION_3: During Decoder Output Generation, when Cross-Attention interacts with encoder output
OPTION_4_ID: 29dcbd5d-2fe7-4341-84b6-56077b92ee5b
OPTION_4: During the final conversion step, when Linear and Softmax layers predict the most probable next token
CORRECT_OPTION: OPTION_4
EXPLANATION: The Linear and Softmax layers form the final step, converting the decoder's output embeddings into actual words by predicting the most probable next token until the response is complete.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Future Trends in LLMs
SUB_TOPIC: Emerging Capabilities and Concerns
CONCEPT: future_trends_in_llms
QUESTION_ID: 25861910-2abf-4d50-811b-e18cf89578ba
QUESTION_KEY: future_trends_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which pairing correctly matches a future LLM trend with its description?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: future_trends_in_llms
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 65372f48-b1e6-44f1-bf73-c3a3e7b06308
OPTION_1: Larger Contexts — developing better safeguards against biases and hallucinations
OPTION_2_ID: 386fcb35-c9d6-4870-86ac-cbf2e82d5102
OPTION_2: Enhanced Reasoning — seamless integration of text, images, audio, and video
OPTION_3_ID: 424c7069-2e08-4868-b0b0-0b105533b50b
OPTION_3: Multimodality — expansion to multi-million token windows for processing entire books and datasets
OPTION_4_ID: 8d0f5bc8-ba0b-4bf4-9d9a-00ff325fa275
OPTION_4: Ethics — ongoing focus on developing better safeguards against biases, hallucinations, and other ethical concerns
CORRECT_OPTION: OPTION_4
EXPLANATION: Ethics as a future trend is specifically described as the ongoing focus on developing better safeguards against biases, hallucinations, and other ethical concerns — the other options each swap descriptions between trends.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Masked Multi-Head Attention
CONCEPT: masked_attention_prevents_lookahead
QUESTION_ID: 78e1ef75-4754-48ef-9be9-1b867d3171bb
QUESTION_KEY: masked_attention_001_v2
BASE_QUESTION_KEYS: masked_attention_001
QUESTION_TEXT: What does masking in the decoder's self-attention layer specifically block during training?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: masked_attention_prevents_lookahead
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 97750a75-c4d4-4ac7-bf03-5cb38d39968c
OPTION_1: Access to future tokens in the target sequence not yet generated
OPTION_2_ID: 28019831-8894-47f7-ad62-1a77e2a32b82
OPTION_2: Access to the encoder's contextual embeddings during generation
OPTION_3_ID: fd4bdb4c-e31f-4a6a-a7a8-9b79c84a4c18
OPTION_3: Attention to any token that appears more than once in the input
OPTION_4_ID: d8675619-47b6-4419-b4ee-e9109ee6d6ae
OPTION_4: Attention to positional encodings added during input processing
CORRECT_OPTION: OPTION_1
EXPLANATION: Masking blocks the decoder from attending to future tokens in the target sequence that have not yet been generated, ensuring it only processes previously generated tokens during training.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Decoder
CONCEPT: Masked Multi-Head Attention
QUESTION_ID: b49aa574-fe7f-4c9c-80a7-affec6172bf6
QUESTION_KEY: masked_attention_001_fill
BASE_QUESTION_KEYS: masked_attention_001
QUESTION_TEXT: During training, the decoder's masked self-attention layer ensures it can only attend to tokens that have \_\_\_\_\_\_\_, preventing it from looking ahead at future target tokens.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: masked_attention_prevents_lookahead
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b4deae24-7b6c-4ff5-9aa9-a40e88779777
OPTION_1: Already been generated
OPTION_2_ID: 40bf3f20-37c1-48da-9075-327542615500
OPTION_2: Been processed by the encoder's cross-attention layer
OPTION_3_ID: 8d0eeb7c-c987-4778-9757-c2b43b2e31dd
OPTION_3: Passed through the encoder's feed-forward network
OPTION_4_ID: c86eeea9-4766-426e-a287-0ad20b2fbb05
OPTION_4: Received positional encodings from the encoder output
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Masking restricts the decoder's self-attention to only previously generated tokens, blocking any access to future tokens in the target sequence during training.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Masked Multi-Head Attention
CONCEPT: masked_attention_prevents_lookahead
QUESTION_ID: 0902d94f-5d9e-4620-a0f2-e76c0899e6a1
QUESTION_KEY: masked_attention_001_tf_true
BASE_QUESTION_KEYS: masked_attention_001
QUESTION_TEXT: The decoder's masked self-attention prevents it from attending to future tokens in the target sequence during training.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: masked_attention_prevents_lookahead
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ca2423b9-73ae-47a6-93c5-8c2e7d0c6571
OPTION_1: True
OPTION_2_ID: 1c345121-daae-49fd-8fb1-c126c18dede8
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is True. Masking in the decoder's self-attention layer specifically prevents the decoder from "looking ahead" at future tokens, restricting attention to only previously generated tokens during training.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Masked Multi-Head Attention
CONCEPT: masked_attention_prevents_lookahead
QUESTION_ID: d0bd3cf1-36e2-497d-a8ac-f4b31de343a2
QUESTION_KEY: masked_attention_001_tf_false
BASE_QUESTION_KEYS: masked_attention_001
QUESTION_TEXT: The decoder's masked self-attention allows it to attend to all tokens in the target sequence, including future tokens, during training.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: masked_attention_prevents_lookahead
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f90bbed8-1eee-4ea5-a4f7-6023e9ce171d
OPTION_1: True
OPTION_2_ID: 75741842-71a2-4cac-9a99-dab4b90b4905
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is False. Masking explicitly prevents the decoder from attending to future tokens in the target sequence; it can only attend to tokens that have already been generated.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Decoder
CONCEPT: Masked Multi-Head Attention
QUESTION_ID: 8a492280-83e1-4f1f-bac0-723c1387d0da
QUESTION_KEY: masked_attention_001_sb_two
BASE_QUESTION_KEYS: masked_attention_001
QUESTION_TEXT: Statement I: The decoder's masked self-attention is a distinct sub-layer that does not appear in the encoder architecture.\n\nStatement II: Masking in the decoder's self-attention prevents the model from looking ahead at future target tokens during training.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: masked_attention_prevents_lookahead
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d45c7c6a-d57f-4696-81c7-a95c5bb8fd6b
OPTION_1: Only Statement I is correct
OPTION_2_ID: e623780b-7806-4eeb-af4a-0cff1aefd1ab
OPTION_2: Only Statement II is correct
OPTION_3_ID: 655e3d75-502e-4be3-b4d0-3f2c648f6c25
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: 36847f83-1b1a-4502-8269-4f878eb83d54
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct. Statement I is accurate because masking is a feature unique to the decoder's self-attention — the encoder uses unmasked Multi-Head Attention. Statement II is accurate because masking specifically prevents the decoder from attending to future tokens in the target sequence during training. These are independent claims: one addresses structural placement, the other addresses functional purpose.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Decoder
CONCEPT: Masked Multi-Head Attention
QUESTION_ID: 632ed399-b48f-4b16-a0d8-b201d0088e85
QUESTION_KEY: masked_attention_001_multi
BASE_QUESTION_KEYS: masked_attention_001
QUESTION_TEXT: Which of the following statements correctly describe the decoder's masked self-attention layer? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: masked_attention_prevents_lookahead
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e3be002c-935b-44c2-ae16-864c9e4f1ad8
OPTION_1: It prevents the decoder from attending to future tokens in the target sequence
OPTION_2_ID: 22a9ece9-6220-44ea-9097-77262a9ee545
OPTION_2: It is a sub-layer that appears in the decoder but not in the encoder
OPTION_3_ID: b7b15d27-c89a-4646-974d-4b161822c8af
OPTION_3: It allows the decoder to attend to all encoder output tokens simultaneously
OPTION_4_ID: 7d195624-38cf-4cd4-affd-990fed1bd748
OPTION_4: It enables the decoder to process the entire target sequence without restriction
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: OPTION_1 is correct because masking blocks the decoder's self-attention from accessing future target tokens during training. OPTION_2 is correct because masked self-attention is a decoder-specific sub-layer — the encoder uses unmasked Multi-Head Attention. These are independently verifiable claims about function and structure respectively. OPTION_3 and OPTION_4 describe behaviors that masking explicitly prevents.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Decoder
CONCEPT: Masked Multi-Head Attention
QUESTION_ID: 76a50660-8e43-439b-bf0b-3264973c51d0
QUESTION_KEY: masked_attention_001_all
BASE_QUESTION_KEYS: masked_attention_001
QUESTION_TEXT: Which of the following accurately describe the decoder's masked self-attention mechanism?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: masked_attention_prevents_lookahead
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: af83d867-2cfb-443c-995d-c2d1dd89f5c4
OPTION_1: It blocks the decoder from looking ahead at future target tokens during training
OPTION_2_ID: 69555326-e6b4-46e9-9b36-30e179cd4351
OPTION_2: It is a sub-layer unique to the decoder, absent from the encoder
OPTION_3_ID: 87953dc8-1151-4e48-abf4-7e980b23dd7c
OPTION_3: It is the first sub-layer processed within each decoder layer
OPTION_4_ID: 2e8c46aa-fbde-4b7d-b029-d87e00dae268
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three options are independently correct. OPTION_1 is correct because masking prevents look-ahead at future target tokens. OPTION_2 is correct because the encoder uses unmasked Multi-Head Attention, making masked self-attention decoder-specific. OPTION_3 is correct because the decoder lists Masked Multi-Head Attention as its first sub-layer. Each option addresses a distinct aspect — purpose, structural placement, and layer order — making all three independently verifiable.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Masked Multi-Head Attention
CONCEPT: masked_attention_prevents_lookahead
QUESTION_ID: d0254911-e7c2-4ad2-8b8c-a0bf172d1c63
QUESTION_KEY: masked_attention_001_none
BASE_QUESTION_KEYS: masked_attention_001
QUESTION_TEXT: Which of the following correctly describes the purpose of masking in the decoder's self-attention layer?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: masked_attention_prevents_lookahead
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ed054d83-d2ca-46f9-bc2f-550d40a37d3c
OPTION_1: It allows the decoder to attend to all future target tokens simultaneously
OPTION_2_ID: 8057a735-789c-433a-b84c-28776e50ad44
OPTION_2: It reduces the number of attention heads to improve computational efficiency
OPTION_3_ID: 3c59a25a-cc0a-416f-b3c3-9891917d6771
OPTION_3: It normalizes attention scores to prevent any single token from dominating
OPTION_4_ID: 220e20fb-da07-4aeb-aed7-fcf22fa7250e
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct. Masking does not allow attention to future tokens, does not reduce attention heads, and does not normalize scores. Its actual purpose is to prevent the decoder from looking ahead at future target tokens during training.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Decoder
CONCEPT: Decoder Sub-layers
QUESTION_ID: f55b2808-a0e7-473e-8185-2f823cf5d666
QUESTION_KEY: masked_attention_001_match
BASE_QUESTION_KEYS: masked_attention_001
QUESTION_TEXT: Match each decoder sub-layer in Column A with its correct description in Column B.\n\n**Column A**\nA. Masked Multi-Head Attention\nB. Multi-Head Attention (Cross-Attention)\nC. Feed-Forward Network\n\n**Column B**\nP. Transforms and enriches features; functions similarly to its encoder counterpart\nQ. Focuses on relevant parts of the encoder's output for each generated token\nR. Restricts the decoder to attending only to previously generated tokens
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: masked_attention_prevents_lookahead
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 34ced0b9-936b-48a6-81a2-b07f368ddb84
OPTION_1: A-R, B-Q, C-P
OPTION_2_ID: d85e3e21-1afc-43e6-9554-f6d404e0f6d5
OPTION_2: A-Q, B-R, C-P
OPTION_3_ID: 158c9714-7c1f-4fa9-9491-b857e0ebd850
OPTION_3: A-R, B-P, C-Q
OPTION_4_ID: 96e8a009-d560-4048-ac06-1f7825f9a5f1
OPTION_4: A-P, B-Q, C-R
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Masked Multi-Head Attention (A) maps to R because it restricts attention to previously generated tokens. Cross-Attention (B) maps to Q because it focuses on relevant parts of the encoder's output for each generated token. The Feed-Forward Network (C) maps to P because it transforms and enriches features similarly to its encoder counterpart.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Multi-Head Attention (Cross-Attention)
CONCEPT: cross_attention_encoder_output
QUESTION_ID: 0b684de8-239f-4e4a-924e-683de8a2b936
QUESTION_KEY: cross_attention_001_v2
BASE_QUESTION_KEYS: cross_attention_001
QUESTION_TEXT: What question does the decoder's Cross-Attention mechanism effectively ask when generating each token?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: cross_attention_encoder_output
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 04f6e2c3-a317-4da1-b7c5-b66ed59f4107
OPTION_1: What is the most probable next token in the target vocabulary?
OPTION_2_ID: 24654c25-371e-4e65-9c90-7169f298980b
OPTION_2: What is most important from the input right now?
OPTION_3_ID: 2e0824c8-3eb3-4763-93ea-53c286df44ec
OPTION_3: Which previously generated token should be masked from attention?
OPTION_4_ID: ef82c730-2036-4cb6-aa88-eeccb8bd2aad
OPTION_4: What normalization should be applied to the encoder's activations?
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct. Cross-Attention asks "What's most important from the input right now?" — it queries the encoder's output to determine which parts of the input are most relevant for generating the current token.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Decoder
CONCEPT: Cross-Attention
QUESTION_ID: 365dfa35-03d1-42b3-a41e-e9365cebb9e3
QUESTION_KEY: cross_attention_001_fill
BASE_QUESTION_KEYS: cross_attention_001
QUESTION_TEXT: The decoder's Cross-Attention mechanism focuses on relevant parts of the \_\_\_\_\_\_\_ when generating each output token.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: cross_attention_encoder_output
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0abbd1dd-644b-43b4-b12b-4f4d68efd35e
OPTION_1: Encoder's contextual output embeddings
OPTION_2_ID: 608eb415-8f09-4529-b65f-0f2467c4dc19
OPTION_2: Raw input tokens before positional encoding
OPTION_3_ID: 0d0d1dfa-ee46-4a7a-ada7-346f43a30e30
OPTION_3: Decoder's own masked self-attention output
OPTION_4_ID: 9b23d2ac-195b-493c-be6c-0d41276695b0
OPTION_4: Softmax probability distribution layer
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Cross-Attention allows the decoder to focus on relevant parts of the encoder's output — the contextual embeddings — drawing fresh information from the encoder for each token it generates.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Multi-Head Attention (Cross-Attention)
CONCEPT: cross_attention_encoder_output
QUESTION_ID: 22c8c750-1f67-41ec-8f21-0817b3afe02f
QUESTION_KEY: cross_attention_001_tf_true
BASE_QUESTION_KEYS: cross_attention_001
QUESTION_TEXT: The decoder's Cross-Attention mechanism queries the encoder's output to determine which parts of the input are most relevant for each token it generates.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: cross_attention_encoder_output
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d1142744-2175-4a5d-8710-235d8aabcb09
OPTION_1: True
OPTION_2_ID: d49095ae-2560-4c1c-ab68-702944c31e25
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. Cross-Attention allows the decoder to focus on relevant parts of the encoder's output, asking "What's most important from the input right now?" and getting fresh answers from the encoder for each token generated.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Multi-Head Attention (Cross-Attention)
CONCEPT: cross_attention_encoder_output
QUESTION_ID: 0e7296e2-03a0-455e-858d-c33d11241f3b
QUESTION_KEY: cross_attention_001_tf_false
BASE_QUESTION_KEYS: cross_attention_001
QUESTION_TEXT: The decoder's Cross-Attention mechanism draws its source information from the decoder's own previously generated output embeddings rather than from the encoder.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: cross_attention_encoder_output
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 01d9079d-387a-46e0-a9dc-ea6a40436d4f
OPTION_1: True
OPTION_2_ID: 40135ece-8e08-427c-9981-f3309b211cf7
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. Cross-Attention does not use the decoder's own previously generated embeddings as its source; it focuses on the encoder's output (contextual embeddings) to determine what is most important from the input for each token generated.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Multi-Head Attention (Cross-Attention)
CONCEPT: cross_attention_encoder_output
QUESTION_ID: 25718cb2-3454-4cfa-9c2b-259f440d23e8
QUESTION_KEY: cross_attention_001_sb_two
BASE_QUESTION_KEYS: cross_attention_001
QUESTION_TEXT: Statement I: The decoder's Cross-Attention mechanism uses the encoder's output (contextual embeddings) as its source of information.\n\nStatement II: Cross-Attention provides the same fixed encoder output once and reuses it for every token the decoder generates, without querying it afresh.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: cross_attention_encoder_output
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e79c31d5-7101-4b37-99f9-7a0a30e358d5
OPTION_1: Only Statement I is correct
OPTION_2_ID: c29f56e8-b858-4d8c-89c0-c27a64d902f4
OPTION_2: Only Statement II is correct
OPTION_3_ID: 5528a46b-a876-406e-9b6e-4ae85f19e0b6
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: be866b5a-9636-416e-b3db-8d35aa7a5f4d
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I is true — Cross-Attention focuses on the encoder's output (contextual embeddings). Statement II is false — Cross-Attention gets fresh answers from the encoder for each token it generates, not a single fixed reuse.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Multi-Head Attention (Cross-Attention)
CONCEPT: cross_attention_encoder_output
QUESTION_ID: 8c537202-9611-4dca-82d6-4d9983e99e39
QUESTION_KEY: cross_attention_001_multi
BASE_QUESTION_KEYS: cross_attention_001
QUESTION_TEXT: Which of the following statements about the decoder's Cross-Attention mechanism are correct? (Select all that apply.)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: cross_attention_encoder_output
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6975f4e1-3946-4633-9e44-0853410f3e4c
OPTION_1: It uses the encoder's output (contextual embeddings) as its information source
OPTION_2_ID: 2ed84f80-faf8-4b27-9908-9a7034e3116f
OPTION_2: It queries the encoder afresh for each token the decoder generates
OPTION_3_ID: 7c60d8ff-d111-4141-a4f5-7d4dc6a0f7ad
OPTION_3: It attends only to the decoder's own previously generated tokens
OPTION_4_ID: c1beed14-c4c5-4c95-926a-bee8eb1622c7
OPTION_4: It replaces the need for any self-attention layer within the decoder
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: OPTION_1 and OPTION_2 are correct. Cross-Attention focuses on the encoder's output (contextual embeddings) and gets fresh answers from the encoder for each token generated. OPTION_3 describes Masked Self-Attention, not Cross-Attention. OPTION_4 is false — both sub-layers coexist in the decoder.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Multi-Head Attention (Cross-Attention)
CONCEPT: cross_attention_encoder_output
QUESTION_ID: 283e41ec-fd7e-4b05-9793-1eb135bf0f6c
QUESTION_KEY: cross_attention_001_all
BASE_QUESTION_KEYS: cross_attention_001
QUESTION_TEXT: Which of the following accurately describe the decoder's Cross-Attention mechanism?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: cross_attention_encoder_output
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6e085887-b64a-4a31-8230-acbdd86cbec4
OPTION_1: It focuses on relevant parts of the encoder's output (contextual embeddings)
OPTION_2_ID: c33f0ce7-f276-4d17-bcb2-e6d2271be899
OPTION_2: It asks what is most important from the input for each token generated
OPTION_3_ID: f90f93c9-8093-4a19-8a17-e9c3af1f1cb4
OPTION_3: It gets fresh answers from the encoder for every token the decoder produces
OPTION_4_ID: 7999050a-4ef3-4680-8f57-2b3e221900e5
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. Cross-Attention focuses on the encoder's contextual embeddings, asks "What's most important from the input right now?", and queries the encoder afresh for each token the decoder generates — all three statements are accurate.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Multi-Head Attention (Cross-Attention)
CONCEPT: cross_attention_encoder_output
QUESTION_ID: 628231ca-4ed1-4d63-af22-6f11109829d5
QUESTION_KEY: cross_attention_001_none
BASE_QUESTION_KEYS: cross_attention_001
QUESTION_TEXT: Which of the following correctly describes the source of information used by the decoder's Cross-Attention mechanism?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: cross_attention_encoder_output
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 17b0d80a-e3fc-463d-ae8a-86a21259780f
OPTION_1: It attends to raw token embeddings before positional encoding is applied
OPTION_2_ID: 8dc65cfc-13d3-41ad-a7f1-4e837100514c
OPTION_2: It draws from the decoder's Masked Self-Attention output as its primary source
OPTION_3_ID: 75da0dbb-2d8b-4a93-ace6-e4cc5d75c946
OPTION_3: It uses the final Softmax probability distribution produced by the output layer
OPTION_4_ID: b2fa3ad5-d60e-422a-8b36-574d2822cfeb
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct. Cross-Attention uses the encoder's output (contextual embeddings) as its source — not raw embeddings before positional encoding, not the decoder's self-attention output, and not the Softmax distribution.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Decoder
CONCEPT: Decoder Sub-layers
QUESTION_ID: 258ece52-a9be-450b-b545-dba6391186e9
QUESTION_KEY: cross_attention_001_match
BASE_QUESTION_KEYS: cross_attention_001
QUESTION_TEXT: Match each decoder sub-layer in Column A with its primary information source or defining characteristic in Column B.\n\n**Column A**\nA. Masked Multi-Head Attention\nB. Cross-Attention\nC. Feed-Forward Network\n\n**Column B**\nP. Transforms and enriches features independently of attention mechanisms\nQ. Attends only to previously generated tokens in the target sequence\nR. Focuses on the encoder's output to inform each generated token
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: cross_attention_encoder_output
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2bc14153-493a-4339-84fb-2aec4d9dc971
OPTION_1: A-Q, B-R, C-P
OPTION_2_ID: afd5c506-d23c-4be7-a09a-ca91683e4ad0
OPTION_2: A-R, B-Q, C-P
OPTION_3_ID: c23cd90c-c417-449a-8e05-5f5a1f12b3e4
OPTION_3: A-Q, B-P, C-R
OPTION_4_ID: 65b47828-a60b-4663-960f-2ce7766fb609
OPTION_4: A-P, B-R, C-Q
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Masked Multi-Head Attention (A) maps to Q because it attends only to previously generated tokens. Cross-Attention (B) maps to R because it focuses on the encoder's output to inform each generated token. The Feed-Forward Network (C) maps to P because it transforms and enriches features independently of attention mechanisms.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: How LLMs Work
SUB_TOPIC: LLM Generation Flow
CONCEPT: llm_generation_flow_steps
QUESTION_ID: 61c8ceaa-8972-4e14-a15f-fd163edc3a9a
QUESTION_KEY: llm_flow_001_v2
BASE_QUESTION_KEYS: llm_flow_001
QUESTION_TEXT: Which two layers work together in the final step of the LLM generation flow to predict the most probable next token?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: llm_generation_flow_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d4834336-d795-4fe9-a1b3-5fed0747f74e
OPTION_1: Masked Multi-Head Attention and Cross-Attention layers
OPTION_2_ID: e16c97a2-869c-44b4-affd-b9672c4d88d9
OPTION_2: Linear and Softmax layers
OPTION_3_ID: ae276ef6-5713-494d-8eb6-16e4ba9e8310
OPTION_3: Add & Norm and Feed-Forward Network layers
OPTION_4_ID: 77ac6dc9-c4a6-42da-8b4b-8828a0bf4b0c
OPTION_4: Positional Encoding and Embedding layers
CORRECT_OPTION: OPTION_2
EXPLANATION: The Linear and Softmax layers form the final conversion step, transforming the decoder's output embeddings into actual words by predicting the most probable next token until the response is complete.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: How LLMs Work
SUB_TOPIC: LLM Generation Flow
CONCEPT: LLM Output Conversion
QUESTION_ID: 84155ad6-da65-4832-b438-e449955c8829
QUESTION_KEY: llm_flow_001_fill
BASE_QUESTION_KEYS: llm_flow_001
QUESTION_TEXT: In the LLM generation flow, the \_\_\_\_\_\_\_ layers convert the decoder's output embeddings into actual words by predicting the most probable next token.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: llm_generation_flow_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1b353b56-5877-45ff-a494-eece12f57d15
OPTION_1: Linear and Softmax
OPTION_2_ID: ccf669a8-9347-4ea0-ad6e-b604b6fcad9b
OPTION_2: Add & Norm and Feed-Forward Network
OPTION_3_ID: daf11e61-0dcf-4589-a674-43b9c92f1d98
OPTION_3: Masked Multi-Head Attention and Cross-Attention
OPTION_4_ID: c6889608-afaf-4e2b-a780-fcb5afb735ba
OPTION_4: Positional Encoding and Token Embedding
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The Linear and Softmax layers form the final conversion step, transforming the decoder's output embeddings into a probability distribution over the vocabulary and selecting the most probable next token.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: How LLMs Work
SUB_TOPIC: LLM Generation Flow
CONCEPT: llm_generation_flow_steps
QUESTION_ID: e69048b7-bae3-4b4c-b003-f12a49ce77c9
QUESTION_KEY: llm_flow_001_tf_true
BASE_QUESTION_KEYS: llm_flow_001
QUESTION_TEXT: The decoder generates output tokens sequentially, one token at a time, until the response is complete.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: llm_generation_flow_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 49696644-6896-4657-aba8-f9fd93cb2f53
OPTION_1: True
OPTION_2_ID: 4192f4ca-1d53-4408-ab73-2040bab0fc28
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true. The decoder generates the output sequence one token at a time, with the Linear and Softmax layers predicting the most probable next token repeatedly until the response is complete.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: How LLMs Work
SUB_TOPIC: LLM Generation Flow
CONCEPT: llm_generation_flow_steps
QUESTION_ID: b43816cb-6b93-48b4-92a9-4c2926c034d3
QUESTION_KEY: llm_flow_001_tf_false
BASE_QUESTION_KEYS: llm_flow_001
QUESTION_TEXT: In the LLM generation flow, positional encodings are added to token embeddings during the Decoder Output Generation step.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: llm_generation_flow_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5f5238bf-88c0-42b4-bb72-b8982b80e5d6
OPTION_1: True
OPTION_2_ID: 1209541d-1b0b-41ec-9cef-1a46bf7b66e8
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. Positional encodings are added during the Input Processing step, not during Decoder Output Generation. The decoder step involves Masked Multi-Head Attention, Cross-Attention, Add & Norm, and FFNs.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: How LLMs Work
SUB_TOPIC: LLM Generation Flow
CONCEPT: llm_generation_flow_steps
QUESTION_ID: b68ccf49-7436-4a8f-ac41-2b6afcc47380
QUESTION_KEY: llm_flow_001_sb_two
BASE_QUESTION_KEYS: llm_flow_001
QUESTION_TEXT: Statement I: During the Encoder Context Capture step, Multi-Head Attention, Add & Norm, and FFNs build a rich contextual understanding of the input.\n\nStatement II: During the Decoder Output Generation step, Cross-Attention allows the decoder to interact with the encoder's output.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: llm_generation_flow_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6546c2fb-2b09-4a38-a2e5-39a716af6a18
OPTION_1: Only Statement I
OPTION_2_ID: 5dd1fe9c-a37f-4d99-87eb-e46ba85f5408
OPTION_2: Only Statement II
OPTION_3_ID: d6163855-d318-40a1-adee-8a412d151c1d
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: eb0a726c-07f7-410a-afa4-f28e501b935d
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct. The encoder uses Multi-Head Attention, Add & Norm, and FFNs to build contextual understanding, and the decoder uses Cross-Attention to interact with the encoder's output during generation.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: How LLMs Work
SUB_TOPIC: LLM Generation Flow
CONCEPT: LLM Generation Steps
QUESTION_ID: ea4b2eeb-391c-4797-91a3-84271c87f9c3
QUESTION_KEY: llm_flow_001_multi
BASE_QUESTION_KEYS: llm_flow_001
QUESTION_TEXT: Which of the following correctly describe distinct steps in the LLM generation flow? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: llm_generation_flow_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f6d53674-515d-4148-ae9f-9c49cd3adae6
OPTION_1: Input Processing tokenizes text, creates embeddings, and adds positional encodings
OPTION_2_ID: a79f30db-69a0-48d5-b1e8-8778a4412351
OPTION_2: Encoder Context Capture uses Multi-Head Attention and FFNs to build contextual understanding
OPTION_3_ID: 222f4912-dde0-4385-afa5-efb14de759b8
OPTION_3: Decoder Output Generation uses Cross-Attention to interact with the encoder's output
OPTION_4_ID: 49c2b830-ef96-4013-b0be-b64ec7d17e27
OPTION_4: Final Conversion uses Linear and Softmax layers to predict the most probable next token
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3, OPTION_4
EXPLANATION: All four options are correct. Each describes a distinct, named step in the LLM generation flow: Input Processing prepares the input numerically; Encoder Context Capture builds contextual understanding; Decoder Output Generation produces output embeddings using Cross-Attention among other sub-layers; and Final Conversion translates those embeddings into words via Linear and Softmax layers.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: How LLMs Work
SUB_TOPIC: LLM Generation Flow
CONCEPT: Decoder Output Generation Step
QUESTION_ID: fe6fa35b-51e9-45bf-8868-fd3c858c1913
QUESTION_KEY: llm_flow_001_all
BASE_QUESTION_KEYS: llm_flow_001
QUESTION_TEXT: Which of the following correctly describes a component or action that occurs within the Decoder Output Generation step of the LLM generation flow?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: llm_generation_flow_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a284c0d8-f0f3-48bf-a160-1cec99690fd6
OPTION_1: Masked Multi-Head Attention performs self-attention on previously generated tokens
OPTION_2_ID: 26a76d7c-f70d-4e1b-8a43-de96e44f8dfd
OPTION_2: Cross-Attention allows the decoder to interact with the encoder's output
OPTION_3_ID: 76c73c97-ef5f-4985-b399-0d857f2d492c
OPTION_3: Add & Norm and FFN layers transform and normalize information to produce richer features
OPTION_4_ID: ad19cf1c-a662-4804-8901-5694126ca30f
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three options are independently correct descriptions of components within the Decoder Output Generation step. OPTION_1 is correct because Masked Multi-Head Attention restricts self-attention to previously generated tokens. OPTION_2 is correct because Cross-Attention connects the decoder to the encoder's output. OPTION_3 is correct because Add & Norm and FFN layers transform and normalize information to produce richer features and prevent context loss — as explicitly stated in the material.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: How LLMs Work
SUB_TOPIC: LLM Generation Flow
CONCEPT: llm_generation_flow_steps
QUESTION_ID: 20b47d95-37bc-45fd-a880-987db8bdb467
QUESTION_KEY: llm_flow_001_none
BASE_QUESTION_KEYS: llm_flow_001
QUESTION_TEXT: Which of the following correctly describes the final conversion step in the LLM generation flow?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: llm_generation_flow_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 90c20ad9-8386-47a3-837b-81f41e365a77
OPTION_1: The Masked Multi-Head Attention layer predicts the most probable next token
OPTION_2_ID: 29179df3-0ca7-49d0-afee-41354537c026
OPTION_2: The encoder's FFN layer converts output embeddings directly into words
OPTION_3_ID: b0f9fdc4-ac91-4b02-bf89-d3e85ad1566d
OPTION_3: Cross-Attention selects the final output word from the encoder's representations
OPTION_4_ID: cd7b875d-70d9-447d-9977-f4908c0460f0
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct. The final conversion step is performed by the Linear and Softmax layers, not by Masked Multi-Head Attention, the encoder's FFN, or Cross-Attention.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: How LLMs Work
SUB_TOPIC: LLM Generation Flow
CONCEPT: LLM Generation Steps
QUESTION_ID: c512fdde-a1fa-4d3f-8e75-766ff8e87681
QUESTION_KEY: llm_flow_001_match
BASE_QUESTION_KEYS: llm_flow_001
QUESTION_TEXT: Match each step in the LLM generation flow in Column A with its primary action in Column B.\n\n**Column A**\nA. Input Processing\nB. Encoder Context Capture\nC. Decoder Output Generation\nD. Final Conversion\n\n**Column B**\nP. Linear and Softmax layers predict the most probable next token\nQ. Text is tokenized, embedded, and positional encodings are added\nR. Cross-Attention interacts with encoder output to generate embeddings sequentially\nS. Multi-Head Attention, Add & Norm, and FFNs build rich contextual understanding
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: llm_generation_flow_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 55f9b8e1-b4cb-4433-829b-12e8a68ec319
OPTION_1: A-Q, B-S, C-R, D-P
OPTION_2_ID: 9a0455e1-ff3d-411c-9d7d-22291b329676
OPTION_2: A-P, B-R, C-S, D-Q
OPTION_3_ID: 06906dea-f22c-4a35-8dc7-74cdcb367509
OPTION_3: A-S, B-Q, C-P, D-R
OPTION_4_ID: af3f0306-3e39-4d17-8343-4dc95967b0d1
OPTION_4: A-Q, B-R, C-S, D-P
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Input Processing (A) maps to Q because it tokenizes, embeds, and adds positional encodings. Encoder Context Capture (B) maps to S because it uses Multi-Head Attention, Add & Norm, and FFNs to build contextual understanding. Decoder Output Generation (C) maps to R because it uses Cross-Attention to interact with encoder output and generate embeddings sequentially. Final Conversion (D) maps to P because Linear and Softmax layers predict the most probable next token.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Future Trends in LLMs
SUB_TOPIC: Emerging Capabilities and Concerns
CONCEPT: future_trends_in_llms
QUESTION_ID: 58ff0890-7749-47f2-ab97-31679f28512e
QUESTION_KEY: future_trends_001_v2
BASE_QUESTION_KEYS: future_trends_001
QUESTION_TEXT: What does the "Enhanced Reasoning" trend in LLMs specifically focus on?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: future_trends_in_llms
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b7b9f25d-1754-452e-bf9f-4cbb731a0266
OPTION_1: Prioritizing step-by-step thinking and more robust logical capabilities
OPTION_2_ID: 4d55a6e7-51d0-4f82-aa23-60313a31925d
OPTION_2: Expanding context windows to process entire books and vast datasets
OPTION_3_ID: c9abf5f2-7142-49c6-8923-75379103cdc7
OPTION_3: Integrating text, images, audio, and video seamlessly
OPTION_4_ID: 81bc9343-4c2c-4a10-9af0-b96b32cc39b7
OPTION_4: Developing safeguards against biases, hallucinations, and ethical concerns
CORRECT_OPTION: OPTION_1
EXPLANATION: Enhanced Reasoning is described as the development of models that prioritize step-by-step thinking and more robust logical capabilities — the other options describe Larger Contexts, Multimodality, and Ethics respectively.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Future Trends in LLMs
SUB_TOPIC: Emerging Capabilities and Concerns
CONCEPT: future_trends_in_llms
QUESTION_ID: 93d44c04-6887-4423-a622-3d1098b0bbe1
QUESTION_KEY: future_trends_001_fill
BASE_QUESTION_KEYS: future_trends_001
QUESTION_TEXT: The future LLM trend of \_\_\_\_\_\_\_ involves seamless integration of data types such as text, images, audio, and video.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: future_trends_in_llms
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fc621a38-afaf-44e9-b941-405362a758cf
OPTION_1: Multimodality
OPTION_2_ID: 85e4297d-aaa8-4614-a5f7-34ba4d34a2c0
OPTION_2: Enhanced Reasoning
OPTION_3_ID: 65ce6af8-75d2-429e-acbc-2824e544c0f8
OPTION_3: Larger Contexts
OPTION_4_ID: 853f8afe-2678-4fa8-b381-433718793475
OPTION_4: Ethics
CORRECT_OPTION: OPTION_1
EXPLANATION: Multimodality is defined as the seamless integration of various data types like text, images, audio, and video — the other options refer to distinct trends with different descriptions.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Future Trends in LLMs
SUB_TOPIC: LLM Advancements
CONCEPT: Future LLM Trends
QUESTION_ID: 992ece3a-7dea-4746-8830-b67786dcf04b
QUESTION_KEY: future_trends_001_tf_true
BASE_QUESTION_KEYS: future_trends_001
QUESTION_TEXT: A researcher wants to use an LLM to process an entire book as a single input. The Larger Contexts trend — the continued expansion toward multi-million token windows — is the future LLM trend that directly addresses this capability.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: future_trends_in_llms
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3bbde26a-b04e-4a04-a02e-8329d393a266
OPTION_1: True
OPTION_2_ID: bba597b5-7208-49f0-b370-f2380a029cfb
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This is true. The Larger Contexts trend directly addresses this need — it describes the continued expansion to multi-million token windows specifically enabling the processing of entire books, videos, and vast datasets as single inputs.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Future Trends in LLMs
SUB_TOPIC: LLM Advancements
CONCEPT: Future LLM Trends
QUESTION_ID: f53a1181-47f1-4864-9919-42c5ab9d771e
QUESTION_KEY: future_trends_001_tf_false
BASE_QUESTION_KEYS: future_trends_001
QUESTION_TEXT: An LLM that generates step-by-step mathematical proofs with improved logical consistency would best exemplify the Multimodality trend in LLM development.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: future_trends_in_llms
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5b988449-5f0f-48d9-a3a6-1c79b1296cee
OPTION_1: True
OPTION_2_ID: 9510bd4a-6c02-4591-863c-502094860090
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. Step-by-step mathematical proofs with improved logical consistency exemplify the Enhanced Reasoning trend, which focuses on models that prioritize step-by-step thinking and more robust logical capabilities. Multimodality refers to the seamless integration of different data types such as text, images, audio, and video.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Future Trends in LLMs
SUB_TOPIC: Emerging Capabilities and Concerns
CONCEPT: future_trends_in_llms
QUESTION_ID: 88bec2dd-b21c-48f6-8034-e749666f4fc3
QUESTION_KEY: future_trends_001_sb_two
BASE_QUESTION_KEYS: future_trends_001
QUESTION_TEXT: Statement I: Enhanced Reasoning focuses on developing models that prioritize step-by-step thinking and more robust logical capabilities. Statement II: Multimodality focuses on expanding context windows to multi-million token sizes for processing entire books and datasets.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: future_trends_in_llms
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 17923f1b-8c28-475d-9a2a-eb9a56030c15
OPTION_1: Only Statement I
OPTION_2_ID: 2d02da06-aa12-4055-b095-ab1e4d05b408
OPTION_2: Only Statement II
OPTION_3_ID: bbcd7b9f-ece2-4b4d-8929-0806a7ed2f84
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: d5905c7a-826d-4b30-bd08-0c255b80321e
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct — Enhanced Reasoning is indeed about step-by-step thinking and logical capabilities. Statement II is false because expanding context windows describes the Larger Contexts trend, not Multimodality.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Future Trends in LLMs
SUB_TOPIC: LLM Advancements
CONCEPT: Future LLM Trends
QUESTION_ID: 5e4ae089-0025-4f04-939c-1656d85eeefd
QUESTION_KEY: future_trends_001_multi
BASE_QUESTION_KEYS: future_trends_001
QUESTION_TEXT: A development team is planning features for a next-generation LLM. Which of the following feature goals align with identified future LLM trends? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: future_trends_in_llms
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: aa7b7f15-1213-4651-aa0f-b2e9ee51d3cb
OPTION_1: Adding safeguards to reduce model hallucinations and address bias concerns
OPTION_2_ID: 1030d617-5ca3-4488-b562-bf54f1f8136c
OPTION_2: Enabling the model to process and respond to both images and audio inputs
OPTION_3_ID: 9ac9793b-0f76-4d9d-a547-1561c437803c
OPTION_3: Expanding the model's context window to handle multi-million token inputs
OPTION_4_ID: c8807a89-46da-422b-a1de-18d9e3591d6d
OPTION_4: Reducing the model's parameter count to improve inference speed
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1 aligns with the Ethics trend, which focuses on developing better safeguards against biases and hallucinations. OPTION_2 aligns with the Multimodality trend, which involves seamless integration of text, images, audio, and video. OPTION_3 aligns with the Larger Contexts trend, which describes expansion to multi-million token windows. OPTION_4 does not correspond to any identified future trend in the material.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Future Trends in LLMs
SUB_TOPIC: LLM Advancements
CONCEPT: Future LLM Trends
QUESTION_ID: 5ced8792-63eb-41f6-aac0-3f48c977071c
QUESTION_KEY: future_trends_001_all
BASE_QUESTION_KEYS: future_trends_001
QUESTION_TEXT: A product manager lists capabilities that a next-generation LLM should demonstrate. Which of the following capability goals each correspond to a distinct identified future LLM trend?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: future_trends_in_llms
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cd78405a-1b1a-49ee-8c26-a89a958c1fbb
OPTION_1: Processing entire books in a single input by expanding context windows
OPTION_2_ID: cddcc70b-8171-4e1a-b861-a285b09e447c
OPTION_2: Integrating text, images, and audio into unified model responses
OPTION_3_ID: 80d8d7b0-332b-408a-be88-16d0d38b3106
OPTION_3: Improving step-by-step logical reasoning for complex problem-solving
OPTION_4_ID: 6edd7fe5-e643-4a04-a1ee-d5ac51e174aa
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three options are independently correct. OPTION_1 corresponds to the Larger Contexts trend — expansion to multi-million token windows for processing entire books and datasets. OPTION_2 corresponds to the Multimodality trend — seamless integration of text, images, audio, and video. OPTION_3 corresponds to the Enhanced Reasoning trend — development of models prioritizing step-by-step thinking and robust logical capabilities. Each option addresses a distinct trend with a distinct capability goal.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Future Trends in LLMs
SUB_TOPIC: LLM Advancements
CONCEPT: Future LLM Trends
QUESTION_ID: ab991e14-bc11-4b12-b36c-b4f4388cd9e6
QUESTION_KEY: future_trends_001_none
BASE_QUESTION_KEYS: future_trends_001
QUESTION_TEXT: A student is evaluating LLM use cases and claims each scenario below represents the Enhanced Reasoning trend. Which scenario actually exemplifies Enhanced Reasoning?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: future_trends_in_llms
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ca76ae02-9aca-4e63-92fc-93e2b4096397
OPTION_1: An LLM that accepts image and audio inputs alongside text prompts
OPTION_2_ID: 4ce3ef81-0389-423f-a212-56771bab5f64
OPTION_2: An LLM with a context window expanded to process entire research databases
OPTION_3_ID: 807fedba-bb8e-4527-9cbc-fcb3622e9147
OPTION_3: An LLM with improved safeguards that reduce bias in generated outputs
OPTION_4_ID: 8cc15f31-9485-4c3a-992f-e06f9c00128a
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options exemplifies Enhanced Reasoning. OPTION_1 describes Multimodality — integrating text, images, and audio. OPTION_2 describes Larger Contexts — expanding context windows to handle vast datasets. OPTION_3 describes Ethics — developing safeguards against biases. Enhanced Reasoning refers to models that prioritize step-by-step thinking and more robust logical capabilities, which none of the options describe.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Future Trends in LLMs
SUB_TOPIC: LLM Advancements
CONCEPT: Future LLM Trends
QUESTION_ID: 239a9c68-f92b-4138-83df-ea71facf2745
QUESTION_KEY: future_trends_001_match
BASE_QUESTION_KEYS: future_trends_001
QUESTION_TEXT: A team is mapping LLM development goals to future trends. Match each scenario in Column A with the future LLM trend it best exemplifies in Column B.\n\n**Column A**\nA. An LLM processes an entire research library as a single input\nB. An LLM generates structured, step-by-step proofs for complex logic problems\nC. An LLM flags and reduces harmful stereotypes in its generated outputs\n\n**Column B**\nP. Ethics — ongoing focus on safeguards against biases and hallucinations\nQ. Larger Contexts — expansion to multi-million token windows\nR. Enhanced Reasoning — prioritizing step-by-step thinking and logical capabilities
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: future_trends_in_llms
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 38f71dd9-5151-44d8-b1c1-46333cd76d82
OPTION_1: A-Q, B-R, C-P
OPTION_2_ID: 7ca681d1-9d10-41d9-b47a-b4ac06989cd3
OPTION_2: A-P, B-Q, C-R
OPTION_3_ID: 1f0241b4-fb59-4ac1-999e-a4a9952e4f1c
OPTION_3: A-R, B-P, C-Q
OPTION_4_ID: db948461-f31e-4c3f-88e0-e019077fca3b
OPTION_4: A-Q, B-P, C-R
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Scenario A maps to Q because processing an entire research library as a single input exemplifies the Larger Contexts trend — expansion to multi-million token windows. Scenario B maps to R because generating step-by-step logical proofs exemplifies Enhanced Reasoning — prioritizing step-by-step thinking and logical capabilities. Scenario C maps to P because flagging and reducing harmful stereotypes exemplifies the Ethics trend — developing safeguards against biases and hallucinations.
BLOOM_LEVEL: APPLY
-END-
