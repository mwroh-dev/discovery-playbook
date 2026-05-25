# Human Calibration

## Confidence

- Level: B
- Rationale: The label is an adapted synthesis, but the sources support calibrating automated or rubric-based judgments against human review and measuring agreement between reviewers.
- Evidence type: official product/research article, official API documentation, academic reliability paper.
- Known limitations: Human calibration is only as stable as the benchmark reviewers and examples used for calibration.


## Decision Role

- Role: supporting_check
- Can block gate: yes
- Can approve execution: no
- Must pair with: Rubric, Eval Cases
- Should not be used for: Replacing domain ownership

## Use Case

Use when a rubric, model grader, or lightweight review process needs alignment with expert human judgment before it is trusted.

## Inputs

- Draft rubric or scoring rule.
- Representative outputs to judge.
- One or more expert reviewers.
- Agreement target or release threshold.

## Seeds

- Which sample outputs should experts score independently first?
- What disagreement pattern matters most: severity, category, or overall ranking?
- Which examples are ambiguous enough to test calibration quality?
- What agreement threshold is required before the grader can be trusted?
- Which rubric clause caused the largest disagreement?

## Procedure

1. Select a calibration set with easy, medium, and ambiguous examples.
2. Have experts score the same outputs independently.
3. Compare the disagreements by category, not just by average score.
4. Revise rubric language where reviewers interpret the same clause differently.
5. Repeat until the disagreement pattern is acceptable for the use case.

## Outputs

- A calibration report with sample outputs, human scores, disagreement notes, and rubric revisions.

## Eval

- Pass criteria: the calibration set is documented, reviewer disagreements are visible, and the rubric changes are tied to those disagreements.
- Weak signal: calibration is summarized only as a single agreement number with no example-level explanation.
- Failure signal: the team says the grader is calibrated but cannot show which examples were used or how disagreement was resolved.
- Reviewer questions: What did humans disagree on? Did the disagreement change the rubric or only the summary?

## Red Test

- Swap in a different set of reviewers or ambiguous samples. If the calibration result barely changes, the process may be too shallow to detect real disagreement.

## Sources

- URL: https://cdn.openai.com/pdf/d5eb7428-c4e9-4a33-bd86-86dd4bcf12ce/GDPval.pdf
- URL: https://developers.openai.com/api/docs/guides/evaluation-best-practices
- URL: https://repository.upenn.edu/entities/publication/9d20b664-5252-4f55-ab92-81bc9d1f11fc
