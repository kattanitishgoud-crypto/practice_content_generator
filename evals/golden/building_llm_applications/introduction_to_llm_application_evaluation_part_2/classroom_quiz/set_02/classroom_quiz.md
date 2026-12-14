TOPIC: LLM Application Evaluation
SUB_TOPIC: DeepEval Built-in Metrics
CONCEPT: deepeval_built_in_metrics
QUESTION_ID: de3ac16d-477a-425c-ae71-287be69ecfde
QUESTION_KEY: deepeval_builtin_metrics_coverage_q1
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Out of six evaluation criteria for a Study Assistant (Accuracy, Clarity, Relevance, Use of Analogies, Follow-up Question, Persona Consistency), only Relevance maps to a ready-made DeepEval metric. What best explains why the other five do not?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: builtin_metric_coverage_limits
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 898d997c-0519-47d9-b99c-19a032c0d5c4
OPTION_1: They evaluate general qualities, not custom application criteria
OPTION_2_ID: bc097883-b92f-467a-ad02-fec9d620cb56
OPTION_2: They only work when `retrieval_context` is provided in tests
OPTION_3_ID: d0a2db5c-5771-4b1a-b6a7-fe50d1573cea
OPTION_3: They require `expected_output` to be defined in every case
OPTION_4_ID: 18b7fce8-cd3a-439b-90cb-eecbe10cb8a3
OPTION_4: They only support retrieval-augmented generation applications
CORRECT_OPTION: OPTION_1
EXPLANATION: Built-in metrics like AnswerRelevancyMetric, FaithfulnessMetric, HallucinationMetric, BiasMetric, and ToxicityMetric check general response qualities rather than the specific, custom criteria like Accuracy, Clarity, or Persona Consistency, so five of the six criteria have no matching built-in metric.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Running Evaluations with DeepEval
CONCEPT: deepeval_evaluation_workflow
QUESTION_ID: a974842c-6e55-45b5-98c7-458fe28c04de
QUESTION_KEY: deepeval_workflow_evaluate_function_q2
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What does the `evaluate()` function do once a list of test cases and a list of metrics are passed to it?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: evaluate_function_behavior
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5f507b1e-9a53-453e-be9b-5e35af0d4a82
OPTION_1: It only stores test cases without evaluating them
OPTION_2_ID: af6254fe-c183-4cd6-9356-3e79e6866c47
OPTION_2: It sends prompts to the judge LLM and returns pass/fail scores
OPTION_3_ID: c582c85c-314f-4d0a-a32a-71834210e473
OPTION_3: It rewrites `actual_output` to match `expected_output`
OPTION_4_ID: ab528f6a-13fa-4f58-9b0d-7005b6c5b302
OPTION_4: It fine-tunes the judge model on the test cases
CORRECT_OPTION: OPTION_2
EXPLANATION: `evaluate()` sends prompts to the judge LLM, parses the responses into numerical scores, and determines pass or fail against each metric's threshold, which is why OPTION_2 is correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Custom Evaluation with G-Eval
CONCEPT: understanding_geval_custom_metrics
QUESTION_ID: a87613f1-511b-49a3-aa0e-9173eae65fd5
QUESTION_KEY: geval_custom_criteria_need_q3
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why is G-Eval needed to evaluate criteria such as Use of Analogies or Persona Consistency, which have no built-in DeepEval metric?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: geval_custom_criteria_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a13bb049-ba4c-4904-8413-39c5660f5fe5
OPTION_1: It converts plain English criteria into chain-of-thought steps
OPTION_2_ID: 3417945f-a58f-4c35-9f78-4fbb8088b516
OPTION_2: It bypasses the judge LLM using rule-based keyword matching
OPTION_3_ID: 67fcb967-6dde-46ec-8f95-a8c8ac38d982
OPTION_3: It converts any criterion into one of the built-in metrics
OPTION_4_ID: b1608815-a027-428f-9eb6-f08ba58e2c0b
OPTION_4: It only works when `retrieval_context` is supplied to it
CORRECT_OPTION: OPTION_1
EXPLANATION: G-Eval takes a plain-English criterion, generates chain-of-thought evaluation steps, and has an LLM judge score the response against those steps, which lets it handle any custom criterion that built-in metrics don't cover.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: G-Eval Evaluation Parameters
CONCEPT: applying_geval_evaluation_params
QUESTION_ID: d6a26e63-eabc-4022-b1d0-4dd91bdf1dcb
QUESTION_KEY: geval_evaluation_params_clarity_q4
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: You are defining a `GEval` metric to judge whether a Study Assistant's response is clear and easy to understand given the question that was asked. Which `evaluation_params` should the metric use, and why?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: geval_params_selection_clarity
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c0bc13c8-4816-4bfc-ae15-4cbb62911440
OPTION_1: `INPUT` and `ACTUAL_OUTPUT`, comparing response clarity to the question
OPTION_2_ID: 9e282792-fa62-4482-974f-b1530225aa4b
OPTION_2: `RETRIEVAL_CONTEXT`, since clarity depends on retrieved documents
OPTION_3_ID: a624b873-47f1-41d4-a59c-61a10fa90534
OPTION_3: `EXPECTED_OUTPUT` and `CONTEXT`, since clarity needs an ideal answer
OPTION_4_ID: 93c27910-c66f-4190-9875-df6d68932d15
OPTION_4: `ACTUAL_OUTPUT` only, since clarity needs just the response text
CORRECT_OPTION: OPTION_1
EXPLANATION: Just as the Accuracy metric used `INPUT` and `ACTUAL_OUTPUT` to check whether the response correctly answers the question, a Clarity metric needs both the question and the response to judge whether the response's language is understandable relative to what was asked.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Limitations and Best Practices
CONCEPT: llm_judge_limitations_best_practices
QUESTION_ID: e2553acd-5f38-487d-9676-14da936cf283
QUESTION_KEY: llm_judge_bias_best_practice_q5
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why is it recommended to use a different, ideally more powerful, LLM as the judge rather than the same model being evaluated?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: judge_llm_bias_avoidance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f118c1fa-f7d9-45a9-a137-575928315fea
OPTION_1: To avoid self-preference bias where a model favors its own outputs
OPTION_2_ID: 2a0c0f84-7b02-4cb4-ae91-d73fe0292371
OPTION_2: To ensure the judge has `retrieval_context` for every test case
OPTION_3_ID: bf1e22cf-ff3e-4501-acea-6201523b8798
OPTION_3: To guarantee identical scores across every evaluation run
OPTION_4_ID: 8e15d3a9-2584-4f50-8f25-e42433128ad7
OPTION_4: To remove the need for clear, specific evaluation criteria
CORRECT_OPTION: OPTION_1
EXPLANATION: Self-preference is a documented limitation where models may score their own outputs higher, so using a separate, ideally more powerful, judge LLM helps reduce this bias.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: DeepEval Built-in Metrics
CONCEPT: deepeval_built_in_metrics
QUESTION_ID: f2cfbded-59b5-4291-b1a2-dea354082029
QUESTION_KEY: deepeval_builtin_metrics_coverage_q1_v2
BASE_QUESTION_KEYS: deepeval_builtin_metrics_coverage_q1
QUESTION_TEXT: What best describes the nature of DeepEval's built-in metrics like AnswerRelevancyMetric and FaithfulnessMetric?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: builtin_metric_coverage_limits
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d6962b94-f3ff-4349-b810-e2258fac1517
OPTION_1: They check general response qualities rather than custom application-specific criteria
OPTION_2_ID: f13404b5-9472-4a1d-8a96-9017fb2d9715
OPTION_2: They evaluate every custom criterion defined for a specific application
OPTION_3_ID: ba95202b-9b9f-4014-9e59-199301a8f0c1
OPTION_3: They only function when retrieval_context is supplied in the test case
OPTION_4_ID: 3f68bb2c-ba3c-44ef-a38e-12a40bc0b702
OPTION_4: They replace the need for defining any custom metrics with G-Eval
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because built-in metrics such as AnswerRelevancyMetric, FaithfulnessMetric, HallucinationMetric, BiasMetric, and ToxicityMetric check general response qualities, not custom, application-specific criteria like Accuracy or Persona Consistency.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: DeepEval Built-in Metrics
CONCEPT: deepeval_built_in_metrics
QUESTION_ID: 88c02f42-4c1e-4eba-9f3f-24b24856c589
QUESTION_KEY: deepeval_builtin_metrics_coverage_q1_fill
BASE_QUESTION_KEYS: deepeval_builtin_metrics_coverage_q1
QUESTION_TEXT: Among the six Study Assistant evaluation criteria, only \_\_\_\_\_\_\_ maps to a ready-made DeepEval metric.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: builtin_metric_coverage_limits
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e99b67f5-4acd-4667-a6ae-c726f41dbe49
OPTION_1: Relevance
OPTION_2_ID: 74816a21-042c-4e5b-b1e2-6adf723b1392
OPTION_2: Accuracy
OPTION_3_ID: d8a51ff0-d306-4652-b7cd-6893e0219fc1
OPTION_3: Clarity
OPTION_4_ID: 0f41c3d4-46ce-46bd-b94d-05644109873d
OPTION_4: Persona Consistency
CORRECT_OPTION: OPTION_1
EXPLANATION: Relevance is correct because it maps to the built-in AnswerRelevancyMetric, while Accuracy, Clarity, and Persona Consistency have no built-in metric and require custom G-Eval metrics.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: DeepEval Built-in Metrics
CONCEPT: deepeval_built_in_metrics
QUESTION_ID: 284d89ef-6107-4df3-a910-686de3429e33
QUESTION_KEY: deepeval_builtin_metrics_coverage_q1_tf_true
BASE_QUESTION_KEYS: deepeval_builtin_metrics_coverage_q1
QUESTION_TEXT: Built-in DeepEval metrics check general response qualities rather than custom, application-specific criteria.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: builtin_metric_coverage_limits
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 437ebcdf-fb17-4b87-9d92-2280e1a65b64
OPTION_1: True
OPTION_2_ID: e29388f8-0461-4a8f-a54f-aa7a3f383bf0
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: True is correct because metrics like AnswerRelevancyMetric, FaithfulnessMetric, HallucinationMetric, BiasMetric, and ToxicityMetric evaluate general qualities, leaving custom criteria like Accuracy uncovered.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: DeepEval Built-in Metrics
CONCEPT: deepeval_built_in_metrics
QUESTION_ID: b0a7120e-a616-4a05-a4b1-b738124da6e2
QUESTION_KEY: deepeval_builtin_metrics_coverage_q1_tf_false
BASE_QUESTION_KEYS: deepeval_builtin_metrics_coverage_q1
QUESTION_TEXT: All six Study Assistant evaluation criteria have a corresponding built-in DeepEval metric.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: builtin_metric_coverage_limits
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 778c07a9-c125-49ed-bcb4-f5480f0eb331
OPTION_1: True
OPTION_2_ID: 0ed838a2-2713-4c9a-80d9-56808aa2698f
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: False is correct because only Relevance maps to a built-in metric (AnswerRelevancyMetric); the other five criteria have no built-in metric available.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: DeepEval Built-in Metrics
CONCEPT: deepeval_built_in_metrics
QUESTION_ID: 5a1175ad-4391-43e2-90a9-9d8078cfbc08
QUESTION_KEY: deepeval_builtin_metrics_coverage_q1_sb_two
BASE_QUESTION_KEYS: deepeval_builtin_metrics_coverage_q1
QUESTION_TEXT: Statement I: AnswerRelevancyMetric is the built-in DeepEval metric that maps to the Relevance criterion. Statement II: Accuracy and Persona Consistency require custom G-Eval metrics because no built-in metric checks them. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: builtin_metric_coverage_limits
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c4cbe7d9-58bc-40b7-b325-5af6fde52302
OPTION_1: Only Statement I
OPTION_2_ID: 1c6d2caf-bc29-4bda-9464-24790a5e3815
OPTION_2: Only Statement II
OPTION_3_ID: 4454f29d-7df2-40dc-9bde-2628d32fba97
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: a493f4d4-a4a7-49f9-8f44-5c53bbea6ba3
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct because Relevance maps to AnswerRelevancyMetric, while Accuracy and Persona Consistency have no built-in metric and must be evaluated using custom G-Eval metrics.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: DeepEval Built-in Metrics
CONCEPT: deepeval_built_in_metrics
QUESTION_ID: d491d45b-9790-44d3-9233-2f429519b1db
QUESTION_KEY: deepeval_builtin_metrics_coverage_q1_multi
BASE_QUESTION_KEYS: deepeval_builtin_metrics_coverage_q1
QUESTION_TEXT: Which of these Study Assistant criteria have no ready-made DeepEval metric and require custom G-Eval metrics?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: builtin_metric_coverage_limits
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7d424bd4-9c0f-490b-b29c-72c5938ae584
OPTION_1: Accuracy
OPTION_2_ID: e55563d1-31b1-444e-988a-a74f70c049fe
OPTION_2: Clarity
OPTION_3_ID: 16697be4-ff72-4b55-9121-48f5fd2840e4
OPTION_3: Relevance
OPTION_4_ID: 8e82fbe3-b08b-4b76-ab24-81f45a94c0b0
OPTION_4: Persona Consistency
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: Accuracy, Clarity, and Persona Consistency are correct because none of them map to a built-in metric; only Relevance maps to the built-in AnswerRelevancyMetric.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: DeepEval Built-in Metrics
CONCEPT: deepeval_built_in_metrics
QUESTION_ID: da500296-6430-4dce-8132-2d4024a07ee7
QUESTION_KEY: deepeval_builtin_metrics_coverage_q1_all
BASE_QUESTION_KEYS: deepeval_builtin_metrics_coverage_q1
QUESTION_TEXT: Which statement about the Study Assistant evaluation criteria is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: builtin_metric_coverage_limits
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 90b6b4ef-237e-4170-b416-1d5f1cd67667
OPTION_1: Accuracy has no built-in DeepEval metric and needs a custom G-Eval metric
OPTION_2_ID: c01eb54e-bfe8-4f23-b1ab-f63d7941cf35
OPTION_2: Clarity has no built-in DeepEval metric and needs a custom G-Eval metric
OPTION_3_ID: 39263471-6240-424e-82c8-01460066c39f
OPTION_3: Persona Consistency has no built-in DeepEval metric and needs a custom G-Eval metric
OPTION_4_ID: 7534b0db-d71e-462f-a189-3a4be786a937
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options is correct because Accuracy, Clarity, and Persona Consistency each lack a built-in DeepEval metric and must be evaluated using custom G-Eval metrics.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: DeepEval Built-in Metrics
CONCEPT: deepeval_built_in_metrics
QUESTION_ID: 98a03df0-b0be-4001-9e6f-5f239a20bab5
QUESTION_KEY: deepeval_builtin_metrics_coverage_q1_none
BASE_QUESTION_KEYS: deepeval_builtin_metrics_coverage_q1
QUESTION_TEXT: Which statement about the Study Assistant evaluation criteria is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: builtin_metric_coverage_limits
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f6b61364-9cf8-4c41-abd8-406bbd0bf453
OPTION_1: Accuracy maps to a ready-made built-in DeepEval metric
OPTION_2_ID: 031b831b-72ca-45b4-8fd7-7b745966d4db
OPTION_2: Clarity maps to a ready-made built-in DeepEval metric
OPTION_3_ID: 293c2b94-cd9a-43ae-b1f9-62dbe09a374d
OPTION_3: Persona Consistency maps to a ready-made built-in DeepEval metric
OPTION_4_ID: 603b6cc9-1b46-47a9-8fc5-8d56cd83b950
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because Accuracy, Clarity, and Persona Consistency have no built-in DeepEval metric; only Relevance maps to a built-in metric.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: DeepEval Built-in Metrics
CONCEPT: deepeval_built_in_metrics
QUESTION_ID: da4e8386-3410-4cf9-9c02-243a3ef946db
QUESTION_KEY: deepeval_builtin_metrics_coverage_q1_match
BASE_QUESTION_KEYS: deepeval_builtin_metrics_coverage_q1
QUESTION_TEXT: Match each built-in DeepEval metric in List I with what it evaluates in List II.
List I
A. AnswerRelevancyMetric
B. FaithfulnessMetric
C. HallucinationMetric
D. BiasMetric
List II
1. Does response contain bias?
2. Is response relevant to the question?
3. Does response contain made-up facts?
4. Is response faithful to source context?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: builtin_metric_coverage_limits
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 04a55c5d-7238-4121-bfbd-c26f2f5e401c
OPTION_1: A-2, B-4, C-3, D-1
OPTION_2_ID: 22641e00-91ed-4989-a3ef-fd6239cc9c49
OPTION_2: A-1, B-2, C-4, D-3
OPTION_3_ID: 65b9706a-7a25-4bc4-aa40-6579ca313bd3
OPTION_3: A-2, B-3, C-4, D-1
OPTION_4_ID: 67f29c0f-7426-434b-8ee7-06e663711a6c
OPTION_4: A-4, B-1, C-2, D-3
CORRECT_OPTION: OPTION_1
EXPLANATION: A-2, B-4, C-3, D-1 is correct because AnswerRelevancyMetric checks relevance, FaithfulnessMetric checks faithfulness to source context, HallucinationMetric checks made-up facts, and BiasMetric checks bias.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Running Evaluations with DeepEval
CONCEPT: deepeval_evaluation_workflow
QUESTION_ID: fd2d7502-bcc6-44b0-a3ca-d28aef5e64b1
QUESTION_KEY: deepeval_workflow_evaluate_function_q2_co
BASE_QUESTION_KEYS: deepeval_workflow_evaluate_function_q2
QUESTION_TEXT: What does the given code print when it runs?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: evaluate_function_behavior
CODE: def evaluate(test_cases, metrics):
    for test_case in test_cases:
        for metric in metrics:
            score = metric["score"]
            threshold = metric["threshold"]
            if score >= threshold:
                print("Pass")
            else:
                print("Fail")
