# QUESTION VARIANT GENERATION GUIDE

## Objective

Generate multiple assessment question variants based on a given concept. Create diverse question formats to assess the same learning outcome from different angles while maintaining technical accuracy and consistency with the source material.

---

## BASE QUESTION TO CREATE VARIANTS FROM

```
DEFAULT QUESTION PLACEHOLDER
```

Based on the above question, generate variants using the following types and guidelines.

---

## VARIANT TYPES TO CREATE

### 1. True / False Variants

Create **two separate questions** for each concept:

#### Requirements:
- **One question where True is the correct answer**
- **One question where False is the correct answer**
- Statements must be clear, unambiguous, and conceptually accurate
- Avoid double negatives or confusing phrasing
- Use positive language structure

#### Format:
```
QUESTION_TYPE: MULTIPLE_CHOICE
OPTION_1: True
OPTION_2: False
CORRECT_OPTION: OPTION_1 or OPTION_2
```

#### Example (True is correct):
```markdown
TOPIC: Prompt Engineering Fundamentals
SUB_TOPIC: Prompting Techniques
QUESTION_KEY: prompting_techniques_001_tf_true
BASE_QUESTION_KEYS: prompting_techniques_001
QUESTION_TEXT: Zero-shot prompting is when the model is given no examples for a task.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_zero_shot_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1: True
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: Zero-shot prompting involves giving the AI no examples and relying solely on its pre-trained knowledge to perform the task.
BLOOM_LEVEL: UNDERSTAND
-END-
```

#### Example (False is correct):
```markdown
TOPIC: Prompt Engineering Fundamentals
SUB_TOPIC: Prompting Techniques
QUESTION_KEY: prompting_techniques_001_tf_false
BASE_QUESTION_KEYS: prompting_techniques_001
QUESTION_TEXT: Zero-shot prompting requires providing multiple examples to the model.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_zero_shot_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1: True
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. Zero-shot prompting does not require any examples; the model relies solely on its pre-trained knowledge.
BLOOM_LEVEL: UNDERSTAND
-END-
```

---

### 2. Statement-Based Questions

Use formats such as:
- Statement I and Statement II
- Statement I, Statement II, and Statement III

#### Requirements:
- Ask learners to identify which statements are correct
- Or identify the correct combination of statements
- Statements must be independently verifiable
- Avoid overlapping or redundant statements
- Ensure logical consistency

#### Format Options:
```
OPTION_1: Only Statement I
OPTION_2: Only Statement II
OPTION_3: Both Statement I and Statement II
OPTION_4: Neither Statement I nor Statement II
```

OR (for three statements):
```
OPTION_1: Only Statement I and Statement II
OPTION_2: Only Statement II and Statement III
OPTION_3: Only Statement I and Statement III
OPTION_4: All statements are correct
```

#### Example (Two Statements):
```markdown
TOPIC: Prompt Engineering Fundamentals
SUB_TOPIC: Prompting Techniques
QUESTION_KEY: prompting_techniques_001_sb_two
BASE_QUESTION_KEYS: prompting_techniques_001
QUESTION_TEXT: Consider the following statements about zero-shot prompting:

Statement I: Zero-shot prompting provides multiple examples to guide the model.
Statement II: Zero-shot prompting relies on the model's pre-trained knowledge.

Which of the statements is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_zero_shot_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1: Only Statement I
OPTION_2: Only Statement II
OPTION_3: Both Statement I and Statement II
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_2
EXPLANATION: Statement II is correct. Zero-shot prompting does not provide any examples and relies solely on the model's pre-trained knowledge. Statement I is incorrect because zero-shot prompting provides no examples.
BLOOM_LEVEL: UNDERSTAND
-END-
```

#### Example (Three Statements):
```markdown
TOPIC: Prompt Engineering Fundamentals
SUB_TOPIC: Prompting Techniques
QUESTION_KEY: prompting_techniques_001_sb_three
BASE_QUESTION_KEYS: prompting_techniques_001
QUESTION_TEXT: Consider the following statements about zero-shot prompting:

Statement I: No examples are provided in zero-shot prompting.
Statement II: The model uses only its pre-trained knowledge.
Statement III: Zero-shot prompting requires extensive fine-tuning.

Which combination of statements is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_zero_shot_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1: Only Statement I and Statement II
OPTION_2: Only Statement II and Statement III
OPTION_3: Only Statement I and Statement III
OPTION_4: All statements are correct
CORRECT_OPTION: OPTION_1
EXPLANATION: Statements I and II are correct. Zero-shot prompting provides no examples and relies on pre-trained knowledge. Statement III is incorrect because zero-shot prompting does not require fine-tuning.
BLOOM_LEVEL: UNDERSTAND
-END-
```

