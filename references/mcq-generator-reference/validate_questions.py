#!/usr/bin/env python3
"""
Question Validation Utility

Validates generated questions for technical correctness and format compliance.
"""
from typing import List, Dict


def validate_questions(questions: List[Dict]) -> Dict:
    """
    Validate a list of questions and return a report.

    Returns:
        {
            "passed": bool,
            "total_issues": int,
            "questions": [
                {
                    "index": int,
                    "question_key": str,
                    "issues": [
                        {"type": "error|warning", "category": str, "message": str}
                    ]
                }
            ]
        }
    """
    results = {"passed": True, "total_issues": 0, "questions": []}

    for i, q in enumerate(questions):
        issues = []

        # Check 1: Options ending with full stops
        for opt_num in range(1, 5):
            opt_key = f"OPTION_{opt_num}"
            opt_value = q.get(opt_key, "")
            if opt_value and opt_value.strip().endswith('.'):
                issues.append({
                    "type": "warning",
                    "category": "format",
                    "message": f"{opt_key} ends with a full stop"
                })

        # Check 2: Valid CORRECT_OPTION reference
        correct = q.get("CORRECT_OPTION", "")
        valid_options = ["OPTION_1", "OPTION_2", "OPTION_3", "OPTION_4"]
        for opt in [o.strip() for o in correct.split(",")]:
            if opt and opt not in valid_options:
                issues.append({
                    "type": "error",
                    "category": "correct_option",
                    "message": f"CORRECT_OPTION references invalid '{opt}'"
                })

        # Check 3: Multiple correct but wrong QUESTION_TYPE
        if "," in correct:
            q_type = q.get("QUESTION_TYPE", "")
            if q_type != "MORE_THAN_ONE_MULTIPLE_CHOICE":
                issues.append({
                    "type": "error",
                    "category": "question_type",
                    "message": "Multiple correct options but QUESTION_TYPE is not MORE_THAN_ONE_MULTIPLE_CHOICE"
                })

        # Check 4: Learning outcome length
        lo = q.get("LEARNING_OUTCOME", "")
        if lo:
            word_count = len(lo.split("_"))
            if word_count > 5:
                issues.append({
                    "type": "warning",
                    "category": "format",
                    "message": f"LEARNING_OUTCOME has {word_count} words (max 5)"
                })

        # Check 5: Fill-in-blank format
        q_text = q.get("QUESTION_TEXT", "")
        if "___" in q_text and "\\_" not in q_text:
            issues.append({
                "type": "warning",
                "category": "format",
                "message": "Fill-in-blank uses unescaped underscores"
            })

        # Check 6: Explanation mentions all correct options for multiple correct
        if "," in correct:
            explanation = q.get("EXPLANATION", "").lower()
            correct_opts = [o.strip() for o in correct.split(",")]
            for opt in correct_opts:
                opt_lower = opt.lower().replace("_", " ")
                if opt_lower not in explanation:
                    issues.append({
                        "type": "warning",
                        "category": "explanation",
                        "message": f"EXPLANATION may not mention {opt}"
                    })

        # Check 7: Required fields present
        required_fields = ["TOPIC", "SUB_TOPIC", "QUESTION_KEY", "QUESTION_TEXT",
                          "CORRECT_OPTION", "EXPLANATION", "BLOOM_LEVEL"]
        for field in required_fields:
            if not q.get(field):
                issues.append({
                    "type": "error",
                    "category": "missing_field",
                    "message": f"Required field {field} is missing or empty"
                })

        # Check 8: At least 2 options provided
        option_count = sum(1 for n in range(1, 5) if q.get(f"OPTION_{n}"))
        if option_count < 2:
            issues.append({
                "type": "error",
                "category": "options",
                "message": f"Only {option_count} option(s) provided (minimum 2)"
            })

        # Check 9: Valid BLOOM_LEVEL
        valid_bloom = ["REMEMBER", "UNDERSTAND", "APPLY", "ANALYZE", "EVALUATE", "CREATE"]
        bloom = q.get("BLOOM_LEVEL", "").upper()
        if bloom and bloom not in valid_bloom:
            issues.append({
                "type": "warning",
                "category": "bloom_level",
                "message": f"BLOOM_LEVEL '{bloom}' is not standard"
            })

        if issues:
            results["questions"].append({
                "index": i,
                "question_key": q.get("QUESTION_KEY", f"Q{i+1}"),
                "issues": issues
            })
            results["total_issues"] += len(issues)
            if any(issue["type"] == "error" for issue in issues):
                results["passed"] = False

    return results


def auto_populate_tag_names(question: dict) -> dict:
    """Auto-generate TAG_NAMES from question fields."""
    tags = []

    if question.get("QUESTION_KEY"):
        tags.append(question["QUESTION_KEY"])

    base_keys = question.get("BASE_QUESTION_KEYS", "")
    if base_keys and base_keys.upper() != "NA":
        tags.extend([k.strip() for k in base_keys.split(",") if k.strip()])

    if question.get("TOPIC"):
        tags.extend([t.strip() for t in question["TOPIC"].split(",") if t.strip()])

    if question.get("SUB_TOPIC"):
        tags.extend([t.strip() for t in question["SUB_TOPIC"].split(",") if t.strip()])

    if question.get("BLOOM_LEVEL"):
        tags.append(question["BLOOM_LEVEL"].upper())

    if question.get("LEARNING_OUTCOME"):
        tags.append(question["LEARNING_OUTCOME"].lower())

    question["TAG_NAMES"] = ", ".join(tags)
    return question


if __name__ == "__main__":
    # Test example
    test_questions = [
        {
            "QUESTION_KEY": "test_001",
            "TOPIC": "Gen AI",
            "SUB_TOPIC": "Transformers",
            "QUESTION_TEXT": "What is attention?",
            "OPTION_1": "A mechanism.",
            "OPTION_2": "A layer",
            "OPTION_3": "A function",
            "OPTION_4": "A model",
            "CORRECT_OPTION": "OPTION_1",
            "EXPLANATION": "Attention is a mechanism.",
            "BLOOM_LEVEL": "UNDERSTAND",
            "LEARNING_OUTCOME": "understanding_attention_mechanism"
        }
    ]

    result = validate_questions(test_questions)
    print("Validation Result:")
    print(f"  Passed: {result['passed']}")
    print(f"  Total Issues: {result['total_issues']}")
    for q in result["questions"]:
        print(f"\n  {q['question_key']}:")
        for issue in q["issues"]:
            print(f"    [{issue['type']}] {issue['category']}: {issue['message']}")
