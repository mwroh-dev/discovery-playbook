# After Action Review

## Name

After Action Review



## Method / Theory Name

After Action Review

## Source Quality

A

## Local Adaptation

no

## Evidence Level

official/professional retrospective method

## Gate Impact

can_block_gate for improvement readiness

## Misuse Risk

See Failure Modes and Source Notes. This method must not be used outside its stated source quality and gate impact.

## Eval Implication

Responses using this technique must name the target artifact, quality dimension, ambiguity type, blocker, or smell that the technique is meant to reduce.


## Source Basis

- NWCG After Action Reviews: https://www.nwcg.gov/wfldp/toolbox/aars
- USAID After-Action Review Technical Guidance: https://usaidlearninglab.org/system/files/resource/files/afteractionreviewguidancemarch2013.pdf

## Confidence Level

A

## Best Fit Modes

- improvement
- orientation

## Use When

- Review a completed action or failed run to identify what was expected, what happened, why, and what changes next.
- Convert experience into next-run constraints.

## Do Not Use When

- Before any action or output exists.
- As blame assignment.

## Inputs

- Completed action, expected result, actual result

## Process Steps

1. State intent and expected outcome.
2. Describe what actually happened.
3. Identify differences and causes.
4. Decide what to sustain and change.
5. Convert changes into constraints or regression cases.

## Sample Questions or Prompts

- What was supposed to happen?
- What actually happened?
- What will we change next time?

## Outputs

- Failure log
- Learning points
- Next-run constraints

## Related Artifacts

- Failure Log
- Root Cause
- Next-run Constraints

## Failure Modes

- Blame instead of learning.
- No expected baseline.
- No change to next run.

## Eval Criteria

- Expected vs actual is explicit.
- Change is actionable.
- Regression or constraint is created.

## Red Test

Would the next run behave differently because of this review?

## Decision Role

- Role: primary_decision
- Can Block Gate: yes
- Can Approve Execution: no
- Must Pair With: five-whys, evidence-mapping

## Source Notes

Source quality: official / professional. Confidence is conservative; this card defines operational use inside this repository and does not claim the method alone validates a business or technical decision.