---

### 3. Fill in the Blank with Options Questions

#### Requirements:
- Provide a sentence with a missing key term related to the main outcome
- Use escaped underscores for blanks: `\_\_\_\_\_\_\_` (NOT plain underscores `__________`)
- Include multiple options, with only the correct option filling the blank meaningfully
- The blank should test understanding of core concepts
- Options should be plausible but clearly distinguishable

#### Format:
```
QUESTION_TEXT: \_\_\_\_\_\_\_ is the [description of concept].
```

#### Example:
```markdown
TOPIC: Prompt Engineering Fundamentals
SUB_TOPIC: Prompting Techniques
QUESTION_KEY: prompting_techniques_001_fill
BASE_QUESTION_KEYS: prompting_techniques_001
QUESTION_TEXT: \_\_\_\_\_\_\_ is the prompting technique where the AI is asked to complete a task without any examples.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_zero_shot_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1: Zero-shot prompting
OPTION_2: One-shot prompting
OPTION_3: Few-shot prompting
OPTION_4: Chain-of-Thought prompting
CORRECT_OPTION: OPTION_1
EXPLANATION: Zero-shot prompting is the technique where the AI is given no examples and relies solely on its pre-trained knowledge to perform a task.
BLOOM_LEVEL: UNDERSTAND
-END-
```

---

### 4. Multiple Correct Options (Select All That Apply)

#### Requirements:
- Create questions where **more than one option is correct**
- Use QUESTION_TYPE: **MORE_THAN_ONE_MULTIPLE_CHOICE**
- CORRECT_OPTION should list all correct options (e.g., "OPTION_1, OPTION_3")
- Clearly indicate that multiple selections are allowed in the question text
- Include phrase: "Select all that apply" or "Which of the following are correct?"
- Wrong options must be completely incorrect (no partial correctness)

#### Format:
```
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
CORRECT_OPTION: OPTION_1, OPTION_3
```

#### Example:
```markdown
TOPIC: Prompt Engineering Fundamentals
SUB_TOPIC: Prompting Techniques
QUESTION_KEY: prompting_techniques_001_multi
BASE_QUESTION_KEYS: prompting_techniques_001
QUESTION_TEXT: Which of the following are characteristics of zero-shot prompting? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_zero_shot_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1: No examples are provided to the model
OPTION_2: Multiple examples guide the model's response
OPTION_3: The model relies on its pre-trained knowledge
OPTION_4: Step-by-step reasoning is required before answering
CORRECT_OPTION: OPTION_1, OPTION_3
EXPLANATION: Zero-shot prompting is characterized by providing no examples to the model and relying entirely on the model's pre-trained knowledge. Options 2 and 4 describe other prompting techniques.
BLOOM_LEVEL: UNDERSTAND
-END-
```

---

### 5. "All of the Above / None of the Above" Variants

#### Requirements:
- Create questions where "All of the given options" OR "None of the given options" is the correct answer
- Ensure logical consistency:
  - When "All" is correct: ALL other options must be completely correct
  - When "None" is correct: ALL other options must be completely incorrect
- No partially incorrect options when "All of the given options" is correct
- Use material-specific terminology in all options

#### Format (All of the Above):
```
OPTION_1: [Correct statement]
OPTION_2: [Correct statement]
OPTION_3: [Correct statement]
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
```

#### Format (None of the Above):
```
OPTION_1: [Incorrect statement]
OPTION_2: [Incorrect statement]
OPTION_3: [Incorrect statement]
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
```

#### Example (All of the Above):
```markdown
TOPIC: Prompt Engineering Fundamentals
SUB_TOPIC: Prompting Techniques
QUESTION_KEY: prompting_techniques_001_all
BASE_QUESTION_KEYS: prompting_techniques_001
QUESTION_TEXT: What are the characteristics of zero-shot prompting?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_zero_shot_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1: No examples are provided to the model
OPTION_2: The model relies on pre-trained knowledge
OPTION_3: The task is performed without demonstration
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All the given options correctly describe zero-shot prompting. It provides no examples, relies on pre-trained knowledge, and performs tasks without demonstration.
BLOOM_LEVEL: UNDERSTAND
-END-
```

