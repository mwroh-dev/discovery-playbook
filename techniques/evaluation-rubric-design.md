# Evaluation Rubric Design

## Name

Evaluation Rubric Design



## Method / Theory Name

Evaluation Rubric Design

## Source Quality

A

## Local Adaptation

no

## Evidence Level

academic assessment design method

## Gate Impact

can_block_gate for eval readiness

## Misuse Risk

See Failure Modes and Source Notes. This method must not be used outside its stated source quality and gate impact.

## Eval Implication

Responses using this technique must name the target artifact, quality dimension, ambiguity type, blocker, or smell that the technique is meant to reduce.


## Source Basis

- Carnegie Mellon Eberly Center, Rubrics: https://www.cmu.edu/teaching/designteach/teach/rubrics.html
- University of Colorado Boulder CTL, Rubrics: https://www.colorado.edu/center/teaching-learning/teaching-resources/assessment/assessing-student-learning/rubrics

## Confidence Level

A

## Best Fit Modes

- harness

## Use When

- Define criteria, levels, examples, and thresholds for judging output quality.
- Make human or automated evaluation repeatable.

## Do Not Use When

- When the target outcome is not defined.
- As subjective taste labels without examples.

## Inputs

- Eval objective
- Success/failure examples
- Reviewer needs

## Process Steps

1. Define evaluation objective.
2. Select criteria.
3. Describe performance levels.
4. Attach examples or anchors.
5. Set pass/fail and regression thresholds.

## Sample Questions or Prompts

- What criteria determine acceptable output?
- What does failure look like?
- Which examples anchor each score?

## Outputs

- Rubric
- Scoring guide
- Calibration cases

## Related Artifacts

- Eval Design
- Eval Rubric
- Regression Case

## Failure Modes

- Vague criteria.
- No examples.
- Rubric unrelated to real failure costs.

## Eval Criteria

- Criteria are observable.
- Levels are distinguishable.
- Reviewer agreement can be tested.

## Red Test

Could two reviewers use this rubric and reach similar judgments?

## Decision Role

- Role: primary_decision
- Can Block Gate: yes
- Can Approve Execution: no
- Must Pair With: evidence-mapping, premortem

## Source Notes

Source quality: academic / university material. Confidence is conservative; this card defines operational use inside this repository and does not claim the method alone validates a business or technical decision.