test_cases = ["test_case_1"]
metrics = [{"score": 0.8, "threshold": 0.7}]
evaluate(test_cases=test_cases, metrics=metrics)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 7f5a7543-66d8-4fd2-9219-a6fe78a765c2
OPTION_1: Pass
OPTION_2_ID: a1b1cf06-cbec-41d3-b95e-2c6263aedfd0
OPTION_2: Fail
OPTION_3_ID: 1c2a5ec9-e7dd-4140-aa08-4f6f13683411
OPTION_3: Pass Pass
OPTION_4_ID: fac34365-6f2d-4653-8687-d80d274cb992
OPTION_4: An error is raised because metrics is not a list of metric objects
CORRECT_OPTION: OPTION_1
EXPLANATION: The score (0.8) meets the threshold (0.7), so the comparison inside evaluate() evaluates to True and "Pass" is printed once.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Running Evaluations with DeepEval
CONCEPT: deepeval_evaluation_workflow
QUESTION_ID: 54047850-408f-4d28-b926-f150f9b01807
QUESTION_KEY: deepeval_workflow_evaluate_function_q2_cotf
BASE_QUESTION_KEYS: deepeval_workflow_evaluate_function_q2
QUESTION_TEXT: The given code prints ['Pass', 'Fail'] to the console. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: evaluate_function_behavior
CODE: def evaluate(test_cases, metrics):
    results = []
    for metric in metrics:
        if metric["score"] >= metric["threshold"]:
            results.append("Pass")
        else:
            results.append("Fail")
    return results
