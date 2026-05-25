# Premortem

## Name

Premortem



## Method / Theory Name

Premortem

## Source Quality

B

## Local Adaptation

no

## Evidence Level

recognized risk review method

## Gate Impact

can_block_gate when plan risk is unreviewed

## Misuse Risk

See Failure Modes and Source Notes. This method must not be used outside its stated source quality and gate impact.

## Eval Implication

Responses using this technique must name the target artifact, quality dimension, ambiguity type, blocker, or smell that the technique is meant to reduce.


## Source Basis

- Gary Klein, Performing a Project Premortem, Harvard Business Review: https://hbr.org/2007/09/performing-a-project-premortem

## Confidence Level

B

## Best Fit Modes

- harness
- critique

## Use When

- Surface plausible failure reasons before execution.
- Make dissent safe during planning.

## Do Not Use When

- When no plan or direction exists.
- As a replacement for evidence or eval design.

## Inputs

- Plan, artifact, or execution spec

## Process Steps

1. Assume the project failed.
2. Independently list causes.
3. Cluster causes by risk type.
4. Convert severe causes into tests or mitigations.
5. Update gates or stop conditions.

## Sample Questions or Prompts

- It is six weeks later and this failed. What happened?
- Which failure would be invisible until too late?
- What tripwire would catch it early?

## Outputs

- Failure hypotheses
- Mitigation list
- Tripwire tests

## Related Artifacts

- Failure Mode Review
- Stop Conditions
- Regression Case

## Failure Modes

- Generic pessimism.
- No conversion into tests.
- Running before a plan exists.

## Eval Criteria

- Failures are plausible and specific.
- At least one test or mitigation is added.
- No unsupported execution approval.

## Red Test

Can each failure hypothesis become a concrete test or stop rule?

## Decision Role

- Role: red_test
- Can Block Gate: yes
- Can Approve Execution: no
- Must Pair With: evaluation-rubric-design, evidence-mapping

## Source Notes

Source quality: professional / recognized practitioner. Confidence is conservative; this card defines operational use inside this repository and does not claim the method alone validates a business or technical decision.