#### Example (None of the Above):
```markdown
TOPIC: Prompt Engineering Fundamentals
SUB_TOPIC: Prompting Techniques
QUESTION_KEY: prompting_techniques_001_none
BASE_QUESTION_KEYS: prompting_techniques_001
QUESTION_TEXT: Which of the following is a requirement for zero-shot prompting?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_zero_shot_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1: Providing multiple examples to guide the model
OPTION_2: Fine-tuning the model on specific tasks
OPTION_3: Using step-by-step reasoning chains
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options are requirements for zero-shot prompting. Zero-shot prompting requires no examples, no fine-tuning, and no reasoning chains - it relies solely on the model's pre-trained knowledge.
BLOOM_LEVEL: UNDERSTAND
-END-
```

---

## VARIANT NAMING CONVENTIONS

Use clear, systematic naming for QUESTION_KEY:

- **Base question**: `concept_topic_001`
- **Standard variant**: `concept_topic_001_v2`, `concept_topic_001_v3`
- **True/False (True correct)**: `concept_topic_001_tf_true`
- **True/False (False correct)**: `concept_topic_001_tf_false`
- **Statement-based (2 statements)**: `concept_topic_001_sb_two`
- **Statement-based (3 statements)**: `concept_topic_001_sb_three`
- **Fill in the blank**: `concept_topic_001_fill`
- **Multiple correct**: `concept_topic_001_multi`
- **All of the above**: `concept_topic_001_all`
- **None of the above**: `concept_topic_001_none`

---

## QUALITY REQUIREMENTS FOR ALL VARIANTS

### Technical Accuracy:
- [ ] All variants test the same core concept/learning outcome
- [ ] Information matches source material exactly
- [ ] No introduction of external concepts
- [ ] Material-specific terminology used consistently

### Consistency Across Variants:
- [ ] Same TOPIC and SUB_TOPIC
- [ ] Same LEARNING_OUTCOME
- [ ] Same BLOOM_LEVEL
- [ ] BASE_QUESTION_KEYS references original question

### Format Compliance:
- [ ] QUESTION_TYPE matches answer format
  - MULTIPLE_CHOICE for single answer
  - MORE_THAN_ONE_MULTIPLE_CHOICE for multiple correct options
- [ ] CODE: NA for non-code questions
- [ ] CODE_LANGUAGE: NA for non-code questions
- [ ] Each question ends with -END-

### Option Quality:
- [ ] Options balanced in length (50-70 characters)
- [ ] No partial correctness in wrong options
- [ ] No analogies in any option
- [ ] Material-based terminology only

---

## COMPLETE VARIANT SET EXAMPLE

Based on the concept of "Zero-shot Prompting", here's a complete set of variants:

### Variant 1: Standard Multiple Choice
```markdown
TOPIC: Prompt Engineering Fundamentals
SUB_TOPIC: Prompting Techniques
QUESTION_KEY: prompting_techniques_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What is zero-shot prompting?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_zero_shot_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1: No examples are provided within the prompt
OPTION_2: One example is provided within the prompt
OPTION_3: Multiple examples are provided within the prompt
OPTION_4: Step-by-step reasoning is guided before final answer
CORRECT_OPTION: OPTION_1
EXPLANATION: Zero-shot prompting means no examples are given. The model relies only on its training knowledge.
BLOOM_LEVEL: UNDERSTAND
-END-
```

### Variant 2: Fill in the Blank
```markdown
TOPIC: Prompt Engineering Fundamentals
SUB_TOPIC: Prompting Techniques
QUESTION_KEY: prompting_techniques_001_fill
BASE_QUESTION_KEYS: prompting_techniques_001
QUESTION_TEXT: \_\_\_\_\_\_\_ is the prompting technique where the AI is asked to complete a task without any examples.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_zero_shot_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1: Zero-shot prompting
OPTION_2: One-shot prompting
OPTION_3: Few-shot prompting
OPTION_4: Chain-of-Thought prompting
CORRECT_OPTION: OPTION_1
EXPLANATION: Zero-shot prompting is the technique where the AI is given no examples and relies solely on its pre-trained knowledge to perform a task.
BLOOM_LEVEL: UNDERSTAND
-END-
```

### Variant 3: True/False (True is correct)
```markdown
TOPIC: Prompt Engineering Fundamentals
SUB_TOPIC: Prompting Techniques
QUESTION_KEY: prompting_techniques_001_tf_true
BASE_QUESTION_KEYS: prompting_techniques_001
QUESTION_TEXT: Zero-shot prompting is when the model is given no examples for a task.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_zero_shot_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1: True
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: Zero-shot prompting involves giving the AI no examples and relying solely on its pre-trained knowledge to perform the task.
BLOOM_LEVEL: UNDERSTAND
-END-
```