metrics = [
    {"name": "Relevance", "score": 0.9, "threshold": 0.7},
    {"name": "Accuracy", "score": 0.5, "threshold": 0.7}
]
print(evaluate(test_cases=["tc1"], metrics=metrics))
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 219ff879-5eca-4c68-9925-e07e2ccbd196
OPTION_1: True
OPTION_2_ID: 814e2c38-4475-43b9-af0c-72b496f427f6
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: Relevance's score (0.9) meets its threshold (0.7) so it appends "Pass", while Accuracy's score (0.5) is below its threshold (0.7) so it appends "Fail", giving ['Pass', 'Fail'].
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Running Evaluations with DeepEval
CONCEPT: deepeval_evaluation_workflow
QUESTION_ID: 91cfa3c8-9a0a-4d32-8c2d-c0a6042110eb
QUESTION_KEY: deepeval_workflow_evaluate_function_q2_cerr
BASE_QUESTION_KEYS: deepeval_workflow_evaluate_function_q2
QUESTION_TEXT: What is the error in the given code?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: evaluate_function_behavior
CODE: def evaluate(test_cases, metrics):
    for metric in metrics:
        score = metric["score"]
        threshold = metric["threshold"]
        print("Pass")
metrics = [{"score": 0.3, "threshold": 0.7}]
evaluate(test_cases=["tc1"], metrics=metrics)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 7c0b1ad7-88a1-4d77-a269-c7a86cc44595
OPTION_1: The function never compares the score to the threshold before determining pass or fail
OPTION_2_ID: 59c230ef-7345-4795-81d8-6a069cc4c87f
OPTION_2: The function does not accept a list of test cases
OPTION_3_ID: d5219bf3-2a5f-41c0-94ac-c8987d4f2c35
OPTION_3: The metric dictionary is missing an evaluation_params key
OPTION_4_ID: 3f8a4620-ffda-4d52-b41a-a8afcb5ce4de
OPTION_4: The function raises an exception when score is lower than threshold
CORRECT_OPTION: OPTION_1
EXPLANATION: evaluate() is supposed to determine pass or fail by comparing each metric's score against its threshold, but this code always prints "Pass" regardless of the score, so the comparison is missing.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Running Evaluations with DeepEval
CONCEPT: deepeval_evaluation_workflow
QUESTION_ID: ee2cc262-dee8-4319-93ee-9f1546138ad8
QUESTION_KEY: deepeval_workflow_evaluate_function_q2_cfix
BASE_QUESTION_KEYS: deepeval_workflow_evaluate_function_q2
QUESTION_TEXT: What is the minimal fix so the given code correctly determines pass or fail based on the threshold?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: evaluate_function_behavior
CODE: def evaluate(test_cases, metrics):
    for metric in metrics:
        score = metric["score"]
        threshold = metric["threshold"]
        print("Pass")
