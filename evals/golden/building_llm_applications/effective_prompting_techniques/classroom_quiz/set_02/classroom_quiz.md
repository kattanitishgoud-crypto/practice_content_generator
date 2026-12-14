TOPIC: Prompt Engineering
SUB_TOPIC: Prompt Chaining
CONCEPT: understanding_prompt_chaining
QUESTION_ID: 3db5af6d-61fb-42ab-a6d4-26c867361dfd
QUESTION_KEY: pq_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why does prompt chaining produce a more coherent and accurate final result compared to a single large prompt?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_prompt_chaining
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c37648d4-54ca-4b64-ace1-2097a4b64118
OPTION_1: It sends all subtasks to the model simultaneously, allowing parallel processing
OPTION_2_ID: 3d115e40-5c11-44fc-8e4c-6aef2d6e3450
OPTION_2: It breaks a task into smaller prompts where each output feeds the next, guiding the model step by step
OPTION_3_ID: 430174e9-c4e7-4ef2-977d-5037cb65a496
OPTION_3: It stores intermediate outputs in a database so the model can retrieve them on demand
OPTION_4_ID: 5dcb3ae4-e6e7-4dee-a0ef-96b6bf50de60
OPTION_4: It replaces the model's context window with a structured memory system for long tasks
CORRECT_OPTION: OPTION_2
EXPLANATION: Prompt chaining works by splitting a task into smaller prompts and passing the output of one prompt as the input to the next, which guides the model toward a more coherent and accurate final result.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Prompt Chaining
CONCEPT: implementing_chaining_steps
QUESTION_ID: b200b861-4c0e-42dd-9456-abe70fd6af9d
QUESTION_KEY: pq_002
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A developer wants to build a prompt chain that summarizes a topic, generates questions from the summary, and combines both into a revision sheet. Which approach correctly applies `prompt chaining` to this task?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_prompt_chaining_technique
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 69a8e459-ad4e-46ae-b065-cc97c71044fb
OPTION_1: Write one large prompt combining all three goals and let the model split the work
OPTION_2_ID: ccc904d0-f3e8-4b30-a89b-b0a46355bc02
OPTION_2: Split the task into subtasks, write a prompt for each, and feed each output into the next step
OPTION_3_ID: 7ee105f1-70b1-472f-b915-f146ac45c6e3
OPTION_3: Write separate prompts for each subtask but run them independently without sharing outputs
OPTION_4_ID: 243b844c-336f-4335-9fe9-ae825dd64bf2
OPTION_4: Generate the revision sheet first, then derive the summary and questions from it
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 correctly applies prompt chaining — the task is split into logical subtasks (summarize, generate questions, combine), a prompt is written for each, and the output of each step becomes the input for the next, producing a coherent final result.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: PromptBase Marketplace
CONCEPT: understanding_promptbase_marketplace
QUESTION_ID: 9f1dbbac-f906-419f-be5b-d2a6c514fbb4
QUESTION_KEY: pq_004
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which best describes what PromptBase is?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_promptbase_marketplace
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a72e5187-3270-4468-bc66-51797842847c
OPTION_1: An open-source library for generating and testing prompts locally
OPTION_2_ID: 24674940-412e-4daa-a7ea-3923a42c441c
OPTION_2: A marketplace where people can buy and sell high-quality prompts for AI tools
OPTION_3_ID: 377cc9dc-0335-4035-9e37-2b46c14b9250
OPTION_3: A fine-tuning platform that trains custom AI models on user-supplied prompts
OPTION_4_ID: 73fb726b-2980-46fc-819e-d3bcd83cf1f1
OPTION_4: A browser extension that automatically improves prompts before sending them to an AI
CORRECT_OPTION: OPTION_2
EXPLANATION: PromptBase is a marketplace website where people can buy and sell high-quality prompts for AI tools such as ChatGPT, DALL-E, and Midjourney.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: PromptBase Marketplace
CONCEPT: getting_started_promptbase
QUESTION_ID: 2efc8480-4c1b-45ae-826d-b6254f7c9d44
QUESTION_KEY: pq_005
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why should a seller use relevant keywords when uploading prompts to PromptBase?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: getting_started_promptbase
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9b8a790f-5563-473b-88b1-14e0453e92a9
OPTION_1: To satisfy the platform's mandatory quality-review checklist before a prompt is published
OPTION_2_ID: ed45e993-b396-43e0-b549-966fa5c785a2
OPTION_2: To set the price tier automatically based on the prompt's subject matter
OPTION_3_ID: 7a99c763-9c92-42f8-9653-d6b730d194cf
OPTION_3: To make the prompts easier for people to find
OPTION_4_ID: d78531a6-3d67-4f99-9188-042bf8b68da4
OPTION_4: To link the prompt to a specific AI tool such as ChatGPT or Midjourney
CORRECT_OPTION: OPTION_3
EXPLANATION: Using relevant keywords when uploading prompts to PromptBase ensures that people can find those prompts easily when searching the marketplace.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Effective Prompting Tips
CONCEPT: applying_clarity_in_prompts
QUESTION_ID: 213d93c9-028b-4e25-8614-70687d481912
QUESTION_KEY: pq_006
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: How does the precise prompt "Describe the parts of a human cell in 3 sentences: nucleus, cytoplasm, and membrane" improve on the generic prompt "Describe a cell"?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_clarity_in_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 640f63e1-3c81-493d-89f9-981ebc079673
OPTION_1: It adds background information about the intended audience so the AI can adjust its reading level
OPTION_2_ID: 86fd621e-adb1-4997-8590-09b5c785f24a
OPTION_2: It specifies a format and tone, which falls under the output guidance principle
OPTION_3_ID: 18eea6b1-2e5d-44da-92b3-12355166bfba
OPTION_3: It uses simple and clear wording that tells the AI exactly what is wanted, including scope and specific parts
OPTION_4_ID: b8ad9d0a-f132-47bd-a8a5-f8b9f7cb22db
OPTION_4: It provides a reusable template structure so the prompt can be applied to other biology topics
CORRECT_OPTION: OPTION_3
EXPLANATION: Clarity means using simple and clear wording so the AI understands exactly what you want; the precise cell prompt achieves this by naming the specific parts and limiting the response to 3 sentences.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Prompt Chaining
CONCEPT: understanding_prompt_chaining
QUESTION_ID: 517c4974-9154-46b4-bff6-adb590c07ed1
QUESTION_KEY: pq_001_v2
BASE_QUESTION_KEYS: pq_001
QUESTION_TEXT: In prompt chaining, what role does the output of one prompt play in the overall process?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_prompt_chaining
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7ee6f25d-f6bb-4269-b7da-44d7c8bf23f9
OPTION_1: It becomes the input for the next prompt in the sequence
OPTION_2_ID: 8100dc49-670f-4145-a8ae-e382a3d7aedc
OPTION_2: It is discarded and the model starts fresh at each step
OPTION_3_ID: c174ac20-7f39-4aa1-a278-7be86b1a1709
OPTION_3: It is stored externally and retrieved only at the final step
OPTION_4_ID: 268110e9-079f-48b3-ba94-dadee54376d2
OPTION_4: It is sent back to the user for approval before continuing
CORRECT_OPTION: OPTION_1
EXPLANATION: In prompt chaining, the output of one prompt is passed sequentially as the input to the next prompt, guiding the model step by step toward a coherent final result.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Prompt Chaining
CONCEPT: Prompt Chaining Mechanics
QUESTION_ID: a33a2530-d96c-4350-bfcc-9ce542c9d37e
QUESTION_KEY: pq_001_fill
BASE_QUESTION_KEYS: pq_001
QUESTION_TEXT: A developer uses prompt chaining to build a study tool. After Step 1 generates a topic summary, Step 2 fails to produce relevant questions. What is the most likely cause of this failure?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_prompt_chaining
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f9c396f1-1372-4f1a-a79f-3ea52cf3a3a2
OPTION_1: Step 2 did not receive Step 1's summary as its input
OPTION_2_ID: e0446639-db00-41b4-97a6-103fed9172b3
OPTION_2: Step 1 produced too many bullet points in the summary
OPTION_3_ID: bde28985-1b6c-4b11-bd1b-7b2a361558f4
OPTION_3: The model was not given a system-level instruction
OPTION_4_ID: 37cb782b-ee75-4128-bc9d-57c3b1ef36f9
OPTION_4: Step 2 used a different AI model than Step 1
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. In prompt chaining, each step depends on receiving the previous step's output as its input. If Step 2 did not receive Step 1's summary, it lacks the context needed to generate relevant questions — breaking the chain.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Prompt Chaining
CONCEPT: understanding_prompt_chaining
QUESTION_ID: e84d959c-74e5-4c17-ac14-d8c86a305e6a
QUESTION_KEY: pq_001_tf_true
BASE_QUESTION_KEYS: pq_001
QUESTION_TEXT: Prompt chaining involves breaking a task into a series of smaller prompts, where each prompt's output feeds into the next.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_prompt_chaining
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b686beed-3c6c-4d20-9368-eb271c8e3f4a
OPTION_1: True
OPTION_2_ID: 812c0d46-c926-4e27-b50e-b8f5fbb18388
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true. Prompt chaining is defined as breaking a task into smaller prompts and passing the output of one prompt sequentially as the input to the next.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Prompt Chaining
CONCEPT: understanding_prompt_chaining
QUESTION_ID: f345e68f-3871-482f-b0a5-c65ac9d7c743
QUESTION_KEY: pq_001_tf_false
BASE_QUESTION_KEYS: pq_001
QUESTION_TEXT: In prompt chaining, all subtasks are submitted to the model at the same time in a single combined prompt.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_prompt_chaining
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e207ed97-4902-4c75-bd79-966ea9c12a90
OPTION_1: True
OPTION_2_ID: 5d19602e-e230-4c64-ad95-0f825080c17c
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. Prompt chaining does not submit all subtasks simultaneously; instead, it passes the output of one prompt sequentially as the input to the next prompt.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Prompt Chaining
CONCEPT: Prompt Chaining Mechanics
QUESTION_ID: a489b1d5-d8df-4c15-bfb6-8af2cff541eb
QUESTION_KEY: pq_001_sb_two
BASE_QUESTION_KEYS: pq_001
QUESTION_TEXT: Statement I: Prompt chaining improves output coherence by breaking a complex task into smaller, sequentially connected prompts.\n\nStatement II: Prompt chaining can be applied to tasks beyond revision sheets, such as any multi-step workflow where earlier outputs inform later steps.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_prompt_chaining
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fc78c016-32d7-4ccc-ba32-b141f29bb646
OPTION_1: Only Statement I
OPTION_2_ID: 1790e7ed-f68b-4c7f-a0ef-72468686cc7b
OPTION_2: Only Statement II
OPTION_3_ID: b3f99ea5-0fd7-42bc-af8b-f98c77e55a0a
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 2b44aa55-a6ce-408a-af3b-879f809d48f9
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct. Statement I reflects the core definition — prompt chaining breaks tasks into smaller prompts connected sequentially to produce more coherent results. Statement II is a valid inference: since the technique is defined by its sequential output-to-input structure, it applies to any multi-step workflow where earlier outputs inform later steps, not just revision sheets.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Prompt Chaining
CONCEPT: Prompt Chaining Mechanics
QUESTION_ID: b110f08e-735e-43b2-9645-313d78b84c71
QUESTION_KEY: pq_001_multi
BASE_QUESTION_KEYS: pq_001
QUESTION_TEXT: A developer is building a prompt chain to generate a research brief. Which of the following practices correctly apply the principles of prompt chaining? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_prompt_chaining
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e55cd936-2d3d-4d0f-9125-e271e48413c5
OPTION_1: Dividing the research brief task into distinct logical subtasks
OPTION_2_ID: 5bf843a3-a74f-4b93-aea1-36390e021c04
OPTION_2: Feeding the outline generated in Step 1 as input into Step 2
OPTION_3_ID: 78d3e0df-9d71-439f-91ef-424e874e0bad
OPTION_3: Writing a focused prompt tailored to each individual subtask
OPTION_4_ID: 448beb3f-704b-4512-9a01-7a693fbb803a
OPTION_4: Collecting all subtask outputs and combining them in a single final prompt without sequential passing
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are correct. Prompt chaining requires dividing the task into logical subtasks, writing a focused prompt for each, and passing each step's output as input to the next. OPTION_4 contradicts prompt chaining — it describes a batch approach rather than the sequential output-to-input flow that defines the technique.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Prompt Chaining
CONCEPT: Prompt Chaining Mechanics
QUESTION_ID: bf4eb436-1098-4b02-b76b-c344bdb6c061
QUESTION_KEY: pq_001_all
BASE_QUESTION_KEYS: pq_001
QUESTION_TEXT: Which of the following correctly describes a benefit of using prompt chaining over a single combined prompt for a complex task?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_prompt_chaining
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 61b7eb0b-c54b-4575-8eac-94e29647dc11
OPTION_1: It allows each step to be focused and refined before the next step begins
OPTION_2_ID: f5f9c04d-3ab7-41e4-a64b-73ea152d8b89
OPTION_2: It eliminates the need to write any prompts after the first step
OPTION_3_ID: 108f0db1-931e-4468-b533-5c0ea94921f1
OPTION_3: It guarantees the model will never produce incorrect outputs
OPTION_4_ID: 8f43f7f1-5b5a-44c9-a810-c9cc4266fe3c
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Prompt chaining allows each subtask to be handled by a focused prompt, and the output of each step can be reviewed and refined before being passed to the next — this is what guides the model toward a more coherent and accurate final result. OPTION_2 and OPTION_3 are false: chaining requires a prompt for every step, and no technique guarantees error-free outputs.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Prompt Chaining
CONCEPT: Prompt Chaining Mechanics
QUESTION_ID: 60c43e49-b386-40f3-ad99-e379685fe456
QUESTION_KEY: pq_001_none
BASE_QUESTION_KEYS: pq_001
QUESTION_TEXT: A developer wants to use prompt chaining to produce a final report. Which of the following approaches correctly implements prompt chaining?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_prompt_chaining
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 24159f1b-ed83-496c-b91f-a517963def6d
OPTION_1: Write one large prompt combining all subtasks and submit it once
OPTION_2_ID: 77eaa3bf-9a64-4576-af17-80a0746c4877
OPTION_2: Run all subtask prompts in parallel and merge their outputs manually
OPTION_3_ID: e5c577a0-606d-418f-b34c-62d71686fd70
OPTION_3: Generate the final report first, then create earlier steps to justify it
OPTION_4_ID: 9e4d2f00-05fc-45de-af28-6da6b520b69e
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. None of the listed approaches implements prompt chaining. Prompt chaining requires splitting the task into subtasks, writing a prompt for each, and passing each step's output sequentially as input to the next. OPTION_1 avoids chaining entirely, OPTION_2 runs steps in parallel rather than sequentially, and OPTION_3 reverses the required order.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Prompt Chaining
CONCEPT: Prompt Chaining — Revision Sheet Example
QUESTION_ID: 06914a37-16b6-412b-8a3f-3841719bbe15
QUESTION_KEY: pq_001_match
BASE_QUESTION_KEYS: pq_001
QUESTION_TEXT: In the revision sheet example, each chain step serves a distinct purpose. Match each step in Column A with the role it plays in the chain in Column B.\n\n| Column A | Column B |\n|---|---|\n| A. Chain Step 1 | 1. Uses both the summary and questions to produce the final output |\n| B. Chain Step 2 | 2. Produces the initial content that all later steps depend on |\n| C. Chain Step 3 | 3. Transforms the first step's output into a new form of content |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_prompt_chaining
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c1edd3fe-c552-4bfc-aa20-b525a3161d44
OPTION_1: A-2, B-3, C-1
OPTION_2_ID: de4116a4-1447-4724-a3e8-3828bcd05cd0
OPTION_2: A-1, B-3, C-2
OPTION_3_ID: ea588f54-a0ab-46ab-bf7c-f5758b666c48
OPTION_3: A-3, B-2, C-1
OPTION_4_ID: aa032f28-fb60-4bc9-8fc3-ef440e8e9423
OPTION_4: A-2, B-1, C-3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Chain Step 1 produces the summary — the initial content all later steps depend on (A-2). Chain Step 2 takes that summary and transforms it into exam questions — a new form of content derived from Step 1's output (B-3). Chain Step 3 consumes both the summary and questions to produce the final revision sheet (C-1), demonstrating how later steps can draw on multiple earlier outputs.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Prompt Chaining
CONCEPT: implementing_chaining_steps
QUESTION_ID: 79e9b9a1-8c19-47f1-a8cf-e6d2c75d6d68
QUESTION_KEY: pq_002_v2
BASE_QUESTION_KEYS: pq_002
QUESTION_TEXT: In prompt chaining, what happens to the output of one prompt step?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_prompt_chaining_technique
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 93202ab1-fb8e-45bf-9a3b-2808ffb43f9b
OPTION_1: It is discarded and each step starts fresh with the original input
OPTION_2_ID: 88f55849-d94a-4372-9770-52060edee74c
OPTION_2: It is passed as the input to the next prompt in the sequence
OPTION_3_ID: 7f0b0393-f4b8-4b82-bb97-9f79cfaa73fd
OPTION_3: It is stored separately and only used in the very final step
OPTION_4_ID: 5d6c2fee-3387-4cb0-b7c2-8bce518d8245
OPTION_4: It is averaged with other outputs before being passed forward
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct. In prompt chaining, the output of each step is passed sequentially as the input to the next step, allowing the model to build on previous results toward a coherent final output.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Prompt Chaining
CONCEPT: Prompt Chaining Mechanics
QUESTION_ID: 3af5e169-01d3-475a-adc0-0116a67e1d99
QUESTION_KEY: pq_002_fill
BASE_QUESTION_KEYS: pq_002
QUESTION_TEXT: A prompt chain for writing a report has three steps: outline, draft, and polish. The polish step produces generic content unrelated to the draft. Which correction would most directly fix this problem?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_prompt_chaining_technique
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5dc54648-2f81-419f-981f-ddc7692e36e0
OPTION_1: Pass the draft output explicitly as input to the polish step's prompt
OPTION_2_ID: 519fa382-2bcc-4fbe-8455-125a13de8769
OPTION_2: Rewrite the outline step to include more detail
OPTION_3_ID: fb975544-67c2-4d4d-8c77-e7cd6e5e8c25
OPTION_3: Combine the draft and polish steps into a single prompt
OPTION_4_ID: 361cf92f-3451-4d78-8dcd-7ac53b6a2581
OPTION_4: Run the polish step before the draft step to set expectations
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. In prompt chaining, each step must receive the previous step's output as its input. If the polish step is producing generic content, it is not receiving the draft as input. Explicitly passing the draft output into the polish step's prompt restores the sequential dependency that defines prompt chaining.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Prompt Chaining
CONCEPT: implementing_chaining_steps
QUESTION_ID: 1dec4ffd-c867-4ccd-9f9c-7bf5cc47cacf
QUESTION_KEY: pq_002_tf_true
BASE_QUESTION_KEYS: pq_002
QUESTION_TEXT: In prompt chaining, a complex task is split into smaller subtasks, and each subtask's output is fed as input to the next prompt step.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_prompt_chaining_technique
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 49cb84aa-802d-4499-afa0-f8763faf2159
OPTION_1: True
OPTION_2_ID: 21b2de9d-ad75-48cd-bfd8-4e352a1389fd
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. Prompt chaining involves splitting a task into smaller logical subtasks, writing a prompt for each, and passing each step's output as the input to the next step sequentially.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Prompt Chaining
CONCEPT: implementing_chaining_steps
QUESTION_ID: a0f81ccd-e8b4-4a25-a638-5e12f561eb17
QUESTION_KEY: pq_002_tf_false
BASE_QUESTION_KEYS: pq_002
QUESTION_TEXT: In prompt chaining, all subtasks are run independently without sharing outputs between steps.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_prompt_chaining_technique
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 014883a6-dad1-4cc8-b1fe-74b97424f350
OPTION_1: True
OPTION_2_ID: 8ad25ddb-acdd-4c54-a0c2-9fba23e4a141
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. Prompt chaining explicitly requires that the output of each step is passed as input to the next step; running subtasks independently without sharing outputs is not prompt chaining.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Prompt Chaining
CONCEPT: implementing_chaining_steps
QUESTION_ID: 19d2fad8-41af-4ea1-ae05-891802143047
QUESTION_KEY: pq_002_sb_two
BASE_QUESTION_KEYS: pq_002
QUESTION_TEXT: **Statement I:** The first implementation step of prompt chaining is to split the task into smaller, logical subtasks.\n\n**Statement II:** In prompt chaining, each prompt step runs in parallel and outputs are merged at the end.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_prompt_chaining_technique
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: abd4abb6-b0d2-437b-949b-8bad5457fa43
OPTION_1: Only Statement I
OPTION_2_ID: 8092668a-9365-4193-a33d-f2ac7abf32b7
OPTION_2: Only Statement II
OPTION_3_ID: 7a72e366-cd6d-47ab-b3c5-22720737cd76
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: b477952d-0b19-43a2-b684-c0796461050c
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I is true — the first implementation step is splitting the task into smaller logical subtasks. Statement II is false — prompt chaining is sequential, not parallel; each step's output feeds into the next step individually.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Prompt Chaining
CONCEPT: implementing_chaining_steps
QUESTION_ID: 434b7cbb-3f90-4232-9f77-ba4191e33632
QUESTION_KEY: pq_002_multi
BASE_QUESTION_KEYS: pq_002
QUESTION_TEXT: Which of the following are correct implementation steps of prompt chaining? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_prompt_chaining_technique
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 59685ad9-ab8e-41b5-a7a8-00fdb7232bdc
OPTION_1: Split the task into smaller, logical subtasks
OPTION_2_ID: f2cc9ed9-ee8b-4f82-8bc5-02c616116e6b
OPTION_2: Write clear prompts for each individual step
OPTION_3_ID: b286096b-f0d5-40e6-83a4-352acb24b626
OPTION_3: Pass the output of one step as input to the next step
OPTION_4_ID: cb6a5d4e-098d-4213-851d-76b5f670aefb
OPTION_4: Combine all subtasks into a single prompt before running
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: OPTION_1, OPTION_2, and OPTION_3 are correct. The three implementation steps of prompt chaining are: splitting the task into logical subtasks, writing clear prompts for each step, and passing each step's output sequentially as input to the next. OPTION_4 describes a single-prompt approach, which is the opposite of prompt chaining.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Prompt Chaining
CONCEPT: implementing_chaining_steps
QUESTION_ID: 2b0a849d-8b75-47dc-a264-de2e2c226022
QUESTION_KEY: pq_002_all
BASE_QUESTION_KEYS: pq_002
QUESTION_TEXT: Which of the following correctly describe characteristics of prompt chaining?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_prompt_chaining_technique
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e7d430a1-d4c2-41df-b03a-65b2aae0d532
OPTION_1: A complex task is broken down into a series of smaller prompts
OPTION_2_ID: 9018887f-8f89-4ec0-bf1c-429c2f10247e
OPTION_2: The output of one prompt step becomes the input for the next step
OPTION_3_ID: b84b4ab2-6d1d-49d6-bd38-4ce1067605b7
OPTION_3: The technique guides the model to produce a more coherent final result
OPTION_4_ID: fe08c286-21f8-460f-a4e0-514011c94368
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. Prompt chaining is defined as breaking a task into smaller prompts, using each step's output as the next step's input, and this sequential approach guides the model toward a more coherent and accurate final result — all three statements are accurate.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Prompt Chaining
CONCEPT: Prompt Chaining Mechanics
QUESTION_ID: 4843cf64-fe5f-4988-9445-13d2c5490262
QUESTION_KEY: pq_002_none
BASE_QUESTION_KEYS: pq_002
QUESTION_TEXT: Which of the following correctly describes a valid implementation of prompt chaining for a three-step task?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_prompt_chaining_technique
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fb3fc927-6aa7-437c-a072-286b43d34ec7
OPTION_1: Submit all three subtask prompts together and let the model sequence them internally
OPTION_2_ID: 06a4f4be-ae35-4461-b9f7-de60ef2a47db
OPTION_2: Run the three subtask prompts simultaneously and select the best output
OPTION_3_ID: 38820add-ce33-44d5-b5e8-60eeed7adb3c
OPTION_3: Write the final-step prompt first, then reverse-engineer the earlier steps from it
OPTION_4_ID: 8e1585e0-4385-44c8-857d-c64cde05907b
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. A valid prompt chain splits the task into subtasks, writes a focused prompt for each, and passes each step's output sequentially as input to the next. OPTION_1 delegates sequencing to the model rather than controlling it externally, OPTION_2 runs steps in parallel rather than sequentially, and OPTION_3 reverses the required order — none of these implement prompt chaining correctly.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Prompt Chaining
CONCEPT: Prompt Chaining — Revision Sheet Example
QUESTION_ID: 3d7fd4d7-71cd-4fcc-9673-e0408d96b409
QUESTION_KEY: pq_002_match
BASE_QUESTION_KEYS: pq_002
QUESTION_TEXT: Each implementation step of prompt chaining has a distinct role in the workflow. Match each step in Column A with the action it describes in Column B.\n\n| Column A | Column B |\n|---|---|\n| A. First implementation step | 1. Ensures each subtask has a dedicated, focused instruction |\n| B. Second implementation step | 2. Connects the steps so earlier outputs inform later ones |\n| C. Third implementation step | 3. Identifies the boundaries of each subtask before any prompting begins |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: apply_prompt_chaining_technique
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 80fc4acc-5a62-491b-bad8-c73fe8c1132b
OPTION_1: A-3, B-1, C-2
OPTION_2_ID: c2aa1c06-b7e9-4a22-aedb-893efe4afe5c
OPTION_2: A-1, B-3, C-2
OPTION_3_ID: 6adbd0db-3660-43d0-95d4-f7b82224673a
OPTION_3: A-2, B-1, C-3
OPTION_4_ID: 406d9c27-c3e2-434b-9033-b8eaa25bb0c2
OPTION_4: A-3, B-2, C-1
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The first implementation step is splitting the task into subtasks — identifying boundaries before any prompting begins (A-3). The second step is writing clear prompts for each subtask — ensuring each has a focused instruction (B-1). The third step is passing each step's output as input to the next — connecting the steps so earlier outputs inform later ones (C-2).
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: PromptBase
CONCEPT: PromptBase Platform
QUESTION_ID: a13f9386-e0cb-4f31-ad09-1a841b7640cf
QUESTION_KEY: pq_004_v2
BASE_QUESTION_KEYS: pq_004
QUESTION_TEXT: A freelancer wants to monetize the prompts they have developed for image generation and chatbot tasks. Which platform would best serve this goal based on its described purpose?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_promptbase_marketplace
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fad50cd9-9f80-462b-9729-d6071727a3c7
OPTION_1: PromptBase, because it is a marketplace for buying and selling AI prompts
OPTION_2_ID: be23ee33-44e0-40bb-968e-4ac5589efd79
OPTION_2: GitHub, because it hosts open-source code and scripts for developers
OPTION_3_ID: dd6a84cf-5e3f-4dee-a9fa-f338307a0d80
OPTION_3: Hugging Face, because it provides pre-trained models for download
OPTION_4_ID: 2becdf2b-0a4f-4444-9fe9-cf4f3f4d72a8
OPTION_4: Google Colab, because it runs Python notebooks in the cloud
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. PromptBase is specifically described as a marketplace where people can buy and sell high-quality prompts for AI tools. It directly serves a freelancer's goal of monetizing prompts — the other options are platforms for code hosting, model distribution, or cloud computing, not prompt sales.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: PromptBase Marketplace
CONCEPT: understanding_promptbase_marketplace
QUESTION_ID: 953c0c94-af02-44ce-8306-420639b80649
QUESTION_KEY: pq_004_fill
BASE_QUESTION_KEYS: pq_004
QUESTION_TEXT: PromptBase is a \_\_\_\_\_\_\_ where people can buy and sell high-quality prompts for AI tools.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_promptbase_marketplace
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 57607f46-7f32-4585-8da0-b34f00cb2ff2
OPTION_1: marketplace website
OPTION_2_ID: 2f53c0b1-543b-4e7e-a2d1-2fcb12978884
OPTION_2: open-source library
OPTION_3_ID: a5250cfb-2110-4487-aa3e-8a8f54f4f438
OPTION_3: fine-tuning platform
OPTION_4_ID: a4ea1b4f-f05c-4a86-bfda-256e41d99eab
OPTION_4: browser extension
CORRECT_OPTION: OPTION_1
EXPLANATION: PromptBase is described as a marketplace website — the correct fill-in is "marketplace website" — where people can buy and sell high-quality prompts for AI tools.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: PromptBase Marketplace
CONCEPT: understanding_promptbase_marketplace
QUESTION_ID: 389c9b77-c446-4273-a1ea-4ddb366eec30
QUESTION_KEY: pq_004_tf_true
BASE_QUESTION_KEYS: pq_004
QUESTION_TEXT: Free prompts are available on PromptBase in addition to paid ones.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_promptbase_marketplace
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 85ad0d08-ce58-4a3a-b7e7-655d428605c1
OPTION_1: True
OPTION_2_ID: 73fb9e11-2974-40ff-a81b-b31eb83be55b
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is True. PromptBase is primarily a buy-and-sell marketplace, but free prompts are also available on the platform.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: PromptBase Marketplace
CONCEPT: understanding_promptbase_marketplace
QUESTION_ID: dcf27810-e5d6-4c81-9a3b-e80e2b2dbc9f
QUESTION_KEY: pq_004_tf_false
BASE_QUESTION_KEYS: pq_004
QUESTION_TEXT: PromptBase is a fine-tuning platform that trains custom AI models on user-supplied prompts.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_promptbase_marketplace
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c23376df-d985-49e6-a174-5d3b7cb51bf9
OPTION_1: True
OPTION_2_ID: dab89f18-c87b-4921-8c3b-4927cca9e5a4
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is False. PromptBase is a marketplace website for buying and selling prompts — it does not train or fine-tune AI models.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: PromptBase Marketplace
CONCEPT: understanding_promptbase_marketplace
QUESTION_ID: 498969b6-8593-4497-be9f-68a53b2defdd
QUESTION_KEY: pq_004_sb_two
BASE_QUESTION_KEYS: pq_004
QUESTION_TEXT: Statement I: PromptBase allows users to both buy and sell prompts for AI tools.\nStatement II: PromptBase only hosts prompts for text-based AI tools and excludes image-generation tools.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_promptbase_marketplace
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 10d37c78-4e59-4b7a-bfd2-0001b4d22d1c
OPTION_1: Only Statement I
OPTION_2_ID: f985da11-8581-46de-b318-648214e690d7
OPTION_2: Only Statement II
OPTION_3_ID: ce177511-0d3b-4122-87bd-46201ab95d16
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 285860c5-65ea-4d1a-a9a4-18eabc9c0ff2
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct — PromptBase is a marketplace where people can buy and sell prompts. Statement II is false because PromptBase explicitly supports image-generation tools such as DALL-E and Midjourney alongside text-based tools.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: PromptBase Marketplace
CONCEPT: understanding_promptbase_marketplace
QUESTION_ID: 5b1edd34-006f-46ae-8c47-a6576aa93e70
QUESTION_KEY: pq_004_multi
BASE_QUESTION_KEYS: pq_004
QUESTION_TEXT: Which of the following are true about PromptBase? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_promptbase_marketplace
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d4cecc5a-03d8-40b8-bd7a-251432a8041f
OPTION_1: It is a marketplace website for buying and selling prompts
OPTION_2_ID: dc5c8f8e-9e84-420f-86fb-0048276bd816
OPTION_2: It supports AI tools such as ChatGPT, DALL-E, and Midjourney
OPTION_3_ID: 5d69b8fa-c9bf-4154-b106-3c96dd1d75b3
OPTION_3: It requires users to fine-tune an AI model before uploading prompts
OPTION_4_ID: f1c243b3-2fbd-4194-b626-d0f9dd5fd754
OPTION_4: Free prompts are available on the platform alongside paid ones
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: Options 1, 2, and 4 are correct. PromptBase is a marketplace website where prompts for tools like ChatGPT, DALL-E, and Midjourney can be bought and sold, and free prompts are also available. Option 3 is false — no fine-tuning of AI models is involved.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: PromptBase
CONCEPT: PromptBase Platform
QUESTION_ID: 0714ee6c-be60-47b8-bab4-562b8747f6f6
QUESTION_KEY: pq_004_all
BASE_QUESTION_KEYS: pq_004
QUESTION_TEXT: A user is deciding whether to join PromptBase as a seller. Which of the following statements about the platform would correctly inform that decision?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_promptbase_marketplace
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5179184f-8873-4652-901b-ed890de765b6
OPTION_1: Prompts can be listed for image tools such as DALL-E and Midjourney, not only text tools like ChatGPT
OPTION_2_ID: 5ae733e1-1a18-47e4-aa2a-ad50183b05d9
OPTION_2: Free prompts can be offered on the platform alongside paid listings
OPTION_3_ID: 00464e13-c0fc-4782-990f-bdddfb5a7191
OPTION_3: Adding relevant keywords to a listing helps buyers find the seller's prompts
OPTION_4_ID: 36e178f2-a33a-45a2-b9ae-9cb1857eeccb
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. Each statement is independently accurate: PromptBase covers prompts for image tools such as DALL-E and Midjourney as well as ChatGPT; free prompts are available on the platform alongside paid ones; and using relevant keywords is a stated getting-started step so buyers can find a seller's prompts easily.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: PromptBase
CONCEPT: PromptBase Platform
QUESTION_ID: 83e6e447-5e1e-4902-9de9-4c4d741cb758
QUESTION_KEY: pq_004_none
BASE_QUESTION_KEYS: pq_004
QUESTION_TEXT: A student is evaluating platforms to share and monetize AI prompts. Which of the following platform descriptions matches PromptBase?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_promptbase_marketplace
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 792c2b1b-e156-4ebf-abdb-77042f350f7a
OPTION_1: A plugin that automatically improves prompts before sending them to an AI model
OPTION_2_ID: 88982468-8786-439e-8a7b-4261cf9f1761
OPTION_2: A community forum where users discuss prompting strategies without buying or selling
OPTION_3_ID: 5c7390ec-5b2f-447c-af44-a8e357d65726
OPTION_3: A training platform that fine-tunes AI models using user-submitted prompt datasets
OPTION_4_ID: be9c35ab-e742-4f74-99cc-5c75146ec89b
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct. PromptBase is a marketplace where people can buy and sell high-quality prompts for AI tools — it is not a plugin, a discussion forum, or a model fine-tuning platform. Each distractor describes a plausible but incorrect type of platform, requiring the learner to apply their understanding of what PromptBase actually does.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: PromptBase
CONCEPT: PromptBase — Getting Started
QUESTION_ID: 8d3aabde-57e5-463c-a3a0-753feeeba79f
QUESTION_KEY: pq_004_match
BASE_QUESTION_KEYS: pq_004
QUESTION_TEXT: Each getting-started step on PromptBase serves a specific purpose for sellers. Match each action in Column A with the outcome it achieves in Column B.\n\n| Column A | Column B |\n|---|---|\n| A. Make an account and set up your profile | 1. Helps buyers locate your prompts when searching the marketplace |\n| B. Upload clear, creative, and tested prompts | 2. Establishes your identity and presence as a seller on the platform |\n| C. Use relevant keywords | 3. Ensures the prompts you offer meet the quality standard buyers expect |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_promptbase_marketplace
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c5cdfbe4-cdcd-4497-af06-991148717299
OPTION_1: A-2, B-3, C-1
OPTION_2_ID: be266b86-3c39-4ec4-8e59-e25adcc11791
OPTION_2: A-1, B-2, C-3
OPTION_3_ID: 96310d59-39eb-4ed5-b5df-98a4ef1c8236
OPTION_3: A-3, B-1, C-2
OPTION_4_ID: c6179cb0-5563-4d11-a338-d6c2b777b3b4
OPTION_4: A-2, B-1, C-3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Creating an account establishes your seller identity on the platform (A-2). Uploading clear, creative, and tested prompts ensures the quality buyers expect (B-3). Using relevant keywords helps buyers find your prompts when searching the marketplace (C-1).
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: PromptBase
CONCEPT: PromptBase — Getting Started
QUESTION_ID: 8fe39497-80e2-48e9-8220-a885d60e22bf
QUESTION_KEY: pq_005_v2
BASE_QUESTION_KEYS: pq_005
QUESTION_TEXT: A seller on PromptBase notices their prompts are not appearing in search results despite being high quality. Which getting-started recommendation, if overlooked, most directly explains this problem?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: getting_started_promptbase
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4bf4eedd-4ffc-49b0-9acd-ea7f5bdb52ea
OPTION_1: Not using relevant keywords when uploading the prompts
OPTION_2_ID: ee76053f-9c25-4935-a446-50e79284fd51
OPTION_2: Not setting up a complete profile before uploading
OPTION_3_ID: 289f8266-986f-417f-a51f-0f326b2b728a
OPTION_3: Uploading prompts that have not been tested beforehand
OPTION_4_ID: 2c4c564b-e332-41bb-b58c-4ad4e3af0956
OPTION_4: Listing prompts at a price higher than the marketplace average
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. PromptBase advises sellers to use relevant keywords so that people can find their prompts easily. If a seller skips this step, their prompts will not surface in search results regardless of quality — making keyword use the most direct explanation for the discoverability problem described.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: PromptBase
CONCEPT: PromptBase — Getting Started
QUESTION_ID: be4b720d-6ff5-491f-8394-7b3679353604
QUESTION_KEY: pq_005_fill
BASE_QUESTION_KEYS: pq_005
QUESTION_TEXT: A new PromptBase seller has created high-quality prompts and set up their profile, but buyers cannot find their listings. Which missing action from the getting-started steps most directly explains this?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: getting_started_promptbase
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6267169b-1274-48ac-a754-254c2c6827bb
OPTION_1: The seller did not add relevant keywords to their prompt listings
OPTION_2_ID: 876fb2cd-bab4-47bf-b70e-cdca92a4a090
OPTION_2: The seller did not include a price for each prompt uploaded
OPTION_3_ID: 78139ab1-3eaa-476b-84d8-67436a252143
OPTION_3: The seller did not request a verification badge from PromptBase
OPTION_4_ID: 241bad8a-5cf8-47ff-832a-f260633ce641
OPTION_4: The seller did not link their profile to a social media account
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. PromptBase advises sellers to use relevant keywords so people can find their prompts easily. Since the seller has already set up their profile and uploaded prompts, the missing step is adding relevant keywords — without them, the listings will not appear in search results.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: PromptBase Marketplace
CONCEPT: getting_started_promptbase
QUESTION_ID: 539822dd-0515-4e1b-ae70-f8bffd00543d
QUESTION_KEY: pq_005_tf_true
BASE_QUESTION_KEYS: pq_005
QUESTION_TEXT: PromptBase is a marketplace where people can buy and sell prompts for AI tools such as ChatGPT, DALL-E, and Midjourney.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: getting_started_promptbase
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6b5ff29d-0cbd-4b54-a88c-d719286e7b83
OPTION_1: True
OPTION_2_ID: 7c7437c4-5775-4d4e-b729-26acb2e8c8a9
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true. PromptBase is described as a marketplace website where people can buy and sell high-quality prompts for AI tools including ChatGPT, DALL-E, and Midjourney.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: PromptBase Marketplace
CONCEPT: getting_started_promptbase
QUESTION_ID: c836681d-3694-49bf-a896-dbb855e05494
QUESTION_KEY: pq_005_tf_false
BASE_QUESTION_KEYS: pq_005
QUESTION_TEXT: PromptBase only allows paid prompts; no free prompts are available on the platform.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: getting_started_promptbase
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8d4e3dd9-ad34-41c1-8ea6-ccd291f835dc
OPTION_1: True
OPTION_2_ID: 5f2dea7f-09af-4285-9ae0-ec2b895944c4
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. Free prompts are also available on PromptBase; the platform is not restricted to paid prompts only.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: PromptBase
CONCEPT: PromptBase — Getting Started
QUESTION_ID: d5305306-8792-45d7-af7d-1d3113265f23
QUESTION_KEY: pq_005_sb_two
BASE_QUESTION_KEYS: pq_005
QUESTION_TEXT: Statement I: PromptBase allows sellers to offer both paid and free prompts on the platform.\n\nStatement II: A seller who uploads prompts without relevant keywords risks their listings being difficult for buyers to discover.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: getting_started_promptbase
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c512e6ba-71b7-4715-a192-2f6124d901a5
OPTION_1: Only Statement I
OPTION_2_ID: a9d7c3fe-eec6-4f55-8398-60feab1dd261
OPTION_2: Only Statement II
OPTION_3_ID: 6b0959fd-049e-4748-bac7-354d285f478c
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 22c45a4c-923e-420d-9dc0-244f19018ba3
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct and independently verifiable. Statement I reflects the noted availability of free prompts on PromptBase alongside paid ones. Statement II is a logical consequence of the getting-started advice to use relevant keywords — without them, discoverability is reduced. The two statements address distinct aspects of the platform: its pricing model and its search discoverability mechanism.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: PromptBase Marketplace
CONCEPT: getting_started_promptbase
QUESTION_ID: eeb98460-6faf-4243-8aac-d3536fdf12ab
QUESTION_KEY: pq_005_multi
BASE_QUESTION_KEYS: pq_005
QUESTION_TEXT: Which of the following are recommended steps for getting started as a seller on PromptBase?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: getting_started_promptbase
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 52598133-3b72-4688-86f6-c72f7aea688a
OPTION_1: Make an account and set up your profile
OPTION_2_ID: 056b1133-a41f-4620-bdde-24df1285cfba
OPTION_2: Use relevant keywords so people can find your prompts
OPTION_3_ID: b6917d8c-102d-4b68-9830-714f67e713f6
OPTION_3: Upload only prompts that have been tested and are clear
OPTION_4_ID: 9af6ead8-e244-4dbb-bad8-b8a13d24fddd
OPTION_4: Purchase a premium subscription before listing any prompt
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Options 1, 2, and 3 are all correct. PromptBase recommends making an account and setting up a profile, using relevant keywords for discoverability, and uploading prompts that are clear, creative, and tested. A premium subscription requirement is not mentioned.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: PromptBase Marketplace
CONCEPT: getting_started_promptbase
QUESTION_ID: c2107bc9-5900-43a0-86af-861be1475485
QUESTION_KEY: pq_005_all
BASE_QUESTION_KEYS: pq_005
QUESTION_TEXT: Which of the following correctly describe PromptBase?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: getting_started_promptbase
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6ad158d7-1c5d-41b5-b522-c21466ed846d
OPTION_1: It is a marketplace where people can buy and sell prompts
OPTION_2_ID: 2188ce42-093d-46a8-aa77-57c5455ef26b
OPTION_2: It supports AI tools such as ChatGPT, DALL-E, and Midjourney
OPTION_3_ID: ef2f5304-06fe-4004-88fa-127db7a011bd
OPTION_3: It offers free prompts in addition to paid ones
OPTION_4_ID: a81dcde8-5379-4714-9adb-b80a29828ef2
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct. PromptBase is a marketplace for buying and selling prompts, it supports tools like ChatGPT, DALL-E, and Midjourney, and free prompts are also available on the platform.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: PromptBase Marketplace
CONCEPT: getting_started_promptbase
QUESTION_ID: 69264a03-86e5-4823-b779-9cec0cd2c33a
QUESTION_KEY: pq_005_none
BASE_QUESTION_KEYS: pq_005
QUESTION_TEXT: Which of the following is a stated requirement for sellers on PromptBase?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: getting_started_promptbase
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7e489e29-cbac-4244-8546-0c0384843ec6
OPTION_1: Sellers must pay a listing fee for every prompt uploaded
OPTION_2_ID: 11699cec-c918-4b1c-8272-2f1d3407026b
OPTION_2: Sellers must obtain platform certification before publishing
OPTION_3_ID: e2b6296f-d07d-4238-9900-f832401126b0
OPTION_3: Sellers must restrict each prompt to one AI tool only
OPTION_4_ID: e674aaa5-cf67-4ce4-aeb7-6dcc54057452
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options are stated requirements. PromptBase does not mention listing fees, platform certification, or single-tool restrictions; the stated steps are creating an account, uploading tested prompts, and using relevant keywords.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: PromptBase
CONCEPT: PromptBase — Getting Started
QUESTION_ID: e68dd1cb-bd9c-4088-b61b-1f1409535bc2
QUESTION_KEY: pq_005_match
BASE_QUESTION_KEYS: pq_005
QUESTION_TEXT: Each PromptBase getting-started step addresses a different seller need. Match each step in Column A with the seller need it addresses in Column B.\n\n| Column A | Column B |\n|---|---|\n| A. Make an account and set up your profile | 1. Ensures buyers can locate your listings through search |\n| B. Upload clear, creative, and tested prompts | 2. Establishes your credibility and presence on the platform |\n| C. Use relevant keywords | 3. Demonstrates the value and reliability of what you are selling |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: getting_started_promptbase
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: df62192a-f277-4ec6-aa0f-95467ed99af6
OPTION_1: A-2, B-3, C-1
OPTION_2_ID: 4797ddcc-db1c-4dff-b0d3-caa7848d0a8b
OPTION_2: A-1, B-3, C-2
OPTION_3_ID: b1381b3a-fa2e-4c50-be50-27a5e67130b0
OPTION_3: A-3, B-2, C-1
OPTION_4_ID: 78ca4eaa-7691-42c2-9745-a253552ee34a
OPTION_4: A-2, B-1, C-3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Setting up an account establishes your credibility and presence as a seller (A-2). Uploading clear, creative, and tested prompts demonstrates the value and reliability of what you are selling (B-3). Using relevant keywords ensures buyers can locate your listings through search (C-1).
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Effective Prompting Tips
CONCEPT: applying_clarity_in_prompts
QUESTION_ID: cedfa377-6e6a-42eb-bc78-65e155f195fd
QUESTION_KEY: pq_006_v2
BASE_QUESTION_KEYS: pq_006
QUESTION_TEXT: Which principle is applied when a prompt uses simple, clear wording and names exactly what the AI should address?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_clarity_in_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0713a700-2221-4046-ad40-457afe590aa3
OPTION_1: Clarity, because it ensures the AI understands exactly what is wanted
OPTION_2_ID: 58325c48-7cd0-4dfe-ad32-3ab8dc2e5197
OPTION_2: Specificity, because it adds details like length, tone, or format
OPTION_3_ID: ee1f11ed-35ff-4f75-8e65-43b954b3b659
OPTION_3: Contextual Awareness, because it defines the audience and role for the AI
OPTION_4_ID: 846070e5-6863-4132-98c5-3b180e13a11f
OPTION_4: Output Guidance, because it tells the AI the exact structure to follow
CORRECT_OPTION: OPTION_1
EXPLANATION: Clarity is defined as using simple and clear wording so the AI understands exactly what you want. Naming exactly what the AI should address directly satisfies this principle, not Specificity, Contextual Awareness, or Output Guidance.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Effective Prompting Tips
CONCEPT: Clarity in Prompting
QUESTION_ID: f20fb286-b016-4dd3-ab74-c8e77284c16e
QUESTION_KEY: pq_006_fill
BASE_QUESTION_KEYS: pq_006
QUESTION_TEXT: A student writes the prompt "Describe a cell." The AI returns a vague, unfocused answer. Which effective prompting principle was most neglected in this prompt?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_clarity_in_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f0274413-f835-444c-9253-952af0768600
OPTION_1: Clarity — the prompt lacks simple, clear wording that tells the AI exactly what is wanted
OPTION_2_ID: e4ee074e-e13f-4fd4-941d-b073b9340fa0
OPTION_2: Adaptability — the prompt is not structured as a reusable template
OPTION_3_ID: e5ade34a-656d-4301-899d-46981473e888
OPTION_3: Output Guidance — the prompt does not specify a format or structure for the response
OPTION_4_ID: 7f025e67-7198-476f-94e1-097623756e7d
OPTION_4: Contextual Awareness — the prompt does not identify the audience or role for the AI
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The prompt "Describe a cell" is the generic example given under the Clarity principle. Clarity means using simple and clear wording so the AI understands exactly what you want — the prompt fails this by being too vague about which type of cell, which parts, and what depth is expected.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Effective Prompting Tips
CONCEPT: applying_clarity_in_prompts
QUESTION_ID: a818b587-e210-4716-ad1c-2efd128bd7f1
QUESTION_KEY: pq_006_tf_true
BASE_QUESTION_KEYS: pq_006
QUESTION_TEXT: A prompt that names specific parts and limits the response length demonstrates the Clarity principle by telling the AI exactly what is wanted.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_clarity_in_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2ed32ef5-6be8-4844-a17f-bfd2014d331d
OPTION_1: True
OPTION_2_ID: 5cee9c12-9b9f-4dea-aa47-6d2e9ffdf1a2
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true. Clarity means using simple and clear wording so the AI understands exactly what you want. Naming specific parts and limiting response length are precisely the features that make the precise cell prompt an example of Clarity.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Effective Prompting Tips
CONCEPT: applying_clarity_in_prompts
QUESTION_ID: 6d381636-2ca3-422e-ae0e-9c99caa7b3c3
QUESTION_KEY: pq_006_tf_false
BASE_QUESTION_KEYS: pq_006
QUESTION_TEXT: The prompt "Describe the parts of a human cell in 3 sentences: nucleus, cytoplasm, and membrane" is an example of the Specificity principle because it names the exact parts to cover.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_clarity_in_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 09239983-c662-46c0-9f4e-80a70995b3e4
OPTION_1: True
OPTION_2_ID: f4cad2d9-af0e-4919-8182-c47d538d27ad
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. The material classifies this prompt as an example of Clarity, not Specificity. Clarity means using simple and clear wording so the AI understands exactly what you want; Specificity refers to adding details like length, tone, or format to get a more precise answer.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Effective Prompting Tips
CONCEPT: applying_clarity_in_prompts
QUESTION_ID: 01525d7d-95db-4e8d-973a-2fde0e794209
QUESTION_KEY: pq_006_sb_two
BASE_QUESTION_KEYS: pq_006
QUESTION_TEXT: Statement I: Clarity in prompting means using simple and clear wording so the AI understands exactly what you want. Statement II: The generic prompt "Describe a cell" is considered a precise prompt under the Clarity principle.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_clarity_in_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6f029436-c76d-4966-bc9f-d7b03a13f954
OPTION_1: Only Statement I
OPTION_2_ID: 9cd96392-2e5a-45ec-a732-5cc4ec9b7d92
OPTION_2: Only Statement II
OPTION_3_ID: f56d6a0c-b077-4dd0-bb88-d2b2c74529b9
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 35d8cf84-6eb3-49c0-94fc-5f8e4d6c49b9
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct. Clarity is defined as using simple and clear wording so the AI understands exactly what you want. Statement II is false because "Describe a cell" is explicitly listed as the generic prompt, not the precise one, under the Clarity principle.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Effective Prompting Tips
CONCEPT: Clarity in Prompting
QUESTION_ID: cb099918-1517-45b2-ad9d-5015401968be
QUESTION_KEY: pq_006_multi
BASE_QUESTION_KEYS: pq_006
QUESTION_TEXT: Which of the following statements correctly describe the Clarity principle in effective prompting? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_clarity_in_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 15927cde-0838-48b5-9edc-87803fc0ce89
OPTION_1: Clarity involves using simple and clear wording in the prompt
OPTION_2_ID: e2a083c9-2179-4da4-a2f4-27042c4e70e5
OPTION_2: A clear prompt ensures the AI understands exactly what the user wants
OPTION_3_ID: ad2b61bc-25f5-4e53-ba58-15ac4fd7abf9
OPTION_3: Clarity requires specifying the audience and the role the AI should play
OPTION_4_ID: f03eb97c-aea5-4b04-9fec-ec45047729c0
OPTION_4: Naming specific elements to include in the response can improve clarity
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1 and OPTION_2 are correct because Clarity is defined as using simple and clear wording so the AI understands exactly what you want. OPTION_4 is correct because the precise cell prompt — which names nucleus, cytoplasm, and membrane — is the given example of Clarity, showing that naming specific elements contributes to it. OPTION_3 is incorrect; specifying audience and role describes Contextual Awareness, not Clarity.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Effective Prompting Tips
CONCEPT: Clarity in Prompting
QUESTION_ID: 7dd91902-3214-4862-9d05-2b2ad00c0c98
QUESTION_KEY: pq_006_all
BASE_QUESTION_KEYS: pq_006
QUESTION_TEXT: A teacher compares two prompts: "Describe a cell" vs "Describe the parts of a human cell in 3 sentences: nucleus, cytoplasm, and membrane." Which prompting principle does the improved version most directly demonstrate?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_clarity_in_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: eefd8a58-6428-4496-85f9-20b8bc9fcf6c
OPTION_1: Clarity — it uses clear wording that tells the AI exactly what is wanted
OPTION_2_ID: 12a976ac-fbef-48c8-9c8a-5ce50d9a281c
OPTION_2: Adaptability — it can serve as a reusable template for similar biology prompts
OPTION_3_ID: 128ebe6a-d359-480f-8d90-b1fac6ae228c
OPTION_3: Output Guidance — it specifies a comparison format with defined columns
OPTION_4_ID: 52041b6a-3e51-402b-ac24-2ce15b224cc5
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The improved cell prompt is the material's own example of Clarity — using simple and clear wording so the AI understands exactly what is wanted. OPTION_2 is incorrect because Adaptability refers to reusable templates, not this specific prompt. OPTION_3 is incorrect because Output Guidance involves specifying format structures like tables, which this prompt does not do.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Effective Prompting Tips
CONCEPT: applying_clarity_in_prompts
QUESTION_ID: 8066f369-2deb-4d1a-8af8-74311f86e4cf
QUESTION_KEY: pq_006_none
BASE_QUESTION_KEYS: pq_006
QUESTION_TEXT: Which of the following correctly describes the Clarity principle in effective prompting?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_clarity_in_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d7e3652f-f268-40e5-88ef-1f3c3b431698
OPTION_1: Adding background about the audience so the AI adjusts its reading level
OPTION_2_ID: de225555-fbb5-4630-be0a-909347331dea
OPTION_2: Specifying a reusable template structure for consistent results
OPTION_3_ID: 5ef9df34-4b27-4946-9971-743a771d4f13
OPTION_3: Telling the AI the exact output format or structure expected
OPTION_4_ID: ad616704-102b-4b5b-a3c5-b4d6acadb82d
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options correctly describes Clarity. Option 1 describes Contextual Awareness, Option 2 describes Adaptability, and Option 3 describes Output Guidance. Clarity is specifically defined as using simple and clear wording so the AI understands exactly what you want.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Prompt Engineering
SUB_TOPIC: Effective Prompting Tips
CONCEPT: Effective Prompting Principles
QUESTION_ID: 0cdca340-d26e-47db-b1e3-15168c875c93
QUESTION_KEY: pq_006_match
BASE_QUESTION_KEYS: pq_006
QUESTION_TEXT: Each effective prompting principle targets a different aspect of prompt quality. Match each principle in Column A with its defining characteristic in Column B.\n\n| Column A | Column B |\n|---|---|\n| A. Clarity | 1. Provide background such as audience, role, or situation |\n| B. Specificity | 2. Use simple and clear wording so the AI knows exactly what you want |\n| C. Contextual Awareness | 3. Add details like length, tone, or format for a precise answer |
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_clarity_in_prompts
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f8669583-4cd9-432a-87b7-8ec3f5dd66f7
OPTION_1: A-2, B-3, C-1
OPTION_2_ID: 787dbc10-030a-4be0-819f-7e03e24197b9
OPTION_2: A-1, B-2, C-3
OPTION_3_ID: f743d47a-a86d-450a-92b9-6d4275d4493a
OPTION_3: A-3, B-1, C-2
OPTION_4_ID: e1e13880-c8fd-4615-920f-ddbd3ec6745f
OPTION_4: A-2, B-1, C-3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Clarity (A) is defined as using simple and clear wording so the AI knows exactly what you want (2). Specificity (B) means adding details like length, tone, or format to get a precise answer (3). Contextual Awareness (C) involves providing background such as audience, role, or situation (1).
BLOOM_LEVEL: UNDERSTAND
-END-
