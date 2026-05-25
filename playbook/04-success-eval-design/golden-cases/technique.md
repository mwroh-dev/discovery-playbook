# Golden Cases

## Confidence

- Level: B
- Rationale: The label is an adapted eval-design term, but official evaluation guidance supports using representative, expert-authored reference cases that reflect real work products and expected outputs.
- Evidence type: official API documentation, research/product article.
- Known limitations: Gold cases can drift toward idealized examples if they are not sampled from real distributions or periodically refreshed.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Rubric, Human Calibration
- Should not be used for: Complete quality proof alone

## Use Case

Use when the team needs a stable set of high-quality reference cases that show what good looks like for the task.

## Inputs

- Eval objective.
- Real task examples or production logs.
- Expert reference outputs.
- Judgment criteria or scoring rubric.

## Seeds

- What is the smallest realistic example of a successful case?
- What expert output should the model match or approximate?
- Which case family is underrepresented in the current set?
- What field in this case tells the evaluator what "good" means?
- Which production example should become a reference case because it is canonical?

## Procedure

1. Select realistic examples that cover the main task families, not just the easiest ones.
2. Attach the task prompt, relevant context, and the expected reference output.
3. Mark the reason this case is gold: expert judgment, production frequency, or canonical pattern.
4. Keep the set balanced across common and important scenarios.
5. Refresh the set when new real-world patterns appear.

## Outputs

- A gold-case library with prompt, context, reference output, case rationale, and scenario tags.

## Eval

- Pass criteria: each case has a realistic prompt, a reference output, a reason it is a gold case, and coverage tags.
- Weak signal: cases are toy examples, synthetic edge prompts, or untagged snapshots with no judgment basis.
- Failure signal: reviewers cannot explain why a case belongs in the gold set, or the set does not reflect the real task distribution.
- Reviewer questions: Does this case anchor the task, or merely illustrate it? Would an expert agree this is a good reference?

## Red Test

- Ask a reviewer to remove any case that is not clearly representative of real work. If the set loses its anchor cases or still looks complete without expert examples, the golden set is weak.

## Sources

- URL: https://developers.openai.com/api/docs/guides/evaluation-best-practices
- URL: https://cdn.openai.com/pdf/d5eb7428-c4e9-4a33-bd86-86dd4bcf12ce/GDPval.pdf