metrics = [{"score": 0.3, "threshold": 0.7}]
evaluate(test_cases=["tc1"], metrics=metrics)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: b8cd5025-7e23-4329-8707-d75648289c79
OPTION_1: Replace print("Pass") with an if/else block that compares score to threshold and prints "Pass" or "Fail" accordingly
OPTION_2_ID: e396dd20-eeb5-4e08-96b3-0e24c1a9a55f
OPTION_2: Remove the threshold key from the metrics dictionary
OPTION_3_ID: b0b7df65-4c17-43d1-8cc6-cbedbeb3b051
OPTION_3: Change the metrics list to a string
OPTION_4_ID: 12846406-320c-4706-bbd1-2b74daca7d3a
OPTION_4: Add a try/except block around the print statement
CORRECT_OPTION: OPTION_1
EXPLANATION: evaluate() must determine pass or fail against each metric's threshold, so the fix is to add the comparison and print "Pass" or "Fail" based on the result rather than always printing "Pass".
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Running Evaluations with DeepEval
CONCEPT: deepeval_evaluation_workflow
QUESTION_ID: 27c689f0-8371-4d6b-88cb-544d7180265b
QUESTION_KEY: deepeval_workflow_evaluate_function_q2_cfun
BASE_QUESTION_KEYS: deepeval_workflow_evaluate_function_q2
QUESTION_TEXT: What does the given code accomplish overall?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: evaluate_function_behavior
CODE: def evaluate(test_cases, metrics):
    for test_case in test_cases:
        for metric in metrics:
            if metric["score"] >= metric["threshold"]:
                print(f"{metric['name']}: Pass")
            else:
                print(f"{metric['name']}: Fail")
test_cases = ["test_case_1"]
metrics = [{"name": "Relevance", "score": 0.85, "threshold": 0.7}]
evaluate(test_cases=test_cases, metrics=metrics)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: f54ce42b-889c-400c-8132-6fcb1d07a5a7
OPTION_1: It simulates evaluate() comparing each metric's score to its threshold and printing whether the test case passes or fails
OPTION_2_ID: a3709cec-875a-4ebb-9690-ae6b7b32bacb
OPTION_2: It fine-tunes the metric's threshold value based on test case results
OPTION_3_ID: e71f5ef9-1437-41ad-9932-b0fdf4184d10
OPTION_3: It rewrites the actual_output field of each test case to match the expected_output
OPTION_4_ID: ebdb62f3-5964-40d0-9865-8142ff830ff3
OPTION_4: It stores test cases without computing any scores or pass/fail results
CORRECT_OPTION: OPTION_1
EXPLANATION: The nested loops go through each test case and metric, compare the score to the threshold, and print a Pass or Fail result, mirroring how evaluate() determines pass/fail against each metric's threshold.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Running Evaluations with DeepEval
CONCEPT: deepeval_evaluation_workflow
QUESTION_ID: 57173387-d072-44e0-ab01-ba1774f34a9a
QUESTION_KEY: deepeval_workflow_evaluate_function_q2_clogic
BASE_QUESTION_KEYS: deepeval_workflow_evaluate_function_q2
QUESTION_TEXT: What does the if/else block inside the evaluate() function determine?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: evaluate_function_behavior
CODE: def evaluate(test_cases, metrics):
    for metric in metrics:
        if metric["score"] >= metric["threshold"]:
            result = "Pass"
        else:
            result = "Fail"
        print(f"{metric['name']}: {result}")
