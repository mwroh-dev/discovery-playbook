# Eval Objective

## Confidence

- Level: B
- Rationale: The exact label is an adapted shorthand for official evaluation guidance, but the underlying practice is clearly documented: define the evaluation objective before choosing metrics or datasets.
- Evidence type: official API documentation, research/product article.
- Known limitations: The objective can stay too broad if it is not tied to a concrete task, user, and judgment target.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Problem Frame
- Should not be used for: Approval or architecture alone

## Use Case

Use when an eval effort is starting and the team needs one explicit statement of what success means before building cases, rubrics, or metrics.

## Inputs

- Task description or product behavior to evaluate.
- Target user or scenario.
- Decision to be supported by the eval.
- Known non-goals or constraints.

## Seeds

- What exact behavior are we trying to measure?
- Who is the evaluator for this output: user, operator, reviewer, or downstream system?
- What would count as a pass in one sentence?
- What behavior is out of scope even if it looks impressive?
- Which evidence source is the gold standard for this objective?

## Procedure

1. Write one sentence that names the task, the target user, and the intended success behavior.
2. Add the decision the eval will support, such as launch, rollback, comparison, or threshold tuning.
3. List the observable output class the evaluator must inspect.
4. Record non-goals that the eval should not optimize for.
5. Freeze the objective before creating cases or scoring rules.

## Outputs

- A one-sentence eval objective with task, user, decision, success behavior, and explicit non-goals.

## Eval

- Pass criteria: the objective names a task, a target user or scenario, an observable success behavior, and the decision the eval will inform.
- Weak signal: the objective says only "make it better" or "improve quality."
- Failure signal: case design starts before the objective is written, or different reviewers describe the success target differently.
- Reviewer questions: Can this objective be used to reject irrelevant cases? Can two reviewers restate it the same way?

## Red Test

- Remove the metric and ask a reviewer to reconstruct the objective from the intended product decision alone. If they cannot produce a concrete success statement, the objective is too vague.

## Sources

- URL: https://developers.openai.com/api/docs/guides/evaluation-best-practices
- URL: https://cdn.openai.com/pdf/d5eb7428-c4e9-4a33-bd86-86dd4bcf12ce/GDPval.pdf
