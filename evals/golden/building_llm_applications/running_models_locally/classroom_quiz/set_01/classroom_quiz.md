TOPIC: Running Models Locally
SUB_TOPIC: Benefits of Running Models Locally
CONCEPT: benefits_running_models_locally
QUESTION_ID: 980ba750-0879-437c-9efc-da6e6f3a4d74
QUESTION_KEY: local_models_offline_benefit_01
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why can an AI chatbot running locally continue answering questions after the internet connection is lost?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_offline_local_model_benefit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: da804e03-635a-4bc9-8c9f-48a57caf85a0
OPTION_1: The model and the tool both run locally without any remote server
OPTION_2_ID: 56094258-8b20-41ae-bcdb-02fa9ec857a6
OPTION_2: The model automatically reduces its own RAM usage when offline
OPTION_3_ID: fd13655a-55d8-4ee3-9678-4a0b65005312
OPTION_3: The tool caches earlier chatbot replies for reuse when offline
OPTION_4_ID: 0e7f4a1f-dc92-4f76-848f-7095f7552558
OPTION_4: A one-time subscription fee unlocks a temporary offline mode
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because both the model and the tool running it operate entirely on the local computer, so no remote server connection is ever needed once the model is downloaded.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: A Powerful Computer
SUB_TOPIC: Understanding Model Sizes
CONCEPT: hardware_requirements_model_sizes
QUESTION_ID: e745dae5-c393-49b3-936f-2d90bad854d5
QUESTION_KEY: model_size_ram_match_02
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A laptop has exactly 8 GB of RAM and no dedicated GPU. Which model size is the best match for its capability?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: hardware_requirements_model_sizes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e2caaf54-4327-4727-aa77-a55ab78432bd
OPTION_1: 3B, since it only needs 4 GB and leaves the most headroom
OPTION_2_ID: 1accced6-0ad8-45f4-9c3b-75820095aefa
OPTION_2: 7B, since its 8 GB requirement fits the available RAM
OPTION_3_ID: c2d1a28c-1410-4dff-9966-41b30e717d5e
OPTION_3: 13B, since 16 GB is close enough to the available RAM
OPTION_4_ID: cbe47bde-d462-4bfc-9d12-af0040c35cd4
OPTION_4: 70B, since more parameters always mean a better fit
CORRECT_OPTION: OPTION_2
EXPLANATION: A 7B model needs 8 GB of RAM, which exactly matches the laptop's available memory, while 13B and 70B need far more RAM than is available.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Running Models Locally
SUB_TOPIC: Popular Models for Local Use
CONCEPT: popular_local_models_overview
QUESTION_ID: c14299b0-3123-4ce9-8f5a-957fc03c5052
QUESTION_KEY: coding_focused_model_03
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A developer wants to run a local model mainly for writing and explaining code. Which model best fits this need?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: select_model_for_coding_task
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3f19990c-00bb-474d-9384-36cc618beca8
OPTION_1: Mistral
OPTION_2_ID: 37fabbe2-80f7-490d-88c7-3ba739de6a51
OPTION_2: Phi-3
OPTION_3_ID: ded13f53-660b-4a24-8d93-699316787c16
OPTION_3: CodeLlama
OPTION_4_ID: 37e03629-72fd-40c4-9a11-1be99601b511
OPTION_4: LLaMA 3
CORRECT_OPTION: OPTION_3
EXPLANATION: CodeLlama is correct because it is built specifically for writing code and explaining code, unlike Mistral, which focuses on fast and efficient general responses, or Phi-3, which is valued for strong performance despite its small size.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Ollama
SUB_TOPIC: Step-by-Step Guide Using Ollama
CONCEPT: ollama_setup_workflow
QUESTION_ID: b9989d66-88ac-4d06-8291-b41dfe075f58
QUESTION_KEY: ollama_workflow_order_04
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What is the correct order of steps to get a chatbot running locally with Ollama?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ollama_setup_workflow
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 13df65e9-2372-4fd7-87c8-94141451edaf
OPTION_1: Install Ollama, then pull a model, then run the model
OPTION_2_ID: f8eb2541-5de3-412f-bd96-a8dd01e71cca
OPTION_2: Pull a model, then install Ollama, then run the model
OPTION_3_ID: e322d2f0-7672-4fa3-82a0-a47d8e161ba1
OPTION_3: Run a model, then install Ollama, then pull the model
OPTION_4_ID: c7072c40-f72a-4416-b681-13319bbeb085
OPTION_4: Install Ollama, then run the model, then pull a model
CORRECT_OPTION: OPTION_1
EXPLANATION: The guide sets out installing Ollama first, then pulling the model with a command like ollama pull, and only then running it with ollama run.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Running Models Locally
SUB_TOPIC: Benefits of Running Models Locally
CONCEPT: benefits_running_models_locally
QUESTION_ID: d263d701-a67c-401e-b815-f1e0119429a1
QUESTION_KEY: local_models_offline_benefit_01_v2
BASE_QUESTION_KEYS: local_models_offline_benefit_01
QUESTION_TEXT: Which benefit of running AI models locally means your data never leaves your computer?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_offline_local_model_benefit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1f0a8bba-441c-4380-8d37-d3bcd6546eed
OPTION_1: Privacy
OPTION_2_ID: 7d53dca1-8476-4e42-b0b4-9b5a89e53402
OPTION_2: Speed
OPTION_3_ID: 28c31d67-d438-405a-8467-169c373cf198
OPTION_3: Cost
OPTION_4_ID: 8548074e-dd97-42eb-85ff-8b56303e4eea
OPTION_4: Control
CORRECT_OPTION: OPTION_1
EXPLANATION: Privacy is correct because running the model locally means your data never leaves your own computer, unlike sending it to a remote server.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Running Models Locally
SUB_TOPIC: Benefits of Running Models Locally
CONCEPT: benefits_running_models_locally
QUESTION_ID: 797c279d-3e32-4437-addd-8e92f10006fc
QUESTION_KEY: local_models_offline_benefit_01_fill
BASE_QUESTION_KEYS: local_models_offline_benefit_01
QUESTION_TEXT: Running an AI model locally offers \_\_\_\_\_\_\_ because your data never leaves your computer.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_offline_local_model_benefit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0f094d30-6a1a-4c26-966a-d9f83280b927
OPTION_1: Privacy
OPTION_2_ID: 2951e5e2-259f-46a7-83da-95eb12c3ad82
OPTION_2: Speed
OPTION_3_ID: 0ee9cce0-18c9-4210-9b2b-4bd25024af72
OPTION_3: Cost
OPTION_4_ID: 17945883-ceef-4b79-a85b-690036a34b45
OPTION_4: Control
CORRECT_OPTION: OPTION_1
EXPLANATION: Privacy fits the blank because keeping data on your own computer without sending it elsewhere is described as the privacy benefit.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Running Models Locally
SUB_TOPIC: Benefits of Running Models Locally
CONCEPT: benefits_running_models_locally
QUESTION_ID: 5c8cc958-f463-4028-9d09-98362b8d7f99
QUESTION_KEY: local_models_offline_benefit_01_tf_true
BASE_QUESTION_KEYS: local_models_offline_benefit_01
QUESTION_TEXT: Running an AI model locally lets you use it without paying a monthly subscription fee.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_offline_local_model_benefit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 29e8f4ed-23fb-4f0c-890c-3a25f0b6dea8
OPTION_1: True
OPTION_2_ID: a69888a5-6966-4255-891e-a588f0824adf
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: True is correct because local models are free to use after the initial setup, with no subscription needed.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Running Models Locally
SUB_TOPIC: Benefits of Running Models Locally
CONCEPT: benefits_running_models_locally
QUESTION_ID: 51d4affe-c830-49af-be0e-1373f89264b0
QUESTION_KEY: local_models_offline_benefit_01_tf_false
BASE_QUESTION_KEYS: local_models_offline_benefit_01
QUESTION_TEXT: A locally running AI model must maintain an internet connection to generate responses.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_offline_local_model_benefit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e72896cf-e913-4423-82fa-2aee800613ce
OPTION_1: True
OPTION_2_ID: 4ffa4c98-71e6-498c-ba3c-798164889251
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: False is correct because a locally running model works completely offline once downloaded, requiring no internet connection.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Running Models Locally
SUB_TOPIC: Benefits of Running Models Locally
CONCEPT: benefits_running_models_locally
QUESTION_ID: 47bf7b49-cf05-40cc-8e57-597d72b2cc8e
QUESTION_KEY: local_models_offline_benefit_01_sb_two
BASE_QUESTION_KEYS: local_models_offline_benefit_01
QUESTION_TEXT: Statement I: Running an AI model locally keeps your data entirely on your own computer. Statement II: Running an AI model locally requires paying a monthly subscription fee. Which statement(s) are true?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_offline_local_model_benefit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0743b4d8-deeb-418f-9c1d-c8fb92ea1b16
OPTION_1: Only Statement I
OPTION_2_ID: c599e5dd-5f33-46c4-8e69-b057e90316ea
OPTION_2: Only Statement II
OPTION_3_ID: 288d99aa-34ba-49ab-836d-8865b72accb1
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 7b5a970d-8ea3-40fb-ad2a-7c4940544124
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because local models keep data on your own machine, while they remain free to use after setup with no subscription required.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Running Models Locally
SUB_TOPIC: Benefits of Running Models Locally
CONCEPT: benefits_running_models_locally
QUESTION_ID: e35c9008-615a-4c2a-9df0-03b112c601ea
QUESTION_KEY: local_models_offline_benefit_01_multi
BASE_QUESTION_KEYS: local_models_offline_benefit_01
QUESTION_TEXT: Which of these are benefits of running an AI model locally?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_offline_local_model_benefit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b4f14a76-8e8d-411a-954c-9ff9e9d672b2
OPTION_1: Your data never leaves your computer
OPTION_2_ID: b8713988-b592-4e2a-b89e-44e407727327
OPTION_2: Responses arrive instantly without internet delays
OPTION_3_ID: e59ae7bb-ace7-480f-97d4-924a4545aa3d
OPTION_3: It is free to use after the initial setup
OPTION_4_ID: 8c790e93-7b85-44dd-98c2-4222d5cd615d
OPTION_4: The model automatically updates itself over the internet
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Options 1, 2 and 3 are correct because privacy, speed and cost savings are the stated benefits of running models locally, while automatic internet updates are not mentioned.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Running Models Locally
SUB_TOPIC: Benefits of Running Models Locally
CONCEPT: benefits_running_models_locally
QUESTION_ID: d088ba58-0750-4159-8bf5-5d114d1d24a8
QUESTION_KEY: local_models_offline_benefit_01_all
BASE_QUESTION_KEYS: local_models_offline_benefit_01
QUESTION_TEXT: Which statement correctly describes a benefit of running an AI model locally?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_offline_local_model_benefit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: baa28e98-4357-448b-bdfa-a9009e2aa0a4
OPTION_1: Your data stays on your own computer
OPTION_2_ID: 6c9b4cc7-03d2-4494-926f-f784c85b8901
OPTION_2: You get instant responses without internet delays
OPTION_3_ID: 515570b8-9c97-46e8-979e-0771c1571642
OPTION_3: You avoid paying a monthly subscription fee
OPTION_4_ID: e3b72ed5-ce0c-4f03-ab38-ab4cb79b514f
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options is correct because privacy, speed and cost savings are all genuine benefits of running an AI model locally.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Running Models Locally
SUB_TOPIC: Benefits of Running Models Locally
CONCEPT: benefits_running_models_locally
QUESTION_ID: 20dfc247-1db5-4457-9900-7087ff0cee76
QUESTION_KEY: local_models_offline_benefit_01_none
BASE_QUESTION_KEYS: local_models_offline_benefit_01
QUESTION_TEXT: Which statement correctly describes running an AI model locally?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_offline_local_model_benefit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b0c65505-ef2c-4655-9bd4-69eaab54f4d1
OPTION_1: It requires a constant internet connection to respond
OPTION_2_ID: b57c0b1e-5ef3-4efd-935e-b22f3c7431b5
OPTION_2: It sends your data to a remote server for processing
OPTION_3_ID: 4b732e05-3d62-4371-bc4a-43ed8e62fa1a
OPTION_3: It always requires a paid monthly subscription
OPTION_4_ID: fa06cf55-4eac-42aa-917b-9b449c4f44b2
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because local models work offline, keep data on your computer, and are free to use after initial setup.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Running Models Locally
SUB_TOPIC: Benefits of Running Models Locally
CONCEPT: benefits_running_models_locally
QUESTION_ID: 50f0ff46-0752-433a-b979-3e9bd9ca91c9
QUESTION_KEY: local_models_offline_benefit_01_match
BASE_QUESTION_KEYS: local_models_offline_benefit_01
QUESTION_TEXT: Match each benefit in List I with its description in List II. List I: A. Privacy, B. Speed, C. Cost. List II: 1. Your data never leaves your computer, 2. No internet delays for responses, 3. Free to use after initial setup.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_offline_local_model_benefit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ab5f977c-fac5-480e-b1cc-b175740e7a50
OPTION_1: A-1, B-2, C-3
OPTION_2_ID: 24b1160f-b1f9-4229-9cb7-10fcb8cd2c24
OPTION_2: A-2, B-1, C-3
OPTION_3_ID: 069307f3-531d-4927-92b3-50b48f732974
OPTION_3: A-1, B-3, C-2
OPTION_4_ID: ee02fefc-4c72-41fe-ae84-5dca20e96f4b
OPTION_4: A-3, B-2, C-1
CORRECT_OPTION: OPTION_1
EXPLANATION: A-1, B-2, C-3 is correct because privacy means data stays on your computer, speed means no internet delays, and cost means free use after setup.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: A Powerful Computer
SUB_TOPIC: Understanding Model Sizes
CONCEPT: hardware_requirements_model_sizes
QUESTION_ID: d34284a7-ab86-4f07-b352-af2b386f4ca3
QUESTION_KEY: model_size_ram_match_02_v2
BASE_QUESTION_KEYS: model_size_ram_match_02
QUESTION_TEXT: A laptop has exactly 16 GB of RAM and is rated as a "good" laptop. Which model size fits this hardware exactly?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: hardware_requirements_model_sizes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5f6b5255-fbe5-456a-a02f-d954b2a1559e
OPTION_1: 3B, since it needs only 4 GB, well below the available RAM
OPTION_2_ID: b87365dd-cbbd-4b9a-aa53-82bffdaa3d2d
OPTION_2: 7B, since it needs 8 GB, well below the available RAM
OPTION_3_ID: 7b18ce5f-0a6f-4645-b42a-7fb420c68989
OPTION_3: 13B, since it needs 16 GB, matching the laptop exactly
OPTION_4_ID: d71ae2e2-b0d5-4a70-9495-627d89369a68
OPTION_4: 70B, since it needs 64 GB, far exceeding the laptop's RAM
CORRECT_OPTION: OPTION_3
EXPLANATION: A 13B model requires 16 GB of RAM, which exactly matches the laptop's memory, while 3B and 7B underuse the capacity and 70B far exceeds it.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: A Powerful Computer
SUB_TOPIC: Understanding Model Sizes
CONCEPT: hardware_requirements_model_sizes
QUESTION_ID: b47719c7-f7de-46ca-a30a-633a889e30bb
QUESTION_KEY: model_size_ram_match_02_fill
BASE_QUESTION_KEYS: model_size_ram_match_02
QUESTION_TEXT: A model size of \_\_\_\_\_\_\_ requires 16 GB of RAM to run.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: hardware_requirements_model_sizes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7f0bc39b-fac1-4f3c-9e6c-f68ee49c0be3
OPTION_1: 3B
OPTION_2_ID: 17992bc4-877b-4002-ba36-8873e26de90d
OPTION_2: 7B
OPTION_3_ID: 5c2e09a7-1700-4831-8457-18d711a34fbf
OPTION_3: 13B
OPTION_4_ID: 73580e35-d325-4374-ab7a-d13a74802943
OPTION_4: 70B
CORRECT_OPTION: OPTION_3
EXPLANATION: A 13B model needs 16 GB of RAM, unlike 3B (4 GB), 7B (8 GB), or 70B (64 GB+).
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: A Powerful Computer
SUB_TOPIC: Understanding Model Sizes
CONCEPT: hardware_requirements_model_sizes
QUESTION_ID: 4fef81d1-b286-4080-812b-d87cc286b366
QUESTION_KEY: model_size_ram_match_02_tf_true
BASE_QUESTION_KEYS: model_size_ram_match_02
QUESTION_TEXT: A 3B model requires 4 GB of RAM to run.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: hardware_requirements_model_sizes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7518306f-7fe3-45a3-9cf7-2e1cf0fb7bc5
OPTION_1: True
OPTION_2_ID: 9bdda7df-d9bb-48f8-99d5-46b4693b3d0e
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: The 3B model needs 4 GB of RAM, making this statement true.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: A Powerful Computer
SUB_TOPIC: Understanding Model Sizes
CONCEPT: hardware_requirements_model_sizes
QUESTION_ID: 2d081347-6dac-40b1-b12c-f8aa0e911fbc
QUESTION_KEY: model_size_ram_match_02_tf_false
BASE_QUESTION_KEYS: model_size_ram_match_02
QUESTION_TEXT: A 70B model requires 16 GB of RAM to run.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: hardware_requirements_model_sizes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4614eb38-5076-4273-a655-d8fecb46f0fc
OPTION_1: True
OPTION_2_ID: 76831e92-3e39-4d7d-b77c-0e2290d828e1
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: A 70B model actually needs 64 GB or more of RAM, not 16 GB, so this statement is false.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: A Powerful Computer
SUB_TOPIC: Understanding Model Sizes
CONCEPT: hardware_requirements_model_sizes
QUESTION_ID: eabea3f8-34ec-4d12-bcc5-2e3d7ae328a8
QUESTION_KEY: model_size_ram_match_02_sb_two
BASE_QUESTION_KEYS: model_size_ram_match_02
QUESTION_TEXT: Statement I: A 7B model requires 8 GB of RAM. Statement II: A 13B model requires 16 GB of RAM.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: hardware_requirements_model_sizes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 44e30715-3acb-4f10-a3cc-f919dbbd5bc2
OPTION_1: Only Statement I
OPTION_2_ID: 401b2a89-9314-4609-a19b-16da9b0c522f
OPTION_2: Only Statement II
OPTION_3_ID: 49808863-7ebb-4371-b808-dc5101dfcf94
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: dec7e23c-9f70-4d11-b5c8-83dce92a2114
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct since a 7B model needs 8 GB and a 13B model needs 16 GB of RAM.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: A Powerful Computer
SUB_TOPIC: Understanding Model Sizes
CONCEPT: hardware_requirements_model_sizes
QUESTION_ID: e696c808-38c3-4629-95a2-8e5f54b15844
QUESTION_KEY: model_size_ram_match_02_multi
BASE_QUESTION_KEYS: model_size_ram_match_02
QUESTION_TEXT: Which model sizes require at least 16 GB of RAM to run?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: hardware_requirements_model_sizes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8fcd0185-e352-484c-83f5-13ed3e7141bd
OPTION_1: 13B
OPTION_2_ID: d633d145-62f7-4922-9cfc-f3c1102e313f
OPTION_2: 70B
OPTION_3_ID: 8425a805-04de-4cf4-9182-8e68f91fb3fa
OPTION_3: 7B
OPTION_4_ID: 633df68d-f336-4f8e-a539-507263d7550d
OPTION_4: 3B
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: 13B needs 16 GB and 70B needs 64 GB or more, while 7B needs only 8 GB and 3B needs only 4 GB.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: A Powerful Computer
SUB_TOPIC: Understanding Model Sizes
CONCEPT: hardware_requirements_model_sizes
QUESTION_ID: c75fade0-5e6f-47de-af63-1d906028c876
QUESTION_KEY: model_size_ram_match_02_all
BASE_QUESTION_KEYS: model_size_ram_match_02
QUESTION_TEXT: Which of the following correctly pairs a model size with its RAM requirement?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: hardware_requirements_model_sizes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9359b690-1893-473a-9390-f0e45360b55a
OPTION_1: 3B requires 4 GB of RAM
OPTION_2_ID: 6f235052-d669-4659-a070-53a722525bf6
OPTION_2: 7B requires 8 GB of RAM
OPTION_3_ID: cbf6b0ee-630a-4039-b273-3e8ab1a380a2
OPTION_3: 13B requires 16 GB of RAM
OPTION_4_ID: 36b7d2d3-9f41-4e15-8cc6-b6d62b93bac4
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three pairings are correct, so All of the given options is the right choice.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: A Powerful Computer
SUB_TOPIC: Understanding Model Sizes
CONCEPT: hardware_requirements_model_sizes
QUESTION_ID: beb24d9f-d395-4cb9-b21d-19ce75af7946
QUESTION_KEY: model_size_ram_match_02_none
BASE_QUESTION_KEYS: model_size_ram_match_02
QUESTION_TEXT: Which of the following correctly pairs a model size with its RAM requirement?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: hardware_requirements_model_sizes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 68587817-a870-4f5d-97f4-030e858a46d7
OPTION_1: 3B requires 8 GB of RAM
OPTION_2_ID: b908c35a-05d3-462c-88c1-6b5c25daa473
OPTION_2: 7B requires 16 GB of RAM
OPTION_3_ID: 1552c8a8-25bb-4202-92fe-d4b44e609e67
OPTION_3: 13B requires 4 GB of RAM
OPTION_4_ID: 38fab0d8-bd60-4ae0-9e44-fa1f3b21f024
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three pairings are wrong since 3B needs 4 GB, 7B needs 8 GB, and 13B needs 16 GB, so None of the given options is correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: A Powerful Computer
SUB_TOPIC: Understanding Model Sizes
CONCEPT: hardware_requirements_model_sizes
QUESTION_ID: 1891374c-dd34-4eea-a699-738d7053bf96
QUESTION_KEY: model_size_ram_match_02_match
BASE_QUESTION_KEYS: model_size_ram_match_02
QUESTION_TEXT: List I
A. 3B model
B. 7B model
C. 13B model
D. 70B model
List II
1. 4 GB of RAM
2. 8 GB of RAM
3. 16 GB of RAM
4. 64 GB or more of RAM
Match each model size in List I to its RAM requirement in List II.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: hardware_requirements_model_sizes
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8d9c9f6f-9b12-49f1-bbc7-f7dffb735cd8
OPTION_1: A-1, B-2, C-3, D-4
OPTION_2_ID: 365a78b5-72e5-4f5f-8b99-95a19470bc8b
OPTION_2: A-2, B-1, C-4, D-3
OPTION_3_ID: 29fd087d-5c1f-434b-a959-fd2a92131c78
OPTION_3: A-1, B-3, C-2, D-4
OPTION_4_ID: 2403a391-b6ef-48d5-9da8-1d87b5985017
OPTION_4: A-4, B-3, C-2, D-1
CORRECT_OPTION: OPTION_1
EXPLANATION: The correct mapping is A-1, B-2, C-3, D-4 since 3B needs 4 GB, 7B needs 8 GB, 13B needs 16 GB, and 70B needs 64 GB or more.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Running Models Locally
SUB_TOPIC: Popular Models for Local Use
CONCEPT: popular_local_models_overview
QUESTION_ID: 0c606248-15c3-4cd6-b4dc-d2a226c97123
QUESTION_KEY: coding_focused_model_03_v2
BASE_QUESTION_KEYS: coding_focused_model_03
QUESTION_TEXT: A developer needs a local model known for fast, efficient responses. Which model fits best?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: select_model_for_coding_task
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4ed93fd6-9aac-42f0-bbf8-8b0353545f87
OPTION_1: Mistral
OPTION_2_ID: 4dc3a61c-561b-4559-954f-ac61d53915ed
OPTION_2: Phi-3
OPTION_3_ID: eaf96a35-dbdc-410d-8feb-b48f04b87acf
OPTION_3: CodeLlama
OPTION_4_ID: b9e62140-ba28-49ea-ac47-b050631bfa60
OPTION_4: LLaMA 3
CORRECT_OPTION: OPTION_1
EXPLANATION: Mistral is correct because it is recognized for fast and efficient responses, unlike CodeLlama which is built for code tasks, Phi-3 which is valued for smart performance despite its small size, and LLaMA 3 which handles general conversations and reasoning
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Running Models Locally
SUB_TOPIC: Popular Models for Local Use
CONCEPT: popular_local_models_overview
QUESTION_ID: c3213a8c-b269-4ac7-8f9b-9abe6afbeaa0
QUESTION_KEY: coding_focused_model_03_fill
BASE_QUESTION_KEYS: coding_focused_model_03
QUESTION_TEXT: \_\_\_\_\_\_\_ is the model best known for writing code and explaining code.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: select_model_for_coding_task
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0ec46ebe-4909-42b8-9de9-c3b1ecec10e1
OPTION_1: Mistral
OPTION_2_ID: e37ad3c4-2776-411e-bf44-53ccaa90ca0b
OPTION_2: Phi-3
OPTION_3_ID: 24bef4b3-587a-4753-ad4f-e7fc6192f624
OPTION_3: CodeLlama
OPTION_4_ID: 67f82769-1ddd-4701-89ad-115ba04743fb
OPTION_4: LLaMA 3
CORRECT_OPTION: OPTION_3
EXPLANATION: CodeLlama is correct because it is specifically built for writing code and explaining code, unlike the other models which focus on general conversation, speed, or compact performance
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Running Models Locally
SUB_TOPIC: Popular Models for Local Use
CONCEPT: popular_local_models_overview
QUESTION_ID: cb3d04c8-7c8c-41c5-aa48-61c1b38484d0
QUESTION_KEY: coding_focused_model_03_tf_true
BASE_QUESTION_KEYS: coding_focused_model_03
QUESTION_TEXT: CodeLlama is good at writing code and explaining code.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: select_model_for_coding_task
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 00f6a8a3-ff92-48dd-856f-10b0061267f9
OPTION_1: True
OPTION_2_ID: c11633f5-e02e-4b92-8a1c-1a42f6786a55
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This is true because CodeLlama is described as being good at writing code and explaining code
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Running Models Locally
SUB_TOPIC: Popular Models for Local Use
CONCEPT: popular_local_models_overview
QUESTION_ID: cc2be195-b9fd-4d03-83ce-469b2432ec47
QUESTION_KEY: coding_focused_model_03_tf_false
BASE_QUESTION_KEYS: coding_focused_model_03
QUESTION_TEXT: Mistral is the model best suited for writing code and explaining code.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: select_model_for_coding_task
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3127f0d2-d6f4-40f2-9def-3a07686da8b1
OPTION_1: True
OPTION_2_ID: 7a25fd8a-53e2-44b1-ac44-5f5d07fa8b43
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This is false because Mistral is good at fast, efficient responses, while CodeLlama is the model built for writing and explaining code
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Running Models Locally
SUB_TOPIC: Popular Models for Local Use
CONCEPT: popular_local_models_overview
QUESTION_ID: 8c3134d6-c195-4d0f-b4ee-8423669e0780
QUESTION_KEY: coding_focused_model_03_sb_two
BASE_QUESTION_KEYS: coding_focused_model_03
QUESTION_TEXT: Statement I: CodeLlama is well suited for writing and explaining code. Statement II: LLaMA 3 is well suited for writing and explaining code. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: select_model_for_coding_task
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d358c19f-d494-40ee-8e97-10c9bba63f2d
OPTION_1: Only Statement I
OPTION_2_ID: 712d8c61-3f0b-41ea-beef-7a1ef1bf9656
OPTION_2: Only Statement II
OPTION_3_ID: 30de50fa-4be6-463b-b287-e7a3a9ecc9c8
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: f69a397f-70b3-4186-9c3e-f6abb2f08440
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because CodeLlama is built for writing and explaining code, while LLaMA 3 is good at general conversations, coding, and reasoning rather than specifically code writing and explaining
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Running Models Locally
SUB_TOPIC: Popular Models for Local Use
CONCEPT: popular_local_models_overview
QUESTION_ID: c41eb5df-a480-4f0b-a4f5-9af714c96323
QUESTION_KEY: coding_focused_model_03_multi
BASE_QUESTION_KEYS: coding_focused_model_03
QUESTION_TEXT: Which of the following are true about CodeLlama?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: select_model_for_coding_task
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3149c474-16b6-4330-9d1f-561c58ec473e
OPTION_1: CodeLlama is made by Meta
OPTION_2_ID: 4891c8d0-a9ee-4914-b7b0-ff6011d2f068
OPTION_2: CodeLlama has a size of 7B
OPTION_3_ID: 2dbd0819-3d2b-4f86-be56-133558ff6982
OPTION_3: CodeLlama is good at writing code
OPTION_4_ID: db82e10d-8001-42a9-aecf-328f3a033493
OPTION_4: CodeLlama is good at fast, efficient responses
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: CodeLlama is made by Meta, comes in a 7B size, and is good at writing code, while fast and efficient responses describe Mistral, not CodeLlama
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Running Models Locally
SUB_TOPIC: Popular Models for Local Use
CONCEPT: popular_local_models_overview
QUESTION_ID: 274483b9-70b1-42ae-9c54-87c21a27deaa
QUESTION_KEY: coding_focused_model_03_all
BASE_QUESTION_KEYS: coding_focused_model_03
QUESTION_TEXT: Which of the following is true about CodeLlama?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: select_model_for_coding_task
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 43b1c7b7-bb73-4bea-8b6e-8b5383eda620
OPTION_1: CodeLlama is made by Meta
OPTION_2_ID: e4c2d96d-c964-418f-bdfd-ae89e5f55350
OPTION_2: CodeLlama is good at writing code
OPTION_3_ID: 07ef6ebc-ac20-4ab3-b629-cc7b14358692
OPTION_3: CodeLlama is good at explaining code
OPTION_4_ID: e86304df-7a03-4c87-a28b-88a5b453cb71
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct because CodeLlama is made by Meta and is good at both writing code and explaining code
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Running Models Locally
SUB_TOPIC: Popular Models for Local Use
CONCEPT: popular_local_models_overview
QUESTION_ID: cc5331c0-13f7-46b3-8a26-4cccacb28a1c
QUESTION_KEY: coding_focused_model_03_none
BASE_QUESTION_KEYS: coding_focused_model_03
QUESTION_TEXT: Which of the following is true about Mistral for coding tasks?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: select_model_for_coding_task
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f2015c14-255e-4d71-bfa5-439836ad8418
OPTION_1: Mistral is specifically built for writing code
OPTION_2_ID: 4049cb2c-82be-455e-acbb-a542c99e0604
OPTION_2: Mistral is made by Meta
OPTION_3_ID: 0410516d-519d-4033-91a8-277c916e1daa
OPTION_3: Mistral is specifically built for explaining code
OPTION_4_ID: 3603d0cc-4f41-40d7-9ca2-6d1d25128411
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options are correct because Mistral is made by Mistral AI and is known for fast, efficient responses rather than being specifically built for writing or explaining code
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Running Models Locally
SUB_TOPIC: Popular Models for Local Use
CONCEPT: popular_local_models_overview
QUESTION_ID: c434624f-2000-4993-82e7-d78ab02f0a50
QUESTION_KEY: coding_focused_model_03_match
BASE_QUESTION_KEYS: coding_focused_model_03
QUESTION_TEXT: Match each model in List I with its known strength in List II. List I: A. LLaMA 3, B. Mistral, C. Phi-3, D. CodeLlama. List II: 1. Fast and efficient responses, 2. Smart performance despite small size, 3. Writing and explaining code, 4. General conversations, coding, and reasoning
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: select_model_for_coding_task
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e90f8f58-3fbc-4b02-a270-cd2034065f65
OPTION_1: A-4, B-1, C-2, D-3
OPTION_2_ID: 19395099-f381-4a80-ad8b-995c45e6c731
OPTION_2: A-1, B-4, C-3, D-2
OPTION_3_ID: 540627ab-7627-40dd-bfd9-821760d141e2
OPTION_3: A-2, B-3, C-1, D-4
OPTION_4_ID: 3ad1288a-18ea-4ea4-a4f8-fa1e66130221
OPTION_4: A-3, B-2, C-4, D-1
CORRECT_OPTION: OPTION_1
EXPLANATION: A-4, B-1, C-2, D-3 is correct because LLaMA 3 is good at general conversations, coding, and reasoning, Mistral is good at fast and efficient responses, Phi-3 is smart despite its small size, and CodeLlama is good at writing and explaining code
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Ollama
SUB_TOPIC: Step-by-Step Guide Using Ollama
CONCEPT: ollama_setup_workflow
QUESTION_ID: 2da1b5b2-82d1-4e2c-9251-4ca7a9c467ee
QUESTION_KEY: ollama_workflow_order_04_v2
BASE_QUESTION_KEYS: ollama_workflow_order_04
QUESTION_TEXT: Which step comes immediately after installing Ollama in the local setup workflow?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ollama_setup_workflow
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a5bd995f-406d-40e9-99fd-5cba4a304765
OPTION_1: Pulling the model using the ollama pull command
OPTION_2_ID: 6a014166-47cd-4042-b397-0ef5d5080eea
OPTION_2: Running the model using the ollama run command
OPTION_3_ID: 72e52a5f-86c6-42b2-ab60-bce361649ee0
OPTION_3: Checking memory usage with free -h
OPTION_4_ID: f732bb9c-79e6-4436-9b20-cadc4abb6a9d
OPTION_4: Removing a model using the ollama rm command
CORRECT_OPTION: OPTION_1
EXPLANATION: Pulling the model with ollama pull is the step that follows installing Ollama, before the model can be run.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Ollama
SUB_TOPIC: Step-by-Step Guide Using Ollama
CONCEPT: ollama_setup_workflow
QUESTION_ID: 5259cfd6-fc39-442f-9b1e-7cec97a44e9c
QUESTION_KEY: ollama_workflow_order_04_fill
BASE_QUESTION_KEYS: ollama_workflow_order_04
QUESTION_TEXT: After installing Ollama, the command ollama \_\_\_\_\_\_\_ is used to download a model before running it.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ollama_setup_workflow
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a2d0d766-abe0-45c4-812d-cef5c970dd3b
OPTION_1: pull
OPTION_2_ID: 17096ffc-9693-4226-921e-95aa6fb8f871
OPTION_2: run
OPTION_3_ID: abde47fd-17df-41a8-b237-bbf059293001
OPTION_3: list
OPTION_4_ID: 0351ec77-abb7-4668-b606-f7e615371cb0
OPTION_4: rm
CORRECT_OPTION: OPTION_1
EXPLANATION: The word "pull" completes the command ollama pull, which downloads a model before it is run.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Ollama
SUB_TOPIC: Step-by-Step Guide Using Ollama
CONCEPT: ollama_setup_workflow
QUESTION_ID: cfeba871-1090-49ca-9690-7f092afb5cdb
QUESTION_KEY: ollama_workflow_order_04_tf_true
BASE_QUESTION_KEYS: ollama_workflow_order_04
QUESTION_TEXT: Ollama must be installed before a model can be pulled or run
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ollama_setup_workflow
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 687fe606-cf83-4853-8a58-21168dfef728
OPTION_1: True
OPTION_2_ID: ae6b88be-b2ac-47c7-949f-4328339d9e92
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: True, installing Ollama is the first step, done before pulling or running any model.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Ollama
SUB_TOPIC: Step-by-Step Guide Using Ollama
CONCEPT: ollama_setup_workflow
QUESTION_ID: 4fb6ff3a-4701-4ded-b3f5-ef6b090e9b4e
QUESTION_KEY: ollama_workflow_order_04_tf_false
BASE_QUESTION_KEYS: ollama_workflow_order_04
QUESTION_TEXT: A model is run with ollama run before it is downloaded with ollama pull
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ollama_setup_workflow
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ae9eecb9-02c0-467b-ad38-fe8c6da3e8a3
OPTION_1: True
OPTION_2_ID: af8468d3-c426-442e-bc20-16427200a72d
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: False, a model is first pulled with ollama pull and only afterward run with ollama run.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Ollama
SUB_TOPIC: Step-by-Step Guide Using Ollama
CONCEPT: ollama_setup_workflow
QUESTION_ID: 9d02fe47-1d4c-47dc-8585-f76de2993ee4
QUESTION_KEY: ollama_workflow_order_04_sb_two
BASE_QUESTION_KEYS: ollama_workflow_order_04
QUESTION_TEXT: Statement I: Ollama is installed on the computer before a model is pulled. Statement II: A model is run using ollama run before it is downloaded using ollama pull. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ollama_setup_workflow
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 92578659-8378-4cad-9e86-62327ac6fdde
OPTION_1: Only Statement I
OPTION_2_ID: fa3377f5-c2f6-4db8-8da0-cbf8a80f8b48
OPTION_2: Only Statement II
OPTION_3_ID: e824be70-8bd0-496e-a6f7-19fd4232f086
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: e7e8999a-b491-4dc9-a31c-9bb48e0af10f
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct, since Ollama is installed first, and a model must be pulled before it is run, contradicting Statement II.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Ollama
SUB_TOPIC: Step-by-Step Guide Using Ollama
CONCEPT: ollama_setup_workflow
QUESTION_ID: 7c1c4b86-3003-49e7-988c-085912be2844
QUESTION_KEY: ollama_workflow_order_04_multi
BASE_QUESTION_KEYS: ollama_workflow_order_04
QUESTION_TEXT: Which of these statements about the Ollama setup workflow are correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: ollama_setup_workflow
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fcc60595-1ea6-421e-8f20-e165be2e54fb
OPTION_1: Ollama is installed before a model is pulled
OPTION_2_ID: ca2b4b4d-868f-4898-b057-6295af9cffb7
OPTION_2: A model is downloaded using the ollama pull command
OPTION_3_ID: 0ca3304c-8e3f-478c-80d6-2c6b09b2685e
OPTION_3: A model is run using the ollama run command
OPTION_4_ID: d49edf18-35cd-4766-8017-bd7457cef9b7
OPTION_4: A model is run before Ollama is installed
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Installing Ollama comes first, pulling uses ollama pull, and running uses ollama run, making OPTION_1, OPTION_2 and OPTION_3 correct while OPTION_4 reverses the order.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Ollama
SUB_TOPIC: Step-by-Step Guide Using Ollama
CONCEPT: ollama_setup_workflow
QUESTION_ID: 0d1d2961-f45c-4679-9de6-5e7d0c9068f2
QUESTION_KEY: ollama_workflow_order_04_all
BASE_QUESTION_KEYS: ollama_workflow_order_04
QUESTION_TEXT: Which of these statements about the Ollama setup workflow are true?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ollama_setup_workflow
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 72ace24d-7ec4-4054-8993-9d0fccfd8b55
OPTION_1: Ollama is installed as the first step of the workflow
OPTION_2_ID: d973ec97-c870-4ac5-bb2f-802e93ab7b1f
OPTION_2: A model is downloaded using the ollama pull command
OPTION_3_ID: 05fa0aa8-bfab-42e0-be60-437d8999cf6d
OPTION_3: A model is run using the ollama run command
OPTION_4_ID: 998c7649-5805-40b1-9c11-d5ea860585c7
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three statements are true, since installing Ollama, pulling with ollama pull, and running with ollama run are the three steps of the workflow, so All of the given options is correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Ollama
SUB_TOPIC: Step-by-Step Guide Using Ollama
CONCEPT: ollama_setup_workflow
QUESTION_ID: e9042fc8-ce7b-41cc-9825-9d14570cae35
QUESTION_KEY: ollama_workflow_order_04_none
BASE_QUESTION_KEYS: ollama_workflow_order_04
QUESTION_TEXT: Which of these statements about the Ollama setup workflow is true?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ollama_setup_workflow
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2b8310a6-0b68-4c6f-8473-ff333384762b
OPTION_1: A model is run before Ollama is installed
OPTION_2_ID: e8f671dc-d2cd-49a0-b17b-1908964c1130
OPTION_2: A model is pulled only after it has already been run
OPTION_3_ID: 252d3f55-668a-483f-9445-8d83b3f4dd83
OPTION_3: Ollama is installed only after a model is downloaded
OPTION_4_ID: 3a83d451-65ed-4300-b5a0-a0fd96436942
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three statements reverse the actual order, since Ollama is installed first, then a model is pulled, then run, so None of the given options is correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Ollama
SUB_TOPIC: Step-by-Step Guide Using Ollama
CONCEPT: ollama_setup_workflow
QUESTION_ID: 440d6e37-fa5f-4973-b1cc-02ac4fb39570
QUESTION_KEY: ollama_workflow_order_04_match
BASE_QUESTION_KEYS: ollama_workflow_order_04
QUESTION_TEXT: Match each workflow step in List I with its corresponding action in List II. List I: A. Install Ollama, B. Pull a Model, C. Run the Model. List II: 1. Type ollama run deepseek-r1:8b, 2. Download and install software from ollama.com, 3. Type ollama pull deepseek-r1:8b
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ollama_setup_workflow
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6280f8c1-c94d-4467-944c-140d9121dd4c
OPTION_1: A-2, B-3, C-1
OPTION_2_ID: a9ede26c-4ffc-4dd8-bac0-be6b028f5527
OPTION_2: A-1, B-2, C-3
OPTION_3_ID: f733f76c-d0d8-4cac-a36e-6cf5b1b7addc
OPTION_3: A-3, B-1, C-2
OPTION_4_ID: f1f8a15d-b418-4b4b-b1c9-8f5f3c717432
OPTION_4: A-2, B-1, C-3
CORRECT_OPTION: OPTION_1
EXPLANATION: A-2, B-3, C-1 is correct because Ollama is installed via ollama.com, a model is pulled with ollama pull, and it is run with ollama run.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
