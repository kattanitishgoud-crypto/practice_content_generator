TOPIC: LLM Evaluation Methods
SUB_TOPIC: Human Evaluation vs Automated Evaluation
CONCEPT: human_vs_automated_evaluation
QUESTION_ID: 4e4d374f-e96f-4133-938c-e60d3b4fe893
QUESTION_KEY: eval_human_vs_auto_01
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why is human evaluation considered the most accurate way to assess AI responses even though it cannot be used to test thousands of responses?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: human_vs_automated_evaluation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: baf8fa9c-b86f-4d86-8c5a-480a3aa0805f
OPTION_1: Human evaluation catches subtle issues and understands context, but is slow and cannot scale to thousands of tests
OPTION_2_ID: 5c7f8615-2497-42e0-b6e7-fc6f9a0f2846
OPTION_2: Human evaluation uses BLEU and BERTScore to score AI responses systematically at scale
OPTION_3_ID: e8ac0a76-0f5d-4b4a-a161-311b9cd71c83
OPTION_3: Human evaluation scales efficiently to thousands of tests because it relies on code-based metrics
OPTION_4_ID: d5a97ca1-793b-4246-b2a0-088762e1eb88
OPTION_4: Human evaluation is faster than automated evaluation because it skips comparing against reference answers
CORRECT_OPTION: OPTION_1
EXPLANATION: Human evaluation is the most accurate approach because it catches subtle issues and understands context well, but it is slow, expensive, and cannot scale to thousands of tests, unlike automated evaluation which uses metrics like BLEU and BERTScore.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: BLEU Metric Scoring
CONCEPT: bleu_metric_scoring
QUESTION_ID: 022f8ec3-dbed-499d-b95b-539124d3a3e0
QUESTION_KEY: eval_bleu_scoring_01
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A prediction reads "Boiling point of water is 100°C" while the reference reads "Water boils at 100 degrees Celsius." Both convey the same fact. Why might this prediction still receive a low BLEU score?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: bleu_metric_scoring
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 92c840d9-6892-4607-bb54-b903ae8ab33d
OPTION_1: BLEU compares word and phrase overlap between prediction and reference, and rewording reduces the number of matching n-grams
OPTION_2_ID: 9ccd1d96-ef9a-478a-8c90-ae921303a2b0
OPTION_2: BLEU calculates semantic similarity through contextual embeddings, and rewording changes the underlying meaning
OPTION_3_ID: 82f82712-f36e-475a-adc1-5a7d3f8d983a
OPTION_3: BLEU only checks single-word matches, so any two-word or longer phrase overlap is ignored
OPTION_4_ID: 6aa9ed50-2341-4144-ab68-76cc61e391fa
OPTION_4: BLEU requires the prediction and reference to be evaluated by a human before a score can be computed
CORRECT_OPTION: OPTION_1
EXPLANATION: BLEU measures how similar an AI response is to a reference by counting overlapping words and word-sequences (n-grams), so a correct but differently worded response has fewer matching n-grams and scores lower even though the meaning is preserved.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: BERTScore Semantic Similarity
CONCEPT: bertscore_semantic_similarity
QUESTION_ID: 7373eb3e-6435-4fd6-86a8-7e06c5beee57
QUESTION_KEY: eval_bertscore_semantic_01
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A study assistant's response includes extra information beyond what appears in the reference answer. Which BERTScore value is most directly reduced by this, and why?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: bertscore_semantic_similarity
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 77b89ef5-9404-4912-8a62-69566a6e2163
OPTION_1: Precision, because not all of the generated text aligns with the reference text
OPTION_2_ID: ab904d80-9317-45df-bb99-20910ce876b2
OPTION_2: Recall, because the reference text fails to capture all generated content
OPTION_3_ID: a7c5c669-9db8-4e26-b3e0-70968b8452a1
OPTION_3: F1 score, because averaging precision and recall always lowers the combined score
OPTION_4_ID: 6f00bbf7-790e-4cc5-a29b-8d1f10564453
OPTION_4: Precision, because contextual embeddings cannot process text longer than the reference
CORRECT_OPTION: OPTION_1
EXPLANATION: Precision measures how much of the generated text aligns with the reference text in terms of semantic similarity, so adding extra information not found in the reference lowers precision because not all of the AI's output matches the reference.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: Interpreting Score Thresholds
CONCEPT: interpreting_good_score_thresholds
QUESTION_ID: 700ada8a-1108-49d2-999b-4c2424b45ca6
QUESTION_KEY: eval_score_thresholds_01
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: An AI response receives a BLEU score of 0.45 and a BERTScore F1 of 0.45. What can be concluded about how these two scores rate the response's quality?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interpreting_good_score_thresholds
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1160bdda-4158-4add-a3cb-2a3298da6f30
OPTION_1: The BLEU score falls in the Good range while the BERTScore F1 falls in the Poor range, since each metric uses its own threshold scale
OPTION_2_ID: 6d9ec006-15a1-4064-b0f8-c7234c2ca670
OPTION_2: Both scores rate the response as Good, since 0.45 falls within the same range on both metrics
OPTION_3_ID: 5db796ea-e83a-4ab4-b5af-47d3f88cf76c
OPTION_3: The BLEU score falls in the Poor range while the BERTScore F1 falls in the Excellent range, since BERTScore rewards higher raw numbers
OPTION_4_ID: 322c35da-649d-4deb-88ba-4178e1625852
OPTION_4: Both scores rate the response as Acceptable, since 0.45 sits at the midpoint of each metric's scale
CORRECT_OPTION: OPTION_1
EXPLANATION: On the BLEU scale, 0.3-0.5 is rated Good, so 0.45 is Good, but on the BERTScore F1 scale anything below 0.70 is rated Poor, so the same numeric value of 0.45 is rated Poor, since the two metrics have different threshold scales.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: Human Evaluation Criteria
CONCEPT: evaluating_study_assistant_responses
QUESTION_ID: 499b3b67-573f-4333-b420-27dd54cafb85
QUESTION_KEY: eval_study_assistant_01
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why does evaluating a study assistant's responses include checking for persona consistency, separate from accuracy and relevance?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: persona_consistency_importance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d0dcbd96-2d57-4140-bcfe-5d8a428ebcfc
OPTION_1: Because responses must match the tone of their assigned persona
OPTION_2_ID: a2700a20-e853-4186-b34d-9cd9e041a5e0
OPTION_2: Because persona consistency determines the BLEU score of a response
OPTION_3_ID: 82d384f1-90f6-4372-a95f-64e20432c51b
OPTION_3: Because persona consistency verifies whether information is accurate
OPTION_4_ID: 5c1cff08-9f5c-41a1-a1b2-7d74a2499cf2
OPTION_4: Because persona consistency removes the need for reference answers
CORRECT_OPTION: OPTION_1
EXPLANATION: Persona consistency is correct because the study assistant supports two personalities, "Friendly" and "Academic," and each response must feel consistent with the tone of the persona it was generated under, which is a concern distinct from accuracy (factual correctness) or relevance (answering what was asked).
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: Human Evaluation vs Automated Evaluation
CONCEPT: human_vs_automated_evaluation
QUESTION_ID: 90d60928-c04b-4709-bed1-f5c98970e438
QUESTION_KEY: eval_human_vs_auto_01_v2
BASE_QUESTION_KEYS: eval_human_vs_auto_01
QUESTION_TEXT: What is a major limitation of human evaluation of AI responses?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: human_vs_automated_evaluation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0d56c9de-1d95-47c4-96f2-6f793e7a2c94
OPTION_1: It is slow, expensive, and cannot scale to thousands of tests
OPTION_2_ID: f285ece2-33ad-457e-ad66-a2e6219eaf10
OPTION_2: It uses BLEU and BERTScore to compute scores automatically
OPTION_3_ID: dafcde0f-dc0e-473c-a501-a70c61fb6cfd
OPTION_3: It relies on code-based metrics instead of human judgment
OPTION_4_ID: ce08811d-2a6c-48f3-a501-fc7ab2011600
OPTION_4: It cannot understand context or catch subtle issues
CORRECT_OPTION: OPTION_1
EXPLANATION: Human evaluation is slow, expensive because it needs human time, and cannot scale to thousands of tests, even though it is the most accurate approach.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: Human Evaluation vs Automated Evaluation
CONCEPT: human_vs_automated_evaluation
QUESTION_ID: b4a5dbc1-4292-46ad-a9c6-e88012325b13
QUESTION_KEY: eval_human_vs_auto_01_fill
BASE_QUESTION_KEYS: eval_human_vs_auto_01
QUESTION_TEXT: Automated evaluation uses code and metrics to evaluate AI outputs \_\_\_\_\_\_\_.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: human_vs_automated_evaluation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: af54230b-7895-4eab-9543-244a07dc9c56
OPTION_1: systematically and at scale
OPTION_2_ID: 90b6fc3d-a308-4c74-af0f-c93368c9e1fe
OPTION_2: with deep contextual understanding
OPTION_3_ID: 5e661d50-6d84-42ec-bc5d-863e467f1324
OPTION_3: only when human raters are unavailable
OPTION_4_ID: 6af5ffbd-6083-41e8-a98f-0e191032d776
OPTION_4: by asking follow-up questions to check understanding
CORRECT_OPTION: OPTION_1
EXPLANATION: Automated evaluation uses code and metrics to evaluate AI outputs systematically and at scale, unlike human evaluation which cannot scale.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: EASY
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: Human Evaluation vs Automated Evaluation
CONCEPT: human_vs_automated_evaluation
QUESTION_ID: c0a8ead9-fee7-489b-bbce-76ba0342104a
QUESTION_KEY: eval_human_vs_auto_01_tf_true
BASE_QUESTION_KEYS: eval_human_vs_auto_01
QUESTION_TEXT: Human evaluation catches subtle issues and understands context well.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: human_vs_automated_evaluation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fd879ebd-d5dd-4eba-b304-e408de4d658a
OPTION_1: True
OPTION_2_ID: d93f747e-cbc7-4a62-85a6-dcce742b1a9f
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true because human evaluation catches subtle issues and understands context well, making it the most accurate evaluation approach.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: EASY
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: Human Evaluation vs Automated Evaluation
CONCEPT: human_vs_automated_evaluation
QUESTION_ID: c822b112-86df-43c1-a47f-25bd0fc2100a
QUESTION_KEY: eval_human_vs_auto_01_tf_false
BASE_QUESTION_KEYS: eval_human_vs_auto_01
QUESTION_TEXT: Human evaluation can scale efficiently to thousands of tests.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: human_vs_automated_evaluation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 01c8d9fd-11fc-4d69-a0ba-97e6e8cfec97
OPTION_1: True
OPTION_2_ID: 7b77ff73-71de-4f7d-a68f-da98a8355200
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false because human evaluation is slow and expensive and cannot scale to thousands of tests, unlike automated evaluation.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: EASY
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: Human Evaluation vs Automated Evaluation
CONCEPT: human_vs_automated_evaluation
QUESTION_ID: fccb0e95-e19a-4bf7-8547-422e28030e12
QUESTION_KEY: eval_human_vs_auto_01_sb_two
BASE_QUESTION_KEYS: eval_human_vs_auto_01
QUESTION_TEXT: Statement I: Human evaluation is expensive because it requires human time. Statement II: Automated evaluation uses metrics like BLEU and BERTScore to evaluate outputs at scale.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: human_vs_automated_evaluation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 201ff012-d5c0-4f67-8461-ac2ee13a0740
OPTION_1: Only Statement I
OPTION_2_ID: 482caebd-d30a-4e06-91b1-374716c6c9f8
OPTION_2: Only Statement II
OPTION_3_ID: 78e596a7-cfa4-4688-8597-bcd9cc3fde0a
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 9becf594-9994-4900-8e37-865e4226d589
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct since human evaluation is expensive due to needing human time, while automated evaluation uses BLEU and BERTScore to evaluate outputs at scale.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: Human Evaluation vs Automated Evaluation
CONCEPT: human_vs_automated_evaluation
QUESTION_ID: 60cab52a-08cc-4779-9cb3-122faf0940e7
QUESTION_KEY: eval_human_vs_auto_01_multi
BASE_QUESTION_KEYS: eval_human_vs_auto_01
QUESTION_TEXT: Which of the following are cons of human evaluation of AI responses?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: human_vs_automated_evaluation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b07c30cc-bb06-4df1-a3cb-bc1e58346d21
OPTION_1: Very slow
OPTION_2_ID: 05ce81a6-2694-4476-9d7d-1721496cdf9c
OPTION_2: Expensive because it needs human time
OPTION_3_ID: 2172861b-2932-4ffa-ad27-31791d50c9f8
OPTION_3: Cannot scale to thousands of tests
OPTION_4_ID: 77c99bde-590b-47c2-958c-2885298c4481
OPTION_4: Fails to understand context well
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Human evaluation is very slow, expensive because it needs human time, and cannot scale to thousands of tests, though it does understand context well.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: Human Evaluation vs Automated Evaluation
CONCEPT: human_vs_automated_evaluation
QUESTION_ID: 7feae677-da59-4512-b1d1-a632c48b970d
QUESTION_KEY: eval_human_vs_auto_01_all
BASE_QUESTION_KEYS: eval_human_vs_auto_01
QUESTION_TEXT: Which of the following is a limitation of human evaluation of AI responses?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: human_vs_automated_evaluation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 89fc441a-cb6e-41c3-8e12-6f09222003ae
OPTION_1: It is very slow
OPTION_2_ID: e537b90a-0867-4c0f-89f8-568e3e2a7bee
OPTION_2: It is expensive because it needs human time
OPTION_3_ID: 2e32bd8f-311a-42d4-ac66-9fd45a385ff8
OPTION_3: It cannot scale to thousands of tests
OPTION_4_ID: b95c992d-a067-41f5-96df-2fc148b4f50f
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three limitations are true, human evaluation is very slow, expensive because it needs human time, and cannot scale to thousands of tests.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: Human Evaluation vs Automated Evaluation
CONCEPT: human_vs_automated_evaluation
QUESTION_ID: 6efceec4-8555-4bb8-b581-c46670fdaebf
QUESTION_KEY: eval_human_vs_auto_01_none
BASE_QUESTION_KEYS: eval_human_vs_auto_01
QUESTION_TEXT: Which of the following correctly describes human evaluation of AI responses?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: human_vs_automated_evaluation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 384178a1-ec94-47b9-b2aa-319a380fea78
OPTION_1: It is fast and inexpensive to conduct
OPTION_2_ID: 72021a44-7435-4f29-937e-9b3e7e9db909
OPTION_2: It scales efficiently to thousands of tests
OPTION_3_ID: 12d6671b-28da-4d05-b36d-54e12bca1747
OPTION_3: It uses BLEU and BERTScore to score responses
OPTION_4_ID: ddc0d582-0278-49d6-aec9-fcdd6bda0768
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the statements are correct, human evaluation is slow, expensive, cannot scale to thousands of tests, and does not use BLEU or BERTScore, which are automated metrics.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: Human Evaluation vs Automated Evaluation
CONCEPT: human_vs_automated_evaluation
QUESTION_ID: 35d9ec57-31d3-4979-8531-660a2f50270f
QUESTION_KEY: eval_human_vs_auto_01_match
BASE_QUESTION_KEYS: eval_human_vs_auto_01
QUESTION_TEXT: Match the evaluation approach in List I with its correct description in List II. List I: A. Human Evaluation, B. BLEU, C. BERTScore. List II: 1. Rated by people on metrics like accuracy and relevance, catches subtle issues but cannot scale, 2. Compares words and phrases between the AI response and the reference answer, 3. Compares meaning using contextual embeddings from pre-trained BERT models
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: human_vs_automated_evaluation
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c60bfd16-3a4f-4294-87ba-ffe2cf5c8771
OPTION_1: A-1, B-2, C-3
OPTION_2_ID: a544798c-3383-4d13-8e21-7fa826fe4bfa
OPTION_2: A-2, B-3, C-1
OPTION_3_ID: 5d2433ec-fe70-47aa-a357-fa9b1a53d07b
OPTION_3: A-3, B-1, C-2
OPTION_4_ID: c3b4d313-aaf8-4260-aab6-a616241ec32f
OPTION_4: A-1, B-3, C-2
CORRECT_OPTION: OPTION_1
EXPLANATION: Human Evaluation involves people rating responses but cannot scale, BLEU compares words and phrases, and BERTScore compares meaning using contextual embeddings, so A-1, B-2, C-3 is correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: BLEU Metric Scoring
CONCEPT: bleu_metric_scoring
QUESTION_ID: 90235f65-f6e5-4477-8c98-543422b477d1
QUESTION_KEY: eval_bleu_scoring_01_v2
BASE_QUESTION_KEYS: eval_bleu_scoring_01
QUESTION_TEXT: A prediction shares no matching words with its reference but conveys the identical meaning through different phrasing. What BLEU score would this pair likely receive?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: bleu_metric_scoring
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 63aeffaf-6d42-45ef-84ba-f5d41bae71d4
OPTION_1: A low score since BLEU counts overlapping words and phrases only
OPTION_2_ID: 11a17d6c-035e-4509-9055-21d5351ed818
OPTION_2: A high score since BLEU evaluates meaning through embeddings
OPTION_3_ID: b37abfb2-4ada-4e7e-b587-cb21a7daccc4
OPTION_3: A high score since BLEU rewards any paraphrase automatically
OPTION_4_ID: c2facdb0-7ef8-43e9-a9cb-698e8855ddd5
OPTION_4: No score since BLEU needs human evaluators to compute it
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because BLEU scores are based on matching n-grams (words and word sequences) between prediction and reference, so zero word overlap results in a low score regardless of meaning.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: BLEU Metric Scoring
CONCEPT: bleu_metric_scoring
QUESTION_ID: af15254d-200c-4106-9c13-5610ba9d03b2
QUESTION_KEY: eval_bleu_scoring_01_fill
BASE_QUESTION_KEYS: eval_bleu_scoring_01
QUESTION_TEXT: BLEU measures overlap between a prediction and its reference by counting matching words and word sequences called \_\_\_\_\_\_\_.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: bleu_metric_scoring
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: eafab646-008b-432e-a77e-8613cc542234
OPTION_1: n-grams, or word sequences of one or more words
OPTION_2_ID: a30ee500-e0a3-40a1-a27f-95ead3783423
OPTION_2: contextual embeddings from a pretrained model
OPTION_3_ID: a2e001f6-ca87-43d6-996d-c9f65482eb22
OPTION_3: persona labels assigned to the AI response
OPTION_4_ID: 4d7c28da-85b2-4a24-af33-ccf87b3f8b8f
OPTION_4: evaluation dataset entries with approved outputs
CORRECT_OPTION: OPTION_1
EXPLANATION: The correct fill-in is n-grams, since BLEU compares 1-word, 2-word, and longer word sequences (n-grams) between prediction and reference to compute its score.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: BLEU Metric Scoring
CONCEPT: bleu_metric_scoring
QUESTION_ID: cbcdbc24-eab2-4a36-a346-397745d08fbb
QUESTION_KEY: eval_bleu_scoring_01_tf_true
BASE_QUESTION_KEYS: eval_bleu_scoring_01
QUESTION_TEXT: BLEU produces a score between 0 and 1, where a higher score indicates greater overlap with the reference answer.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: bleu_metric_scoring
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e29f3897-744a-41e6-831d-51736c771913
OPTION_1: True
OPTION_2_ID: d34b7a75-9220-414a-ad24-def9f3c511e2
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This statement is true because BLEU scores range from 0 to 1, with higher scores reflecting more word and phrase overlap between prediction and reference.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: BLEU Metric Scoring
CONCEPT: bleu_metric_scoring
QUESTION_ID: e00acc8c-9939-4507-a023-5ee755a4b1b0
QUESTION_KEY: eval_bleu_scoring_01_tf_false
BASE_QUESTION_KEYS: eval_bleu_scoring_01
QUESTION_TEXT: BLEU determines its score by using contextual embeddings to measure the semantic similarity between a prediction and its reference.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: bleu_metric_scoring
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d8607f8c-9138-4b14-9f79-531196fbd39c
OPTION_1: True
OPTION_2_ID: 4681cb64-70f6-434d-aac4-43be5fdf8544
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false because BLEU scores are based on counting overlapping words and phrases, not contextual embeddings; semantic similarity through embeddings describes BERTScore instead.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: BLEU Metric Scoring
CONCEPT: bleu_metric_scoring
QUESTION_ID: a7d8c63f-858a-4c7a-a7c1-352d3e152b50
QUESTION_KEY: eval_bleu_scoring_01_sb_two
BASE_QUESTION_KEYS: eval_bleu_scoring_01
QUESTION_TEXT: Statement I: BLEU calculates its score by counting overlapping words and phrases between a prediction and its reference. Statement II: BLEU assigns a score between 0 and 1, where a higher value means greater overlap. Which statement(s) are correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: bleu_metric_scoring
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 71e98064-8f2d-477f-94e2-cfdf90c86da2
OPTION_1: Only Statement I
OPTION_2_ID: 98c30a3d-f20e-44d5-8ba6-a077b36255b9
OPTION_2: Only Statement II
OPTION_3_ID: e42e4e33-2233-48c7-b150-545938d49089
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 3b2de11d-43f3-4493-8708-0cdeaa14b257
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct because BLEU compares words and phrases between prediction and reference and reports the result as a 0-to-1 score where higher values indicate more overlap.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: BLEU Metric Scoring
CONCEPT: bleu_metric_scoring
QUESTION_ID: 95b0f961-bc82-41bd-9fab-49ee21818614
QUESTION_KEY: eval_bleu_scoring_01_multi
BASE_QUESTION_KEYS: eval_bleu_scoring_01
QUESTION_TEXT: Which of the following statements about BLEU scoring are correct? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: bleu_metric_scoring
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6fcfb8cb-e462-4502-8039-8079df9332a8
OPTION_1: BLEU counts overlapping words and phrases between prediction and reference
OPTION_2_ID: 8a67d030-8dbb-4b4d-85e5-357d1630375a
OPTION_2: BLEU produces a score between 0 and 1
OPTION_3_ID: 7ad03b3e-c501-4d98-b481-d0299b31e4cd
OPTION_3: BLEU measures semantic similarity using contextual embeddings
OPTION_4_ID: e3aeb147-fb74-4ff6-8c0d-2a00e854865d
OPTION_4: A higher BLEU score indicates greater n-gram overlap with the reference
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: Options 1, 2 and 4 are correct because BLEU works by counting overlapping words and phrases (n-grams), reports a 0-to-1 score, and higher scores reflect greater overlap; option 3 is incorrect because contextual embeddings describe BERTScore, not BLEU.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: BLEU Metric Scoring
CONCEPT: bleu_metric_scoring
QUESTION_ID: 4f1fe32d-1433-4b13-b2db-8c9aea164122
QUESTION_KEY: eval_bleu_scoring_01_all
BASE_QUESTION_KEYS: eval_bleu_scoring_01
QUESTION_TEXT: Which of the following statements about BLEU scoring is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: bleu_metric_scoring
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7d4fa4fc-d865-4d70-8ea5-addfcca164f0
OPTION_1: BLEU counts overlapping words and phrases between a prediction and its reference
OPTION_2_ID: 1623879c-369f-4e8c-959f-391f8baebc91
OPTION_2: BLEU produces a score between 0 and 1
OPTION_3_ID: 98547ba3-2482-4ad9-9f8b-3a7d03d50d8a
OPTION_3: A higher BLEU score indicates greater word and phrase overlap
OPTION_4_ID: c327fb53-6f22-4201-8ad9-971218dc1b43
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three statements are correct: BLEU compares words and phrases (n-grams) between prediction and reference, reports a score from 0 to 1, and higher scores indicate greater overlap, making "All of the given options" correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: BLEU Metric Scoring
CONCEPT: bleu_metric_scoring
QUESTION_ID: 2fd184c2-1f91-4c60-b4cb-64c414ccbaed
QUESTION_KEY: eval_bleu_scoring_01_none
BASE_QUESTION_KEYS: eval_bleu_scoring_01
QUESTION_TEXT: Which of the following statements about BLEU scoring is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: bleu_metric_scoring
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e88b2d7a-b500-4921-ae5c-3a44d9b41e8a
OPTION_1: BLEU measures semantic similarity using contextual embeddings from a pretrained model
OPTION_2_ID: 691c833f-1c84-47d2-90c8-3dc2648f49ed
OPTION_2: BLEU requires human evaluators to rate responses before a score can be computed
OPTION_3_ID: da37d887-97e7-406a-8b45-618ef0d698d7
OPTION_3: BLEU only compares single-word matches and ignores multi-word phrases
OPTION_4_ID: 7a5a32da-d50b-4647-93e2-92c86439cb1d
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three statements are false: BLEU relies on counting overlapping words and phrases rather than embeddings (that describes BERTScore), it is computed automatically without human ratings, and it can compare multi-word sequences such as 2-grams through the max_order parameter, so "None of the given options" is correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: BLEU Metric Scoring
CONCEPT: bleu_metric_scoring
QUESTION_ID: 2d056fe1-5fc4-4ac8-9d4b-4d4297b9c6f0
QUESTION_KEY: eval_bleu_scoring_01_match
BASE_QUESTION_KEYS: eval_bleu_scoring_01
QUESTION_TEXT: List I: A. BLEU score, B. 1-gram matching, C. 2-gram matching, D. max_order parameter. List II: 1. Sets the largest word sequence size to compare, 2. Checks single-word matches between prediction and reference, 3. Checks two-word phrase matches between prediction and reference, 4. Measures overlap between prediction and reference as a value from 0 to 1. Match each item in List I with its description in List II.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: bleu_metric_scoring
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1d9ee9b1-e7bd-4f5d-9ca3-c0cd8fcf9bc0
OPTION_1: A-4, B-2, C-3, D-1
OPTION_2_ID: 42b70d37-a41a-4dda-9c07-7ad675f1eb4f
OPTION_2: A-1, B-2, C-3, D-4
OPTION_3_ID: 59679d87-bda3-4bbe-b2ae-032910c81e0a
OPTION_3: A-4, B-3, C-2, D-1
OPTION_4_ID: 9186ee67-b96e-4bfb-ad97-7d9642fe665d
OPTION_4: A-2, B-4, C-1, D-3
CORRECT_OPTION: OPTION_1
EXPLANATION: The correct mapping is A-4, B-2, C-3, D-1: BLEU score reflects overlap as a 0-to-1 value, 1-gram matching checks single-word overlap, 2-gram matching checks two-word phrase overlap, and max_order sets the largest word sequence size compared.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: BERTScore Semantic Similarity
CONCEPT: bertscore_semantic_similarity
QUESTION_ID: f1686803-b7ed-4b01-b749-e0d769f4cc36
QUESTION_KEY: eval_bertscore_semantic_01_v2
BASE_QUESTION_KEYS: eval_bertscore_semantic_01
QUESTION_TEXT: A study assistant's response omits information present in the reference answer. Which BERTScore value is most directly reduced by this, and why?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: bertscore_semantic_similarity
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2250d670-e662-4635-9663-c2a66ebf9b97
OPTION_1: Recall, because the reference text is not fully captured in the generated text
OPTION_2_ID: d3daa887-2a8a-4da0-9769-c1e7db2a5195
OPTION_2: Precision, because the generated text contains no matching words
OPTION_3_ID: 3839c18f-b4b5-4714-a229-1e61cb4adad7
OPTION_3: F1 score, because missing information always outweighs matching information
OPTION_4_ID: f3a5aa5a-abb5-4e5b-bfb0-e21c99c5502d
OPTION_4: Recall, because contextual embeddings cannot process incomplete sentences
CORRECT_OPTION: OPTION_1
EXPLANATION: Recall measures how much of the reference text is captured in the generated text, so missing reference information directly lowers recall
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: BERTScore Semantic Similarity
CONCEPT: bertscore_semantic_similarity
QUESTION_ID: 815bfde8-a57e-41d0-b64a-98e35358785b
QUESTION_KEY: eval_bertscore_semantic_01_fill
BASE_QUESTION_KEYS: eval_bertscore_semantic_01
QUESTION_TEXT: The BERTScore \_\_\_\_\_\_\_ is the harmonic mean of precision and recall, providing a balanced score between the two
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: bertscore_semantic_similarity
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 798539e9-2c29-44de-9ddc-241b436dd8a1
OPTION_1: F1 score
OPTION_2_ID: c7a4ee05-f856-47fa-ac2c-8fc3cd4e8873
OPTION_2: Precision
OPTION_3_ID: d03d8001-a627-4f80-bccb-51acd1bbbc5b
OPTION_3: Recall
OPTION_4_ID: 510ffd27-0817-4b0b-9076-1984fe896fbe
OPTION_4: BLEU score
CORRECT_OPTION: OPTION_1
EXPLANATION: The F1 score is defined as the harmonic mean of precision and recall, giving a balanced measure of both
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: BERTScore Semantic Similarity
CONCEPT: bertscore_semantic_similarity
QUESTION_ID: 0827db06-8491-4c0c-a00c-0aedc8d0cbeb
QUESTION_KEY: eval_bertscore_semantic_01_tf_true
BASE_QUESTION_KEYS: eval_bertscore_semantic_01
QUESTION_TEXT: BERTScore precision decreases when a generated response includes extra information not found in the reference answer
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: bertscore_semantic_similarity
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 57afb33a-7683-415d-9e00-df97b3e5107f
OPTION_1: True
OPTION_2_ID: 92a5218c-be04-4092-b0c3-cf4a52cca2de
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: Precision is lower when the AI adds extra information not in the reference, since not all of the AI's output matches the reference
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: BERTScore Semantic Similarity
CONCEPT: bertscore_semantic_similarity
QUESTION_ID: 54d8d75a-5b1b-4a74-944f-70320c5d33d8
QUESTION_KEY: eval_bertscore_semantic_01_tf_false
BASE_QUESTION_KEYS: eval_bertscore_semantic_01
QUESTION_TEXT: BERTScore recall increases when a generated response omits information that is present in the reference answer
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: bertscore_semantic_similarity
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d3fb34a9-6ca0-4393-9dd1-108a9896db47
OPTION_1: True
OPTION_2_ID: d83385e4-a60f-40e3-a965-ad4ee05c535a
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: Recall decreases, not increases, when the generated response misses information present in the reference, since it did not capture everything
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: BERTScore Semantic Similarity
CONCEPT: bertscore_semantic_similarity
QUESTION_ID: 1e2cff53-5429-466b-a36a-6fd5f05874e9
QUESTION_KEY: eval_bertscore_semantic_01_sb_two
BASE_QUESTION_KEYS: eval_bertscore_semantic_01
QUESTION_TEXT: Statement I: BERTScore precision measures how much of the generated text aligns with the reference text. Statement II: BERTScore recall measures how much of the reference text is captured in the generated text.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: bertscore_semantic_similarity
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f7d6db87-255b-45b5-8337-831dac5e24f5
OPTION_1: Only Statement I
OPTION_2_ID: 46b3ebbf-f2af-42d4-b4bb-c85c5124669b
OPTION_2: Only Statement II
OPTION_3_ID: c70675a1-266d-4e50-90a7-35f589982211
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 6b8b84c9-a3b9-4f77-9e15-a2b97851f4b4
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements correctly define precision as alignment of generated text with the reference and recall as how much of the reference is captured
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: BERTScore Semantic Similarity
CONCEPT: bertscore_semantic_similarity
QUESTION_ID: 8f4f27ec-16c1-4203-895e-af1a2e2d29c9
QUESTION_KEY: eval_bertscore_semantic_01_multi
BASE_QUESTION_KEYS: eval_bertscore_semantic_01
QUESTION_TEXT: Which of the following correctly explain why a BERTScore value is reduced? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: bertscore_semantic_similarity
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bcbda5bf-2bc2-474d-8c65-812dbe061d3b
OPTION_1: Precision is reduced when generated text includes extra information absent from the reference
OPTION_2_ID: 4ffb2c15-5a90-4895-9694-8498cc494811
OPTION_2: Recall is reduced when generated text omits information present in the reference
OPTION_3_ID: 676d5ea7-fc36-4208-a0a6-0e0e6b43e5a1
OPTION_3: F1 score is reduced because averaging always lowers combined scores
OPTION_4_ID: 015373c8-d7cb-4422-9b95-438319dab388
OPTION_4: Precision is reduced when contextual embeddings fail to process long text
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: Precision drops when extra unmatched information is added, and recall drops when reference information is missed, matching the definitions of these two values
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: BERTScore Semantic Similarity
CONCEPT: bertscore_semantic_similarity
QUESTION_ID: 4a9f2ffe-8a15-475f-9062-0c9931575717
QUESTION_KEY: eval_bertscore_semantic_01_all
BASE_QUESTION_KEYS: eval_bertscore_semantic_01
QUESTION_TEXT: Which of the following statements about BERTScore's core values is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: bertscore_semantic_similarity
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a07a7ba3-4a08-40da-bec9-5c8f31781ab8
OPTION_1: Precision measures how much of the generated text aligns with the reference text in meaning
OPTION_2_ID: 4c2551e3-45c1-4396-884f-a20bdc5d8942
OPTION_2: Recall measures how much of the reference text is captured in the generated text
OPTION_3_ID: 93df2e07-efce-4083-89a9-67e021f4cc9d
OPTION_3: F1 score is the harmonic mean of precision and recall
OPTION_4_ID: ef22746b-a582-44cb-a6c1-1e064941d343
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three statements correctly describe BERTScore's precision, recall, and F1 score as defined for evaluating semantic similarity
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: BERTScore Semantic Similarity
CONCEPT: bertscore_semantic_similarity
QUESTION_ID: 11c403a9-b02e-4d44-86d6-8c7b03bacd4c
QUESTION_KEY: eval_bertscore_semantic_01_none
BASE_QUESTION_KEYS: eval_bertscore_semantic_01
QUESTION_TEXT: Which of the following statements about BERTScore is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: bertscore_semantic_similarity
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f876086e-5624-47a5-a535-b258541e8032
OPTION_1: Precision decreases when generated text omits information found in the reference
OPTION_2_ID: 73b78f99-eae6-4a11-af1d-dc63da5fcf32
OPTION_2: Recall decreases when generated text includes extra information not in the reference
OPTION_3_ID: 93d715f8-cdef-4059-9daa-c726aa0f51e2
OPTION_3: F1 score is the arithmetic mean, not the harmonic mean, of precision and recall
OPTION_4_ID: fb8ab1d3-e2ab-4188-8ed5-9767a1d84f65
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: Precision actually drops from added extra information rather than omissions, recall drops from omissions rather than extra information, and F1 is the harmonic mean, so all three statements are false
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: BERTScore Semantic Similarity
CONCEPT: bertscore_semantic_similarity
QUESTION_ID: 30a6a198-14fc-47db-baa0-43408d3cc0b4
QUESTION_KEY: eval_bertscore_semantic_01_match
BASE_QUESTION_KEYS: eval_bertscore_semantic_01
QUESTION_TEXT: Match List I with List II.\n\nList I\nA. Precision\nB. Recall\nC. F1 Score\n\nList II\n1. Harmonic mean of precision and recall\n2. How much of the generated text aligns with the reference text\n3. How much of the reference text is captured in the generated text
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: bertscore_semantic_similarity
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 04fb3a3a-521d-436a-8c41-4b7afd1eb8b5
OPTION_1: A-2, B-3, C-1
OPTION_2_ID: 4ecfa1ae-07a3-446c-9a0e-74fd5d3d26d4
OPTION_2: A-1, B-2, C-3
OPTION_3_ID: c9d2ff52-fbbc-4cd1-a9ff-25d9745d26be
OPTION_3: A-3, B-2, C-1
OPTION_4_ID: bb3d8ce1-c879-45da-bd75-d5bfcdc1ebe7
OPTION_4: A-2, B-1, C-3
CORRECT_OPTION: OPTION_1
EXPLANATION: Precision aligns with generated text matching the reference (2), recall aligns with reference text being captured (3), and F1 score is the harmonic mean of both (1)
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: Interpreting Score Thresholds
CONCEPT: interpreting_good_score_thresholds
QUESTION_ID: b14b36f8-69fb-46c1-b452-c5b6e6697c1c
QUESTION_KEY: eval_score_thresholds_01_v2
BASE_QUESTION_KEYS: eval_score_thresholds_01
QUESTION_TEXT: An AI response receives a BLEU score of 0.05 and a BERTScore F1 of 0.75. What can be concluded about how these scores rate the response's quality?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interpreting_good_score_thresholds
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4738e67f-b70a-4ed1-b1ba-fae17ed4c418
OPTION_1: BLEU rates the response as Poor while BERTScore F1 rates it Acceptable
OPTION_2_ID: c78a1906-0689-4ca2-843e-7cde6bae9526
OPTION_2: Both scores rate the response as Poor since low BLEU implies low BERTScore
OPTION_3_ID: 95f68053-5cec-4e24-ab8f-ad8625b0daf3
OPTION_3: BLEU rates the response as Acceptable while BERTScore F1 rates it Poor
OPTION_4_ID: 98570d26-7e34-479c-a89d-d158eb979784
OPTION_4: Both scores rate the response as Excellent since both values exceed 0
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because on the BLEU scale a score below 0.1 is Poor, while on the BERTScore F1 scale 0.70-0.80 is Acceptable, so the same-looking values fall in different bands since each metric has its own threshold scale
BLOOM_LEVEL: ANALYZE
TOUGHNESS: HARD
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: Interpreting Score Thresholds
CONCEPT: interpreting_good_score_thresholds
QUESTION_ID: 8831c0a8-144a-4d7a-af6c-852cbee454d0
QUESTION_KEY: eval_score_thresholds_01_fill
BASE_QUESTION_KEYS: eval_score_thresholds_01
QUESTION_TEXT: A BLEU score of 0.45 falls in the \_\_\_\_\_\_\_ range, even though a BERTScore F1 of 0.45 falls in the Poor range.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interpreting_good_score_thresholds
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bd17b7d0-fdac-44b0-8090-4928969335bd
OPTION_1: Acceptable
OPTION_2_ID: b066f56c-e574-40c3-b74f-9a5c461cb731
OPTION_2: Good
OPTION_3_ID: cc30cf49-77a0-401a-9932-df114086448b
OPTION_3: Excellent
OPTION_4_ID: 03bfb08d-b189-4f99-9160-a20759b33e1a
OPTION_4: Poor
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct because on the BLEU scale, scores from 0.3 to 0.5 are rated Good, so a BLEU score of 0.45 falls in the Good range
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: HARD
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: Interpreting Score Thresholds
CONCEPT: interpreting_good_score_thresholds
QUESTION_ID: 7c9b2aa8-812d-4f59-a980-e97fc3d71906
QUESTION_KEY: eval_score_thresholds_01_tf_true
BASE_QUESTION_KEYS: eval_score_thresholds_01
QUESTION_TEXT: A BLEU score of 0.45 is rated Good while a BERTScore F1 of 0.45 is rated Poor.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interpreting_good_score_thresholds
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d6ee0e97-7752-4fa2-afac-315a27cc7f6b
OPTION_1: True
OPTION_2_ID: 58a2ec48-60f0-41b8-90ee-dd539a8e5373
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This is True because 0.45 lands in the BLEU Good range of 0.3-0.5, but the same value is below 0.70, the minimum for BERTScore F1 to escape the Poor range
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: HARD
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: Interpreting Score Thresholds
CONCEPT: interpreting_good_score_thresholds
QUESTION_ID: cf67ad7a-3f74-49f0-9509-a04f337eaad5
QUESTION_KEY: eval_score_thresholds_01_tf_false
BASE_QUESTION_KEYS: eval_score_thresholds_01
QUESTION_TEXT: A BERTScore F1 of 0.45 is rated Good because it exceeds the BLEU Good-range threshold of 0.3.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interpreting_good_score_thresholds
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 2fd57bf8-46a7-42b7-b192-d9856e45ba9c
OPTION_1: True
OPTION_2_ID: 293e3d28-f047-4bde-b0ff-69a551cfed23
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This is False because BERTScore F1 uses its own scale where anything below 0.70 is rated Poor, so a value of 0.45 is Poor regardless of the BLEU thresholds
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: HARD
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: Interpreting Score Thresholds
CONCEPT: interpreting_good_score_thresholds
QUESTION_ID: a68e8f6b-3f42-4388-bdb9-9a020536ce5c
QUESTION_KEY: eval_score_thresholds_01_sb_two
BASE_QUESTION_KEYS: eval_score_thresholds_01
QUESTION_TEXT: Statement I: A BLEU score of 0.45 is rated Good. Statement II: A BERTScore F1 of 0.45 is rated Good. Which statement(s) are correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interpreting_good_score_thresholds
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5eff9f09-da78-403f-8316-6234cd438fdc
OPTION_1: Only Statement I
OPTION_2_ID: f240f491-9638-4d71-9bc8-e9b35bea3d9c
OPTION_2: Only Statement II
OPTION_3_ID: 9d9ce3d0-a5ad-43b8-ae68-554a78551109
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 94f0e210-b3a2-47d7-aeb1-4e93f152ebf1
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because 0.45 sits in the BLEU Good range of 0.3-0.5, whereas 0.45 is below the 0.70 cutoff for BERTScore F1 and is therefore rated Poor, not Good
BLOOM_LEVEL: APPLY
TOUGHNESS: HARD
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: Interpreting Score Thresholds
CONCEPT: interpreting_good_score_thresholds
QUESTION_ID: 86130081-caaa-4190-bbe6-52027022531b
QUESTION_KEY: eval_score_thresholds_01_multi
BASE_QUESTION_KEYS: eval_score_thresholds_01
QUESTION_TEXT: Which of the following score-to-rating mappings are correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: interpreting_good_score_thresholds
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e51a9d22-aeb2-4d10-aa66-5b12c73bb333
OPTION_1: A BLEU score of 0.35 is rated Good
OPTION_2_ID: 0d03d165-a16c-4d45-8109-3b98c0300245
OPTION_2: A BERTScore F1 of 0.85 is rated Good
OPTION_3_ID: 9d438d83-2b32-4061-8f23-030966f0edab
OPTION_3: A BLEU score of 0.05 is rated Acceptable
OPTION_4_ID: 9b4ecd3a-0e45-4383-8a23-2951267076f7
OPTION_4: A BERTScore F1 of 0.65 is rated Acceptable
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: OPTION_1 and OPTION_2 are correct because 0.35 falls in the BLEU Good range of 0.3-0.5 and 0.85 falls in the BERTScore F1 Good range of 0.80-0.90; 0.05 is below 0.1 so it is Poor on BLEU, and 0.65 is below 0.70 so it is Poor on BERTScore F1
BLOOM_LEVEL: APPLY
TOUGHNESS: HARD
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: Interpreting Score Thresholds
CONCEPT: interpreting_good_score_thresholds
QUESTION_ID: 9fbfd2f7-72bc-4586-8591-cd54bb492d43
QUESTION_KEY: eval_score_thresholds_01_all
BASE_QUESTION_KEYS: eval_score_thresholds_01
QUESTION_TEXT: Which of the following pairs of BLEU and BERTScore F1 ratings for the same numeric value are correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interpreting_good_score_thresholds
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 866fe4e8-0120-44a7-a5ea-a25c64a57dcc
OPTION_1: A value of 0.45 is Good on BLEU but Poor on BERTScore F1
OPTION_2_ID: 9c4693c1-4621-4c9b-b1bc-9cd7a75ebd0a
OPTION_2: A value of 0.75 is Excellent on BLEU but Acceptable on BERTScore F1
OPTION_3_ID: d2807282-3342-46ce-b04c-98820f8511f1
OPTION_3: A value of 0.85 is Excellent on BLEU but Good on BERTScore F1
OPTION_4_ID: 49131b62-0cb2-4f28-9131-908ef4f834d5
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All three pairings are correct because BLEU rates anything above 0.5 as Excellent while BERTScore F1 uses much higher cutoffs, placing the same numeric value in a lower band for BERTScore F1 in each case
BLOOM_LEVEL: APPLY
TOUGHNESS: HARD
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: Interpreting Score Thresholds
CONCEPT: interpreting_good_score_thresholds
QUESTION_ID: e125e279-21da-4bb1-9c22-d58ea353843c
QUESTION_KEY: eval_score_thresholds_01_none
BASE_QUESTION_KEYS: eval_score_thresholds_01
QUESTION_TEXT: Which of the following score-to-rating mappings is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interpreting_good_score_thresholds
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3d0bab83-e4f6-4b16-ae7b-0f452e411fb4
OPTION_1: A BLEU score of 0.45 is rated Poor
OPTION_2_ID: 9edadbc6-d065-4772-aeb9-f91d571ab6ca
OPTION_2: A BERTScore F1 of 0.45 is rated Good
OPTION_3_ID: d4fd09a2-3737-4657-93dd-a3a9648a4769
OPTION_3: A BLEU score of 0.75 is rated Acceptable
OPTION_4_ID: c4d5d6f3-d06b-478c-9341-4f5d6a6c0316
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the mappings are correct because 0.45 on BLEU is Good, 0.45 on BERTScore F1 is Poor, and 0.75 on BLEU is Excellent, not the ratings listed
BLOOM_LEVEL: APPLY
TOUGHNESS: HARD
-END-
TOPIC: LLM Evaluation Methods
SUB_TOPIC: Interpreting Score Thresholds
CONCEPT: interpreting_good_score_thresholds
QUESTION_ID: 226e1ae5-a71e-40db-bcd5-2a1dcde6a559
QUESTION_KEY: eval_score_thresholds_01_match
BASE_QUESTION_KEYS: eval_score_thresholds_01
QUESTION_TEXT: Match each score in List I with its correct rating in List II. List I: A. BLEU score of 0.05, B. BLEU score of 0.35, C. BERTScore F1 of 0.75, D. BERTScore F1 of 0.95. List II: 1. Acceptable, 2. Excellent, 3. Good, 4. Poor
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interpreting_good_score_thresholds
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d9531825-1fa6-473f-9523-5c21028a360a
OPTION_1: A-4, B-3, C-1, D-2
OPTION_2_ID: 21f63b91-f16e-4084-b5eb-de452cf7dae0
OPTION_2: A-1, B-2, C-3, D-4
OPTION_3_ID: 5514fa5b-6af9-4a9b-b1ea-e4e441b081a4
OPTION_3: A-4, B-1, C-2, D-3
OPTION_4_ID: 941b9a9f-d6a9-4be1-ab42-c70e5393299c
OPTION_4: A-2, B-4, C-1, D-3
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because 0.05 is below 0.1 so it is Poor on BLEU, 0.35 falls in the 0.3-0.5 Good range on BLEU, 0.75 falls in the 0.70-0.80 Acceptable range on BERTScore F1, and 0.95 exceeds 0.90 so it is Excellent on BERTScore F1
BLOOM_LEVEL: APPLY
TOUGHNESS: HARD
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: Human Evaluation Criteria
CONCEPT: evaluating_study_assistant_responses
QUESTION_ID: 539157cd-007c-4ffa-8de3-72b5dc64e34f
QUESTION_KEY: eval_study_assistant_01_v2
BASE_QUESTION_KEYS: eval_study_assistant_01
QUESTION_TEXT: What does the "Persona Consistency" criterion specifically check for a study assistant's response?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: persona_consistency_importance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 22e651a0-36dc-4bed-80bf-c8c66eb63528
OPTION_1: Whether "Friendly" and "Academic" personas feel consistent with tone
OPTION_2_ID: c41f8d80-b921-440e-a646-759638fbc213
OPTION_2: Whether the response uses real-world examples to explain concepts
OPTION_3_ID: 1b4c0a8a-9072-4c35-aeca-19efc1bdd7e2
OPTION_3: Whether it asks a follow-up question to check understanding
OPTION_4_ID: fd656d07-27d3-4c8c-a9c1-d640b699432d
OPTION_4: Whether the information provided is factually correct
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because Persona Consistency checks whether the "Friendly" persona feels friendly and the "Academic" persona feels academic, a separate concern from analogies, follow-up questions, or accuracy.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: Human Evaluation Criteria
CONCEPT: evaluating_study_assistant_responses
QUESTION_ID: 8fe43eec-ab60-4042-ad9b-cd74d7c443b6
QUESTION_KEY: eval_study_assistant_01_fill
BASE_QUESTION_KEYS: eval_study_assistant_01
QUESTION_TEXT: The \_\_\_\_\_\_\_ criterion checks whether "Friendly" feels friendly and "Academic" feels academic.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: persona_consistency_importance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 221b9178-ad98-4a59-bb2f-b375bb075a03
OPTION_1: Persona Consistency
OPTION_2_ID: 7d867819-caad-4a91-ac60-357c148dcc13
OPTION_2: Accuracy
OPTION_3_ID: edc66ab5-3425-45cb-b078-8873f722b101
OPTION_3: Relevance
OPTION_4_ID: 853aced1-ef8c-4a13-a9ae-7d06d3331748
OPTION_4: Clarity
CORRECT_OPTION: OPTION_1
EXPLANATION: Persona Consistency is correct because it is the criterion defined to check whether the "Friendly" persona feels friendly and the "Academic" persona feels academic.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: Human Evaluation Criteria
CONCEPT: evaluating_study_assistant_responses
QUESTION_ID: 36d20ff9-2ae1-404e-a1e9-9c3d707b63e7
QUESTION_KEY: eval_study_assistant_01_tf_true
BASE_QUESTION_KEYS: eval_study_assistant_01
QUESTION_TEXT: Persona Consistency checks whether the "Friendly" persona feels friendly and the "Academic" persona feels academic.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: persona_consistency_importance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 054db239-900a-4f61-8fcb-bc7ebf3e2410
OPTION_1: True
OPTION_2_ID: bd911eb8-b102-4972-812f-d3419529a559
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: True is correct because Persona Consistency is defined exactly as checking whether "Friendly" feels friendly and "Academic" feels academic.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: Human Evaluation Criteria
CONCEPT: evaluating_study_assistant_responses
QUESTION_ID: 4e31697b-1b62-4bd4-97ae-5c29cf2a36de
QUESTION_KEY: eval_study_assistant_01_tf_false
BASE_QUESTION_KEYS: eval_study_assistant_01
QUESTION_TEXT: Persona Consistency measures whether the information in a response is factually correct.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: persona_consistency_importance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4bed0b1c-ca9e-4efd-8d43-d3f1ecdc802f
OPTION_1: True
OPTION_2_ID: 396fd60b-c1ae-4ab0-8ad8-c93acd52deb9
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: False is correct because checking factual correctness is the role of the Accuracy criterion, while Persona Consistency checks whether the tone matches the assigned persona.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: Human Evaluation Criteria
CONCEPT: evaluating_study_assistant_responses
QUESTION_ID: edbe071e-a6fd-4830-8259-faa75a68da5d
QUESTION_KEY: eval_study_assistant_01_sb_two
BASE_QUESTION_KEYS: eval_study_assistant_01
QUESTION_TEXT: Statement I: Persona Consistency checks whether "Friendly" feels friendly and "Academic" feels academic. Statement II: Persona Consistency is used to calculate the BLEU score of a response. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: persona_consistency_importance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e9160cce-f9f8-4fbf-a9b9-3cdd054d8b71
OPTION_1: Only Statement I
OPTION_2_ID: 688c4f54-b91e-4dbe-88b1-2dc7ee70a696
OPTION_2: Only Statement II
OPTION_3_ID: 4408639d-b2f7-4b46-ba40-e5aae74970e1
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: f41bf600-7e7b-409c-9ce7-ddb56b8e6fbc
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because Persona Consistency checks tone matching for "Friendly" and "Academic" personas, while BLEU score comes from a separate automated word-overlap metric.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: Human Evaluation Criteria
CONCEPT: evaluating_study_assistant_responses
QUESTION_ID: de21a732-ec08-47df-a6c8-62e55ae60fc5
QUESTION_KEY: eval_study_assistant_01_multi
BASE_QUESTION_KEYS: eval_study_assistant_01
QUESTION_TEXT: Which of the following are evaluation criteria separate from persona consistency when reviewing the study assistant?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: persona_consistency_importance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3fad82e1-03fa-4469-bb40-8f4f89f9492a
OPTION_1: Accuracy
OPTION_2_ID: aee152d6-e043-48e3-85b3-94d8b9fa6860
OPTION_2: Relevance
OPTION_3_ID: 1721e87a-b449-41b8-a683-64eb466ab223
OPTION_3: BLEU score
OPTION_4_ID: 66af58d1-f281-49eb-a3cd-3491033944cd
OPTION_4: BERTScore F1
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: Accuracy and Relevance are correct because they are separate human evaluation criteria for the study assistant, while BLEU score and BERTScore F1 are automated metrics, not criteria in that evaluation table.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: Human Evaluation Criteria
CONCEPT: evaluating_study_assistant_responses
QUESTION_ID: c25cb6c1-1f5f-49be-9504-744c09dd21d1
QUESTION_KEY: eval_study_assistant_01_all
BASE_QUESTION_KEYS: eval_study_assistant_01
QUESTION_TEXT: Which of the following describe why persona consistency is checked when evaluating the study assistant?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: persona_consistency_importance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5a0cffb3-8c43-4b8d-a725-cbc1ceb9ea22
OPTION_1: It checks whether the "Friendly" persona feels friendly
OPTION_2_ID: ecc98675-0143-48d4-b312-c6523d94e766
OPTION_2: It checks whether the "Academic" persona feels academic
OPTION_3_ID: a79c3a8a-0ead-4ee3-9e87-70dbf6bc631c
OPTION_3: It is checked because the assistant supports two personalities
OPTION_4_ID: d7f1c3e3-52a2-457d-a7b4-5835758e6574
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options is correct because persona consistency verifies both the "Friendly" and "Academic" tones and exists specifically because the assistant has two personalities to test.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: Human Evaluation Criteria
CONCEPT: evaluating_study_assistant_responses
QUESTION_ID: 658d61dc-e54c-4455-82e9-2ed5ee478c57
QUESTION_KEY: eval_study_assistant_01_none
BASE_QUESTION_KEYS: eval_study_assistant_01
QUESTION_TEXT: Which of the following correctly describes what persona consistency measures?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: persona_consistency_importance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b4c1a099-e9db-41fd-b6e7-a93ce5e7db0c
OPTION_1: It calculates the BLEU score of a response
OPTION_2_ID: 11e458ec-2e38-48a1-8a95-eb3853da1aa9
OPTION_2: It measures whether information is factually correct
OPTION_3_ID: 4a19a000-5c23-438b-af6d-e3c1c30f5bff
OPTION_3: It removes the need for reference answers
OPTION_4_ID: 15d0b88a-e189-4ef5-a2c5-3c01a52b4d49
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because persona consistency only checks whether the "Friendly" and "Academic" personas feel consistent with their tone, not BLEU scores, factual accuracy, or reference answers.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Evaluation
SUB_TOPIC: Human Evaluation Criteria
CONCEPT: evaluating_study_assistant_responses
QUESTION_ID: 61d95e7a-7724-40fa-b57c-1b7728b03dcc
QUESTION_KEY: eval_study_assistant_01_match
BASE_QUESTION_KEYS: eval_study_assistant_01
QUESTION_TEXT: Match the evaluation criteria in List I with their descriptions in List II. List I: A. Accuracy, B. Relevance, C. Persona Consistency. List II: 1. Is the information factually correct, 2. Does it answer what was asked, 3. Does "Friendly" feel friendly and "Academic" feel academic
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: persona_consistency_importance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: deb59ff4-2f0e-4329-b8f7-d43601eec642
OPTION_1: A-1, B-2, C-3
OPTION_2_ID: 5fef044e-5353-497b-a19e-e5345c2c2156
OPTION_2: A-2, B-1, C-3
OPTION_3_ID: ef7aa8be-6198-4941-ba5b-6d56d18d9ad7
OPTION_3: A-1, B-3, C-2
OPTION_4_ID: 2780480f-6f81-4de4-aa41-11349b6e4a89
OPTION_4: A-3, B-2, C-1
CORRECT_OPTION: OPTION_1
EXPLANATION: A-1, B-2, C-3 is correct because Accuracy checks factual correctness, Relevance checks whether the question was answered, and Persona Consistency checks whether "Friendly" and "Academic" feel consistent.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
