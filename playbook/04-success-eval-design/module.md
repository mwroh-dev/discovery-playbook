# Success & Eval Design Module

## Metadata

- Module ID: 04-success-eval-design
- Primary Artifact: Eval Design
- Required Inputs:
  - Problem Frame
  - Success hypothesis
  - At least one representative case or incident
- Optional Inputs:
  - Production logs
  - Domain expert examples
  - Existing rubric or QA criteria
- Produces:
  - Eval objective
  - Golden cases
  - Edge cases
  - Adversarial cases
  - Rubric
  - Human calibration notes
  - Regression suite
- Enables:
  - Architecture Fit
  - Failure Mode Review
  - Harness Execution
- Do Not Use When:
  - The problem frame is still unstable
  - No one can judge the output quality
- Common Misuse:
  - Using a happy-path demo as the whole eval
  - Treating preference as pass/fail criteria
- Minimum Viable Output:
  - One eval objective
  - One golden case
  - One failure or edge case
  - One rubric criterion
- Strong Completion Signal:
  - Two reviewers can independently apply the rubric to the same case and discuss disagreements

## Purpose

Turn success into repeatable evaluation: objectives, cases, rubrics, calibration, and regression coverage.

## When To Use

- The team says the result should be "good" without testable criteria.
- Human judgment is required.
- Changes may regress earlier successes.

## Interview Flow

1. Define the eval objective.
2. Capture golden cases.
3. Add edge cases.
4. Add adversarial cases.
5. Write the rubric.
6. Calibrate human review.
7. Convert cases into a regression suite.

## Technique Sequence

- [Eval Objective](./eval-objective/technique.md)
- [Golden Cases](./golden-cases/technique.md)
- [Edge Cases](./edge-cases/technique.md)
- [Adversarial Cases](./adversarial-cases/technique.md)
- [Rubric](./rubric/technique.md)
- [Human Calibration](./human-calibration/technique.md)
- [Regression Suite](./regression-suite/technique.md)

## Outputs

- `Eval Objective`
- `Golden Case Set`
- `Edge / Adversarial Case Set`
- `Rubric`
- `Calibration Notes`
- `Regression Suite`

## Gate

Proceed only if at least one representative success case, one failure case, and one review rubric exist.

## Stop / Escalate

- Success cannot be distinguished from preference.
- No domain expert can validate the rubric.
- Adversarial or edge cases expose unacceptable failure.

## Cleanup Rule

Promote validated failures into regression cases. Archive weak examples with their reason for exclusion.
