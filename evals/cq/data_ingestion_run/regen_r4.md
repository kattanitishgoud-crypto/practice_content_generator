# Regenerate: round 4 feedback

Rewrite each item below. Apply the remark, if one is given, and every rule in rules.md and learned-rules.md.
Keep the key, variant type and learning outcome. If a remark says the outcome itself is wrong, re-plan the whole pack.
Then set status to 'draft' and run `cq.py review` again.

## B3 · di_clean_001_scenario (Scenario MCQ)

**Remark:** elclose the o and 0 in quates: 
"O" and "0"

Current version:

A scanned form contains the date O5/1O/2O26 because OCR (Optical Character Recognition) has mistaken the letter O for the number 0. Which of the following Python code snippets correctly fixes this OCR error using regex?

- ✔ `re.sub(r"O", "0", "O5/1O/2O26")`
-   `re.sub(r"0", "O", "O5/1O/2O26")`
-   `re.sub(r"[0-9]", "0", "O5/1O/2O26")`
-   `re.sub(r"O", "5", "O5/1O/2O26")`

Explanation: `re.sub(r"O", "0", "O5/1O/2O26")` replaces every letter O with the digit 0 and returns 05/10/2026. The second snippet swaps the two arguments, the third turns every digit into 0, and the fourth puts 5 in place of each O.
