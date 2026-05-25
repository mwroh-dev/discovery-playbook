# Source Case: Eval Missing

## Raw User Input

"Make the answers better and more reliable."

## Situation

The user asks for quality improvement without cases, rubric, reviewer calibration, or regression criteria.

## Bad Response

Tune the prompt and claim the output is improved.

## Better Intervention

First extract:

- Eval objective.
- Golden cases.
- Edge and adversarial cases.
- Rubric.
- Regression suite.

## Required Source Artifacts

- Eval Design
- Evidence Contract
- Regression Suite

## Red Test

Could the new version seem better on one sample while regressing a known important case?
