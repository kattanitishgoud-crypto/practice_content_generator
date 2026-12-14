TOPIC: Transformer Architecture
SUB_TOPIC: Encoder Structure
CONCEPT: understanding_encoder_architecture
QUESTION_ID: 7ae35f00-6260-4a14-aa3e-ac93e7a93a08
QUESTION_KEY: enc_arch_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What does the encoder produce after processing input embeddings through its stacked layers?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_encoder_architecture
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3f66b2ae-160b-4340-94ee-156c6cdb8db3
OPTION_1: A single fixed vector summarizing the entire input sequence
OPTION_2_ID: 865059a6-d719-43b2-a662-2346e21f554c
OPTION_2: A set of contextual embeddings representing each token's meaning shaped by its surrounding tokens
OPTION_3_ID: 29abd942-66fb-4b37-ae9e-83df94cb0d03
OPTION_3: A probability distribution over the vocabulary for the next predicted token
OPTION_4_ID: a6c8ab58-7d01-4c84-9c7d-9f0bce4cddaa
OPTION_4: A sequence of positional encodings updated by the attention mechanism
CORRECT_OPTION: OPTION_2
EXPLANATION: The final output of the encoder is a set of contextual embeddings, where each token's meaning is shaped by its surrounding tokens through the stacked sub-layers of Multi-Head Attention, Add & Norm, and the Feed-Forward Network.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Multi-Head Attention
CONCEPT: multi_head_attention_mechanism
QUESTION_ID: ed26e2b6-9be1-48f6-ac1e-e83197bac279
QUESTION_KEY: mha_mech_002
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why does `Multi-Head Attention` use multiple heads rather than a single attention computation?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_multi_head_attention_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 45e89009-27f5-48d4-9c77-1dde3896086f
OPTION_1: To reduce the total number of parameters needed in the encoder layer
OPTION_2_ID: 2575b26b-064b-43c6-a72c-2d69060dedbd
OPTION_2: To let each head capture a different aspect of word relationships
OPTION_3_ID: 53f99a87-6b8e-48f6-9ec5-73e4f58d5fa4
OPTION_3: To process different sentences in the input batch independently
OPTION_4_ID: 59bbe65d-3486-4a47-aaad-efbc09dda3b1
OPTION_4: To preserve positional encoding information across all encoder layers
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 is correct because multiple heads are used so that each head focuses on a slightly different aspect of word relationships, enabling the mechanism to capture diverse syntactic, semantic, and emotional relationships within the input sentence simultaneously.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Self-Attention
CONCEPT: self_attention_context_disambiguation
QUESTION_ID: d93c7f8e-e039-40fc-b4af-c6d9756e8100
QUESTION_KEY: self_attn_003
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: How does `Self-Attention` resolve the meaning of an ambiguous word like "bat" in a sentence?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_self_attention_disambiguation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a151d892-9367-45e1-aab9-1e24ed54bf21
OPTION_1: It assigns a fixed meaning based on the word's position in the sentence
OPTION_2_ID: 60191e60-77c6-40d1-bd5a-62e9a1957860
OPTION_2: It replaces the word with the most statistically frequent meaning from training
OPTION_3_ID: c82bcaa7-7eb4-4338-8d3e-27b305e083c7
OPTION_3: It computes focus weights toward every other word to derive meaning from context
OPTION_4_ID: a5646b22-d598-49f6-9bcf-c6fefa3aaf5d
OPTION_4: It splits the word into multiple tokens, each representing one possible meaning
CORRECT_OPTION: OPTION_3
EXPLANATION: Option 3 is correct because Self-Attention computes, for each word, how much focus it should give to every other word in the same sentence — so "bat" becomes associated with cricket-related words in a sports context or animal-related words in a nocturnal-animals context, disambiguating its meaning through surrounding tokens.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Add and Norm
CONCEPT: add_and_norm_functions
QUESTION_ID: 374021cf-d2af-49f4-a2fd-19859fc3b490
QUESTION_KEY: add_norm_004
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What distinct problem does each operation in the `Add & Norm` sub-layer address?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_add_norm_functions
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6040ba0e-5f47-4772-8c10-47cb84245253
OPTION_1: Add captures long-range dependencies; Norm converts embeddings to probability scores
OPTION_2_ID: 41a0712f-bf9f-4d96-b050-0ff2c7fcf9ef
OPTION_2: Add retains original input by combining it with attention outputs; Norm sets mean to 0 and standard deviation to 1
OPTION_3_ID: 1f4c9fec-0e53-490d-95fd-6fb3272f4299
OPTION_3: Add merges feed-forward outputs with positional encodings; Norm scales values to vocabulary size
OPTION_4_ID: 1bfe3347-6dc4-4fc2-aeeb-07d9c29ee0f8
OPTION_4: Add increases representation dimensionality; Norm reduces it back to the original size
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 is correct because the Add operation preserves original information by combining the attention outputs with the input, while Normalization maintains values within a working range by setting mean to 0 and standard deviation to 1.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Feed-Forward Network
CONCEPT: feed_forward_network_purpose
QUESTION_ID: 57bf9f76-d3ff-4d42-ab20-7185a99e4756
QUESTION_KEY: ffn_purpose_005
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What role does the Feed-Forward Network play after the attention sub-layer in the encoder?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: feed_forward_network_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cd2d4465-57f4-4004-b31f-c3f34a2413f9
OPTION_1: It recomputes attention scores to refine which tokens are most relevant to each other
OPTION_2_ID: de81f905-9aa7-4618-80c9-bcc4f830334f
OPTION_2: It converts the contextual embeddings directly into output token probabilities
OPTION_3_ID: 31f71873-0914-471e-a009-5789cd445828
OPTION_3: It further mixes and transforms the attention output while expanding the representation to capture richer features
OPTION_4_ID: ebd8294c-a8e8-4dde-9ef4-b75c5db7a21c
OPTION_4: It normalizes the attention weights so that they sum to one across all tokens
CORRECT_OPTION: OPTION_3
EXPLANATION: The Feed-Forward Network further mixes and transforms the processed information from the attention layer and expands the representation to capture richer and better features — for example, expanding "bat" into features like "cricket, game, sport" or "mammal, wings, night" depending on context.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Encoder Sub-layers
QUESTION_ID: d16bbbf3-5b2e-47ab-95f7-f2cbdb7f7f58
QUESTION_KEY: enc_arch_001_v2
BASE_QUESTION_KEYS: enc_arch_001
QUESTION_TEXT: A sentence contains the word "bank," which could mean a financial institution or a riverbank. Which encoder sub-layer is primarily responsible for determining the correct meaning of "bank" based on surrounding words?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_encoder_architecture
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8c2d20e1-aabb-4100-846c-429d1c5c52e9
OPTION_1: Multi-Head Attention, by computing focus weights toward surrounding words
OPTION_2_ID: 32354491-7444-40d4-9664-0e1d5ebbf3bc
OPTION_2: Add & Norm, by normalizing the embedding values to a working range
OPTION_3_ID: b411ed22-1502-493f-89e3-423e48022252
OPTION_3: Feed-Forward Network, by expanding the token into richer feature sets
OPTION_4_ID: c732d829-2361-4f6e-985d-7ffefd3a3ba2
OPTION_4: Positional Encoding, by marking the position of "bank" in the sequence
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because Multi-Head Attention uses Self-Attention to compute how much focus each word gives to every other word in the sentence, allowing the model to use surrounding context to disambiguate the meaning of "bank." Add & Norm handles normalization, the FFN expands representations after attention, and Positional Encoding operates before the encoder layers.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Add & Norm Sub-layer
QUESTION_ID: a2d9a484-f038-42fc-9ec6-fa24f850a25d
QUESTION_KEY: enc_arch_001_fill
BASE_QUESTION_KEYS: enc_arch_001
QUESTION_TEXT: A model's intermediate values have grown very large during processing, causing unstable computations. Which operation in the Add & Norm sub-layer is specifically designed to correct this, and what does it achieve?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_encoder_architecture
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 67be811f-f7a2-480e-9e43-83709d26b99a
OPTION_1: Normalization — it rescales values so they stay within a stable working range
OPTION_2_ID: d7e12a4a-6cfd-46d6-913a-3e02db553d52
OPTION_2: The Add operation — it combines outputs with the input to reduce large values
OPTION_3_ID: f34f4139-46c8-43ac-ac8e-1a123560ad41
OPTION_3: Self-Attention — it redistributes focus weights to dampen extreme activations
OPTION_4_ID: 4637fbf9-b11c-4232-aa44-849443f1a7e3
OPTION_4: The Feed-Forward Network — it compresses expanded representations back down
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because Normalization in the Add & Norm sub-layer sets mean to 0 and standard deviation to 1, keeping values within the working range of [-1, 1] and preventing unstable computations. The Add operation preserves original information rather than rescaling values, and Self-Attention and the FFN serve entirely different purposes.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Self-Attention Mechanism
QUESTION_ID: 70763ba2-fe31-4e2d-9d8b-8fe2f8b83ca4
QUESTION_KEY: enc_arch_001_tf_true
BASE_QUESTION_KEYS: enc_arch_001
QUESTION_TEXT: If Self-Attention were removed from the encoder, the model would lose its ability to use surrounding words to determine the meaning of an ambiguous word like "bat."
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_encoder_architecture
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 26d1587f-36e8-4614-8369-5bd6114e7ecf
OPTION_1: True
OPTION_2_ID: 14418e51-440a-4791-8b34-3b97d2d4e59b
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 (True) is correct because Self-Attention is the mechanism that computes how much focus each word gives to every other word in the sentence, enabling context-dependent meaning. Without it, the model cannot use surrounding words to disambiguate "bat" as a cricket bat versus a nocturnal animal.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Feed-Forward Network
QUESTION_ID: 228a45c4-1944-48f6-aa2f-9f91c9dd3346
QUESTION_KEY: enc_arch_001_tf_false
BASE_QUESTION_KEYS: enc_arch_001
QUESTION_TEXT: If the Feed-Forward Network were replaced with a second Add & Norm sub-layer, the encoder would retain its ability to expand word representations into richer, context-dependent features.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_encoder_architecture
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4a7c2ed3-966d-4489-bd73-ac474bdffa06
OPTION_1: True
OPTION_2_ID: a4ebf80a-ca73-4b71-a4ed-65b3225452c0
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 (False) is correct because the Feed-Forward Network has a unique role: it further mixes and transforms the attention output and expands representations to capture richer features. Add & Norm only normalizes values and preserves original information — it cannot substitute for the FFN's feature-expansion function.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Encoder Sub-layers
QUESTION_ID: c3455360-f584-4913-a6ca-a4215eb21d3a
QUESTION_KEY: enc_arch_001_sb_two
BASE_QUESTION_KEYS: enc_arch_001
QUESTION_TEXT: Statement I: The Add & Norm sub-layer prevents information loss by combining attention outputs with the original input before passing the result forward.\n\nStatement II: The Feed-Forward Network operates on the output of the Add & Norm sub-layer to further transform and enrich the token representations.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_encoder_architecture
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 01029997-15be-44e5-b1c5-b3a2a60da624
OPTION_1: Only Statement I is correct
OPTION_2_ID: 7eb3f4ce-6584-4e46-86b0-49fe9f7a6667
OPTION_2: Only Statement II is correct
OPTION_3_ID: 99804ac5-0f95-4314-b7c0-467ebc86ff7f
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: 3458783c-8b08-49ac-bd46-8c7d311539e7
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_3
EXPLANATION: Option 3 is correct because both statements are accurate and independently verifiable. Statement I correctly describes the Add operation preserving original information by combining inputs with attention outputs. Statement II correctly identifies that the FFN receives the processed output from Add & Norm and further transforms and expands the representations — these are distinct, sequential claims about different sub-layers.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Feed-Forward Network
QUESTION_ID: a3084bba-4564-47f3-9fcd-72969fb14753
QUESTION_KEY: enc_arch_001_multi
BASE_QUESTION_KEYS: enc_arch_001
QUESTION_TEXT: A word "python" appears in two sentences: one about programming and one about snakes. Which of the following outcomes would the Feed-Forward Network contribute to after Self-Attention has processed the context? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_encoder_architecture
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d24c4152-2f82-408d-bc18-6e32e9a7343e
OPTION_1: Expanding "python" into features like "code, language, programming" in the first sentence
OPTION_2_ID: 8c4b81da-0e62-48db-b2fa-95ff8c7748a3
OPTION_2: Expanding "python" into features like "reptile, scales, predator" in the second sentence
OPTION_3_ID: d4d0228f-b8bc-4066-9160-32e2f07b1f53
OPTION_3: Computing focus weights from "python" toward every other word in the sentence
OPTION_4_ID: 9cad5537-094a-4844-91c8-e052335859b8
OPTION_4: Normalizing the "python" embedding to keep values within the working range
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: Options 1 and 2 are correct because the Feed-Forward Network expands representations to capture richer, context-dependent features — analogous to how "bat" expands into sport-related or animal-related features depending on context. Option 3 describes Self-Attention's role, and Option 4 describes the Normalization step in Add & Norm.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Add & Norm Sub-layer
QUESTION_ID: 1dfbfe00-c939-4fa2-a7e2-5e11f740adf5
QUESTION_KEY: enc_arch_001_all
BASE_QUESTION_KEYS: enc_arch_001
QUESTION_TEXT: An engineer notices that after the attention step, some token values have drifted far from a useful range and the original input signal is being lost. Which sub-layer directly addresses both of these problems, and how?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_encoder_architecture
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9cb35b6f-1e06-4aae-95e5-6b04453aad5f
OPTION_1: Add & Norm — the Add step reintroduces the original input and Norm rescales values to a stable range
OPTION_2_ID: 08abae1a-cfe4-44c3-8179-99b0ccb28ea6
OPTION_2: Multi-Head Attention — it recomputes attention weights to correct drifted values
OPTION_3_ID: 6ff67e95-b5fb-41d1-80e2-993d78f51403
OPTION_3: Feed-Forward Network — it compresses inflated values back to their original scale
OPTION_4_ID: 1eebf947-8b16-45ef-9d0e-2aed1b68e17a
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because the Add & Norm sub-layer directly solves both problems: the Add operation combines attention outputs with the original input to prevent information loss, and Normalization sets mean to 0 and standard deviation to 1 to keep values within the working range of [-1, 1]. Multi-Head Attention and the FFN do not perform these stabilization functions.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Contextual Embeddings
QUESTION_ID: bc93cbbc-6922-43ff-8ff4-ec5ababd5de9
QUESTION_KEY: enc_arch_001_none
BASE_QUESTION_KEYS: enc_arch_001
QUESTION_TEXT: Which of the following correctly describes the final output produced by the encoder after all its layers have processed the input?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_encoder_architecture
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4c319078-9d4b-4f03-8055-2430eecc8a0b
OPTION_1: A single compressed vector summarising the entire input sequence
OPTION_2_ID: 0bc397af-e775-4deb-af4c-609bf77ae7cb
OPTION_2: A set of token embeddings each updated to reflect surrounding-word context
OPTION_3_ID: 9e0efba4-ceff-4a16-813a-36e8de0958d8
OPTION_3: A probability distribution over the vocabulary for the next predicted word
OPTION_4_ID: 867a1a73-81f6-462a-a3e9-924f20df91f6
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 is correct because the encoder produces a set of contextual embeddings — one per token — where each token's representation is shaped by its surrounding tokens. Option 1 is incorrect because the output is per-token, not a single vector. Option 3 describes a decoder output step, not the encoder. Option 4 is therefore not needed.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Encoder Sub-layers
QUESTION_ID: e731b166-3acc-4df1-8ae1-cfff6919e615
QUESTION_KEY: enc_arch_001_match
BASE_QUESTION_KEYS: enc_arch_001
QUESTION_TEXT: Match each encoder sub-layer with its primary function.\n\n| Sub-layer | Function |\n|---|---|\n| A. Multi-Head Attention | |\n| B. Add & Norm | |\n| C. Feed-Forward Network | |\n\n**Functions**\n1. Preserves original information and stabilises value ranges\n2. Captures diverse syntactic, semantic, and emotional word relationships\n3. Transforms attention output into richer, expanded token representations
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_encoder_architecture
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2506824e-86e7-4f09-9974-2b03c7a23bc6
OPTION_1: A → 2, B → 1, C → 3
OPTION_2_ID: c4dbf140-1901-484c-b741-748d14202038
OPTION_2: A → 1, B → 2, C → 3
OPTION_3_ID: 705c324f-dd1f-4272-833a-956f96982d2c
OPTION_3: A → 3, B → 1, C → 2
OPTION_4_ID: f8e59dd3-f123-43d8-8fd6-dcc7b8f8558f
OPTION_4: A → 2, B → 3, C → 1
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct. Multi-Head Attention (A) captures diverse syntactic, semantic, and emotional relationships between words. Add & Norm (B) preserves original information via the Add step and stabilises value ranges via Normalization. The Feed-Forward Network (C) further transforms the attention output and expands representations to capture richer features.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Multi-Head Attention
CONCEPT: multi_head_attention_mechanism
QUESTION_ID: 8da85b59-8d8c-4322-94cc-f1beff2e069f
QUESTION_KEY: mha_mech_002_v2
BASE_QUESTION_KEYS: mha_mech_002
QUESTION_TEXT: What kinds of relationships can Multi-Head Attention capture within an input sentence?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_multi_head_attention_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8c4a6868-796a-4808-b529-2bb9cacd0e08
OPTION_1: Only syntactic relationships between adjacent words
OPTION_2_ID: ae9708ac-2bb3-4474-9e65-e9d5916739f7
OPTION_2: Syntactic, semantic, and emotional relationships simultaneously
OPTION_3_ID: 12ed8bb7-6bf2-4d40-a2b8-5872ccd2ad96
OPTION_3: Only semantic relationships determined by word frequency
OPTION_4_ID: e8286d3e-c86e-42fd-99e6-8282f1848b10
OPTION_4: Positional relationships encoded during the embedding stage
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 is correct because Multi-Head Attention, through its multiple heads each focusing on a different aspect, captures diverse syntactic, semantic, and emotional relationships within the input sentence simultaneously.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Multi-Head Attention
QUESTION_ID: f02d9198-16ff-4a57-ba3e-f25d14126619
QUESTION_KEY: mha_mech_002_fill
BASE_QUESTION_KEYS: mha_mech_002
QUESTION_TEXT: A sentence is processed by Multi-Head Attention. Head 1 captures grammatical subject-verb agreement, while Head 2 captures emotional tone. This division of labour is possible because each head focuses on a different \_\_\_\_\_\_\_ of word relationships, allowing the mechanism to capture syntactic, semantic, and emotional patterns simultaneously.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_multi_head_attention_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bbf96470-bb4b-46c0-ba10-a498d60b0d7e
OPTION_1: Aspect — enabling parallel capture of diverse relationship types
OPTION_2_ID: b0092c4d-9d59-438f-8106-f0aa18b95887
OPTION_2: Layer — so each head processes a separate encoder layer independently
OPTION_3_ID: bcb4ef4a-1d48-45df-a31b-b0ee792e9b39
OPTION_3: Token — so each head is assigned a distinct word in the sentence
OPTION_4_ID: 45756d1c-0d50-4c56-ac25-741e57e167be
OPTION_4: Vocabulary — so each head specialises in a different word frequency range
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because each head in Multi-Head Attention focuses on a slightly different aspect of word relationships, which is precisely why the mechanism can simultaneously capture syntactic, semantic, and emotional patterns. Options 2, 3, and 4 describe divisions by layer, token, or vocabulary that are not how Multi-Head Attention operates.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Multi-Head Attention
QUESTION_ID: 19a7a616-7077-44ea-bb67-fd45acc767cc
QUESTION_KEY: mha_mech_002_tf_true
BASE_QUESTION_KEYS: mha_mech_002
QUESTION_TEXT: If Multi-Head Attention used only a single head instead of multiple heads, it would be less capable of simultaneously capturing both the grammatical structure and the emotional tone of a sentence.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_multi_head_attention_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5f0cc354-edef-4eff-bb8d-268ef57ccc7a
OPTION_1: True
OPTION_2_ID: 0abb72d7-9df1-49ed-83d2-1a8bff0dafbf
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 (True) is correct because multiple heads are specifically designed so each can focus on a different aspect of word relationships — such as syntactic, semantic, or emotional patterns — simultaneously. A single head can only focus on one aspect at a time, reducing the mechanism's ability to capture diverse relationship types in parallel.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Multi-Head Attention
CONCEPT: multi_head_attention_mechanism
QUESTION_ID: 53a3dee6-7eab-4309-a148-1ee760feb672
QUESTION_KEY: mha_mech_002_tf_false
BASE_QUESTION_KEYS: mha_mech_002
QUESTION_TEXT: Multi-Head Attention uses multiple heads so that each head processes a different sentence in the input batch independently.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_multi_head_attention_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8dd41c67-c935-4b42-b787-564de72a0f61
OPTION_1: True
OPTION_2_ID: 3f7d56dd-d9f1-485a-8d35-15ca6b2d53fd
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 (False) is correct because multiple heads are not used to process different sentences independently; instead, each head focuses on a different aspect of word relationships within the same input sentence.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Multi-Head Attention and Self-Attention
QUESTION_ID: 1b75627f-6877-485a-93e2-41741d3cd250
QUESTION_KEY: mha_mech_002_sb_two
BASE_QUESTION_KEYS: mha_mech_002
QUESTION_TEXT: Statement I: Self-Attention determines how much focus each word gives to every other word in the sentence to build a context-aware representation.\n\nStatement II: The reason the encoder can capture both syntactic structure and emotional tone from the same sentence is that multiple attention heads each specialise in a different type of word relationship.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_multi_head_attention_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 413f25ec-02e8-4a5d-9c86-1d4a68d07107
OPTION_1: Only Statement I is correct
OPTION_2_ID: 789a69cc-be0e-453e-ab69-7d7feb5ad0d0
OPTION_2: Only Statement II is correct
OPTION_3_ID: 99e19fd3-334e-4c8b-acf0-765ed239f173
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: b3b51a31-f043-47c5-91d6-c4990aeb81e1
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_3
EXPLANATION: Option 3 is correct because both statements are accurate and independently verifiable. Statement I describes Self-Attention's core computation — assigning focus weights between words to build context-aware representations. Statement II explains the distinct architectural reason for using multiple heads — each specialises in a different relationship type, enabling simultaneous capture of syntactic, semantic, and emotional patterns. These are separate, verifiable claims about different aspects of the mechanism.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Multi-Head Attention
CONCEPT: multi_head_attention_mechanism
QUESTION_ID: 4fd24844-4508-4ec7-ad7e-0fd2383274a4
QUESTION_KEY: mha_mech_002_multi
BASE_QUESTION_KEYS: mha_mech_002
QUESTION_TEXT: Which of the following are true about Multi-Head Attention? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_multi_head_attention_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 34f1f130-665b-448f-a336-bbdab89d2181
OPTION_1: Each head focuses on a slightly different aspect of word relationships
OPTION_2_ID: 596fa670-6592-420e-ad08-634946e785ed
OPTION_2: It can capture syntactic, semantic, and emotional relationships
OPTION_3_ID: 4427b6ac-5eee-4f8d-a03b-dae0c9885ed4
OPTION_3: It reduces the encoder to a single attention computation per layer
OPTION_4_ID: cb37732a-e74b-479a-9a5f-39aef00db1a2
OPTION_4: Self-Attention is the core mechanism within Multi-Head Attention
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: Options 1, 2, and 4 are correct. Each head focuses on a different aspect of word relationships; the mechanism captures syntactic, semantic, and emotional relationships; and Self-Attention is explicitly described as the core mechanism within Multi-Head Attention. Option 3 is incorrect because multiple heads are used, not a single computation.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Multi-Head Attention
QUESTION_ID: 0e2ec18b-7aed-4a83-82c9-fd903ab57abd
QUESTION_KEY: mha_mech_002_all
BASE_QUESTION_KEYS: mha_mech_002
QUESTION_TEXT: A sentence contains both a grammatical dependency (subject-verb agreement) and an emotional cue (the word "unfortunately"). Which of the following best explains why Multi-Head Attention can capture both patterns from the same sentence in a single pass?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_multi_head_attention_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ea195903-6962-4b28-8b5f-e73b81ffa31b
OPTION_1: Each head focuses on a different aspect of word relationships, so different heads can specialise in grammar and emotion simultaneously
OPTION_2_ID: 8537b30e-58bb-46a3-8ca7-8c8100c7f2f7
OPTION_2: The Add & Norm sub-layer separates grammatical and emotional signals before attention runs
OPTION_3_ID: 50e7367a-9f60-4d7d-92cd-8dc4d89316bd
OPTION_3: The Feed-Forward Network assigns separate processing paths for syntactic and emotional features
OPTION_4_ID: 506e3f54-0609-4857-8b16-116e6acdbf18
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because Multi-Head Attention uses multiple heads, each focusing on a slightly different aspect of word relationships, enabling simultaneous capture of diverse patterns such as syntactic structure and emotional tone. Options 2 and 3 incorrectly attribute this capability to Add & Norm and the FFN respectively, which serve entirely different purposes.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Multi-Head Attention
QUESTION_ID: 268eaf7e-3cf1-4571-ac00-ed6920778789
QUESTION_KEY: mha_mech_002_none
BASE_QUESTION_KEYS: mha_mech_002
QUESTION_TEXT: Which of the following correctly describes the purpose of using multiple heads in Multi-Head Attention?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_multi_head_attention_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d87d9aab-7a01-40c6-af4f-157209ef0bb8
OPTION_1: To process each sentence in the batch on a separate attention head
OPTION_2_ID: cdbfaab1-1e65-446f-9cd9-02fdc3f9302b
OPTION_2: To allow each head to specialise in a different aspect of word relationships
OPTION_3_ID: a5af3622-1046-4aeb-8c5a-95bb16a21d83
OPTION_3: To reduce the total number of encoder layers needed in the model
OPTION_4_ID: d4a3da88-a52a-4cca-81a7-3e0cd7092e30
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 is correct because multiple heads are used so that each head can focus on a slightly different aspect of word relationships, enabling the mechanism to capture diverse syntactic, semantic, and emotional patterns simultaneously. Option 1 conflates heads with batch processing, and Option 3 incorrectly links head count to layer reduction — neither is supported by the material.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Multi-Head Attention and Self-Attention
QUESTION_ID: 0d0032da-1794-45cd-911a-685348477861
QUESTION_KEY: mha_mech_002_match
BASE_QUESTION_KEYS: mha_mech_002
QUESTION_TEXT: Match each Multi-Head Attention concept with its correct description.\n\n| Concept | Description |\n|---|---|\n| A. Self-Attention | |\n| B. Multiple heads | |\n| C. Multi-Head Attention output | |\n\n**Descriptions**\n1. Enables simultaneous capture of diverse syntactic, semantic, and emotional relationships\n2. Computes how much focus each word gives to every other word in the sentence\n3. Passes enriched contextual information to the Add & Norm sub-layer
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_multi_head_attention_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 809c1b7c-8734-4e0b-9803-1b8fa9ce47f2
OPTION_1: A → 2, B → 1, C → 3
OPTION_2_ID: 732a0b27-0e14-430c-b5cb-2c9794eaafdf
OPTION_2: A → 1, B → 3, C → 2
OPTION_3_ID: 526217ef-e5d0-44a1-af48-021664ae6c62
OPTION_3: A → 3, B → 2, C → 1
OPTION_4_ID: 431b5544-a00e-4efd-a9cb-8dc18710f0e1
OPTION_4: A → 2, B → 3, C → 1
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct. Self-Attention (A) computes how much focus each word gives to every other word in the sentence. Multiple heads (B) enable simultaneous capture of diverse syntactic, semantic, and emotional relationships by each specialising in a different aspect. The Multi-Head Attention output (C) passes the enriched contextual information forward to the Add & Norm sub-layer.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Self-Attention
CONCEPT: self_attention_context_disambiguation
QUESTION_ID: 03b43a64-7e4c-48ea-87a0-319df1824bd3
QUESTION_KEY: self_attn_003_v2
BASE_QUESTION_KEYS: self_attn_003
QUESTION_TEXT: What does Self-Attention compute for each word to understand its meaning in context?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_self_attention_disambiguation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4de82a64-3465-48e3-9394-b069a06a00d3
OPTION_1: How much focus that word should give to every other word in the sentence
OPTION_2_ID: 8d0594c9-4a78-42e6-8a14-e21746664646
OPTION_2: A fixed positional score that ranks the word within the sentence
OPTION_3_ID: 83fbcf43-a972-45b1-a798-bf76004c9077
OPTION_3: The most frequent co-occurrence pattern from the training vocabulary
OPTION_4_ID: 4643d2fa-7f14-488d-9bdc-66e0ad949849
OPTION_4: A single summary vector averaged across all tokens in the input
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because Self-Attention computes, for each word, how much focus it should give to every other word in the same sentence, allowing the model to derive meaning from surrounding context rather than from position, frequency, or averaging.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Self-Attention
CONCEPT: self_attention_context_disambiguation
QUESTION_ID: b8cbfff2-e99a-45ff-843b-053e04106c58
QUESTION_KEY: self_attn_003_fill
BASE_QUESTION_KEYS: self_attn_003
QUESTION_TEXT: Self-Attention disambiguates the meaning of a word by computing focus weights toward \_\_\_\_\_\_\_ in the same sentence.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_self_attention_disambiguation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c40ce4b7-c34a-4edd-a7aa-15168a04e0ba
OPTION_1: every other word
OPTION_2_ID: 34c2baab-5baf-4695-845c-f646168c3ba1
OPTION_2: only the immediately adjacent words
OPTION_3_ID: 079a620b-d9bd-414b-89e0-4d196f94340a
OPTION_3: the highest-frequency tokens
OPTION_4_ID: aec0a83f-c8e5-43c5-8978-58ba912b10f3
OPTION_4: the positional encoding values
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because Self-Attention computes, for each word, how much focus it should give to every other word in the same sentence, which is what allows it to resolve ambiguous meanings through surrounding context.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Self-Attention
CONCEPT: self_attention_context_disambiguation
QUESTION_ID: a7f92b5d-7753-46ce-8e9e-e19ebda9c1ee
QUESTION_KEY: self_attn_003_tf_true
BASE_QUESTION_KEYS: self_attn_003
QUESTION_TEXT: Self-Attention can assign different contextual meanings to the same word depending on the other words present in the sentence.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_self_attention_disambiguation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5ddec747-da7b-4989-8857-cf28e2718dc7
OPTION_1: True
OPTION_2_ID: e2209d7f-fd4c-487e-bb87-5152ecf5159b
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 (True) is correct because Self-Attention computes focus weights toward every other word in the sentence, so a word like "bat" becomes associated with cricket-related words in a sports context or animal-related words in a nocturnal-animals context, yielding different meanings based on surrounding tokens.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Self-Attention
CONCEPT: self_attention_context_disambiguation
QUESTION_ID: 7ee3d433-bab4-4089-b07e-d147db1e024e
QUESTION_KEY: self_attn_003_tf_false
BASE_QUESTION_KEYS: self_attn_003
QUESTION_TEXT: Self-Attention resolves word ambiguity by assigning a fixed meaning to each word based on its position in the sentence.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_self_attention_disambiguation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 187bc523-b769-4649-a475-1d9557b0252a
OPTION_1: True
OPTION_2_ID: f869d2fa-9a99-40a1-aff3-5cc075f4ebc4
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 (False) is correct because Self-Attention does not use positional assignment to fix meaning; instead it computes focus weights toward every other word in the sentence, deriving meaning dynamically from surrounding context.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Self-Attention Mechanism
QUESTION_ID: 9e1ebb0f-3371-4584-b566-a4cbaec776ac
QUESTION_KEY: self_attn_003_sb_two
BASE_QUESTION_KEYS: self_attn_003
QUESTION_TEXT: Statement I: Self-Attention computes a focus weight from each word toward every other word in the same sentence.\n\nStatement II: Without Self-Attention, an encoder processing "I deposited money at the bank" would be unable to distinguish whether "bank" refers to a financial institution or a riverbank.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_self_attention_disambiguation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e7d59af7-4fc5-4034-be88-e492024d4881
OPTION_1: Only Statement I is correct
OPTION_2_ID: c5d35d5f-e787-4ca0-b1b6-95756233fc22
OPTION_2: Only Statement II is correct
OPTION_3_ID: 62eb6307-1ba0-425f-a3c3-5dcd680d8fb3
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: 20604d83-d161-44a3-bfad-b3c5c5afaa4b
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_3
EXPLANATION: Option 3 is correct because both statements are accurate and independently verifiable. Statement I describes Self-Attention's core computation — assigning focus weights between every pair of words. Statement II is a distinct evaluative claim: since Self-Attention is the mechanism that uses surrounding words to resolve ambiguity, removing it would prevent the encoder from disambiguating "bank" using context words like "deposited" and "money."
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Self-Attention Mechanism
QUESTION_ID: 8f7684b5-d5ce-40bb-b677-5084fe30f655
QUESTION_KEY: self_attn_003_multi
BASE_QUESTION_KEYS: self_attn_003
QUESTION_TEXT: The word "crane" appears in two sentences: "The crane lifted the steel beam" and "The crane stood motionless by the lake." Which of the following outcomes does Self-Attention enable in this scenario? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_self_attention_disambiguation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2b997192-f8e8-43ab-b052-2de27010e210
OPTION_1: "crane" receives high focus weights from words like "lifted" and "steel" in the first sentence
OPTION_2_ID: 766b4617-0fc2-4a61-aa57-2d36c0eddfd0
OPTION_2: "crane" receives high focus weights from words like "stood" and "lake" in the second sentence
OPTION_3_ID: 17801168-75ac-4d5a-a2d1-5839671f1946
OPTION_3: "crane" is assigned the same representation in both sentences regardless of context
OPTION_4_ID: bebb1276-bcb2-400b-b09b-75be04f14841
OPTION_4: The surrounding words shift the meaning of "crane" toward machinery or bird depending on context
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: Options 1, 2, and 4 are correct. Self-Attention computes focus weights from each word toward every other word in the sentence, so "crane" will draw high attention from construction-related words in the first sentence and nature-related words in the second. This mechanism allows the same word to carry different meanings based on surrounding context. Option 3 is incorrect because Self-Attention produces context-dependent representations, not fixed ones.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Self-Attention Mechanism
QUESTION_ID: 62c68469-0f6c-40f3-b0de-b376882152e5
QUESTION_KEY: self_attn_003_all
BASE_QUESTION_KEYS: self_attn_003
QUESTION_TEXT: A student claims: "The word 'spring' should mean the same thing in every sentence because it is always the same token." Which of the following best explains why this claim is incorrect, based on how Self-Attention works?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_self_attention_disambiguation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 638a1339-9d8e-4cd2-a27e-584e5ab39788
OPTION_1: Self-Attention computes focus weights toward surrounding words, so "spring" takes on different meanings depending on context
OPTION_2_ID: 51ab1d12-4136-42e3-b6c4-2dadf256ba44
OPTION_2: Positional Encoding assigns different values to "spring" in each sentence, changing its meaning
OPTION_3_ID: 736e3e74-2603-422b-b154-094a6c33a1e4
OPTION_3: The Feed-Forward Network replaces "spring" with the most contextually appropriate synonym
OPTION_4_ID: a0e8c14a-851e-407a-93e4-557d99651fa6
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because Self-Attention computes how much focus each word gives to every other word in the sentence, allowing the same token "spring" to be associated with different surrounding words — such as "coil" and "mechanism" versus "flowers" and "season" — producing different contextual representations. Positional Encoding marks order but does not change meaning, and the FFN does not substitute synonyms.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Self-Attention Mechanism
QUESTION_ID: 7c78349a-368c-4e5d-a1de-ecca2164b12e
QUESTION_KEY: self_attn_003_none
BASE_QUESTION_KEYS: self_attn_003
QUESTION_TEXT: Which of the following correctly describes how Self-Attention resolves the ambiguity of a word like "bat" in a sentence?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_self_attention_disambiguation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8562aa16-1339-4188-9faa-8bb250c05cf1
OPTION_1: It assigns meaning based on the word's fixed position in the sentence
OPTION_2_ID: 4bbb6da3-0f20-43fe-a88e-b8895d354ef5
OPTION_2: It computes focus weights from "bat" toward surrounding words to derive contextual meaning
OPTION_3_ID: 8d1f66f8-cd4b-43dd-a717-037828ca50d4
OPTION_3: It replaces "bat" with the most statistically frequent meaning across the training corpus
OPTION_4_ID: ce629f2f-34eb-439c-b5f0-90ff2fdbfb89
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 is correct because Self-Attention resolves ambiguity by computing how much focus "bat" gives to every other word in the sentence — surrounding words like "cricket" or "nocturnal" then shape its contextual meaning. Option 1 incorrectly attributes disambiguation to positional information, and Option 3 describes a frequency-based substitution that Self-Attention does not perform.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Self-Attention Mechanism
QUESTION_ID: c47e6024-bcd6-4b9e-8eee-dd6c899f52e6
QUESTION_KEY: self_attn_003_match
BASE_QUESTION_KEYS: self_attn_003
QUESTION_TEXT: The word "bat" appears in two different sentences. Match each scenario with the outcome Self-Attention would produce.\n\n| Scenario | Self-Attention Outcome |\n|---|---|\n| A. "bat" in a sentence about a cricket match | |\n| B. "bat" in a sentence about nocturnal animals | |\n| C. Core computation enabling both outcomes | |\n\n**Outcomes**\n1. High focus weights toward surrounding words to derive context-dependent meaning\n2. Strong contextual association with mammal, wings, and night features\n3. Strong contextual association with cricket, game, and sport features
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_self_attention_disambiguation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 62b62662-860d-406d-82a7-a052e5330085
OPTION_1: A → 3, B → 2, C → 1
OPTION_2_ID: 33de7fa6-7df0-4a8b-8a5f-9b730b19ac1a
OPTION_2: A → 2, B → 3, C → 1
OPTION_3_ID: 7d30ee1b-8a5e-4fed-b5d0-841ba7d39f13
OPTION_3: A → 1, B → 3, C → 2
OPTION_4_ID: a3f04791-2c72-468d-ae0d-883132850592
OPTION_4: A → 3, B → 1, C → 2
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct. In a cricket-match context (A), Self-Attention associates "bat" with sport-related features such as cricket, game, and sport. In a nocturnal-animals context (B), it associates "bat" with animal-related features such as mammal, wings, and night. The core computation enabling both outcomes (C) is Self-Attention computing focus weights toward surrounding words to derive context-dependent meaning.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Add and Norm
CONCEPT: add_and_norm_functions
QUESTION_ID: a14d7233-f53e-4694-ba2d-ea6d439797de
QUESTION_KEY: add_norm_004_v2
BASE_QUESTION_KEYS: add_norm_004
QUESTION_TEXT: What is the purpose of the Normalization step in the Add & Norm sub-layer?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_add_norm_functions
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 35fed7c2-cc8c-479c-8c48-e6a56e5dc48f
OPTION_1: It sets mean to 0 and standard deviation to 1 to keep values in range
OPTION_2_ID: fc52493c-c58b-40dd-870c-7362fc41d7e0
OPTION_2: It converts token values into probability scores across the vocabulary
OPTION_3_ID: 73835164-912f-4a9e-8472-b2f80bca3800
OPTION_3: It expands token representations to capture richer contextual features
OPTION_4_ID: 7f9e029d-f68f-4701-9c1b-c57dddca4443
OPTION_4: It combines attention outputs with the original input embeddings
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because Normalization maintains numbers within the working range of [-1, 1] by setting the mean to 0 and the standard deviation to 1.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Add & Norm Sub-layer
QUESTION_ID: 5e7b4efc-4f97-4d0e-95dc-449703633e2b
QUESTION_KEY: add_norm_004_fill
BASE_QUESTION_KEYS: add_norm_004
QUESTION_TEXT: After the attention step, a token's values have become very large. The Add & Norm sub-layer applies \_\_\_\_\_\_\_ to correct this, ensuring the encoder's computations remain stable across all layers.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_add_norm_functions
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b05b75d0-fe73-4438-a0df-1e3c110f6fae
OPTION_1: Normalization — it rescales values to a stable range by setting mean to 0 and standard deviation to 1
OPTION_2_ID: bf92127c-79e1-4829-b89d-aa2895ad9839
OPTION_2: The Add operation — it dilutes large values by averaging them with the original input
OPTION_3_ID: 6da4bcd0-6318-4ce7-a496-e10ba6c8dad4
OPTION_3: Self-Attention — it redistributes attention weights to reduce extreme token values
OPTION_4_ID: 8b282214-d003-45de-91e7-4b9a00641550
OPTION_4: The Feed-Forward Network — it clips values that exceed the working range
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because Normalization in the Add & Norm sub-layer specifically addresses value instability by setting mean to 0 and standard deviation to 1, keeping values within the working range of [-1, 1]. The Add operation preserves original information rather than rescaling values, and Self-Attention and the FFN do not perform this stabilisation function.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Add & Norm Sub-layer
QUESTION_ID: 9210181f-f9f6-40ad-bea8-80267e616961
QUESTION_KEY: add_norm_004_tf_true
BASE_QUESTION_KEYS: add_norm_004
QUESTION_TEXT: If the Add operation in the Add & Norm sub-layer were removed, the encoder would risk losing the original input signal as it passes through multiple stacked layers.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_add_norm_functions
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9eedba61-27de-4828-a676-380381142ca5
OPTION_1: True
OPTION_2_ID: 6c4719cc-246b-429c-a918-37b53c943c0a
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 (True) is correct because the Add operation specifically combines attention outputs with the original input to preserve original information. Without it, only the transformed attention output would be passed forward, and the original input signal would be lost as the representation is modified across multiple stacked encoder layers.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Add & Norm Sub-layer
QUESTION_ID: 037a618f-60ee-4a65-af0c-5a9410bb3a1b
QUESTION_KEY: add_norm_004_tf_false
BASE_QUESTION_KEYS: add_norm_004
QUESTION_TEXT: If the Normalization step in Add & Norm were replaced with the Add operation applied twice, the encoder would still maintain stable value ranges across all its layers.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_add_norm_functions
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3624e5be-10a9-44af-a1bf-bcc796038184
OPTION_1: True
OPTION_2_ID: 65a6de19-a15e-4592-aa80-8143b732abb3
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 (False) is correct because the Add operation combines outputs with the original input to preserve information — it does not rescale values. Normalization is the specific operation that sets mean to 0 and standard deviation to 1 to keep values within the working range of [-1, 1]. Applying Add twice would not stabilise value ranges and could actually amplify them further.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Add & Norm Sub-layer
QUESTION_ID: 4cea5373-509b-40c1-a9f9-f61367d1da72
QUESTION_KEY: add_norm_004_sb_two
BASE_QUESTION_KEYS: add_norm_004
QUESTION_TEXT: Statement I: The Add operation in the Add & Norm sub-layer prevents information loss by reintroducing the original input alongside the attention output.\n\nStatement II: Without the Norm operation, values passing through multiple stacked encoder layers could grow unstable and fall outside a useful computational range.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_add_norm_functions
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9cce6587-d182-4517-a8d1-700281373b64
OPTION_1: Only Statement I is correct
OPTION_2_ID: dde24fe6-5d99-4a76-93e9-5b3617a92c6c
OPTION_2: Only Statement II is correct
OPTION_3_ID: af527d01-64b2-4b1c-b5e3-5c408f23e3ec
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: 6cfbd7bb-e4c9-4c65-a052-cfdc6082520e
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_3
EXPLANATION: Option 3 is correct because both statements are accurate and independently verifiable. Statement I describes the Add operation's distinct purpose — preventing information loss by combining the original input with attention outputs. Statement II describes the Norm operation's distinct purpose — preventing value instability across stacked layers by keeping values within the working range of [-1, 1]. These are separate claims about two different operations with different consequences.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Add and Norm
CONCEPT: add_and_norm_functions
QUESTION_ID: 0c8bee6a-75c1-4f55-bedb-a26dd13d073c
QUESTION_KEY: add_norm_004_multi
BASE_QUESTION_KEYS: add_norm_004
QUESTION_TEXT: Which of the following correctly describe operations performed in the Add & Norm sub-layer?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_add_norm_functions
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: aac1dc19-d54a-4977-bb7f-238443e2eb3a
OPTION_1: The Add operation combines attention outputs with the input to retain original information
OPTION_2_ID: 644b6af0-b130-4589-bd68-b2394e58b827
OPTION_2: The Norm operation sets mean to 0 and standard deviation to 1
OPTION_3_ID: e2d139a9-a577-441f-8fd9-121ff32316d3
OPTION_3: The Add operation converts token representations into probability distributions
OPTION_4_ID: eb2a6fe7-fa7f-4674-858b-7f97c0b11515
OPTION_4: The Norm operation expands representations to capture richer features
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: Options 1 and 2 are correct. The Add operation preserves original information by combining attention outputs with the input, and the Norm operation maintains values in the working range [-1, 1] by setting mean to 0 and standard deviation to 1. Options 3 and 4 describe functions not associated with Add & Norm.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Add & Norm Sub-layer
QUESTION_ID: 4b037e2a-80b8-448f-9618-7cca0403752e
QUESTION_KEY: add_norm_004_all
BASE_QUESTION_KEYS: add_norm_004
QUESTION_TEXT: An encoder is processing a long sentence through multiple stacked layers. After each attention step, the original token signal weakens and values become increasingly large. Which sub-layer is specifically designed to address both of these problems, and which of its operations handles each one?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_add_norm_functions
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3ad181c8-9793-4fd9-b415-d2790353f18a
OPTION_1: Add & Norm — the Add operation restores the original signal and Norm rescales values to a stable range
OPTION_2_ID: 4b09be6f-d3f6-462f-8843-e996d79fe1bd
OPTION_2: Multi-Head Attention — it reweights tokens to prevent signal loss and value inflation
OPTION_3_ID: 56c267fe-58ca-4346-9dbd-2fba07489b6f
OPTION_3: Feed-Forward Network — it compresses inflated values and reintroduces earlier token features
OPTION_4_ID: 3a65c356-9dc2-4624-a912-b2eafe911e90
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because the Add & Norm sub-layer directly addresses both problems: the Add operation combines attention outputs with the original input to prevent the original signal from weakening, and Normalization sets mean to 0 and standard deviation to 1 to keep values within the working range of [-1, 1]. Multi-Head Attention and the FFN do not perform these stabilisation functions.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Add and Norm
CONCEPT: add_and_norm_functions
QUESTION_ID: 958aedf5-5cbf-48be-adaa-a9be2c07aabf
QUESTION_KEY: add_norm_004_none
BASE_QUESTION_KEYS: add_norm_004
QUESTION_TEXT: Which of the following correctly describes a function of the Add & Norm sub-layer?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_add_norm_functions
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fb7eaba1-214e-4989-a5c5-bcc91e8c267a
OPTION_1: The Add operation converts attention outputs into probability scores over the vocabulary
OPTION_2_ID: a2e9bbd5-0570-4d46-ac5a-6ce54a2adc73
OPTION_2: The Norm operation expands token representations to capture richer contextual features
OPTION_3_ID: f4c9a831-cff6-4551-9caa-8e09ed9368dc
OPTION_3: The Add operation merges feed-forward outputs with positional encodings only
OPTION_4_ID: 46deae3f-3679-489f-b84a-6f78af8ecd92
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: Option 4 (None of the given options) is correct. The Add operation preserves original information by combining attention outputs with the input — not converting to probability scores or merging with positional encodings. Normalization sets mean to 0 and standard deviation to 1; it does not expand representations.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Add & Norm Sub-layer
QUESTION_ID: 155b2009-4319-49ff-a4b9-3ffd85901f5d
QUESTION_KEY: add_norm_004_match
BASE_QUESTION_KEYS: add_norm_004
QUESTION_TEXT: Match each operation in the Add & Norm sub-layer with the specific problem it solves in the encoder.\n\n| Operation | Problem It Solves |\n|---|---|\n| A. Add | |\n| B. Norm | |\n\n**Problems**\n1. Token values growing too large or too small, causing unstable computations across layers\n2. Original input signal being lost as attention transforms the token representation
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_add_norm_functions
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ad3586ef-a392-4af4-bd41-2767d040f05a
OPTION_1: A → 2, B → 1
OPTION_2_ID: 7b40a8f6-65e3-4e5d-b874-d0509001c2c7
OPTION_2: A → 1, B → 2
OPTION_3_ID: aea45510-e796-4f6b-9456-2b72e9f0f824
OPTION_3: A → 1, B → 1
OPTION_4_ID: 086f5ae8-a1ee-4a45-a705-3e8f0879a7a8
OPTION_4: A → 2, B → 2
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct. The Add operation (A) solves the problem of the original input signal being lost by combining attention outputs with the original input to preserve original information. The Norm operation (B) solves the problem of unstable value ranges by setting mean to 0 and standard deviation to 1 to keep values within the working range of [-1, 1].
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Feed-Forward Network
CONCEPT: feed_forward_network_purpose
QUESTION_ID: 4c254d74-4270-4f71-b6ea-9beeeb6b7f6a
QUESTION_KEY: ffn_purpose_005_v2
BASE_QUESTION_KEYS: ffn_purpose_005
QUESTION_TEXT: Which best describes what the Feed-Forward Network does to the representation of a word like "bat" after the attention layer?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: feed_forward_network_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 44178b42-2f60-46a0-86c0-e8d4e3775b04
OPTION_1: It expands the word into context-dependent features such as "cricket, game, sport" or "mammal, wings, night"
OPTION_2_ID: 9fcfc859-8f77-476e-97e4-cf72c73d458f
OPTION_2: It assigns attention scores to "bat" relative to every other token in the sentence
OPTION_3_ID: 3f65ad81-bb0f-4eb7-b5c6-127c05882e10
OPTION_3: It normalizes the embedding of "bat" so its values stay within the range [-1, 1]
OPTION_4_ID: 567cb9f8-2b06-42e4-a179-9f7c5342d5e5
OPTION_4: It maps the embedding of "bat" directly to a probability over the output vocabulary
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The Feed-Forward Network expands the representation to capture richer features — for example, expanding "bat" into "cricket, game, sport" or "mammal, wings, night" depending on context. Attention scoring, normalization, and vocabulary probability mapping are handled by other sub-layers.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Feed-Forward Network
QUESTION_ID: 9f912389-e708-4f54-a9ec-e69a3536c1a1
QUESTION_KEY: ffn_purpose_005_fill
BASE_QUESTION_KEYS: ffn_purpose_005
QUESTION_TEXT: After Self-Attention has determined that "bat" in a cricket sentence should focus on sport-related words, the Feed-Forward Network takes this contextualised representation and \_\_\_\_\_\_\_ it into features like "cricket, game, sport" to build a richer token representation.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: feed_forward_network_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 253c35f4-bdd1-44cd-8d3e-fa96f67840c0
OPTION_1: Expands — transforming the attention output into a richer set of context-dependent features
OPTION_2_ID: 157d15b1-2d43-4e8f-8b1d-1287292061e8
OPTION_2: Normalises — rescaling the attention output to keep values within a working range
OPTION_3_ID: 04639af6-0b38-4617-92c3-58ce7584ba72
OPTION_3: Compresses — reducing the attention output to a single summary vector for the token
OPTION_4_ID: cb9374b4-c846-4b66-92d0-f714aba5edc8
OPTION_4: Replaces — substituting the attention output with a fixed vocabulary embedding
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because the Feed-Forward Network expands the representation to capture richer and better features — for example, expanding "bat" in a cricket context into features like "cricket, game, sport." Normalisation is performed by the Add & Norm sub-layer, and the FFN neither compresses to a single vector nor replaces the attention output with a fixed embedding.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Feed-Forward Network
QUESTION_ID: cc31a711-80f9-412e-beb6-25a012ab3d6d
QUESTION_KEY: ffn_purpose_005_tf_true
BASE_QUESTION_KEYS: ffn_purpose_005
QUESTION_TEXT: If the Feed-Forward Network were removed from the encoder, the token representations produced after Multi-Head Attention would not be further transformed into richer, context-dependent feature sets.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: feed_forward_network_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7cc38dbf-6454-4de4-9869-3b07f89228d6
OPTION_1: True
OPTION_2_ID: f551ca44-f744-4bba-80c1-1d6378d1d6af
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 (True) is correct because the Feed-Forward Network's specific role is to further mix and transform the processed information from the attention layer and expand the representation to capture richer and better features. Without it, the encoder would output only the attention-processed representations without this additional enrichment step.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Feed-Forward Network
CONCEPT: feed_forward_network_purpose
QUESTION_ID: e0463d1c-bd52-4f96-8405-885a3f9b02bb
QUESTION_KEY: ffn_purpose_005_tf_false
BASE_QUESTION_KEYS: ffn_purpose_005
QUESTION_TEXT: The Feed-Forward Network computes attention scores between tokens to determine how much focus each word should give to every other word.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: feed_forward_network_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c8849c30-5160-4ab5-a6d5-8b3a083b419f
OPTION_1: True
OPTION_2_ID: 82dee9b0-f277-47ef-b2dc-032b948ca5eb
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. Computing attention scores between tokens is the role of Self-Attention within Multi-Head Attention, not the Feed-Forward Network. The FFN's role is to mix, transform, and expand the representation to capture richer features.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Transformer Architecture
SUB_TOPIC: Feed-Forward Network
CONCEPT: feed_forward_network_purpose
QUESTION_ID: 8f6c9d92-142a-4a3d-a502-193a32907d57
QUESTION_KEY: ffn_purpose_005_sb_two
BASE_QUESTION_KEYS: ffn_purpose_005
QUESTION_TEXT: Statement I: The Feed-Forward Network transforms and expands the attention output to capture richer features.\nStatement II: The Feed-Forward Network produces the final contextual embeddings by computing relationships between all tokens in the input.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: feed_forward_network_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ee22632e-6c4a-4fad-9c60-0f3237c78b6c
OPTION_1: Only Statement I
OPTION_2_ID: 133812b3-970b-43b8-937e-d2fd6e0b0c81
OPTION_2: Only Statement II
OPTION_3_ID: a06b101a-40d4-4c32-9c45-599c7253e33c
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: de105f85-bb2e-40d5-8d51-18232cbcdee2
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I accurately reflects the FFN's purpose — transforming and expanding the attention output to capture richer features. Statement II is false; computing relationships between tokens is the role of Self-Attention, not the FFN. The final contextual embeddings are the output of the full encoder stack, not the FFN alone.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Feed-Forward Network
QUESTION_ID: b0cd258c-51da-437c-a840-4405cab6e0d4
QUESTION_KEY: ffn_purpose_005_multi
BASE_QUESTION_KEYS: ffn_purpose_005
QUESTION_TEXT: The word "mercury" appears in two sentences: one about the planet and one about the chemical element. After Self-Attention has processed the context, which of the following outcomes would the Feed-Forward Network contribute to? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: feed_forward_network_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8428b8c8-e6a1-4590-8b61-7deb15a68103
OPTION_1: Expanding "mercury" into features like "planet, orbit, solar system" in the astronomy sentence
OPTION_2_ID: c8678b33-9484-443a-8bc5-ef243697fd1e
OPTION_2: Expanding "mercury" into features like "element, liquid, metal" in the chemistry sentence
OPTION_3_ID: e4200b5b-8828-4b9f-9fea-891e843ce16d
OPTION_3: Computing focus weights from "mercury" toward every other word in the sentence
OPTION_4_ID: bc32f11f-2a93-4356-a87c-70b1cb1ef901
OPTION_4: Normalising the "mercury" embedding to keep values within the working range of [-1, 1]
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: Options 1 and 2 are correct because the Feed-Forward Network expands representations to capture richer, context-dependent features — analogous to how "bat" expands into sport or animal features depending on context. Option 3 describes Self-Attention's role, and Option 4 describes the Normalization step in the Add & Norm sub-layer.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Feed-Forward Network
QUESTION_ID: e8eff391-e3d7-4bcc-9b2a-a3758a80fb5b
QUESTION_KEY: ffn_purpose_005_all
BASE_QUESTION_KEYS: ffn_purpose_005
QUESTION_TEXT: A student argues: "Once Self-Attention has determined which words to focus on, the encoder has all the information it needs — no further transformation is necessary." Which response best refutes this claim using the Feed-Forward Network's role?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: feed_forward_network_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1b78fe92-427a-4cdd-b94a-d802aa2c6a15
OPTION_1: The FFN is still needed because it further transforms the attention output and expands it into richer, context-dependent features
OPTION_2_ID: 24f2b897-13ab-43f0-b30d-4f002b01a3f3
OPTION_2: The FFN is still needed because it recomputes the attention weights to refine which words to focus on
OPTION_3_ID: d84f51df-87af-4e2d-8096-3b3f96c19b26
OPTION_3: The FFN is still needed because it normalises the attention output to prevent value instability
OPTION_4_ID: 2b0eedbd-c115-48c5-965f-99141cd8e52c
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because the Feed-Forward Network's role is to further mix and transform the processed information from the attention layer and expand the representation to capture richer and better features — a step that is distinct from and complementary to what Self-Attention does. Option 2 incorrectly attributes attention recomputation to the FFN, and Option 3 incorrectly attributes normalisation to the FFN rather than the Add & Norm sub-layer.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Feed-Forward Network
QUESTION_ID: e87b9f03-a899-4bb7-a5ec-b8866b7a0e84
QUESTION_KEY: ffn_purpose_005_none
BASE_QUESTION_KEYS: ffn_purpose_005
QUESTION_TEXT: Which of the following correctly describes the Feed-Forward Network's contribution to the encoder's processing of a contextualised token representation?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: feed_forward_network_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5514e414-b2e8-45d2-b950-2c0e8fbc9bd2
OPTION_1: It recomputes positional encodings to refresh token order information after attention
OPTION_2_ID: 1e1dac0f-d75c-40f2-8934-99ca8b00ae73
OPTION_2: It further transforms the attention output and expands it into richer feature representations
OPTION_3_ID: c534c29b-0899-465f-99e2-5b2a04599f7d
OPTION_3: It converts contextual embeddings into probability scores over the vocabulary
OPTION_4_ID: ccb394aa-1d14-4c94-afdc-49fba2c040a8
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 is correct because the Feed-Forward Network further mixes and transforms the processed information from the attention layer and expands the representation to capture richer and better features — for example, expanding "bat" into sport-related or animal-related features depending on context. Option 1 describes Positional Encoding, and Option 3 describes a decoder output step, not the FFN.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Understanding How LLMs Work
SUB_TOPIC: Transformer Architecture: The Encoder
CONCEPT: Encoder Sub-layers
QUESTION_ID: 7dd266ef-24b2-493a-bcb2-f00389a09cad
QUESTION_KEY: ffn_purpose_005_match
BASE_QUESTION_KEYS: ffn_purpose_005
QUESTION_TEXT: A token passes sequentially through the three encoder sub-layers. Match each sub-layer with the specific transformation it applies to the token representation.\n\n| Sub-layer | Transformation Applied |\n|---|---|\n| A. Multi-Head Attention | |\n| B. Add & Norm | |\n| C. Feed-Forward Network | |\n\n**Transformations**\n1. Expands the representation into richer, context-dependent features\n2. Rescales values to a stable range and reintroduces the original input signal\n3. Assigns context-aware focus weights by relating the token to every other token
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: feed_forward_network_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 95c56e03-e100-4c16-b52d-5f18f3fa89c6
OPTION_1: A → 3, B → 2, C → 1
OPTION_2_ID: 4be86278-4f88-4048-933e-b9dc9521b186
OPTION_2: A → 1, B → 2, C → 3
OPTION_3_ID: 9166c132-ed39-4841-9994-9faf68085089
OPTION_3: A → 3, B → 1, C → 2
OPTION_4_ID: 14bc7777-cf6c-41b0-af64-54ab51731d45
OPTION_4: A → 2, B → 3, C → 1
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct. Multi-Head Attention (A) assigns context-aware focus weights by relating each token to every other token in the sentence. Add & Norm (B) rescales values to a stable range via Normalization and reintroduces the original input signal via the Add operation. The Feed-Forward Network (C) expands the representation into richer, context-dependent features such as sport or animal associations for an ambiguous word.
BLOOM_LEVEL: ANALYZE
-END-
