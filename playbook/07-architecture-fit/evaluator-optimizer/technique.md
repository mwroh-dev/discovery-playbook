# Evaluator-Optimizer

## Confidence

- Level: B
- Rationale: This is a standard iterative pattern in official agent guidance, but the playbook label is an adapted synthesis. The loop is executable when the evaluator criteria are explicit and the stop rule is fixed.
- Evidence type: official agent architecture guidance.
- Known limitations: The loop can churn if the evaluator is vague or if the optimizer rewrites too much on each pass.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Eval Design, Rubric
- Should not be used for: Use when criteria are unclear

## Use Case

Use when repeated evaluation and revision can improve a draft, plan, or generated artifact.

## Inputs

- Draft artifact.
- Evaluation criteria.
- Revision budget.
- Stop threshold.

## Seeds

- What criteria will the evaluator score?
- What counts as a pass?
- What is allowed to change on each revision?
- When do we stop iterating?
- What residual issues are acceptable?

## Procedure

1. Create the first draft artifact.
2. Evaluate it against the explicit criteria.
3. Revise only the failing parts.
4. Repeat the evaluate-and-revise loop until it passes or the budget is exhausted.
5. Freeze the final version and record remaining issues.

## Outputs

- A final artifact plus an evaluation trail and iteration count.

## Eval

- Pass criteria: each iteration has a criterion, a concrete change, and a stop condition.
- Weak signal: the reviewer comments are generic and every round rewrites the whole artifact.
- Failure signal: the loop produces no measurable improvement or has no stop rule.
- Reviewer questions: Which failure did the evaluator identify? Did the optimizer target that failure directly?

## Red Test

- Force the evaluator to name one failing criterion. If the optimizer cannot address it in a targeted way, the loop is not executable.

## Sources

- URL: https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf
- URL: https://resources.anthropic.com/hubfs/Building%20Effective%20AI%20Agents-%20Architecture%20Patterns%20and%20Implementation%20Frameworks.pdf