metrics = [
    {"name": "Relevance", "score": 0.9, "threshold": 0.7},
    {"name": "Accuracy", "score": 0.6, "threshold": 0.7}
]
evaluate(test_cases=["tc1"], metrics=metrics)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 62fd0450-0b62-4ccf-a661-138cf911baf6
OPTION_1: Whether each metric's score meets or exceeds its threshold to decide a pass or fail result
OPTION_2_ID: 99d3401d-cc80-452f-8047-77b496b7d6d1
OPTION_2: Whether the test case list contains valid LLMTestCase objects
OPTION_3_ID: d5783cdb-aca0-48ad-af67-5b6284f0ff90
OPTION_3: Whether the judge model is OpenAI or Gemini
OPTION_4_ID: e767f821-a8a0-42b4-9e49-33ab07492834
OPTION_4: Whether the metric name matches a built-in metric name
CORRECT_OPTION: OPTION_1
EXPLANATION: The if/else block checks each metric's score against its threshold and assigns "Pass" or "Fail" based on that comparison, which is exactly how evaluate() determines pass or fail.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Custom Evaluation with G-Eval
CONCEPT: understanding_geval_custom_metrics
QUESTION_ID: cef58076-48fd-4b59-9c57-5d144f28a214
QUESTION_KEY: geval_custom_criteria_need_q3_v2
BASE_QUESTION_KEYS: geval_custom_criteria_need_q3
QUESTION_TEXT: What does G-Eval produce after evaluating a response against a custom criterion?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: geval_custom_criteria_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 708e8b0e-5e9d-4b7c-b89a-0144ddf6ac3c
OPTION_1: A score between 0 and 1 along with reasoning
OPTION_2_ID: 9d7f0aad-0887-49b9-992a-fb85f20dc1ac
OPTION_2: A pass or fail label with no explanation
OPTION_3_ID: 94bda01f-b989-4b13-9e3e-28a1ea287b54
OPTION_3: A rewritten version of the actual output
OPTION_4_ID: bfdb5db7-8461-4f8c-8a14-4a3602c2beb5
OPTION_4: A keyword match report against the criteria
CORRECT_OPTION: OPTION_1
EXPLANATION: G-Eval generates chain-of-thought evaluation steps from the criteria and has an LLM judge score the response, producing a score between 0 and 1 along with reasoning.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Custom Evaluation with G-Eval
CONCEPT: understanding_geval_custom_metrics
QUESTION_ID: 7a9f749a-0258-4eca-a9b1-4c2e6b850907
QUESTION_KEY: geval_custom_criteria_need_q3_fill
BASE_QUESTION_KEYS: geval_custom_criteria_need_q3
QUESTION_TEXT: G-Eval uses LLM-as-a-Judge with \_\_\_\_\_\_\_ to evaluate LLM outputs based on any custom criteria.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: geval_custom_criteria_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 60e75d6c-daf1-4590-a03a-d6f3ed6989b6
OPTION_1: chain-of-thoughts
OPTION_2_ID: c5fc15c3-1dfa-4903-9f36-f7f08120301b
OPTION_2: rule-based keyword matching
OPTION_3_ID: 894dcec2-9de6-41d5-bc9a-2f7865361a95
OPTION_3: retrieval-augmented generation
OPTION_4_ID: 9e94cfd4-af25-4618-938d-b6714fbd6bc0
OPTION_4: built-in metric thresholds
CORRECT_OPTION: OPTION_1
EXPLANATION: G-Eval uses LLM-as-a-Judge with chain-of-thoughts to generate evaluation steps and score outputs against any custom criteria.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Custom Evaluation with G-Eval
CONCEPT: understanding_geval_custom_metrics
QUESTION_ID: 114eae38-1cc7-4ab6-a57f-fa33568071d5
QUESTION_KEY: geval_custom_criteria_need_q3_tf_true
BASE_QUESTION_KEYS: geval_custom_criteria_need_q3
QUESTION_TEXT: G-Eval can evaluate LLM outputs based on any custom criteria described in plain English.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: geval_custom_criteria_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7224964e-1c9f-4aa1-961f-da41ce03d438
OPTION_1: True
OPTION_2_ID: 4d1d07de-a1b3-4dec-b916-01abc5dca9d0
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: G-Eval is defined as a metric that uses LLM-as-a-Judge with chain-of-thoughts to evaluate LLM outputs based on any custom criteria, so this statement is true.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Custom Evaluation with G-Eval
CONCEPT: understanding_geval_custom_metrics
QUESTION_ID: a0dda286-d97e-46e5-9d3a-4cb7351f942f
QUESTION_KEY: geval_custom_criteria_need_q3_tf_false
BASE_QUESTION_KEYS: geval_custom_criteria_need_q3
QUESTION_TEXT: G-Eval requires converting a custom criterion into one of DeepEval's built-in metrics before it can be evaluated.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: geval_custom_criteria_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: af3050ae-66eb-40aa-9290-2bd8eb39755b
OPTION_1: True
OPTION_2_ID: 87dc53b6-186d-4015-a3a9-63ec546ee3cc
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: G-Eval directly generates chain-of-thought evaluation steps from a plain English criterion instead of converting it into a built-in metric, so the statement is false.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Custom Evaluation with G-Eval
CONCEPT: understanding_geval_custom_metrics
QUESTION_ID: afe3e3c5-b05f-472f-a44d-19f48bfb4516
QUESTION_KEY: geval_custom_criteria_need_q3_sb_two
BASE_QUESTION_KEYS: geval_custom_criteria_need_q3
QUESTION_TEXT: Statement I: G-Eval generates chain-of-thought evaluation steps from a plain English criterion. Statement II: G-Eval can only evaluate criteria that already have a built-in DeepEval metric. Which statement(s) is/are true?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: geval_custom_criteria_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5bf17c69-ce68-4ef2-9d2f-b2f2342fe0f3
OPTION_1: Only Statement I
OPTION_2_ID: 83171da0-841e-4581-9d69-9f6731806168
OPTION_2: Only Statement II
OPTION_3_ID: 3994b68a-539d-4e5a-af01-d3c95d66024b
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 735e9961-11b1-4190-8032-e82b02bfdb84
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: G-Eval generates chain-of-thought steps from a plain English criterion, making Statement I true; it exists precisely to evaluate criteria without a built-in metric, making Statement II false.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Custom Evaluation with G-Eval
CONCEPT: understanding_geval_custom_metrics
QUESTION_ID: 80898c6b-d61e-4b39-b1c1-04d74800fd4c
QUESTION_KEY: geval_custom_criteria_need_q3_multi
BASE_QUESTION_KEYS: geval_custom_criteria_need_q3
QUESTION_TEXT: Which of the following describe how G-Eval evaluates a custom criterion?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: geval_custom_criteria_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1d28db44-03b2-435f-954f-69c48acef3dc
OPTION_1: It converts a plain English criterion into chain-of-thought evaluation steps
OPTION_2_ID: 37c6390f-acfe-486e-9f76-209092aa0031
OPTION_2: It uses an LLM judge to score the response against those steps
OPTION_3_ID: cc322633-224b-4b9a-81be-56b97572caba
OPTION_3: It bypasses the judge LLM using rule-based keyword matching
OPTION_4_ID: 3fde023b-6ce7-4c54-80b8-9ac46e60a0a7
OPTION_4: It can evaluate criteria such as Use of Analogies and Persona Consistency
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_4
EXPLANATION: G-Eval converts a plain English criterion into chain-of-thought steps, uses an LLM judge to score against those steps, and can evaluate criteria like Use of Analogies and Persona Consistency; it never bypasses the judge LLM with keyword matching.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Custom Evaluation with G-Eval
CONCEPT: understanding_geval_custom_metrics
QUESTION_ID: cf76f5eb-8afb-4115-b99a-8974e9b4747f
QUESTION_KEY: geval_custom_criteria_need_q3_all
BASE_QUESTION_KEYS: geval_custom_criteria_need_q3
QUESTION_TEXT: Which of the following statements about G-Eval are correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: geval_custom_criteria_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d2d6eed0-2ba3-442a-bf8a-513a99d69e61
OPTION_1: It generates chain-of-thought evaluation steps from a plain English criterion
OPTION_2_ID: 1fbb9190-8e56-4350-82d3-47db2ae3be9c
OPTION_2: It uses an LLM judge to score the response against those generated steps
OPTION_3_ID: a1aeab89-7b50-4f1e-821a-8c1fbd2fa512
OPTION_3: It can evaluate criteria that have no built-in DeepEval metric
OPTION_4_ID: 643ffaba-3494-4705-b6f5-06efcd6ebde8
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: G-Eval generates chain-of-thought steps from a plain English criterion, uses an LLM judge to score against those steps, and can evaluate criteria without a built-in metric, so all the given options are correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Custom Evaluation with G-Eval
CONCEPT: understanding_geval_custom_metrics
QUESTION_ID: 623101cb-e021-4ee5-94f1-33aca916b1ab
QUESTION_KEY: geval_custom_criteria_need_q3_none
BASE_QUESTION_KEYS: geval_custom_criteria_need_q3
QUESTION_TEXT: Which of the following statements about G-Eval are correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: geval_custom_criteria_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 426c6e58-09c3-445d-b264-3e77b9f6d4be
OPTION_1: It bypasses the judge LLM entirely using rule-based keyword matching
OPTION_2_ID: 500a6463-3411-41ac-ad60-dbb9a7ba5fd1
OPTION_2: It only works when retrieval_context is supplied to it
OPTION_3_ID: f8ff2820-6112-4263-936e-cc3fd93ff00a
OPTION_3: It converts any criterion into one of the built-in metrics
OPTION_4_ID: 237762e5-478e-446b-9596-71d4e4262283
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: G-Eval always relies on an LLM judge rather than keyword matching, does not require retrieval_context, and generates its own evaluation steps instead of converting criteria into built-in metrics, so none of the given options are correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Custom Evaluation with G-Eval
CONCEPT: understanding_geval_custom_metrics
QUESTION_ID: e85d1378-f08e-42d4-b8fb-e19b890bf8d8
QUESTION_KEY: geval_custom_criteria_need_q3_match
BASE_QUESTION_KEYS: geval_custom_criteria_need_q3
QUESTION_TEXT: Match each stage of the G-Eval workflow in List I with its description in List II. List I: A. Criteria, B. Evaluation Steps, C. LLM Judge, D. Score. List II: 1. Plain English description of what to evaluate, 2. Chain-of-thought steps generated from the criteria, 3. Scores the response based on the evaluation steps, 4. Numerical value with reasoning
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: geval_custom_criteria_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 06222545-9369-4c24-8e47-049accd613c6
OPTION_1: A-1, B-2, C-3, D-4
OPTION_2_ID: becb16cd-b82e-43a9-99f7-6faeb4daf2ae
OPTION_2: A-2, B-1, C-4, D-3
OPTION_3_ID: 3c3c916f-6259-4e4a-8d81-7481e7685b6e
OPTION_3: A-1, B-3, C-2, D-4
OPTION_4_ID: 2993891e-cc22-4f9b-b432-f588c76d114e
OPTION_4: A-4, B-2, C-1, D-3
CORRECT_OPTION: OPTION_1
EXPLANATION: In the G-Eval workflow, Criteria is the plain English description (A-1), Evaluation Steps are the chain-of-thought steps generated from it (B-2), the LLM Judge scores the response using those steps (C-3), and the Score is the resulting numerical value with reasoning (D-4).
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: G-Eval Evaluation Parameters
CONCEPT: applying_geval_evaluation_params
QUESTION_ID: 5411fe78-4b05-4486-abc0-ca4e2d0427c3
QUESTION_KEY: geval_evaluation_params_clarity_q4_co
BASE_QUESTION_KEYS: geval_evaluation_params_clarity_q4
QUESTION_TEXT: What is printed to the console when the given code runs?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: geval_params_selection_clarity
CODE: from deepeval.metrics import GEval
from deepeval.test_case import LLMTestCaseParams
clarity_metric = GEval(
    name="Clarity",
    criteria="Determine if the response is clear and easy to understand given the question asked.",
    evaluation_params=[LLMTestCaseParams.INPUT, LLMTestCaseParams.ACTUAL_OUTPUT],
    model=gemini_judge,
    threshold=0.7
)
print(len(clarity_metric.evaluation_params))
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 521ddbfb-dfb5-4277-a450-3564cc6f1a97
OPTION_1: 2
OPTION_2_ID: c8323c2b-490f-4fa8-8e44-472aef151a89
OPTION_2: 1
OPTION_3_ID: f59971a6-a76a-407e-9a60-fe651e5350d5
OPTION_3: 3
OPTION_4_ID: 10762e20-5d39-41ec-b7ad-decf261c74bd
OPTION_4: 0
CORRECT_OPTION: OPTION_1
EXPLANATION: The evaluation_params list contains two entries, LLMTestCaseParams.INPUT and LLMTestCaseParams.ACTUAL_OUTPUT, so len() returns 2.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: G-Eval Evaluation Parameters
CONCEPT: applying_geval_evaluation_params
QUESTION_ID: 6a98c6bd-d023-410e-859e-f50145919b66
QUESTION_KEY: geval_evaluation_params_clarity_q4_cotf
BASE_QUESTION_KEYS: geval_evaluation_params_clarity_q4
QUESTION_TEXT: The given code prints True to the console. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: geval_params_selection_clarity
CODE: from deepeval.metrics import GEval
from deepeval.test_case import LLMTestCaseParams
clarity_metric = GEval(
    name="Clarity",
    criteria="Determine if the response is clear and easy to understand given the question asked.",
    evaluation_params=[LLMTestCaseParams.INPUT, LLMTestCaseParams.ACTUAL_OUTPUT],
    model=gemini_judge,
    threshold=0.7
)
print(LLMTestCaseParams.EXPECTED_OUTPUT in clarity_metric.evaluation_params)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 95c9bf61-9fb1-4afb-af3b-8004ee3445ab
OPTION_1: True
OPTION_2_ID: 536410de-fb0c-4136-bea1-64292dff7017
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: The Clarity metric's evaluation_params list only contains INPUT and ACTUAL_OUTPUT, so checking whether EXPECTED_OUTPUT is a member returns False.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: G-Eval Evaluation Parameters
CONCEPT: applying_geval_evaluation_params
QUESTION_ID: dabe16b7-2434-452e-948f-37bc77bf3458
QUESTION_KEY: geval_evaluation_params_clarity_q4_cerr
BASE_QUESTION_KEYS: geval_evaluation_params_clarity_q4
QUESTION_TEXT: The given code defines a Clarity metric meant to judge whether a response is clear relative to the question asked. What is the error in this code?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: geval_params_selection_clarity
CODE: from deepeval.metrics import GEval
from deepeval.test_case import LLMTestCaseParams
clarity_metric = GEval(
    name="Clarity",
    criteria="Determine if the response is clear and easy to understand given the question asked.",
    evaluation_params=[LLMTestCaseParams.ACTUAL_OUTPUT],
    model=gemini_judge,
    threshold=0.7
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 1bbe1dc5-fc55-49c0-b7be-a48d9fc78858
OPTION_1: evaluation_params omits INPUT, so the judge has no access to the question and cannot check the response's clarity relative to it
OPTION_2_ID: 2effa826-14f9-4fee-a66e-48dddab18087
OPTION_2: threshold=0.7 is invalid because thresholds must be integers, not decimals
OPTION_3_ID: aa785072-f665-40da-877c-ba67f414f121
OPTION_3: criteria describes accuracy checking instead of a clarity check
OPTION_4_ID: c02d4ed5-a636-4c8f-8a1b-c2637e3ca82a
OPTION_4: model=gemini_judge is invalid because GEval only accepts model names as strings
CORRECT_OPTION: OPTION_1
EXPLANATION: Judging clarity relative to the question requires both the question and the response, so evaluation_params must include INPUT along with ACTUAL_OUTPUT; leaving out INPUT means the judge only sees the response with no question to compare it against.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: G-Eval Evaluation Parameters
CONCEPT: applying_geval_evaluation_params
QUESTION_ID: 3fc1856d-abf2-40c2-9469-5a0ea66109ae
QUESTION_KEY: geval_evaluation_params_clarity_q4_cfix
BASE_QUESTION_KEYS: geval_evaluation_params_clarity_q4
QUESTION_TEXT: The given code defines a Clarity metric that fails to compare the response against the question it answers. What is the minimal fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: geval_params_selection_clarity
CODE: from deepeval.metrics import GEval
from deepeval.test_case import LLMTestCaseParams
clarity_metric = GEval(
    name="Clarity",
    criteria="Determine if the response is clear and easy to understand given the question asked.",
    evaluation_params=[LLMTestCaseParams.ACTUAL_OUTPUT],
    model=gemini_judge,
    threshold=0.7
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: fef735f4-6cca-4d55-b390-49f6be811ae3
OPTION_1: Change evaluation_params to [LLMTestCaseParams.INPUT, LLMTestCaseParams.ACTUAL_OUTPUT]
OPTION_2_ID: b9f8558c-5f09-4fca-9b11-174735c8965f
OPTION_2: Change model=gemini_judge to model="gemini-2.5-flash"
OPTION_3_ID: 4c13fdf5-c302-4fc5-855f-517a33f15f2d
OPTION_3: Remove the threshold argument entirely
OPTION_4_ID: 5ece59c7-4728-44c6-8e5c-61aaddbe1369
OPTION_4: Change criteria to describe factual accuracy instead of clarity
CORRECT_OPTION: OPTION_1
EXPLANATION: Adding INPUT alongside ACTUAL_OUTPUT gives the judge both the question and the response, which is the minimal change needed for the metric to assess clarity relative to what was asked.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: G-Eval Evaluation Parameters
CONCEPT: applying_geval_evaluation_params
QUESTION_ID: 5394efb2-e82e-4f83-b50e-bd8f36a559d5
QUESTION_KEY: geval_evaluation_params_clarity_q4_cfun
BASE_QUESTION_KEYS: geval_evaluation_params_clarity_q4
QUESTION_TEXT: What does the given code accomplish?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: geval_params_selection_clarity
CODE: from deepeval.metrics import GEval
from deepeval.test_case import LLMTestCaseParams, LLMTestCase
from deepeval import evaluate
clarity_metric = GEval(
    name="Clarity",
    criteria="Determine if the response is clear and easy to understand given the question asked.",
    evaluation_params=[LLMTestCaseParams.INPUT, LLMTestCaseParams.ACTUAL_OUTPUT],
    model=gemini_judge,
    threshold=0.7
)
test_case = LLMTestCase(
    input=question,
    actual_output=assistant_response
)
results = evaluate(
    test_cases=[test_case],
    metrics=[clarity_metric],
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: fde76fab-4764-47d2-8e71-c2cf1c8c3c34
OPTION_1: It defines a custom Clarity metric with GEval that uses the question and response, then runs it against a test case to judge whether the response is clear relative to what was asked
OPTION_2_ID: 1b6f7701-07d1-49a8-8ba8-655496cca366
OPTION_2: It defines a built-in AnswerRelevancyMetric and checks whether the response is relevant to the question
OPTION_3_ID: a8c04b2a-6cde-4f5c-8d04-64d286c1a9d1
OPTION_3: It only creates a test case and a metric object without ever running an evaluation
OPTION_4_ID: 14a10b29-b619-4764-91b6-ced03f88a518
OPTION_4: It configures the judge LLM without associating it with any metric or test case
CORRECT_OPTION: OPTION_1
EXPLANATION: The code builds a GEval-based Clarity metric that uses INPUT and ACTUAL_OUTPUT, wraps the question and response in an LLMTestCase, and passes both to evaluate() to score the response's clarity relative to the question.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: G-Eval Evaluation Parameters
CONCEPT: applying_geval_evaluation_params
QUESTION_ID: 35a73f52-a686-4581-a460-d62b94e9654b
QUESTION_KEY: geval_evaluation_params_clarity_q4_clogic
BASE_QUESTION_KEYS: geval_evaluation_params_clarity_q4
QUESTION_TEXT: What does the if condition inside the loop check for each metric?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: geval_params_selection_clarity
CODE: from deepeval.test_case import LLMTestCaseParams
metrics_params = {
    "Relevance": [LLMTestCaseParams.INPUT, LLMTestCaseParams.ACTUAL_OUTPUT],
    "Clarity": [LLMTestCaseParams.INPUT, LLMTestCaseParams.ACTUAL_OUTPUT],
    "Use of Analogies": [LLMTestCaseParams.ACTUAL_OUTPUT],
}
for name, params in metrics_params.items():
    if LLMTestCaseParams.INPUT in params and LLMTestCaseParams.ACTUAL_OUTPUT in params:
        print(name, "compares response to the question")
    else:
        print(name, "does not compare response to the question")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 4d24ecbb-01a2-4452-b6c6-14b9599a9a95
OPTION_1: Whether both the question (INPUT) and the response (ACTUAL_OUTPUT) are present in a metric's evaluation_params, so the judge can compare the response to the question
OPTION_2_ID: 1402b292-c459-4af4-83e6-059dd88d2f8e
OPTION_2: Whether the metric's threshold is set above 0.7
OPTION_3_ID: 95601368-3b9b-41a3-8b21-910e37d5233e
OPTION_3: Whether the metric name exactly equals "Clarity"
OPTION_4_ID: 5f639881-67d3-44d1-9806-1c52fb7777af
OPTION_4: Whether RETRIEVAL_CONTEXT is present for grading a RAG system
CORRECT_OPTION: OPTION_1
EXPLANATION: The condition checks membership of both LLMTestCaseParams.INPUT and LLMTestCaseParams.ACTUAL_OUTPUT in each metric's params list, which determines whether that metric can compare the response against the question it answers.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Limitations and Best Practices
CONCEPT: llm_judge_limitations_best_practices
QUESTION_ID: 94b9e5a9-f7e4-4386-865b-df5cd0aaafab
QUESTION_KEY: llm_judge_bias_best_practice_q5_v2
BASE_QUESTION_KEYS: llm_judge_bias_best_practice_q5
QUESTION_TEXT: What does the "Self-Preference" limitation of LLM-as-a-Judge refer to?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: judge_llm_bias_avoidance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 42f29151-8e6e-487b-9f91-44f2e65c9828
OPTION_1: Models may score their own outputs higher than others
OPTION_2_ID: 85b4e366-6ae6-4ef0-8cbf-edea92f8ded6
OPTION_2: Judge LLMs cannot access retrieval context in RAG systems
OPTION_3_ID: a26ef150-e9af-45ac-be4d-cc2bc7ec282c
OPTION_3: Judge scores stay identical across every evaluation run
OPTION_4_ID: f874fb15-4d19-4318-b645-3cadf83718d9
OPTION_4: Judges automatically favor responses from more powerful models
CORRECT_OPTION: OPTION_1
EXPLANATION: Self-Preference is defined as models scoring their own outputs higher, which is why Option 1 is correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Limitations and Best Practices
CONCEPT: llm_judge_limitations_best_practices
QUESTION_ID: 16f9c259-2787-40d5-a736-00419109ea8c
QUESTION_KEY: llm_judge_bias_best_practice_q5_fill
BASE_QUESTION_KEYS: llm_judge_bias_best_practice_q5
QUESTION_TEXT: A key limitation of LLM-as-a-Judge is \_\_\_\_\_\_\_, where models may score their own outputs higher.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: judge_llm_bias_avoidance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4b9aec7e-2123-44b3-b32b-5ca3459ed6d6
OPTION_1: Self-Preference
OPTION_2_ID: 6bafbebc-27a8-4638-9426-6fe5514745bd
OPTION_2: Domain Limitations
OPTION_3_ID: a4758b60-4dd8-4394-af66-31a6766fb9c5
OPTION_3: Consistency Issues
OPTION_4_ID: 14b5c5b3-8953-4341-a736-30a1ff606754
OPTION_4: Judge Bias
CORRECT_OPTION: OPTION_1
EXPLANATION: Self-Preference is the limitation describing models scoring their own outputs higher, so Option 1 correctly fills the blank.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Limitations and Best Practices
CONCEPT: llm_judge_limitations_best_practices
QUESTION_ID: ab3eca28-e3ee-4f3c-8f24-233e9f032086
QUESTION_KEY: llm_judge_bias_best_practice_q5_tf_true
BASE_QUESTION_KEYS: llm_judge_bias_best_practice_q5
QUESTION_TEXT: Scores from an LLM judge can vary across different evaluation runs.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: judge_llm_bias_avoidance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6cb1f650-20e9-4c0f-b05f-068bbeede888
OPTION_1: True
OPTION_2_ID: a2ae3b85-ed6d-4a60-a2c5-82af00de1c91
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: Consistency Issues is a listed limitation stating that scores can vary across runs, making this statement true.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Limitations and Best Practices
CONCEPT: llm_judge_limitations_best_practices
QUESTION_ID: 10d97c67-2e11-4eca-8b9a-eab014d580a5
QUESTION_KEY: llm_judge_bias_best_practice_q5_tf_false
BASE_QUESTION_KEYS: llm_judge_bias_best_practice_q5
QUESTION_TEXT: LLM judges show strong reliability when evaluating specialized fields like medical and legal topics.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: judge_llm_bias_avoidance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c835feaa-cda3-4c76-8c47-a6c48425b927
OPTION_1: True
OPTION_2_ID: 56126899-993e-494f-87c1-702ea2980dff
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: Domain Limitations describes weak, not strong, reliability in specialized fields such as medical and legal, so this statement is false.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Limitations and Best Practices
CONCEPT: llm_judge_limitations_best_practices
QUESTION_ID: ea93be5d-2145-4b6c-9f98-ef842b302dfe
QUESTION_KEY: llm_judge_bias_best_practice_q5_sb_two
BASE_QUESTION_KEYS: llm_judge_bias_best_practice_q5
QUESTION_TEXT: Statement I: Using a different, more powerful LLM as judge helps reduce self-preference bias. Statement II: Human spot-checks become unnecessary once a separate judge LLM is used. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: judge_llm_bias_avoidance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: dbf4b9c1-ea45-4380-a4fe-d4434080f607
OPTION_1: Only Statement I
OPTION_2_ID: c483893e-24a0-4ef2-b275-722e932bf891
OPTION_2: Only Statement II
OPTION_3_ID: fb4f8770-b87c-4f15-b780-0cb2c0d385eb
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: f00fbf31-8c23-4397-9863-46201b0b0792
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Statement I matches the recommended practice of using a different, more powerful judge; Statement II is false since human spot-checks are always recommended, so Option 1 is correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Limitations and Best Practices
CONCEPT: llm_judge_limitations_best_practices
QUESTION_ID: 0814beb5-6a83-4c68-95b4-e6232b067a69
QUESTION_KEY: llm_judge_bias_best_practice_q5_multi
BASE_QUESTION_KEYS: llm_judge_bias_best_practice_q5
QUESTION_TEXT: Which of the following are recommended best practices for LLM-as-a-Judge evaluation?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: judge_llm_bias_avoidance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bfc335f8-567a-4533-b13b-f4628f611db0
OPTION_1: Use a different, ideally more powerful, LLM as judge
OPTION_2_ID: d6f432ff-6b8b-4a73-beda-4aca224c0ff2
OPTION_2: Validate judge decisions with human spot-checks
OPTION_3_ID: be905537-423e-4e98-bb39-682b1c83b364
OPTION_3: Define clear, specific evaluation criteria
OPTION_4_ID: 9ac13aac-f2fe-464c-ac8b-80b9dabc730c
OPTION_4: Use the same LLM for both generation and judging
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: The recommended best practices are using a separate, more powerful judge LLM, validating with human spot-checks, and defining clear criteria, making Options 1, 2, and 3 correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Limitations and Best Practices
CONCEPT: llm_judge_limitations_best_practices
QUESTION_ID: 4a420f0d-5f6c-4a43-9578-e63b599c2a0d
QUESTION_KEY: llm_judge_bias_best_practice_q5_all
BASE_QUESTION_KEYS: llm_judge_bias_best_practice_q5
QUESTION_TEXT: Which of the following are documented limitations of LLM-as-a-Judge evaluation?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: judge_llm_bias_avoidance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 03d6977b-0b00-478c-a143-331bc11c0d47
OPTION_1: Judge LLMs have inherent preferences and blind spots
OPTION_2_ID: 0b04edb6-9e2e-4cda-9b94-82c6f7f58b14
OPTION_2: Models may score their own outputs higher
OPTION_3_ID: 98a9fff8-9b42-47f1-b964-53d321089daa
OPTION_3: Judge scores can vary across different evaluation runs
OPTION_4_ID: a418e02f-6f97-4bb2-b53f-83c673bb0fea
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: Judge Bias, Self-Preference, and Consistency Issues are all listed limitations, so all three statements are true and Option 4 is correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Limitations and Best Practices
CONCEPT: llm_judge_limitations_best_practices
QUESTION_ID: acc97ae3-4c23-4527-9709-fb9099ba55f8
QUESTION_KEY: llm_judge_bias_best_practice_q5_none
BASE_QUESTION_KEYS: llm_judge_bias_best_practice_q5
QUESTION_TEXT: Which of the following statements about LLM-as-a-Judge evaluation is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: judge_llm_bias_avoidance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4cac716b-c6d0-4c36-97a4-12e2fad74c5a
OPTION_1: Judge LLMs produce identical scores in every run
OPTION_2_ID: 3e1f1e73-ae29-48ca-ba23-49a53424cac5
OPTION_2: LLM judges show strong reliability in medical and legal domains
OPTION_3_ID: 8ff75d69-4aad-453b-b55d-a609d20f5c22
OPTION_3: Self-preference bias disappears when judge and generator are the same model
OPTION_4_ID: b889a6b6-33f0-4456-b88d-f16585df3d35
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: Consistency Issues contradicts Option 1, Domain Limitations contradicts Option 2, and Self-Preference contradicts Option 3, so all three are false and Option 4 is correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: LLM Application Evaluation
SUB_TOPIC: Limitations and Best Practices
CONCEPT: llm_judge_limitations_best_practices
QUESTION_ID: 760efbda-ebed-42b0-9f9f-0194004c7fba
QUESTION_KEY: llm_judge_bias_best_practice_q5_match
BASE_QUESTION_KEYS: llm_judge_bias_best_practice_q5
QUESTION_TEXT: Match the limitation in List I with its description in List II. List I: A. Judge Bias, B. Self-Preference, C. Consistency Issues, D. Domain Limitations. List II: 1. Scores vary across evaluation runs, 2. Inherent preferences and blind spots in judges, 3. Weak reliability in specialized fields, 4. Models favor their own outputs
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: judge_llm_bias_avoidance
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 35c32f7b-f9b7-45bc-a0af-6d68a1ea7baf
OPTION_1: A-2, B-4, C-1, D-3
OPTION_2_ID: 4fbd7e80-b1e7-4e88-8dee-23635a245c25
OPTION_2: A-1, B-2, C-3, D-4
OPTION_3_ID: 6f64f2a3-501f-4223-883b-6ef6ec60fa1b
OPTION_3: A-4, B-1, C-2, D-3
OPTION_4_ID: 9ca60754-c70c-42d5-a008-269e32ae2a45
OPTION_4: A-3, B-4, C-2, D-1
CORRECT_OPTION: OPTION_1
EXPLANATION: Judge Bias means inherent preferences and blind spots (A-2), Self-Preference means favoring own outputs (B-4), Consistency Issues means scores vary across runs (C-1), and Domain Limitations means weak reliability in specialized fields (D-3), making Option 1 correct.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
