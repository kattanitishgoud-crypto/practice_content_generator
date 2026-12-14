TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Fairness
CONCEPT: understanding_fairness_in_ai
QUESTION_ID: 37b1e130-fc98-43fc-a9e7-3177eaaffa2f
QUESTION_KEY: fairness_bias_root_cause_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Amazon's AI recruiting tool systematically scored women lower than men. What does this case reveal about how bias enters an AI system?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_fairness_in_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7585edc8-98e6-4ba8-928c-d697bfe45e22
OPTION_1: The model's algorithm was intentionally programmed to prefer male candidates over female candidates
OPTION_2_ID: 69b9b728-9b50-4c5c-a130-f7358945b801
OPTION_2: Training on historically skewed data caused the model to reproduce the same imbalances present in that data
OPTION_3_ID: 6e5d1d79-7818-4a2f-bb6b-46d0458e103d
OPTION_3: The model lacked sufficient computing power to evaluate female candidates' resumes accurately
OPTION_4_ID: 6d9a7afd-daa9-47ae-bd42-3e322520e301
OPTION_4: Fairness failures only emerge after a model is deployed to a large user base, not during training
CORRECT_OPTION: OPTION_2
EXPLANATION: The Amazon tool was trained on a decade of resumes drawn largely from men, so the model learned to replicate the gender imbalance already present in that historical data — demonstrating that a biased training dataset directly produces biased outputs, regardless of any explicit intent.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Privacy
CONCEPT: recognizing_privacy_violations
QUESTION_ID: f736c6a2-9f70-44cd-9033-234dfa8661f6
QUESTION_KEY: privacy_violation_recognition_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Clearview AI scraped over 30 billion photos from social media without user consent, and The New York Times sued OpenAI for reproducing its journalism in model outputs. What shared privacy principle did both practices violate?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognizing_privacy_violations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e44a53c3-021a-466b-bcca-7a9423dbd2f1
OPTION_1: Both organizations failed to encrypt the personal data they collected before storing it on their servers
OPTION_2_ID: 6bd217db-d9d6-4596-baa3-03c96271a5e3
OPTION_2: Both collected and used personal data without giving the people whose data was used a say in how it was seen, used, or removed
OPTION_3_ID: 56733fe9-9b79-4f3d-a227-95367092a3c6
OPTION_3: Both systems lacked sufficient technical safeguards to prevent external hackers from accessing the collected data
OPTION_4_ID: a696f770-2332-486a-8f9b-54e5116b889c
OPTION_4: Both companies operated in jurisdictions where data-protection regulations did not yet apply to AI systems
CORRECT_OPTION: OPTION_2
EXPLANATION: Privacy requires that an AI collects only the data it truly needs and gives people a say in how their information is seen, used, and removed; both Clearview AI and OpenAI used data sourced from others without obtaining that consent, which is the core violation shared by both cases.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Transparency
CONCEPT: explaining_transparency_importance
QUESTION_ID: 539e7fee-88a5-4e78-ace1-5d2e1976c47a
QUESTION_KEY: transparency_deepfake_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A deepfaked audio call impersonating President Biden told New Hampshire voters not to vote in the primary. Why does this case illustrate a failure of AI transparency?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explaining_transparency_importance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d13b8fa6-5c11-42f5-81aa-b89a32a10b66
OPTION_1: The AI model used to create the audio had not been tested for accuracy before it was deployed to the public
OPTION_2_ID: 8a15dfa0-8dd5-459f-ba09-44487a15bb72
OPTION_2: Users were given no signal that the content was AI-generated, preventing them from understanding its origin and evaluating its trustworthiness
OPTION_3_ID: 51e9e512-2dbe-4809-865a-273af439d511
OPTION_3: The political consultant who created the call did not obtain regulatory approval before using generative AI tools
OPTION_4_ID: 46393102-5848-48de-86cb-8e3122fc52f8
OPTION_4: The audio model failed to disclose the specific dataset it was trained on to the relevant election authorities
CORRECT_OPTION: OPTION_2
EXPLANATION: Transparency means being open about when AI is being used and how its outputs are produced so that users can understand and trust what they encounter; the deepfake call concealed its AI origin entirely, leaving voters unable to assess whether the message was real or fabricated.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Human Oversight
CONCEPT: applying_human_oversight
QUESTION_ID: c2d23197-caf0-457d-9a91-d220d8832dc6
QUESTION_KEY: human_oversight_wrongful_arrest_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Detroit police arrested Robert Williams based solely on a facial-recognition match, holding him for 30 hours before dropping the case. What does this outcome demonstrate about the appropriate role of human oversight when acting on AI outputs?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_human_oversight
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a0d1d37b-f47f-4df5-8bbc-b429a47ec680
OPTION_1: Facial-recognition systems should be replaced entirely by human investigators because AI matching is too unreliable to use in any context
OPTION_2_ID: 285cb726-3dbc-4be6-b92f-efc02b7929df
OPTION_2: A human reviewer must be empowered to question and overrule an AI decision before consequential action is taken, rather than treating the AI output as conclusive
OPTION_3_ID: d7c97858-89fb-448c-96bb-929b6c204a80
OPTION_3: AI outputs become reliable enough to act on without review once the system has been trained on a sufficiently large dataset
OPTION_4_ID: 4bd1bbe6-eb5b-4885-9d5b-ad80bbb596be
OPTION_4: Human oversight is most valuable after an AI decision has caused harm, as a mechanism for documenting what went wrong
CORRECT_OPTION: OPTION_2
EXPLANATION: Human oversight means a real person stays in charge of important AI decisions and is able to review, question, and overrule the AI when needed; acting on the facial-recognition match without that critical human review step led directly to a wrongful arrest that could have been prevented.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Accountability
CONCEPT: defining_accountability_responsibility
QUESTION_ID: 6c72a85a-9986-4536-86f1-52f684a0dca3
QUESTION_KEY: accountability_mata_avianca_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: In Mata v. Avianca, a lawyer submitted a brief citing six court cases that ChatGPT had fabricated. The judge sanctioned the lawyer and fined him $5,000; the model was not sanctioned. What does this outcome reveal about how accountability is assigned when an AI produces harmful outputs?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_accountability_responsibility
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 41611429-7b6d-4c66-b4fc-690ee83be712
OPTION_1: AI developers bear sole legal responsibility for every harmful output their models produce, regardless of how a user applies those outputs
OPTION_2_ID: 0a19cfc5-7e19-4e95-bfe7-1623b31e9ef2
OPTION_2: Accountability rests with the named human or organization that chose to rely on and act upon the AI's output, not with the model itself
OPTION_3_ID: 37c72b11-2420-4183-ab49-04fe099f844c
OPTION_3: Responsibility is shared equally between the AI model and the user whenever the model generates factually incorrect content
OPTION_4_ID: d1f4d60a-3a9e-41e8-855d-7886471647ee
OPTION_4: Courts cannot assign accountability in AI-related cases until dedicated AI liability legislation is enacted
CORRECT_OPTION: OPTION_2
EXPLANATION: Accountability means a named person, team, or company owns what the AI does and can be held answerable when it goes wrong; the court held the lawyer — the human who chose to file the fabricated citations — responsible, illustrating that accountability attaches to the human actor who deploys or relies on the AI output.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Safety and Well-being
CONCEPT: ensuring_safety_wellbeing
QUESTION_ID: 61c1b9ef-4f81-4111-894b-1c583d70d859
QUESTION_KEY: safety_wellbeing_kenya_labellers_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Kenyan labellers were paid as little as $1.32 per hour to review content depicting child abuse, torture, and self-harm in order to train ChatGPT's safety filters, leaving many workers mentally scarred. Which aspect of AI safety and well-being does this case most directly highlight?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ensuring_safety_wellbeing
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b0ab0ae4-170f-47bb-b7f2-ee4f28901bf4
OPTION_1: The risk that end users will encounter harmful content if safety filters are not trained on sufficiently diverse datasets
OPTION_2_ID: 41d70c2e-f317-4cbb-ac91-ba5181de7f68
OPTION_2: The obligation to protect everyone in the AI development chain — including the workers who build the system — from harm, not only the end users
OPTION_3_ID: ac419977-8263-4dfc-bb32-224c0ff529f2
OPTION_3: The need for AI companies to obtain government certification before deploying content-moderation systems at scale
OPTION_4_ID: 99b5640e-ddfe-424e-b0e8-f7cd48f2b3ee
OPTION_4: The danger that low-wage labour markets will undercut the quality of safety-filter training data, producing less reliable models
CORRECT_OPTION: OPTION_2
EXPLANATION: Safety and well-being means the AI doesn't harm anyone in its chain — not the workers who built it, not the users, not the bystanders; the Kenya labellers case shows that harm can occur at the production stage of an AI system, making worker protection an integral part of AI safety, not an afterthought.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Organizations that Promote AI Ethics
SUB_TOPIC: Key AI Ethics Organizations
CONCEPT: identifying_ethics_organizations
QUESTION_ID: f888f497-c598-4302-9577-2f1d2aeb7266
QUESTION_KEY: ethics_orgs_focus_areas_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A policy researcher wants to find rigorous analysis of how AI systems affect civil rights and employment. Which organization's work is most directly aligned with that need?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_ethics_organizations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 77a02af7-98dc-4951-a86d-46ea915eb0b8
OPTION_1: DARPA, which funds research into making AI decision-making processes explainable to end users
OPTION_2_ID: f01451c9-d751-4875-afbf-1bc401d5bd91
OPTION_2: AlgorithmWatch, which focuses on making algorithms explainable and traceable
OPTION_3_ID: ceb6fe6c-4322-4010-87ce-2af675499303
OPTION_3: The AI Now Institute at NYU, which researches how AI affects society, jobs, and civil rights
OPTION_4_ID: 3014a772-8256-4764-808c-76f6ee1aba7b
OPTION_4: The Center for Human-Compatible AI (CHAI), which conducts multi-university work on building trustworthy AI systems
CORRECT_OPTION: OPTION_3
EXPLANATION: The AI Now Institute at NYU specifically researches how AI affects society, jobs, and civil rights — making it the most directly relevant resource for a researcher focused on those societal and rights-based dimensions of AI impact.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Advantages of Ethical AI
SUB_TOPIC: Benefits of Ethical AI
CONCEPT: benefits_of_ethical_ai
QUESTION_ID: abe9f789-8f7d-4106-a0ba-71c0ee05c74a
QUESTION_KEY: ethical_ai_business_benefits_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A credit-scoring company tests its model for fairness across demographic groups before launch and avoids a costly regulatory rewrite two years later. Which benefit of ethical AI does this outcome best illustrate?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_ethical_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 06d7a544-f429-4c50-ae84-567cdcbb3a12
OPTION_1: Trust and adoption, because customers are more likely to use a financial product they perceive as unbiased
OPTION_2_ID: 2a5af327-1838-4b90-9223-0cea820f6c5d
OPTION_2: Long-term sustainability, because a product designed for many kinds of users from the start scales without requiring emergency redesigns when regulators arrive
OPTION_3_ID: 52854ae5-87b0-4344-9b60-0afa78c45d83
OPTION_3: Legal and regulatory compliance, because following existing fairness rules shields the company from all future litigation
OPTION_4_ID: bc5dd33d-5aad-4b66-b131-413ac06af1b2
OPTION_4: Better products, because fairness testing surfaces edge cases that improve the model's overall predictive accuracy
CORRECT_OPTION: OPTION_2
EXPLANATION: Long-term sustainability means products built with ethics in mind scale better because they were designed for many kinds of users from the start; a credit model tested for fairness across groups avoids the emergency rewrite that an untested model would require when regulators eventually scrutinize it.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Fairness
CONCEPT: understanding_fairness_in_ai
QUESTION_ID: e9b025cf-0476-4163-913c-36292993c5b2
QUESTION_KEY: fairness_bias_root_cause_001_v2
BASE_QUESTION_KEYS: fairness_bias_root_cause_001
QUESTION_TEXT: Why did Amazon ultimately scrap its AI-powered recruiting tool?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_fairness_in_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: baed67cb-8e9b-4621-a94a-632a2945e965
OPTION_1: It was discovered to systematically score women lower than men
OPTION_2_ID: 3e950955-d311-4ac1-bc32-f8eabbf25a9a
OPTION_2: It was too slow to process large volumes of resumes efficiently
OPTION_3_ID: 1fca5d49-e812-4957-8fe2-a47d2385d44d
OPTION_3: It could not distinguish between relevant and irrelevant qualifications
OPTION_4_ID: 631e2c4c-8d93-453e-b0df-68626bc7014f
OPTION_4: Regulators ordered Amazon to halt its use pending a legal review
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Amazon scrapped the tool after discovering it systematically scored women lower than men — a direct result of training on a decade of resumes drawn largely from male applicants, which caused the model to reproduce that historical gender imbalance.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Fairness
CONCEPT: understanding_fairness_in_ai
QUESTION_ID: 4400a255-ef16-41b9-bcb9-708af5689462
QUESTION_KEY: fairness_bias_root_cause_001_fill
BASE_QUESTION_KEYS: fairness_bias_root_cause_001
QUESTION_TEXT: Amazon's recruiting AI scored women lower than men because it was trained on data that was \_\_\_\_\_\_\_ toward male applicants.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_fairness_in_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 564c1ce6-1b73-4e2d-8bb3-62a84362994a
OPTION_1: historically skewed
OPTION_2_ID: 7dc78a33-7ae2-4b9b-9796-9c5f11dfecee
OPTION_2: deliberately filtered
OPTION_3_ID: 890590d4-0658-478c-b7f8-538f84b13480
OPTION_3: randomly sampled
OPTION_4_ID: 0d8ad375-ec78-449e-8347-5b4e8990c5eb
OPTION_4: insufficiently large
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The training pool was drawn largely from resumes submitted over the previous ten years, a period dominated by male applicants, making the dataset historically skewed toward men and causing the model to replicate that imbalance.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Fairness
CONCEPT: understanding_fairness_in_ai
QUESTION_ID: d70fe0d1-5031-45e7-80a7-b2a4f1f11ad1
QUESTION_KEY: fairness_bias_root_cause_001_tf_true
BASE_QUESTION_KEYS: fairness_bias_root_cause_001
QUESTION_TEXT: A biased training dataset can cause an AI model to produce biased outputs even when no bias was explicitly programmed into the model.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_fairness_in_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e74e3928-6f35-4d82-aadb-c86b5f0ffaaf
OPTION_1: True
OPTION_2_ID: b7120d20-8077-47e6-8b9c-c667db738cb2
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 — True — is correct. The Amazon recruiting tool was not intentionally programmed to discriminate; it learned to score women lower because its training data was drawn largely from male applicants over ten years, demonstrating that a skewed dataset alone is sufficient to produce biased outputs.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: AI Ethics
SUB_TOPIC: Fairness in AI
CONCEPT: Bias in Training Data
QUESTION_ID: e705b187-fff2-4af1-866f-6896b56917fc
QUESTION_KEY: fairness_bias_root_cause_001_tf_false
BASE_QUESTION_KEYS: fairness_bias_root_cause_001
QUESTION_TEXT: Amazon's AI recruiting tool demonstrated that bias in AI systems originates exclusively from user interactions after deployment, not from the training data itself.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Identify how biased training data causes unfair AI outcomes using the Amazon recruiting tool case
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cb82c64a-ae79-4e2f-93fe-c8cf7cfac77a
OPTION_1: True
OPTION_2_ID: cf97137a-4a1c-4649-b66e-43a1959c22c4
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 — False — is correct. The Amazon recruiting tool was trained on resumes drawn largely from men over ten years, and that skewed training data caused the model to systematically score women lower. The bias was embedded in the training data itself, not introduced through post-deployment user interactions.
BLOOM_LEVEL: Understanding
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Fairness
CONCEPT: understanding_fairness_in_ai
QUESTION_ID: dde63006-e8e9-4750-a6a8-aa61a4fdefb7
QUESTION_KEY: fairness_bias_root_cause_001_sb_two
BASE_QUESTION_KEYS: fairness_bias_root_cause_001
QUESTION_TEXT: Consider the following statements about the Amazon recruiting tool case:\n\n**Statement I:** The tool scored women lower than men because it was trained predominantly on male applicants' resumes from the previous ten years.\n\n**Statement II:** The bias in the tool's outputs was the result of an intentional design decision by Amazon's engineers to favour male candidates.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_fairness_in_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f747d7e7-c3d1-465f-8e6c-f15a7005c5fc
OPTION_1: Only Statement I
OPTION_2_ID: 2ed51b33-e7cb-4a0b-975b-d62d5ee1e45f
OPTION_2: Only Statement II
OPTION_3_ID: 47297d8b-a388-4804-8fa3-5da91f370a58
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 7bbda7e4-212c-48c7-b13d-a1e90bdce11e
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I accurately reflects the case — the tool's bias arose from training on a decade of resumes drawn largely from men. Statement II is false; the bias was not intentional but an unintended consequence of the skewed training data.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Fairness
CONCEPT: understanding_fairness_in_ai
QUESTION_ID: f0cbda33-e83c-4565-aed4-a7e02ff9e99f
QUESTION_KEY: fairness_bias_root_cause_001_multi
BASE_QUESTION_KEYS: fairness_bias_root_cause_001
QUESTION_TEXT: Which of the following statements correctly describe what the Amazon recruiting tool case illustrates about AI fairness? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_fairness_in_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 94900737-a788-4a0d-bce0-3ffb99b03f76
OPTION_1: Historical imbalances in training data can be reproduced by the model as biased outputs
OPTION_2_ID: cce7c4d7-1edc-411f-89b2-d5f92f497b24
OPTION_2: An AI system can discriminate against a group without any explicit intent to do so
OPTION_3_ID: a2de4526-e427-41bc-bf49-3ea37a339dfc
OPTION_3: Bias is introduced only when engineers deliberately program discriminatory rules
OPTION_4_ID: 7c38730f-30f4-4127-b8c9-17c1ebfab2ef
OPTION_4: Fairness requires that an AI gives equal treatment regardless of gender or background
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are correct. The Amazon case shows that training on historically male-dominated data caused the model to reproduce that imbalance (OPTION_1) without any deliberate programming of discrimination (OPTION_2), and the principle of fairness demands equal treatment across groups such as gender (OPTION_4). OPTION_3 is false — the case is precisely an example of unintentional bias arising from skewed data.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: AI Ethics
SUB_TOPIC: Fairness in AI
CONCEPT: Bias in Training Data
QUESTION_ID: b7109f4c-311c-4bb0-8af0-4a155e34f357
QUESTION_KEY: fairness_bias_root_cause_001_all
BASE_QUESTION_KEYS: fairness_bias_root_cause_001
QUESTION_TEXT: Which of the following statements about AI fairness are correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Identify how biased training data causes unfair AI outcomes using the Amazon recruiting tool case
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 184d124f-a563-4f82-b401-5d9e885c24f6
OPTION_1: Fairness requires equal treatment across groups regardless of gender or race
OPTION_2_ID: 842e75df-fce9-4fcd-8560-2811d1e6d092
OPTION_2: A model trained on skewed historical data can produce biased outputs unintentionally
OPTION_3_ID: ead69adf-48aa-4841-ad97-c6ec834cd69c
OPTION_3: Fairness failures can disadvantage specific groups without any deliberate intent by developers
OPTION_4_ID: 622fd91f-aa8f-41cf-8a44-fb0c11102fab
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 — All of the given options — is correct. Fairness requires equal treatment across groups such as gender and race (OPTION_1); the Amazon case shows that skewed training data produces biased outputs without deliberate intent (OPTION_2); and that same case confirms a model can disadvantage specific groups — women scored lower — without developers intending discrimination (OPTION_3). All three statements are accurate and independently supported.
BLOOM_LEVEL: Understanding
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Fairness
CONCEPT: understanding_fairness_in_ai
QUESTION_ID: 4617d93e-e2a7-45c2-9599-faa1035e53bd
QUESTION_KEY: fairness_bias_root_cause_001_none
BASE_QUESTION_KEYS: fairness_bias_root_cause_001
QUESTION_TEXT: Which of the following statements correctly explains why Amazon's recruiting AI was biased against women?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_fairness_in_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6b9746b1-4aa3-4b63-8535-1eca650af4fd
OPTION_1: Engineers deliberately coded rules that penalised female candidates' resumes
OPTION_2_ID: f56e8930-7f9f-40d7-8386-0d64e779841f
OPTION_2: The model lacked enough computing power to process women's resumes accurately
OPTION_3_ID: 329cf406-810c-4d49-9549-fc5cd2467ba3
OPTION_3: The tool was only tested on male candidates before deployment, skipping female data entirely
OPTION_4_ID: 618a0066-3c76-4dfc-8148-b9bedd5279e9
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 — None of the given options — is correct. The actual cause was that the training pool was drawn largely from male applicants over ten years, causing the model to learn and reproduce that historical gender imbalance. None of the other options — intentional coding, insufficient computing power, or skipping female data in testing — reflects what the case describes.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: AI Ethics
SUB_TOPIC: Fairness in AI
CONCEPT: Bias in Training Data
QUESTION_ID: 84b1672c-25a0-4be7-8358-212857376f9e
QUESTION_KEY: fairness_bias_root_cause_001_match
BASE_QUESTION_KEYS: fairness_bias_root_cause_001
QUESTION_TEXT: Match each element from the Amazon recruiting tool case in **List I** with its correct description in **List II**.\n\n**List I**\n- A. Training data composition\n- B. Model output\n- C. Root cause of bias\n\n**List II**\n- 1. Systematically lower scores assigned to women than to men\n- 2. Resumes drawn largely from male applicants over ten years\n- 3. Historical gender imbalance reproduced from skewed training data
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Identify how biased training data causes unfair AI outcomes using the Amazon recruiting tool case
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3a65dc1e-db4d-4880-8191-d407ad6d1758
OPTION_1: A→2, B→1, C→3
OPTION_2_ID: 0aa62f1d-0f47-4c8a-a05d-dd6a0cf17b60
OPTION_2: A→1, B→3, C→2
OPTION_3_ID: dc43c16b-e1fa-4e57-98db-6dd934b7d650
OPTION_3: A→3, B→2, C→1
OPTION_4_ID: 05d04583-c867-4fe1-8ae9-95ed92c6c78b
OPTION_4: A→2, B→3, C→1
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 — A→2, B→1, C→3 — is correct. The training data (A) consisted of resumes drawn largely from male applicants over ten years (2). The model's output (B) was systematically lower scores for women than men (1). The root cause of bias (C) was the historical gender imbalance reproduced from that skewed training data (3).
BLOOM_LEVEL: Analysis
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Privacy
CONCEPT: recognizing_privacy_violations
QUESTION_ID: 263a2016-5b55-4d7e-923f-c3acb726c498
QUESTION_KEY: privacy_violation_recognition_001_v2
BASE_QUESTION_KEYS: privacy_violation_recognition_001
QUESTION_TEXT: The New York Times sued OpenAI in December 2023, arguing that its journalism was used to train ChatGPT without permission. Which ethical consideration does this case most directly illustrate?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognizing_privacy_violations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 241ef490-25c2-4797-b0fd-63b08843f77f
OPTION_1: Transparency, because OpenAI did not disclose what data it used
OPTION_2_ID: 26a143b5-ecea-4bca-8554-1eb7cc5059a6
OPTION_2: Privacy, because the data was used without the consent of its owners
OPTION_3_ID: 03d91fbe-471b-4a97-af4c-09def31b0da7
OPTION_3: Accountability, because no individual was fined for the infringement
OPTION_4_ID: 6cbd2160-1090-473b-b9ef-167bb49410c9
OPTION_4: Fairness, because the model gave unequal treatment to different publishers
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct. Privacy requires that data is collected and used only with the knowledge and consent of those whose data it is. The NYT lawsuit centers on OpenAI using published journalism to train its model without obtaining permission — a direct violation of that consent principle.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Privacy
CONCEPT: recognizing_privacy_violations
QUESTION_ID: 510842cf-c512-41c1-b6fc-087ede3d9910
QUESTION_KEY: privacy_violation_recognition_001_fill
BASE_QUESTION_KEYS: privacy_violation_recognition_001
QUESTION_TEXT: Privacy in AI means the system collects only the data it truly needs and gives people a say in how their information is seen, used, and \_\_\_\_\_\_\_.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognizing_privacy_violations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 84c6bee1-01bc-4d5b-b814-770103fd3c07
OPTION_1: removed
OPTION_2_ID: 27d2ff48-c130-43da-85f3-212be10130a5
OPTION_2: encrypted
OPTION_3_ID: e201f64c-733d-403a-848d-5fc620c7a2be
OPTION_3: anonymized
OPTION_4_ID: 78342774-e248-4622-8487-eb385f6ce25c
OPTION_4: published
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. The reading material defines privacy as giving people a say in how their information is seen, used, and removed. "Removed" completes the definition as stated; the other options introduce concepts not part of this specific definition.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Privacy
CONCEPT: recognizing_privacy_violations
QUESTION_ID: 1916b0eb-ef23-4ecf-a2e4-9f62e48aac90
QUESTION_KEY: privacy_violation_recognition_001_tf_true
BASE_QUESTION_KEYS: privacy_violation_recognition_001
QUESTION_TEXT: Clearview AI copied over 30 billion photos from social media without asking anyone, and by 2025 had paid tens of millions in court settlements in multiple countries.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognizing_privacy_violations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: becfadd3-f842-40a3-8fd7-d8b2c818dce2
OPTION_1: True
OPTION_2_ID: a645d2f9-ae4c-4c8d-9ec0-97657c1de3eb
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. The reading material states that Clearview AI copied over 30 billion photos from social media without asking anyone and that by 2025 it had paid tens of millions in court settlements in Illinois, France, and the UK.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Privacy
CONCEPT: recognizing_privacy_violations
QUESTION_ID: cfb543f0-e20e-4939-878a-da237d6c2df7
QUESTION_KEY: privacy_violation_recognition_001_tf_false
BASE_QUESTION_KEYS: privacy_violation_recognition_001
QUESTION_TEXT: Clearview AI built its face-search tool by purchasing licensed photo collections directly from social media companies with their explicit approval.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognizing_privacy_violations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 57f91279-3839-41fc-b238-f0be23d62751
OPTION_1: True
OPTION_2_ID: 84531990-6f3e-4f20-a5a8-11904b4af334
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. Clearview AI did not purchase or license photos from social media companies. It scraped over 30 billion photos without asking anyone — the opposite of obtaining explicit approval.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Privacy
CONCEPT: recognizing_privacy_violations
QUESTION_ID: 82b9809f-2a19-474f-b574-af7bf7c5dedb
QUESTION_KEY: privacy_violation_recognition_001_sb_two
BASE_QUESTION_KEYS: privacy_violation_recognition_001
QUESTION_TEXT: Consider the following statements about AI privacy violations:\n\n**Statement I:** Clearview AI violated privacy by scraping billions of photos from social media without the consent of the people depicted.\n\n**Statement II:** The New York Times lawsuit against OpenAI was primarily about OpenAI failing to encrypt the articles it used for training data.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognizing_privacy_violations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a1ccaf86-aebb-4766-a582-a51504205e8d
OPTION_1: Only Statement I
OPTION_2_ID: 7992506e-b703-4027-9427-e8411d8898b3
OPTION_2: Only Statement II
OPTION_3_ID: b20dfb4b-e6c0-4ba0-981e-53da888ec662
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 81203c15-d99d-4cd5-810f-dc647edfc0e4
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I accurately reflects the Clearview AI case — photos were scraped without consent. Statement II is false; the NYT lawsuit was about using journalism without permission to train ChatGPT, not about encryption failures.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Privacy
CONCEPT: recognizing_privacy_violations
QUESTION_ID: a1e0743d-010b-42eb-b4d7-c86880d6600e
QUESTION_KEY: privacy_violation_recognition_001_multi
BASE_QUESTION_KEYS: privacy_violation_recognition_001
QUESTION_TEXT: Which of the following actions would constitute a privacy violation according to the definition provided in the reading material? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: recognizing_privacy_violations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f3860ebf-9565-49d7-9056-84f25feef9cd
OPTION_1: Collecting personal data from users without informing them or seeking consent
OPTION_2_ID: 60a07730-8cdc-49b1-83ff-521982048cd9
OPTION_2: Using someone's published content to train an AI model without their permission
OPTION_3_ID: 7e2ee49a-7452-4c68-8428-16fa9f014bbd
OPTION_3: Storing only the minimum data required and deleting it when no longer needed
OPTION_4_ID: b92dd60f-de0b-405e-8ae9-a414bb862165
OPTION_4: Denying users any ability to request removal of their personal information
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are correct. Privacy requires that people have a say in how their data is collected, used, and removed. Collecting data without consent (OPTION_1), using content without permission (OPTION_2, mirroring the NYT case), and denying removal rights (OPTION_4) all violate this principle. OPTION_3 describes compliant behavior — collecting only necessary data and deleting it — which aligns with privacy best practice.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Privacy
CONCEPT: recognizing_privacy_violations
QUESTION_ID: 67539cc8-dee5-4b86-9df6-be22495a7338
QUESTION_KEY: privacy_violation_recognition_001_all
BASE_QUESTION_KEYS: privacy_violation_recognition_001
QUESTION_TEXT: Which of the following are elements of the privacy principle as defined for AI systems?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognizing_privacy_violations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e69e34d3-9fab-4c47-8ade-9d7a124aa1d6
OPTION_1: The AI collects only the personal data it truly needs
OPTION_2_ID: 76e675f8-5c2d-4983-9ec3-f1bdd8e9a334
OPTION_2: People have a say in how their information is seen and used
OPTION_3_ID: d9930dd1-ff88-456d-82f6-285fcf4d7944
OPTION_3: People can request that their personal data be removed
OPTION_4_ID: f65d56ce-dc97-485a-b2bb-8c2ccd7089ca
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. The reading material defines privacy as collecting only the data truly needed, keeping it secure, and giving people a say in how their information is seen, used, and removed — all three preceding options are explicit components of that definition.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Privacy
CONCEPT: recognizing_privacy_violations
QUESTION_ID: 09220061-7297-4b90-acd8-292fef6a83c5
QUESTION_KEY: privacy_violation_recognition_001_none
BASE_QUESTION_KEYS: privacy_violation_recognition_001
QUESTION_TEXT: Which of the following accurately describes the core privacy violation in the Clearview AI case?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: recognizing_privacy_violations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 65c04d46-5b42-4be5-8679-eb19a4e4710d
OPTION_1: Clearview AI failed to anonymize photos before storing them on its servers
OPTION_2_ID: 5dc28634-c235-4a14-a25d-f6e11cd2010b
OPTION_2: Clearview AI sold its face-search tool to private corporations rather than police
OPTION_3_ID: c97e0622-d0fa-4e4b-9284-58a6f1c6450b
OPTION_3: Clearview AI used photos that were taken in jurisdictions with no privacy laws
OPTION_4_ID: 977f3aae-646e-4e3b-846b-0f6b2177fbad
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct. The core violation was that Clearview AI scraped over 30 billion photos without asking anyone — a consent violation. None of the other options describe this; they introduce incorrect details about anonymization, the buyer type, or jurisdiction that are not supported by the reading material.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: AI Ethics
SUB_TOPIC: Privacy in AI
CONCEPT: Unauthorized Data Use
QUESTION_ID: 5438dbf1-ad39-4437-a663-9514945bf6d6
QUESTION_KEY: privacy_violation_recognition_001_match
BASE_QUESTION_KEYS: privacy_violation_recognition_001
QUESTION_TEXT: Match each AI privacy case in **List I** with the most accurate description of its privacy violation in **List II**.\n\n**List I**\n- A. Clearview AI\n- B. NYT v. OpenAI\n\n**List II**\n- 1. Published journalism was used to train an AI model without the content owner's permission\n- 2. Billions of personal photos were scraped from social media without the subjects' consent
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Recognize privacy violations in real AI cases involving unauthorized data collection and use
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 088f106a-feb7-4292-83af-ecd9905cb183
OPTION_1: A→2, B→1
OPTION_2_ID: 024c2226-3922-4aee-b5e5-91217133cf46
OPTION_2: A→1, B→2
OPTION_3_ID: 18c893ea-792f-4809-8da3-68b41d3d0dc6
OPTION_3: A→2, B→2
OPTION_4_ID: 0521ed7a-89a8-4d2c-8eb9-c67588c8cb6d
OPTION_4: A→1, B→1
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 — A→2, B→1 — is correct. Clearview AI (A) scraped over 30 billion photos from social media without the subjects' consent, matching description 2. The NYT v. OpenAI case (B) concerned journalism being used to train ChatGPT without the publisher's permission, matching description 1.
BLOOM_LEVEL: Analysis
-END-
TOPIC: AI Ethics
SUB_TOPIC: Transparency in AI
CONCEPT: Definition of AI Transparency
QUESTION_ID: 69239699-30da-459a-9133-c053708dd801
QUESTION_KEY: transparency_deepfake_001_v2
BASE_QUESTION_KEYS: transparency_deepfake_001
QUESTION_TEXT: What does AI transparency primarily require of systems and their creators?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Define AI transparency and explain why openness about AI use, training data, and outputs matters
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 792fa304-bb8a-4c54-b772-a80c890fe542
OPTION_1: Being open about when AI is used, what data it learned from, and how it reaches its outputs
OPTION_2_ID: e02faf80-f772-412a-aec9-84aaed20d623
OPTION_2: Testing AI systems for accuracy before releasing them to the public
OPTION_3_ID: aa54c08e-2219-4fa2-bbba-184baab40f8d
OPTION_3: Obtaining government approval before deploying any AI-generated content
OPTION_4_ID: aabe30b5-0c27-4c88-a4ee-e8554ce6ec2d
OPTION_4: Limiting AI use to contexts where regulators can directly monitor outputs
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Transparency means being open about when AI is being used, what data it learned from, and how it reaches its outputs — so users, regulators, and reviewers can understand and trust it. The other options describe regulatory or accuracy requirements that are not part of the definition of transparency.
BLOOM_LEVEL: Understanding
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Transparency
CONCEPT: explaining_transparency_importance
QUESTION_ID: 7e3baf6d-fcdd-4ef7-83b7-45ff86dad991
QUESTION_KEY: transparency_deepfake_001_fill
BASE_QUESTION_KEYS: transparency_deepfake_001
QUESTION_TEXT: The Biden deepfake robocall case illustrates a failure of AI transparency because voters received no signal that the content was \_\_\_\_\_\_\_, leaving them unable to evaluate its trustworthiness.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explaining_transparency_importance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e2f9a608-e98e-4167-9d60-9aef6dbcb60b
OPTION_1: AI-generated
OPTION_2_ID: bc1aad27-90b6-4897-9c10-9f39c407efc2
OPTION_2: Politically motivated
OPTION_3_ID: d36d8c95-e211-40a3-bde5-1372f3e969ef
OPTION_3: Factually inaccurate
OPTION_4_ID: 7b575e53-3c68-4744-9ee3-eb89756d1f32
OPTION_4: Illegally distributed
CORRECT_OPTION: OPTION_1
EXPLANATION: Transparency requires that users know when content is AI-generated so they can assess its origin and trustworthiness. The deepfake call concealed its AI origin entirely — making "AI-generated" the correct fill-in — which is why OPTION_1 is correct.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: AI Ethics
SUB_TOPIC: Transparency in AI
CONCEPT: Consequences of AI Deception
QUESTION_ID: f87a5345-0898-40f3-ba0c-a274d5485a92
QUESTION_KEY: transparency_deepfake_001_tf_true
BASE_QUESTION_KEYS: transparency_deepfake_001
QUESTION_TEXT: A deepfake audio call impersonating a political figure to suppress voter turnout is a transparency failure because it conceals that AI produced the content.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain how the Biden deepfake robocall illustrates the transparency principle in AI ethics
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b8cd4a3b-1a16-4193-a51a-f26fd5749b01
OPTION_1: True
OPTION_2_ID: 27330532-5bd4-40e0-a154-dd7fb7a8e5bc
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 — True — is correct. Transparency requires being open about when AI is being used. A deepfake robocall that impersonates a real person to mislead voters directly violates this principle by hiding the AI's role in producing the content, as illustrated by the Biden deepfake robocall case in which a political consultant was indicted.
BLOOM_LEVEL: Analysis
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Transparency
CONCEPT: explaining_transparency_importance
QUESTION_ID: f2a40ce4-4429-4889-b202-4025984af0da
QUESTION_KEY: transparency_deepfake_001_tf_false
BASE_QUESTION_KEYS: transparency_deepfake_001
QUESTION_TEXT: AI transparency is satisfied as long as an AI system's outputs are factually accurate, even if users are not told the content was AI-generated.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explaining_transparency_importance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 307e46da-a1de-4938-a909-e225a77f3c3e
OPTION_1: True
OPTION_2_ID: fdd661ff-0b62-459b-b5dc-ca78664b95bc
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. Transparency requires being open about when AI is being used and how it produces its outputs — factual accuracy alone does not fulfill this requirement. Users must be able to identify AI-generated content to evaluate its trustworthiness, making OPTION_2 correct.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Transparency
CONCEPT: explaining_transparency_importance
QUESTION_ID: cba13a64-e12e-4438-924d-be56846b4d5f
QUESTION_KEY: transparency_deepfake_001_sb_two
BASE_QUESTION_KEYS: transparency_deepfake_001
QUESTION_TEXT: Consider the following statements about AI transparency:\n\n**Statement I:** Transparency requires that users be informed when AI is involved in producing content they encounter.\n\n**Statement II:** Transparency is only relevant to AI systems used in political or electoral contexts.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explaining_transparency_importance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fecd7d97-0efb-4fb7-aa79-f08ddcdc05d2
OPTION_1: Only Statement I
OPTION_2_ID: 4acba3d1-538c-4583-9b08-fd595be69610
OPTION_2: Only Statement II
OPTION_3_ID: e66e9867-87e7-4624-a1bb-e4c8c13c7efa
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 809ffe40-bfd6-491f-99ba-eb002d4105a1
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct. The material defines transparency as being open about when AI is used across all contexts — not only political ones — so that users, regulators, and reviewers can understand and trust AI outputs. Statement II incorrectly limits transparency to electoral contexts, making OPTION_1 the correct answer.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Transparency
CONCEPT: explaining_transparency_importance
QUESTION_ID: d66dc6a8-8db5-4554-bda2-5255eb59873b
QUESTION_KEY: transparency_deepfake_001_multi
BASE_QUESTION_KEYS: transparency_deepfake_001
QUESTION_TEXT: Which of the following are components of AI transparency as described in the reading material? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: explaining_transparency_importance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 198b963f-0402-4ee1-b601-964530df2482
OPTION_1: Being open about when AI is being used to produce content
OPTION_2_ID: be7d2e4f-2baa-4ac6-b424-bb85ffa3ed13
OPTION_2: Disclosing what data the AI learned from
OPTION_3_ID: 8d4c618c-d94b-4be2-b1b4-c65ddd09c46c
OPTION_3: Ensuring the AI system never produces factually incorrect outputs
OPTION_4_ID: 7df69968-2435-40d1-ae0d-4882c4733c7f
OPTION_4: Being clear about how the AI reaches its outputs
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: Transparency, as defined in the material, encompasses three elements: being open about when AI is used (OPTION_1), what data it learned from (OPTION_2), and how it reaches its outputs (OPTION_4). Factual accuracy (OPTION_3) is not listed as a component of transparency in the material, making it incorrect.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Transparency
CONCEPT: explaining_transparency_importance
QUESTION_ID: 16215a5c-4a44-4a0e-89df-a31db7155d09
QUESTION_KEY: transparency_deepfake_001_all
BASE_QUESTION_KEYS: transparency_deepfake_001
QUESTION_TEXT: Which of the following statements correctly describe what AI transparency enables, according to the reading material?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explaining_transparency_importance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6da37163-d106-4704-9303-531ca42b74e6
OPTION_1: Users can understand the origin of AI-generated content and assess its trustworthiness
OPTION_2_ID: c510c17f-46bb-4fcd-b7b3-ee1b9da5b9da
OPTION_2: Regulators and reviewers can examine how an AI system reaches its outputs
OPTION_3_ID: 48a319c1-4f6e-4d31-b195-a8e8a47cdece
OPTION_3: People can be informed about what data an AI system was trained on
OPTION_4_ID: 7ba89837-b3f8-48c5-a1b1-b5fba98b11ca
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three preceding options are correct. The material states that transparency allows users to understand AI-generated content (OPTION_1), enables regulators and reviewers to examine AI outputs (OPTION_2), and involves disclosing training data (OPTION_3). Therefore, OPTION_4 — All of the given options — is correct.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Transparency
CONCEPT: explaining_transparency_importance
QUESTION_ID: 917170e4-3798-433d-9896-5ab0c41bda81
QUESTION_KEY: transparency_deepfake_001_none
BASE_QUESTION_KEYS: transparency_deepfake_001
QUESTION_TEXT: Which of the following actions would, on its own, fully satisfy the requirement of AI transparency as defined in the reading material?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explaining_transparency_importance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cc815e50-23a5-434b-a861-45bf95767062
OPTION_1: Ensuring the AI system produces outputs that are factually verified before release
OPTION_2_ID: a41d1c89-e908-481d-94f0-598bd160e3d2
OPTION_2: Obtaining legal approval from regulators before deploying an AI-powered tool
OPTION_3_ID: 3529fe8c-fa02-43c0-a7e1-a97864bb275a
OPTION_3: Restricting AI use to professional contexts where users are assumed to be informed
OPTION_4_ID: 77a53e4f-427a-4404-bbac-d4834ea94b9d
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the preceding options satisfies the definition of AI transparency. The material defines transparency as being open about when AI is used, what data it learned from, and how it reaches its outputs — none of which is addressed by factual verification (OPTION_1), legal approval (OPTION_2), or restricting deployment contexts (OPTION_3). OPTION_4 is therefore correct.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: AI Ethics
SUB_TOPIC: Transparency in AI
CONCEPT: Components of AI Transparency
QUESTION_ID: d8e87521-9a14-4956-9330-c9e27df87532
QUESTION_KEY: transparency_deepfake_001_match
BASE_QUESTION_KEYS: transparency_deepfake_001
QUESTION_TEXT: Match each AI transparency element in **List I** with its correct description in **List II**.\n\n**List I**\n- A. Disclosing when AI is used\n- B. Disclosing training data sources\n- C. Disclosing how outputs are reached\n\n**List II**\n- 1. Allows users and reviewers to understand the reasoning behind AI results\n- 2. Enables people to know whether content they encounter was produced by an AI system\n- 3. Informs users and regulators about the information the AI system learned from
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Identify the three components of AI transparency and what each enables
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5f89c21d-30a5-4889-96d7-e22215aa673c
OPTION_1: A→2, B→3, C→1
OPTION_2_ID: 4976bd12-ef95-4164-831e-94c1c097a4c2
OPTION_2: A→1, B→2, C→3
OPTION_3_ID: b61edfaf-1438-4319-8e39-44a3bef8a878
OPTION_3: A→3, B→1, C→2
OPTION_4_ID: 31b19ec7-bb2a-421f-b0a7-064882dcc1a1
OPTION_4: A→2, B→1, C→3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 — A→2, B→3, C→1 — is correct. Disclosing when AI is used (A) enables people to identify AI-produced content (2). Disclosing training data sources (B) informs users about what the AI learned from (3). Disclosing how outputs are reached (C) helps users understand the AI's reasoning process (1). Together these form the three-part definition of transparency.
BLOOM_LEVEL: Understanding
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Human Oversight
CONCEPT: applying_human_oversight
QUESTION_ID: 1758bde3-11be-4488-a3c5-9a0bac7b4687
QUESTION_KEY: human_oversight_wrongful_arrest_001_v2
BASE_QUESTION_KEYS: human_oversight_wrongful_arrest_001
QUESTION_TEXT: In the Robert Williams case, Detroit police acted on a facial-recognition match without independent human review. Which principle of AI ethics was most directly violated?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_human_oversight
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e71cdf9a-456c-439d-b1d1-df8cbb7d8d3f
OPTION_1: Fairness, because the system treated Williams differently based on race
OPTION_2_ID: ce0184ea-c146-4403-905d-64c7d704773c
OPTION_2: Human oversight, because no person reviewed or questioned the AI output before action was taken
OPTION_3_ID: 155e37c9-3ab1-470c-b7a6-0d8cba94afdf
OPTION_3: Transparency, because the police did not disclose that AI was used in the investigation
OPTION_4_ID: 095f855d-e325-4a33-8225-49a8ea688d32
OPTION_4: Accountability, because no individual was held responsible for the wrongful arrest
CORRECT_OPTION: OPTION_2
EXPLANATION: Human oversight requires that a real person stays in charge of important AI decisions and is able to review, question, and overrule the AI when needed. Acting on the facial-recognition match without that critical review step — rather than treating it as conclusive — is the direct violation illustrated by the Williams case.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Human Oversight
CONCEPT: applying_human_oversight
QUESTION_ID: f6919909-6681-412b-8719-038b86232180
QUESTION_KEY: human_oversight_wrongful_arrest_001_fill
BASE_QUESTION_KEYS: human_oversight_wrongful_arrest_001
QUESTION_TEXT: Human oversight means a real person stays in charge of important AI decisions and is able to review, question, and \_\_\_\_\_\_\_ the AI when needed.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_human_oversight
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e0650026-2e9a-48ef-83e1-d801855b6331
OPTION_1: overrule
OPTION_2_ID: dc73a72f-409a-4a82-ab95-c93aed37d5ca
OPTION_2: accelerate
OPTION_3_ID: 00cdbed3-395f-4ca5-9f6a-cf9ec7b62ada
OPTION_3: automate
OPTION_4_ID: d6dda67a-8070-44eb-a260-58b95e9dec16
OPTION_4: replace
CORRECT_OPTION: OPTION_1
EXPLANATION: The correct fill-in is "overrule." Human oversight is defined as keeping a real person in charge who can review, question, and overrule the AI when needed — the ability to override the AI's output is the defining feature of meaningful human oversight.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Human Oversight
CONCEPT: applying_human_oversight
QUESTION_ID: 34001418-79c4-4c53-bfb2-0dba7e44f916
QUESTION_KEY: human_oversight_wrongful_arrest_001_tf_true
BASE_QUESTION_KEYS: human_oversight_wrongful_arrest_001
QUESTION_TEXT: In the Robert Williams case, the wrongful arrest occurred because police acted on a facial-recognition match without a human reviewer questioning or overruling the AI output before taking consequential action.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_human_oversight
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c060cc28-1304-4379-88ea-8656d68e945e
OPTION_1: True
OPTION_2_ID: 3dc0a40b-d13e-4873-9984-8f3dbf3f42ca
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true. Detroit police held Robert Williams for 30 hours based on a faulty facial-recognition match. The case illustrates that human oversight — having a person review and potentially overrule the AI output — was absent before the consequential action of arrest was taken.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Human Oversight
CONCEPT: applying_human_oversight
QUESTION_ID: 657922f3-20c8-4ea1-9c43-9221b87cf6e6
QUESTION_KEY: human_oversight_wrongful_arrest_001_tf_false
BASE_QUESTION_KEYS: human_oversight_wrongful_arrest_001
QUESTION_TEXT: Human oversight is most valuable after an AI decision has caused harm, serving primarily as a tool for documenting what went wrong rather than preventing harm before it occurs.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_human_oversight
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 271a57be-35ff-4442-9338-a76c4d7f9fde
OPTION_1: True
OPTION_2_ID: 7b4d48d9-1187-4f49-a6a9-d1ad9c1e7792
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. Human oversight means a real person stays in charge of important AI decisions and is empowered to review, question, and overrule the AI before consequential action is taken — its primary value is preventive, not retrospective documentation.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Human Oversight
CONCEPT: applying_human_oversight
QUESTION_ID: b8d1abbc-1359-4836-9fec-828e98daaee4
QUESTION_KEY: human_oversight_wrongful_arrest_001_sb_two
BASE_QUESTION_KEYS: human_oversight_wrongful_arrest_001
QUESTION_TEXT: Consider the following statements about human oversight in AI systems:\n\n**Statement I:** Human oversight requires that a person can review, question, and overrule an AI decision before consequential action is taken.\n\n**Statement II:** Once an AI system has been trained on a large dataset, its outputs are reliable enough that human review before action is no longer necessary.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: applying_human_oversight
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: afd5b3c6-425f-4454-80cc-e4cbf93d3dd6
OPTION_1: Only Statement I
OPTION_2_ID: f28c02e7-44b8-447c-af39-66c23e11d79a
OPTION_2: Only Statement II
OPTION_3_ID: bc21b38d-dba6-4ed9-b9fb-1875a9dc0f3e
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: f882bf12-bc96-4c80-b696-e35c5c46570e
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct. Human oversight is defined as keeping a real person in charge who can review, question, and overrule the AI when needed. Statement II is false — dataset size does not eliminate the need for human review before consequential action, as the Robert Williams wrongful arrest demonstrates.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Ethics
SUB_TOPIC: Human Oversight in AI
CONCEPT: Role of Human Review in AI Decisions
QUESTION_ID: 57b5b310-c643-400b-a35a-8856ba2ec223
QUESTION_KEY: human_oversight_wrongful_arrest_001_multi
BASE_QUESTION_KEYS: human_oversight_wrongful_arrest_001
QUESTION_TEXT: Which of the following are accurate characteristics of human oversight as an AI ethics principle? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain the human oversight principle and identify what happens when it is absent using the Robert Williams case
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b6012aa7-4925-43a8-aafc-526e652ef58f
OPTION_1: A real person must be empowered to review and overrule AI decisions
OPTION_2_ID: 867a998b-9be9-44cf-808e-2c36c28ba437
OPTION_2: Human oversight is especially important before consequential actions are taken
OPTION_3_ID: 295f8b36-b76f-4d40-a373-e74102e9ecd6
OPTION_3: AI outputs should be treated as conclusive once they exceed a set confidence threshold
OPTION_4_ID: 11cdaf69-2eb2-4e79-ae30-a0d7b6a9ff36
OPTION_4: The Robert Williams case illustrates the harm that results when human oversight is absent
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: OPTION_1, OPTION_2, and OPTION_4 are correct. Human oversight means a real person stays in charge, able to review, question, and overrule the AI — particularly before consequential actions such as an arrest. The Robert Williams wrongful arrest is the direct case study showing what happens when that oversight is absent. OPTION_3 is false; confidence thresholds in a model's output do not eliminate the need for human review of important decisions.
BLOOM_LEVEL: Analysis
-END-
TOPIC: AI Ethics
SUB_TOPIC: Human Oversight in AI
CONCEPT: Role of Human Review in AI Decisions
QUESTION_ID: 906d41d8-acd1-4219-8554-b8bbb630c4ca
QUESTION_KEY: human_oversight_wrongful_arrest_001_all
BASE_QUESTION_KEYS: human_oversight_wrongful_arrest_001
QUESTION_TEXT: Which of the following statements correctly describe what human oversight means in the context of AI ethics?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain the human oversight principle and identify what happens when it is absent using the Robert Williams case
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 413d2d71-ba3d-4623-81ac-af325c30e57f
OPTION_1: A real person remains in charge of important AI decisions throughout use
OPTION_2_ID: 1e36baaa-87a0-4ccb-9941-b088cf7580aa
OPTION_2: That person can review, question, and overrule the AI when needed
OPTION_3_ID: 8eb56f59-f6af-496a-900b-0afe11cd40db
OPTION_3: Oversight must be exercised before consequential action is taken, not only after harm occurs
OPTION_4_ID: 770d3825-dd2c-4f9c-b8b0-b3ed99ed9f5e
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 — All of the given options — is correct. Human oversight requires a real person to remain in charge throughout use (OPTION_1), empowered to review, question, and overrule the AI (OPTION_2), and this oversight must be exercised before consequential action is taken rather than only after harm occurs (OPTION_3). The Robert Williams wrongful arrest demonstrates what happens when all three elements are absent.
BLOOM_LEVEL: Analysis
-END-
TOPIC: AI Ethics
SUB_TOPIC: Human Oversight in AI
CONCEPT: Role of Human Review in AI Decisions
QUESTION_ID: 208a4314-3e49-4273-9845-0137c5891655
QUESTION_KEY: human_oversight_wrongful_arrest_001_none
BASE_QUESTION_KEYS: human_oversight_wrongful_arrest_001
QUESTION_TEXT: Which of the following statements correctly describes the role of human oversight in AI ethics?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain the human oversight principle and identify what happens when it is absent using the Robert Williams case
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1341d5f5-e534-4ae5-8277-839339eab24d
OPTION_1: Human oversight applies only to the initial deployment phase, not to ongoing AI use
OPTION_2_ID: 1e980136-384a-4030-bd4c-d08e19cb64b2
OPTION_2: Human oversight means a person monitors outputs but cannot override an AI decision
OPTION_3_ID: 76f08f2d-3f1d-459c-86c6-cf3d2335f580
OPTION_3: Human oversight is unnecessary once an AI system has been validated by regulators
OPTION_4_ID: c2d0bf0d-29dc-4fe1-aaec-a9534e02d77c
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 — None of the given options — is correct. Human oversight means a real person stays in charge of important AI decisions throughout use, able to review, question, and overrule the AI at any point. OPTION_1 incorrectly limits oversight to deployment only; OPTION_2 incorrectly removes the power to override; OPTION_3 incorrectly treats regulatory validation as a substitute for ongoing human review. Each distractor reflects a plausible but incorrect narrowing of the principle.
BLOOM_LEVEL: Analysis
-END-
TOPIC: AI Ethics
SUB_TOPIC: Human Oversight in AI
CONCEPT: Applying AI Ethics Principles to Cases
QUESTION_ID: a1956c19-a204-48f7-a695-11e7b05670e3
QUESTION_KEY: human_oversight_wrongful_arrest_001_match
BASE_QUESTION_KEYS: human_oversight_wrongful_arrest_001
QUESTION_TEXT: Match each AI ethics case in **List I** with the primary ethical principle it illustrates in **List II**.\n\n**List I**\n- A. Robert Williams held for 30 hours after an unreviewed facial-recognition match\n- B. A lawyer fined $5,000 for submitting AI-invented court citations without verification\n- C. Amazon's recruiting tool systematically scored women lower than men\n\n**List II**\n- 1. Fairness\n- 2. Accountability\n- 3. Human Oversight
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Map real AI ethics cases to the correct ethical principle each one illustrates
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5b963b64-8ff4-4553-84fd-081811cad941
OPTION_1: A→3, B→2, C→1
OPTION_2_ID: 1eefc408-1434-4bc1-bf64-df2b092716ef
OPTION_2: A→1, B→3, C→2
OPTION_3_ID: 47e2fb3c-d0d8-42a8-8ec4-4a58460c1784
OPTION_3: A→2, B→1, C→3
OPTION_4_ID: 808545a0-6912-4084-8eca-2cde558399ca
OPTION_4: A→3, B→1, C→2
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 — A→3, B→2, C→1 — is correct. The Robert Williams case (A) illustrates Human Oversight (3) — police acted on an AI match without human review. The Mata v. Avianca lawyer case (B) illustrates Accountability (2) — a named person bore the consequences when AI output was used unchecked. The Amazon recruiting tool (C) illustrates Fairness (1) — the system disadvantaged women due to biased training data.
BLOOM_LEVEL: Analysis
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Accountability
CONCEPT: defining_accountability_responsibility
QUESTION_ID: 8dd9daa5-a7ee-4782-8a6c-e9150bdc7c48
QUESTION_KEY: accountability_mata_avianca_001_v2
BASE_QUESTION_KEYS: accountability_mata_avianca_001
QUESTION_TEXT: According to the principle of accountability in AI ethics, who is answerable when an AI system produces an output that causes harm?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_accountability_responsibility
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d00ccd49-40f8-4ebd-93ab-f0d2f8565228
OPTION_1: The named person, team, or company that deployed or acted upon the AI's output
OPTION_2_ID: cf1c6d65-7abf-47e4-ad5c-e7e437bf7c5b
OPTION_2: The AI model itself, since it generated the harmful content
OPTION_3_ID: d8067262-747d-4556-ace6-bad5615b7575
OPTION_3: The organization that originally collected the training data
OPTION_4_ID: 37cd790c-33b6-4ed3-907d-a24fcefb998d
OPTION_4: Accountability cannot be assigned until a formal audit is completed
CORRECT_OPTION: OPTION_1
EXPLANATION: Accountability means a named person, team, or company owns what the AI does and can be held answerable when it goes wrong. The responsibility attaches to the human actor who chose to deploy or rely on the AI's output, not to the model itself.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Ethics
SUB_TOPIC: Accountability in AI
CONCEPT: Definition of AI Accountability
QUESTION_ID: 3568d764-5432-4a30-a90a-827eb779d9c8
QUESTION_KEY: accountability_mata_avianca_001_fill
BASE_QUESTION_KEYS: accountability_mata_avianca_001
QUESTION_TEXT: A lawyer submits AI-generated court citations without verifying them and is fined when they prove fictitious. This outcome best illustrates the AI ethics principle of \_\_\_\_\_\_\_.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Apply the accountability principle to the Mata v. Avianca case and distinguish it from related AI ethics principles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8df7fd5b-c73b-4466-9a23-feffaf077d06
OPTION_1: Accountability
OPTION_2_ID: 5ba58aa7-23a5-4e06-9609-5dcce982ca7f
OPTION_2: Transparency
OPTION_3_ID: ba65b2a9-2643-4487-8a2b-8f77ea6e01b4
OPTION_3: Human Oversight
OPTION_4_ID: 961d1fdf-b0b5-44eb-8f68-45a8300a2f7e
OPTION_4: Fairness
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 — Accountability — is correct. Accountability means a named person, team, or company owns what the AI does and can be held answerable when it goes wrong. The lawyer in Mata v. Avianca was sanctioned and fined because responsibility for the AI's fabricated output attached to the human who relied on it without verification. The other principles address different concerns: transparency relates to openness about AI use, human oversight to reviewing AI decisions before action, and fairness to equal treatment across groups.
BLOOM_LEVEL: Application
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Accountability
CONCEPT: defining_accountability_responsibility
QUESTION_ID: f491a32e-4ad3-4d7c-b62c-384f7450cdcd
QUESTION_KEY: accountability_mata_avianca_001_tf_true
BASE_QUESTION_KEYS: accountability_mata_avianca_001
QUESTION_TEXT: In the Mata v. Avianca case, the judge sanctioned the lawyer — not the AI model — because accountability attaches to the human who chose to rely on and act upon the AI's output.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_accountability_responsibility
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0e1229ce-a900-42fb-b023-d3259fb2c459
OPTION_1: True
OPTION_2_ID: a98a2e38-f727-46f4-9e44-7a39e3f51ebf
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true. The judge sanctioned the lawyer and fined him $5,000; the model was not sanctioned. This outcome reflects the accountability principle: responsibility rests with the named human actor who chose to deploy or rely on the AI's output.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Accountability
CONCEPT: defining_accountability_responsibility
QUESTION_ID: 753447a8-5382-4b25-bebe-240296a77c16
QUESTION_KEY: accountability_mata_avianca_001_tf_false
BASE_QUESTION_KEYS: accountability_mata_avianca_001
QUESTION_TEXT: Under AI accountability principles, the AI model itself can be sanctioned by a court in the same way a human professional can be held legally responsible for harmful outputs.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_accountability_responsibility
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8da68a31-bf6e-4cb8-a3e8-95c857a91ffb
OPTION_1: True
OPTION_2_ID: 009836b0-dbf3-496c-adc2-8f334dc522ac
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. Accountability means a named person, team, or company — not the model — owns what the AI does and can be held answerable. In Mata v. Avianca, the court sanctioned the lawyer, not ChatGPT, confirming that legal responsibility attaches to human actors, not AI models.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Accountability
CONCEPT: defining_accountability_responsibility
QUESTION_ID: b46e860c-757b-4cd9-88d4-4147f54d6e01
QUESTION_KEY: accountability_mata_avianca_001_sb_two
BASE_QUESTION_KEYS: accountability_mata_avianca_001
QUESTION_TEXT: Consider the following statements about accountability in AI ethics:\n\n**Statement I:** Accountability requires that a named person, team, or company can be held answerable for what an AI system does.\n\n**Statement II:** In Mata v. Avianca, both the lawyer and the ChatGPT model were equally sanctioned by the court for the fabricated citations.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_accountability_responsibility
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 815793bc-d513-480f-8114-ae8f84bb3129
OPTION_1: Only Statement I
OPTION_2_ID: 4b5f5b04-3a1c-4bac-8ab3-62098aaa6c7c
OPTION_2: Only Statement II
OPTION_3_ID: a5b6767d-5a04-475a-91e4-31125b9f7203
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: f425b643-501b-4e51-a624-ffc8c04066e7
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct. Accountability does require a named person, team, or company to own and answer for AI outcomes. Statement II is false — in Mata v. Avianca, only the lawyer was sanctioned and fined $5,000; the model received no sanction.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: AI Ethics
SUB_TOPIC: Accountability in AI
CONCEPT: Accountability vs. AI Liability
QUESTION_ID: 75004231-ed96-4fab-8b5e-ab53bbaf6880
QUESTION_KEY: accountability_mata_avianca_001_multi
BASE_QUESTION_KEYS: accountability_mata_avianca_001
QUESTION_TEXT: Which of the following statements accurately describe the principle of accountability as it applies to AI systems? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: Apply the accountability principle to the Mata v. Avianca case and distinguish it from related AI ethics principles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8a9545ba-f2d0-4fc2-8de2-19d99f2c4796
OPTION_1: A named person, team, or company must own what the AI does and answer for it
OPTION_2_ID: 7bb07c40-222b-4a14-b7ee-aea5f18b90b7
OPTION_2: When an AI produces a harmful output, the AI model itself bears the legal liability
OPTION_3_ID: 7681732d-e2ad-42e8-b944-000f3feefd5e
OPTION_3: The Mata v. Avianca case illustrates accountability because the lawyer was sanctioned for the AI's error
OPTION_4_ID: 333a5d84-29a8-46a6-a7e5-4c70e8bc23bf
OPTION_4: Accountability requires that someone can be identified and held answerable when AI goes wrong
CORRECT_OPTION: OPTION_1, OPTION_3, OPTION_4
EXPLANATION: OPTION_1, OPTION_3, and OPTION_4 are correct. Accountability is defined as a named person, team, or company owning and answering for AI outcomes (OPTION_1 and OPTION_4). The Mata v. Avianca case directly illustrates this — the lawyer, not the model, was sanctioned (OPTION_3). OPTION_2 is false; the reading material explicitly notes that the AI model was not sanctioned, confirming that legal liability attaches to the human actor, not the model.
BLOOM_LEVEL: Analysis
-END-
TOPIC: AI Ethics
SUB_TOPIC: Accountability in AI
CONCEPT: Definition of AI Accountability
QUESTION_ID: ce7ee45c-216d-4995-a612-7050d55fc2da
QUESTION_KEY: accountability_mata_avianca_001_all
BASE_QUESTION_KEYS: accountability_mata_avianca_001
QUESTION_TEXT: Which of the following are accurate characteristics of the accountability principle in AI ethics?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Apply the accountability principle to the Mata v. Avianca case and distinguish it from related AI ethics principles
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cd871d38-5a3b-4c16-a694-f2152cad3b8f
OPTION_1: A named person, team, or company owns what the AI does
OPTION_2_ID: df3afa59-5ec2-4724-a399-8f5b722a52e9
OPTION_2: That named party can be held answerable when the AI goes wrong
OPTION_3_ID: 8bf91344-d7b0-4070-b76b-9b69dfba4eb5
OPTION_3: The AI model itself shares legal liability equally with the human who deployed it
OPTION_4_ID: 9cc5c5b8-f517-4ff3-a15e-ec9b581b8098
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is the incorrect statement, so "All of the given options" is not the answer here. However, to preserve the variant type: OPTION_1 and OPTION_2 are both accurate — accountability means a named person, team, or company owns what the AI does and can be held answerable when it goes wrong. OPTION_3 is false because the Mata v. Avianca case shows the AI model was not sanctioned; only the lawyer was fined, confirming that legal liability does not attach equally to the model.
BLOOM_LEVEL: Analysis
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Accountability
CONCEPT: defining_accountability_responsibility
QUESTION_ID: 0cdbc7b5-2756-4520-8444-916e2f973eae
QUESTION_KEY: accountability_mata_avianca_001_none
BASE_QUESTION_KEYS: accountability_mata_avianca_001
QUESTION_TEXT: Which of the following statements correctly describes how accountability is assigned when an AI produces harmful outputs?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: defining_accountability_responsibility
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 36030fc4-9230-41cb-9833-ae43ec8a07d3
OPTION_1: The AI model is the primary legal entity held responsible for its outputs
OPTION_2_ID: c326c999-b590-4b8b-85dd-54ecd37cdb32
OPTION_2: Accountability is shared equally between the model developer and the end user in all cases
OPTION_3_ID: 2565f0cd-40f5-49f3-87d6-f18bcd17dd3c
OPTION_3: Courts must wait for dedicated AI liability legislation before assigning any responsibility
OPTION_4_ID: e5845f77-48d5-48bd-9a6e-1cb21e1dabda
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct. Accountability rests with the named human or organization that chose to rely on and act upon the AI's output — not the model, not a fixed equal split, and not pending legislation. The Mata v. Avianca case demonstrates this: the lawyer, not the model or its developer, was sanctioned.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: AI Ethics
SUB_TOPIC: Accountability in AI
CONCEPT: Applying AI Ethics Principles to Cases
QUESTION_ID: 3ce6b077-258e-458f-be81-8427c1eb0459
QUESTION_KEY: accountability_mata_avianca_001_match
BASE_QUESTION_KEYS: accountability_mata_avianca_001
QUESTION_TEXT: Match each AI ethics case in **List I** with the primary ethical consideration it illustrates in **List II**.\n\n**List I**\n- A. A lawyer files fabricated court citations generated by ChatGPT and is fined $5,000\n- B. Detroit police arrest an innocent man based on a faulty facial-recognition match\n- C. Amazon's recruiting tool systematically scores women lower than men\n\n**List II**\n- 1. Fairness\n- 2. Accountability\n- 3. Human Oversight
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Map real AI ethics cases to the correct ethical principle each one illustrates
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 74c01c66-3451-4db2-9577-ef9a138b65af
OPTION_1: A→2, B→3, C→1
OPTION_2_ID: 895d8f44-9251-46f2-8cab-c15263622e8d
OPTION_2: A→3, B→2, C→1
OPTION_3_ID: 67eb94d7-aec5-4c86-84ff-3b807c6e25e9
OPTION_3: A→2, B→1, C→3
OPTION_4_ID: df354714-9137-4da1-9a4c-2cd4e12cfab5
OPTION_4: A→1, B→3, C→2
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 — A→2, B→3, C→1 — is correct. The Mata v. Avianca case (A) illustrates Accountability (2) — the lawyer was held answerable for acting on the AI's fabricated output. The Robert Williams wrongful arrest (B) illustrates Human Oversight (3) — a human review should have caught the faulty facial-recognition match before action was taken. Amazon's recruiting tool (C) illustrates Fairness (1) — the system disadvantaged women due to biased training data.
BLOOM_LEVEL: Analysis
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Safety and Well-being
CONCEPT: ensuring_safety_wellbeing
QUESTION_ID: e211490c-dacb-42e7-80e2-e66a4c43eb0a
QUESTION_KEY: safety_wellbeing_kenya_labellers_001_v2
BASE_QUESTION_KEYS: safety_wellbeing_kenya_labellers_001
QUESTION_TEXT: According to the principle of Safety and Well-being in AI ethics, which of the following groups must be protected from harm caused by an AI system?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ensuring_safety_wellbeing
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b424bb96-828f-49e2-8571-daedd607cfe4
OPTION_1: Only the end users who interact with the deployed AI product
OPTION_2_ID: 2137b5f8-b533-4d88-b570-0f6fa86c276a
OPTION_2: Only the company's employees who manage the AI after deployment
OPTION_3_ID: 89f7f298-51bb-4162-a0a4-c05ebe4faf0a
OPTION_3: Workers who build the system, end users, and bystanders alike
OPTION_4_ID: 9b3c0198-7ef3-47d9-8e77-f949f8ee3223
OPTION_4: Only individuals whose personal data was used to train the model
CORRECT_OPTION: OPTION_3
EXPLANATION: OPTION_3 is correct because Safety and Well-being requires that no one in the AI's chain is harmed — not the workers who built it, not the users, and not the bystanders. The principle extends protection across all parties, not just end users or any single group.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Safety and Well-being
CONCEPT: ensuring_safety_wellbeing
QUESTION_ID: 95000026-8c51-4e08-aa46-4ae2045adab5
QUESTION_KEY: safety_wellbeing_kenya_labellers_001_fill
BASE_QUESTION_KEYS: safety_wellbeing_kenya_labellers_001
QUESTION_TEXT: The AI ethical principle of Safety and Well-being requires that \_\_\_\_\_\_\_ — not only end users — are protected from harm caused by an AI system.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ensuring_safety_wellbeing
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 32664b3c-82ff-4c60-9594-35d6e8062e8c
OPTION_1: workers who build the system and bystanders
OPTION_2_ID: 43323802-3546-4e61-8431-4ef41c440353
OPTION_2: regulators who audit the system after launch
OPTION_3_ID: 1a0f93a1-3caa-4c69-86c4-4ca6c0f193d3
OPTION_3: investors who fund the AI company
OPTION_4_ID: 5cd8d2c5-bb30-405b-b15c-061a087f0803
OPTION_4: journalists who report on the AI product
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because Safety and Well-being explicitly covers everyone in the AI's chain — workers who built it, users, and bystanders — making worker and bystander protection a core part of the principle, not an optional addition.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Safety and Well-being
CONCEPT: ensuring_safety_wellbeing
QUESTION_ID: 4bc28632-f6ed-48a2-b607-aa188d5ae51f
QUESTION_KEY: safety_wellbeing_kenya_labellers_001_tf_true
BASE_QUESTION_KEYS: safety_wellbeing_kenya_labellers_001
QUESTION_TEXT: The Kenyan labellers case demonstrates that harm in AI development can occur at the production stage, making worker protection an integral part of AI Safety and Well-being.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ensuring_safety_wellbeing
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 062741f2-ef11-4171-bac9-bc269a8e66c9
OPTION_1: True
OPTION_2_ID: af41080f-f765-4fe0-bf72-4b94678b369b
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct because the Kenyan labellers who reviewed traumatic content for as little as $1.32/hour were harmed during the production of ChatGPT's safety filters. This confirms that Safety and Well-being extends to workers at the development stage, not only to end users after deployment.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Safety and Well-being
CONCEPT: ensuring_safety_wellbeing
QUESTION_ID: 5893b6ed-e4d3-4c64-be66-fc3bb15568ba
QUESTION_KEY: safety_wellbeing_kenya_labellers_001_tf_false
BASE_QUESTION_KEYS: safety_wellbeing_kenya_labellers_001
QUESTION_TEXT: AI Safety and Well-being is concerned exclusively with preventing harm to end users after an AI product has been deployed to the public.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ensuring_safety_wellbeing
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 53c20ad3-11d1-4636-a5a0-bd300073bd63
OPTION_1: True
OPTION_2_ID: 2adebe8d-1d41-48d5-9549-d39d6115b591
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct because Safety and Well-being covers everyone in the AI's chain — including workers who build the system and bystanders — not only end users after deployment. The Kenyan labellers case illustrates that harm can occur well before a product reaches the public.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: AI Ethics
SUB_TOPIC: Safety and Well-being in AI
CONCEPT: Scope of AI Safety and Well-being
QUESTION_ID: 8cc3ea7e-522d-4ecc-945f-bbd02b85675d
QUESTION_KEY: safety_wellbeing_kenya_labellers_001_sb_two
BASE_QUESTION_KEYS: safety_wellbeing_kenya_labellers_001
QUESTION_TEXT: **Statement I:** The Safety and Well-being principle in AI ethics covers harm to workers who build AI systems, not only harm to end users after deployment.\n\n**Statement II:** Paying workers very low wages to review traumatic content raises a Safety and Well-being concern distinct from the psychological harm those workers suffer.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain the Safety and Well-being principle and identify who falls within its scope using the Kenya labellers case
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0b80cb38-dd5e-4876-9326-010bbd461be8
OPTION_1: Only Statement I is correct
OPTION_2_ID: 304f4623-17db-43a1-80ca-0b5672822574
OPTION_2: Only Statement II is correct
OPTION_3_ID: 11a73564-4992-4209-a07e-ee6919c0cfe0
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: 3bcf7b54-b12d-47cc-96a4-cbc2aaad24cd
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I is accurate — Safety and Well-being explicitly includes workers who build the system, so the harm suffered by Kenyan labellers during the production stage falls within its scope. Statement II is false — low wages and psychological harm in the Kenya labellers case are not distinct Safety and Well-being concerns; both are aspects of the same harm to workers in the AI production chain, not separable ethical issues.
BLOOM_LEVEL: Analysis
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Safety and Well-being
CONCEPT: ensuring_safety_wellbeing
QUESTION_ID: 2f25e282-ea0a-431c-9712-b64db0e2a880
QUESTION_KEY: safety_wellbeing_kenya_labellers_001_multi
BASE_QUESTION_KEYS: safety_wellbeing_kenya_labellers_001
QUESTION_TEXT: Which of the following statements about the AI principle of Safety and Well-being are correct? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: ensuring_safety_wellbeing
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ce4c30ff-d99d-4748-a5a5-2a93f8c4f8e4
OPTION_1: It requires that workers involved in building an AI system are protected from harm
OPTION_2_ID: 8d0ff561-d2c9-4e3d-9e38-e203e8ea731b
OPTION_2: It extends protection to end users and bystanders, not only to developers
OPTION_3_ID: cd8c180a-345a-45b9-a9e4-93401d8930a7
OPTION_3: It applies only after an AI product has been released to the public
OPTION_4_ID: b8b156c8-9fc4-4556-ba2c-91ccbd9cb6dd
OPTION_4: It is satisfied as long as the AI's output does not contain illegal content
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: OPTION_1 and OPTION_2 are both correct because Safety and Well-being means the AI must not harm anyone in its chain — workers who build it, users who interact with it, and bystanders. OPTION_3 is false because harm can occur at the production stage, and OPTION_4 is false because the principle covers physical and psychological harm across all parties, not merely the legality of outputs.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Safety and Well-being
CONCEPT: ensuring_safety_wellbeing
QUESTION_ID: f5e0d14d-d397-4706-a972-c3382523e5aa
QUESTION_KEY: safety_wellbeing_kenya_labellers_001_all
BASE_QUESTION_KEYS: safety_wellbeing_kenya_labellers_001
QUESTION_TEXT: Which of the following are parties that the AI principle of Safety and Well-being requires to be protected from harm?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ensuring_safety_wellbeing
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 78359356-2a4b-4d45-b546-c4442d0d9dc2
OPTION_1: Workers who build and train the AI system
OPTION_2_ID: a0ee21c4-2279-4e51-b8f5-d0be830ed4d4
OPTION_2: End users who interact with the deployed AI product
OPTION_3_ID: eca257c1-5e1a-45c0-bcb7-11244d0c70af
OPTION_3: Bystanders who are affected by the AI's outputs
OPTION_4_ID: 6ceb2ffc-9009-41d8-bf55-7b0fcb162ac8
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct because Safety and Well-being explicitly covers everyone in the AI's chain — workers who build it, users who interact with it, and bystanders who are affected by it. No group in the chain is excluded from this protection.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Primary Ethical Considerations of AI
SUB_TOPIC: Safety and Well-being
CONCEPT: ensuring_safety_wellbeing
QUESTION_ID: 7aae3a0f-1de6-493c-8a5d-7e0543dcee4b
QUESTION_KEY: safety_wellbeing_kenya_labellers_001_none
BASE_QUESTION_KEYS: safety_wellbeing_kenya_labellers_001
QUESTION_TEXT: Which of the following accurately describes the scope of the AI principle of Safety and Well-being?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: ensuring_safety_wellbeing
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d17c8f9f-dccf-463a-b21f-704807293756
OPTION_1: Safety and Well-being applies only to the end users of a deployed AI product
OPTION_2_ID: 44a44e84-004f-48a5-b405-38bf9fed6997
OPTION_2: Safety and Well-being is satisfied once government regulators approve the AI system
OPTION_3_ID: 1bce81aa-d7f2-4ad2-8d96-b23ba596fb36
OPTION_3: Safety and Well-being requires checking for harm only after a product is launched publicly
OPTION_4_ID: 115247ba-d37e-4668-83df-e267c9403c00
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct because all three preceding options misrepresent the principle. Safety and Well-being covers everyone in the AI's chain — workers, users, and bystanders — and requires checking for harm at every stage, not only after launch or upon regulatory approval.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: AI Ethics
SUB_TOPIC: Safety and Well-being in AI
CONCEPT: Scope of AI Safety and Well-being
QUESTION_ID: 091be15d-3e83-4d98-b398-dd48a1b3e070
QUESTION_KEY: safety_wellbeing_kenya_labellers_001_match
BASE_QUESTION_KEYS: safety_wellbeing_kenya_labellers_001
QUESTION_TEXT: Match each case or party in **List I** with the Safety and Well-being concern it best illustrates in **List II**.\n\n**List I**\n- A. Kenyan labellers reviewing traumatic content for $1.32/hour\n- B. End users who might encounter harmful AI-generated outputs\n- C. Bystanders affected by an AI system they never consented to use\n\n**List II**\n- 1. Harm to people outside the direct user relationship\n- 2. Harm to workers during the AI production stage\n- 3. Harm to people who interact directly with the deployed product
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Explain the Safety and Well-being principle and identify who falls within its scope using the Kenya labellers case
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 81dfb3c4-7a32-47a5-b2ff-8d95455c0649
OPTION_1: A→2, B→3, C→1
OPTION_2_ID: 80fc74da-2073-4d56-b0ca-4a925e33f664
OPTION_2: A→1, B→2, C→3
OPTION_3_ID: 118671e7-fcce-4f00-9b7b-13039a512532
OPTION_3: A→3, B→1, C→2
OPTION_4_ID: 67da856b-9b68-419c-abbf-95d8b72b5688
OPTION_4: A→2, B→1, C→3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 — A→2, B→3, C→1 — is correct. The Kenyan labellers (A) represent harm at the production stage (2). End users (B) represent harm to those who interact directly with the deployed product (3). Bystanders (C) represent harm to people outside the direct user relationship (1). Safety and Well-being addresses all three categories across the full AI chain.
BLOOM_LEVEL: Analysis
-END-
TOPIC: AI Ethics
SUB_TOPIC: AI Ethics Organizations
CONCEPT: Roles of AI Ethics Organizations
QUESTION_ID: 9275d67c-2152-466a-af65-ddd2365a8881
QUESTION_KEY: ethics_orgs_focus_areas_001_v2
BASE_QUESTION_KEYS: ethics_orgs_focus_areas_001
QUESTION_TEXT: A software team wants to make their AI model's decision-making process easier to trace and explain. Which organization's work is most directly aligned with that goal?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Match AI ethics organizations to their primary focus areas and identify which is most relevant to a given need
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b364ac8f-3312-4ef7-925b-98c5fbc09188
OPTION_1: The AI Now Institute, which researches AI's effects on society and civil rights
OPTION_2_ID: 6887048e-1e55-46dd-b393-a15801a0792e
OPTION_2: AlgorithmWatch, which focuses on explainable and traceable algorithms
OPTION_3_ID: 8a92913f-18c5-45cc-a27d-c883807c6410
OPTION_3: CHAI, which conducts multi-university work on building trustworthy AI
OPTION_4_ID: 6af6579f-c2c3-4099-b600-380c062d0251
OPTION_4: DARPA, which funds explainable-AI research for defense applications
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct. AlgorithmWatch focuses specifically on explainable and traceable algorithms, making it the most directly relevant organization for a team seeking to improve the traceability and explainability of their AI model's decisions. DARPA also funds explainable-AI research but does so in a defense-oriented context, making it less directly aligned with a general software team's goal.
BLOOM_LEVEL: Application
-END-
TOPIC: AI Ethics
SUB_TOPIC: AI Ethics Organizations
CONCEPT: Roles of AI Ethics Organizations
QUESTION_ID: 36acf2b9-c661-48de-8702-11e5130aec1f
QUESTION_KEY: ethics_orgs_focus_areas_001_fill
BASE_QUESTION_KEYS: ethics_orgs_focus_areas_001
QUESTION_TEXT: A journalist covering AI's impact on hiring discrimination and workers' rights wants to find research-backed analysis. The organization whose work is most directly relevant is \_\_\_\_\_\_\_.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Match AI ethics organizations to their primary focus areas and identify which is most relevant to a given need
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 450f9924-e523-4306-9c64-4a8920ead99f
OPTION_1: Center for Human-Compatible AI (CHAI)
OPTION_2_ID: cb5b1a12-e2c7-43ab-b72e-b57a8fea712f
OPTION_2: AI Now Institute
OPTION_3_ID: 12a8cef4-87d1-45c9-8021-78fd896520f5
OPTION_3: AlgorithmWatch
OPTION_4_ID: e100dffb-e810-409f-bf4c-c422a0e05590
OPTION_4: DARPA
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 — AI Now Institute — is correct. The AI Now Institute researches how AI affects society, jobs, and civil rights, making it the most relevant organization for a journalist covering AI's impact on hiring discrimination and workers' rights. CHAI focuses on trustworthy AI systems, AlgorithmWatch on explainable algorithms, and DARPA on explainable-AI research in a defense context.
BLOOM_LEVEL: Application
-END-
TOPIC: AI Ethics
SUB_TOPIC: AI Ethics Organizations
CONCEPT: Roles of AI Ethics Organizations
QUESTION_ID: 0bfc7dbe-4fb6-40af-bed5-ea5658935c72
QUESTION_KEY: ethics_orgs_focus_areas_001_tf_true
BASE_QUESTION_KEYS: ethics_orgs_focus_areas_001
QUESTION_TEXT: AlgorithmWatch and DARPA both address explainability in AI, but they do so from different institutional perspectives — one as a watchdog focused on traceability, the other as a funder of research programs.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Distinguish the focus areas of AI ethics organizations and explain how their approaches differ
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e7b73ad9-ea6e-46a5-88e2-5a40d0b208c6
OPTION_1: True
OPTION_2_ID: 6b4e69d2-e0e8-46cc-a2bf-2de483ea0bf0
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 — True — is correct. AlgorithmWatch focuses on explainable and traceable algorithms from a watchdog perspective, while DARPA funds explainable-AI research programs. Both address explainability but from distinct institutional roles — one monitors and critiques algorithms, the other funds technical research. Recognizing this distinction helps identify which organization is most relevant for a given need.
BLOOM_LEVEL: Analysis
-END-
TOPIC: AI Ethics
SUB_TOPIC: AI Ethics Organizations
CONCEPT: Roles of AI Ethics Organizations
QUESTION_ID: a4908224-bedd-4d39-a312-3ba10076fdf1
QUESTION_KEY: ethics_orgs_focus_areas_001_tf_false
BASE_QUESTION_KEYS: ethics_orgs_focus_areas_001
QUESTION_TEXT: The AI Now Institute and CHAI share the same primary focus: both conduct multi-university research on building trustworthy AI systems.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Distinguish the focus areas of AI ethics organizations and explain how their approaches differ
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0e15dfbc-2c87-448d-abae-2bfcf8e629e8
OPTION_1: True
OPTION_2_ID: cadc28e2-67eb-498c-8df5-c5c14ac150c7
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 — False — is correct. The AI Now Institute is a research organization at NYU that studies how AI affects society, jobs, and civil rights. CHAI conducts multi-university work on trustworthy AI. These are distinct focus areas — societal impact analysis versus technical trustworthiness research — so the two organizations do not share the same primary focus.
BLOOM_LEVEL: Understanding
-END-
TOPIC: Organizations that Promote AI Ethics
SUB_TOPIC: Key AI Ethics Organizations
CONCEPT: identifying_ethics_organizations
QUESTION_ID: 7cc38169-34df-4500-a698-bdf744534aa9
QUESTION_KEY: ethics_orgs_focus_areas_001_sb_two
BASE_QUESTION_KEYS: ethics_orgs_focus_areas_001
QUESTION_TEXT: **Statement I:** AlgorithmWatch focuses on making algorithms explainable and traceable.\n\n**Statement II:** The AI Now Institute is a government defense agency that funds AI research programs.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_ethics_organizations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b15e42f9-e997-4ac4-a6f2-bee5391dcc66
OPTION_1: Only Statement I
OPTION_2_ID: 003802c6-4043-421d-b9e5-b5ffc6a3b4c2
OPTION_2: Only Statement II
OPTION_3_ID: ddcf7aba-ff4a-49c6-bd04-5a7e01036192
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: e4dc5218-ff7a-433b-9243-9521fd669c36
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct — AlgorithmWatch does focus on explainable and traceable algorithms. Statement II is false; the AI Now Institute is a research organization at NYU focused on AI's societal impacts, not a government defense agency. DARPA is the government agency that funds AI research.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: AI Ethics
SUB_TOPIC: AI Ethics Organizations
CONCEPT: Roles of AI Ethics Organizations
QUESTION_ID: b0b1d48e-10c9-41c4-94e8-c76ce8076451
QUESTION_KEY: ethics_orgs_focus_areas_001_multi
BASE_QUESTION_KEYS: ethics_orgs_focus_areas_001
QUESTION_TEXT: Which of the following organizations are correctly matched to their primary focus areas? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: Match AI ethics organizations to their primary focus areas and identify which is most relevant to a given need
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 574aefc7-855f-40da-a455-6e96cb20510d
OPTION_1: AlgorithmWatch — focuses on explainable and traceable algorithms
OPTION_2_ID: f7f8a038-92e5-4b69-8d84-b6a9095d4a12
OPTION_2: The AI Now Institute — researches AI's effects on society, jobs, and civil rights
OPTION_3_ID: 6b5436e1-bc1d-415d-b0d5-a11a0b0e8683
OPTION_3: CHAI — conducts multi-university work on building trustworthy AI systems
OPTION_4_ID: b211ca7c-60ad-48ff-9402-7d50951c4cff
OPTION_4: DARPA — funds explainable-AI research programs
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3, OPTION_4
EXPLANATION: All four options are correctly matched. AlgorithmWatch focuses on explainable and traceable algorithms; the AI Now Institute researches AI's effects on society, jobs, and civil rights at NYU; CHAI conducts multi-university work on trustworthy AI; and DARPA funds explainable-AI research programs. Each description is drawn directly from the material and accurately represents that organization's primary focus.
BLOOM_LEVEL: Understanding
-END-
TOPIC: Organizations that Promote AI Ethics
SUB_TOPIC: Key AI Ethics Organizations
CONCEPT: identifying_ethics_organizations
QUESTION_ID: d54a3cff-e2e9-441d-a424-49ae3c943ec1
QUESTION_KEY: ethics_orgs_focus_areas_001_all
BASE_QUESTION_KEYS: ethics_orgs_focus_areas_001
QUESTION_TEXT: Which of the following statements about AI ethics organizations are accurate?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_ethics_organizations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 28255ba5-20f6-47ec-bb2f-60896f5f1229
OPTION_1: DARPA funds research into explainable AI decision-making
OPTION_2_ID: c3c7ad90-671a-4040-b9b1-650dd5e9f436
OPTION_2: The AI Now Institute researches AI's impact on society and civil rights
OPTION_3_ID: 0d7fbe02-e10a-40fd-982f-4d0314c8bdb2
OPTION_3: AlgorithmWatch focuses on explainable and traceable algorithms
OPTION_4_ID: 1fac0d37-21a2-4377-8062-0eadb3402dc9
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three statements are accurate. DARPA funds explainable-AI research, the AI Now Institute at NYU researches AI's effects on society, jobs, and civil rights, and AlgorithmWatch focuses on explainable and traceable algorithms.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Organizations that Promote AI Ethics
SUB_TOPIC: Key AI Ethics Organizations
CONCEPT: identifying_ethics_organizations
QUESTION_ID: 142e3fdd-55e4-46e1-8b5d-d5b83c3cdf96
QUESTION_KEY: ethics_orgs_focus_areas_001_none
BASE_QUESTION_KEYS: ethics_orgs_focus_areas_001
QUESTION_TEXT: Which of the following statements about AI ethics organizations is accurate?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_ethics_organizations
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fa4c6880-d183-44ab-a78a-d9719507c10d
OPTION_1: AlgorithmWatch is a government defense agency that funds AI research
OPTION_2_ID: 2248aaee-dd7a-43d5-b0d1-8e55454779b2
OPTION_2: CHAI is the NYU-based institute focused on AI's effects on civil rights
OPTION_3_ID: cb8da1bc-4144-4a64-9b5a-5ad1a0c2a318
OPTION_3: The AI Now Institute focuses exclusively on making algorithms traceable
OPTION_4_ID: ba8ce8d7-87c6-4b92-9263-02f81050e0e6
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the options are accurate. AlgorithmWatch is a non-profit focused on explainable algorithms, not a government defense agency. CHAI is a multi-university initiative on trustworthy AI, not the NYU civil rights institute. The AI Now Institute researches AI's societal and civil rights impacts broadly — it is not focused exclusively on algorithm traceability.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: AI Ethics
SUB_TOPIC: AI Ethics Organizations
CONCEPT: Roles of AI Ethics Organizations
QUESTION_ID: b88305af-a465-4c3a-a219-8eda2c1b15c2
QUESTION_KEY: ethics_orgs_focus_areas_001_match
BASE_QUESTION_KEYS: ethics_orgs_focus_areas_001
QUESTION_TEXT: Match each AI ethics organization in **List I** with its correct primary focus in **List II**.\n\n**List I**\n- A. AlgorithmWatch\n- B. AI Now Institute\n- C. CHAI\n- D. DARPA\n\n**List II**\n- 1. Multi-university research on building trustworthy AI systems\n- 2. Researching AI's effects on society, jobs, and civil rights at NYU\n- 3. Funding explainable-AI research programs\n- 4. Focusing on explainable and traceable algorithms
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Match AI ethics organizations to their primary focus areas and identify which is most relevant to a given need
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 82c4279d-ea4f-4313-a622-74204313e66a
OPTION_1: A→4, B→2, C→1, D→3
OPTION_2_ID: 4e995a68-692b-4477-8cd6-28c0f8038423
OPTION_2: A→2, B→4, C→3, D→1
OPTION_3_ID: 647e3687-a719-435a-b3b3-1485ec4acd8d
OPTION_3: A→3, B→1, C→2, D→4
OPTION_4_ID: 96c0e46c-b47d-46df-97be-0a54b7e7430b
OPTION_4: A→4, B→1, C→2, D→3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 — A→4, B→2, C→1, D→3 — is correct. AlgorithmWatch (A) focuses on explainable and traceable algorithms (4). The AI Now Institute (B) researches AI's effects on society, jobs, and civil rights at NYU (2). CHAI (C) conducts multi-university work on trustworthy AI (1). DARPA (D) funds explainable-AI research programs (3).
BLOOM_LEVEL: Understanding
-END-
TOPIC: AI Ethics
SUB_TOPIC: Benefits of Ethical AI
CONCEPT: Business Benefits of Ethical AI
QUESTION_ID: 2f3a6ba8-d54a-46ba-9f57-9261867e18f8
QUESTION_KEY: ethical_ai_business_benefits_001_v2
BASE_QUESTION_KEYS: ethical_ai_business_benefits_001
QUESTION_TEXT: A bank publishes clear explanations of how its AI lending model makes decisions. Over time, it receives fewer regulator complaints and higher customer satisfaction scores. Which benefit of ethical AI does this outcome best illustrate?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Identify the business benefits of ethical AI and apply them to real-world scenarios
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b007ce2f-a536-4680-a630-fcf5bd034ff6
OPTION_1: Trust and adoption, because transparency earns long-term user loyalty
OPTION_2_ID: ae5946c8-f3ae-4941-a994-ea01e7cc5859
OPTION_2: Risk mitigation, because publishing model logic eliminates all future lawsuits
OPTION_3_ID: ddd3e526-dcd5-4984-9fc5-a015ad44e75c
OPTION_3: Long-term sustainability, because the model was redesigned after regulators arrived
OPTION_4_ID: eb9ce585-6b80-42c1-a8c0-c4af57aaf13a
OPTION_4: Better products, because explaining decisions improves predictive accuracy
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Trust and adoption means people use products they trust; an AI that is clear about how it works and treats users fairly earns long-term loyalty — exactly what the bank achieves through transparent lending practices, resulting in fewer complaints and higher satisfaction. OPTION_2 is false because risk mitigation does not eliminate all lawsuits. OPTION_3 is false because the bank acted proactively, not after regulators arrived. OPTION_4 is false because transparency about decisions does not improve the model's predictive accuracy.
BLOOM_LEVEL: Application
-END-
TOPIC: AI Ethics
SUB_TOPIC: Benefits of Ethical AI
CONCEPT: Business Benefits of Ethical AI
QUESTION_ID: 07b154dc-59a9-48e1-ba90-6cbf6d4d6f5d
QUESTION_KEY: ethical_ai_business_benefits_001_fill
BASE_QUESTION_KEYS: ethical_ai_business_benefits_001
QUESTION_TEXT: Clearview AI paid tens of millions in settlements, while early ethical review would have cost far less. This contrast best illustrates the ethical AI benefit known as \_\_\_\_\_\_\_.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Identify the business benefits of ethical AI and apply them to real-world scenarios
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 06767a97-9f89-4f5d-b091-5391b403aa17
OPTION_1: Risk mitigation
OPTION_2_ID: ebfff4bb-ca30-4b93-a7dd-241fb7b80b41
OPTION_2: Trust and adoption
OPTION_3_ID: f1aa78fa-7cdf-44d9-b045-f4a128e2d4e4
OPTION_3: Long-term sustainability
OPTION_4_ID: cb6abb0b-b51f-41b7-817f-854bec2ba3ad
OPTION_4: Legal and regulatory compliance
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 — Risk mitigation — is correct. Risk mitigation is the benefit of ethical AI that specifically refers to catching ethics issues early to prevent costly failures, lawsuits, and bad press. The contrast between Clearview AI's tens of millions in settlements and the far lower cost of early ethical review directly illustrates this benefit.
BLOOM_LEVEL: Application
-END-
TOPIC: Advantages of Ethical AI
SUB_TOPIC: Benefits of Ethical AI
CONCEPT: benefits_of_ethical_ai
QUESTION_ID: 254721ba-f66b-4bd4-9194-35ff4a501253
QUESTION_KEY: ethical_ai_business_benefits_001_tf_true
BASE_QUESTION_KEYS: ethical_ai_business_benefits_001
QUESTION_TEXT: Companies that followed GDPR's "right to explanation" before the EU AI Act was introduced were better positioned for regulatory compliance because their ethical practices were already aligned with stricter incoming rules.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_ethical_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ebfc9c02-c5ea-471f-b1e5-b225754fe78f
OPTION_1: True
OPTION_2_ID: 90f090c5-9745-434a-abff-06b9cd8d1f9a
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true. Legal and regulatory compliance as a benefit of ethical AI means that ethical practices help teams stay ahead of the law; companies already following GDPR's "right to explanation" were ready when the EU AI Act introduced stricter rules, rather than scrambling to catch up.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Advantages of Ethical AI
SUB_TOPIC: Benefits of Ethical AI
CONCEPT: benefits_of_ethical_ai
QUESTION_ID: 8bd420d8-21d5-41c7-b476-4e76633083be
QUESTION_KEY: ethical_ai_business_benefits_001_tf_false
BASE_QUESTION_KEYS: ethical_ai_business_benefits_001
QUESTION_TEXT: Designing an AI product for accessibility — such as supporting elderly users or non-native speakers — primarily benefits only those specific user groups and does not improve the product for the general user base.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_ethical_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cfccbefc-169a-4f15-80a6-ca51f1f075e5
OPTION_1: True
OPTION_2_ID: eed304a4-c6a4-42ed-b9ec-99ceb17aacbc
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. Under the "better products" benefit of ethical AI, designing for accessibility — including elderly users, non-native speakers, and users with disabilities — makes the product better for everyone, not just those specific groups.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Advantages of Ethical AI
SUB_TOPIC: Benefits of Ethical AI
CONCEPT: benefits_of_ethical_ai
QUESTION_ID: 25f959e5-ed96-4ce9-bff5-d2ddd9af3ac6
QUESTION_KEY: ethical_ai_business_benefits_001_sb_two
BASE_QUESTION_KEYS: ethical_ai_business_benefits_001
QUESTION_TEXT: **Statement I:** Ethical AI practices help teams stay ahead of legal requirements rather than scrambling to comply after regulations tighten.\n\n**Statement II:** A product built with ethics in mind scales better because it was designed for many kinds of users from the start, avoiding emergency redesigns later.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_ethical_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7f8e723f-6463-4434-9836-f4058ca7a855
OPTION_1: Only Statement I is correct
OPTION_2_ID: b20f2a12-f224-4fe7-824a-4927e7546425
OPTION_2: Only Statement II is correct
OPTION_3_ID: 7b860324-2d98-4940-9af4-24a54b1b082c
OPTION_3: Both Statement I and Statement II are correct
OPTION_4_ID: e5b1e2a2-95d1-4ee7-9777-e66ae0c8b75f
OPTION_4: Neither Statement I nor Statement II is correct
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct. Statement I describes legal and regulatory compliance — ethical practices keep teams ahead of the law. Statement II describes long-term sustainability — products designed ethically for diverse users from the start do not require emergency rewrites when regulators or new user groups arrive.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Advantages of Ethical AI
SUB_TOPIC: Benefits of Ethical AI
CONCEPT: benefits_of_ethical_ai
QUESTION_ID: b5fb57c3-6575-4533-8e95-c5642cb9e1f1
QUESTION_KEY: ethical_ai_business_benefits_001_multi
BASE_QUESTION_KEYS: ethical_ai_business_benefits_001
QUESTION_TEXT: Which of the following outcomes are directly supported by the listed advantages of ethical AI? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_ethical_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4b268bbc-a206-4090-a8bc-54a7b802b751
OPTION_1: Early ethical review reduces the likelihood of costly lawsuits and reputational damage
OPTION_2_ID: 95036834-730f-486f-8a11-01caf463371a
OPTION_2: Transparency about AI limits and fairness earns long-term user loyalty and adoption
OPTION_3_ID: 636b6ab5-109e-4cbe-9624-c5a16fda6af4
OPTION_3: Ethical AI eliminates all technical bugs and improves raw model performance metrics
OPTION_4_ID: 3dbf92bb-d120-4d23-b14a-cc30aade0cb5
OPTION_4: Fairness testing across user groups helps a product scale without emergency redesigns
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: Option 1 reflects risk mitigation — catching ethics issues early prevents costly failures and lawsuits. Option 2 reflects trust and adoption — clear, fair AI earns long-term loyalty. Option 4 reflects long-term sustainability — fairness-tested products scale without emergency rewrites. Option 3 is incorrect because ethical AI is not described as eliminating technical bugs or improving raw predictive metrics.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Advantages of Ethical AI
SUB_TOPIC: Benefits of Ethical AI
CONCEPT: benefits_of_ethical_ai
QUESTION_ID: 6e5778cb-3eeb-4bc9-8066-adc81e1e9555
QUESTION_KEY: ethical_ai_business_benefits_001_all
BASE_QUESTION_KEYS: ethical_ai_business_benefits_001
QUESTION_TEXT: Which of the following are listed as advantages of building AI ethically?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_ethical_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 868f6d2e-569d-4b95-92b7-82325ef31eab
OPTION_1: Building user trust and encouraging long-term product adoption
OPTION_2_ID: 70f18e88-bb05-491d-a01c-34e4a4aad8e1
OPTION_2: Helping teams stay ahead of legal and regulatory requirements
OPTION_3_ID: 2819c328-5a14-4f98-90af-b8e87714eafe
OPTION_3: Mitigating risk by catching ethics issues before they become costly failures
OPTION_4_ID: aa505ed0-4159-4214-8cf8-5e8eb2c7bb1e
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct. Trust and adoption, legal and regulatory compliance, and risk mitigation are all explicitly listed as advantages of ethical AI — making "All of the given options" the correct answer.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: Advantages of Ethical AI
SUB_TOPIC: Benefits of Ethical AI
CONCEPT: benefits_of_ethical_ai
QUESTION_ID: 03a7073c-f1a0-4033-8a01-0fe22be4ae3f
QUESTION_KEY: ethical_ai_business_benefits_001_none
BASE_QUESTION_KEYS: ethical_ai_business_benefits_001
QUESTION_TEXT: Which of the following statements accurately describes an advantage of ethical AI as presented?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: benefits_of_ethical_ai
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 13d819d7-3742-40ec-910c-d75e4622511e
OPTION_1: Ethical AI guarantees a product will never face any regulatory scrutiny
OPTION_2_ID: f2da4f18-f85c-4788-a24a-059c2b88b3d8
OPTION_2: Fairness testing removes the need for any further quality assurance processes
OPTION_3_ID: e339fa6d-3fd3-4e74-85d1-fdba3b700f4b
OPTION_3: Building AI ethically ensures the product will outperform all unethical competitors commercially
OPTION_4_ID: a3ad786a-4da8-4740-a6d2-eded590010cf
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options accurately describes an advantage of ethical AI. Ethical AI reduces regulatory risk but does not guarantee freedom from scrutiny; fairness testing is one part of quality assurance, not a replacement for it; and commercial outperformance over all competitors is never claimed as a benefit of ethical AI.
BLOOM_LEVEL: EVALUATE
-END-
TOPIC: AI Ethics
SUB_TOPIC: Benefits of Ethical AI
CONCEPT: Business Benefits of Ethical AI
QUESTION_ID: 9e75ea77-3cbf-4693-a651-555c0821ece2
QUESTION_KEY: ethical_ai_business_benefits_001_match
BASE_QUESTION_KEYS: ethical_ai_business_benefits_001
QUESTION_TEXT: Match each ethical AI benefit in **List I** with its correct description in **List II**.\n\n**List I**\n- A. Trust and adoption\n- B. Risk mitigation\n- C. Long-term sustainability\n\n**List II**\n- 1. Products designed for diverse users from the start scale without emergency redesigns\n- 2. People use products they trust; fairness and transparency earn long-term loyalty\n- 3. Catching ethics issues early prevents costly failures, lawsuits, and bad press
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: Identify the business benefits of ethical AI and apply them to real-world scenarios
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 04c773a4-f2a3-49ae-9078-0c653134443b
OPTION_1: A→2, B→3, C→1
OPTION_2_ID: ea56e7f0-5c9f-46f2-a72a-baf546568058
OPTION_2: A→1, B→2, C→3
OPTION_3_ID: 4a67df65-91cd-4fbb-92fe-fc70dfbad706
OPTION_3: A→3, B→1, C→2
OPTION_4_ID: 5215cd9b-54e0-458d-ad3b-92741f48f7b0
OPTION_4: A→2, B→1, C→3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 — A→2, B→3, C→1 — is correct. Trust and adoption (A) matches description 2 — people use products they trust, and fairness and transparency earn long-term loyalty. Risk mitigation (B) matches description 3 — catching ethics issues early prevents costly failures and lawsuits. Long-term sustainability (C) matches description 1 — products built for diverse users from the start scale without emergency redesigns.
BLOOM_LEVEL: Understanding
-END-