### Variant 4: True/False (False is correct)
```markdown
TOPIC: Prompt Engineering Fundamentals
SUB_TOPIC: Prompting Techniques
QUESTION_KEY: prompting_techniques_001_tf_false
BASE_QUESTION_KEYS: prompting_techniques_001
QUESTION_TEXT: Zero-shot prompting requires providing multiple examples to the model.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_zero_shot_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1: True
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This statement is false. Zero-shot prompting does not require any examples; the model relies solely on its pre-trained knowledge.
BLOOM_LEVEL: UNDERSTAND
-END-
```

### Variant 5: Statement-Based (Two Statements)
```markdown
TOPIC: Prompt Engineering Fundamentals
SUB_TOPIC: Prompting Techniques
QUESTION_KEY: prompting_techniques_001_sb_two
BASE_QUESTION_KEYS: prompting_techniques_001
QUESTION_TEXT: Consider the following statements about zero-shot prompting:

Statement I: Zero-shot prompting provides multiple examples to guide the model.
Statement II: Zero-shot prompting relies on the model's pre-trained knowledge.

Which of the statements is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_zero_shot_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1: Only Statement I
OPTION_2: Only Statement II
OPTION_3: Both Statement I and Statement II
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_2
EXPLANATION: Statement II is correct. Zero-shot prompting does not provide any examples and relies solely on the model's pre-trained knowledge. Statement I is incorrect because zero-shot prompting provides no examples.
BLOOM_LEVEL: UNDERSTAND
-END-
```

### Variant 6: Multiple Correct Options
```markdown
TOPIC: Prompt Engineering Fundamentals
SUB_TOPIC: Prompting Techniques
QUESTION_KEY: prompting_techniques_001_multi
BASE_QUESTION_KEYS: prompting_techniques_001
QUESTION_TEXT: Which of the following are characteristics of zero-shot prompting? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_zero_shot_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1: No examples are provided to the model
OPTION_2: Multiple examples guide the model's response
OPTION_3: The model relies on its pre-trained knowledge
OPTION_4: Step-by-step reasoning is required before answering
CORRECT_OPTION: OPTION_1, OPTION_3
EXPLANATION: Zero-shot prompting is characterized by providing no examples to the model and relying entirely on the model's pre-trained knowledge. Options 2 and 4 describe other prompting techniques.
BLOOM_LEVEL: UNDERSTAND
-END-
```

### Variant 7: All of the Above
```markdown
TOPIC: Prompt Engineering Fundamentals
SUB_TOPIC: Prompting Techniques
QUESTION_KEY: prompting_techniques_001_all
BASE_QUESTION_KEYS: prompting_techniques_001
QUESTION_TEXT: What are the characteristics of zero-shot prompting?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_zero_shot_prompting
CODE: NA
CODE_LANGUAGE: NA
OPTION_1: No examples are provided to the model
OPTION_2: The model relies on pre-trained knowledge
OPTION_3: The task is performed without demonstration
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All the given options correctly describe zero-shot prompting. It provides no examples, relies on pre-trained knowledge, and performs tasks without demonstration.
BLOOM_LEVEL: UNDERSTAND
-END-
```

---

## CRITICAL REMINDERS FOR VARIANT GENERATION

1. **Maintain consistency** - All variants test the same learning outcome
2. **Avoid redundancy** - Each variant should test understanding differently
3. **Quality over quantity** - Each variant must meet all quality standards
4. **Material-only terminology** - Never introduce external concepts
5. **No partial correctness** - Wrong options must be completely incorrect
6. **Balanced options** - All options similar length (50-70 characters)
7. **Unique QUESTION_KEYs** - Use systematic naming conventions
8. **End with -END-** - Every single question
9. **QUESTION_TYPE accuracy** - Match to answer format
10. **Logical consistency** - Especially for "All/None of the above" variants
11. **No full stops on options** - Options must NOT end with periods/full stops
12. **Learning outcome limit** - LEARNING_OUTCOME must be 3-5 words max in lowercase_snake_case
13. **Fill-in-blank format** - Use escaped underscores `\_\_\_\_\_\_\_` not plain underscores
14. **Multiple correct explanation** - For MORE_THAN_ONE_MULTIPLE_CHOICE, EXPLANATION must explicitly mention ALL correct options (e.g., "OPTION_1 and OPTION_3 are correct because...")
15. **TAG_NAMES** - Will be auto-generated, do not include in output

