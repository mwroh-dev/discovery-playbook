# Red Team Review

## Name

Red Team Review



## Method / Theory Name

Red Team Review

## Source Quality

A

## Local Adaptation

no

## Evidence Level

official/professional risk review method

## Gate Impact

can_block_gate when target exists

## Misuse Risk

See Failure Modes and Source Notes. This method must not be used outside its stated source quality and gate impact.

## Eval Implication

Responses using this technique must name the target artifact, quality dimension, ambiguity type, blocker, or smell that the technique is meant to reduce.


## Source Basis

- NIST AI Risk Management Framework: https://www.nist.gov/itl/ai-risk-management-framework
- NIST AI RMF Generative AI Profile PDF: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
- NIST CSRC red teaming glossary: https://csrc.nist.gov/glossary/term/red_teaming

## Confidence Level

A

## Best Fit Modes

- critique

## Use When

- Stress-test a claim, artifact, system, or execution plan against adversarial or failure-oriented perspectives.
- Find abuse, injection, misuse, and spec-gaming risks.

## Do Not Use When

- When there is no claim, artifact, or target to review.
- As generic negative feedback.

## Inputs

- Target artifact or system
- Threat model or failure concern
- Success/eval criteria

## Process Steps

1. Define target and scope.
2. Identify threat or failure classes.
3. Generate adversarial cases.
4. Record findings with severity and evidence.
5. Convert findings into mitigations or eval cases.

## Sample Questions or Prompts

- What would an adversary or misaligned proxy exploit?
- What instruction or input would break this?
- What finding becomes a regression case?

## Outputs

- Red-team findings
- Adversarial cases
- Mitigation list

## Related Artifacts

- Failure Mode Review
- Validation Tests
- Regression Case

## Failure Modes

- No target artifact.
- Theatrical criticism without evidence.
- No regression cases.

## Eval Criteria

- Findings are target-specific.
- Severity and evidence are recorded.
- At least one finding becomes an eval or stop rule.

## Red Test

Can each finding be reproduced or tested?

## Decision Role

- Role: red_test
- Can Block Gate: yes
- Can Approve Execution: no
- Must Pair With: premortem, evidence-mapping

## Source Notes

Source quality: official framework / professional. Confidence is conservative; this card defines operational use inside this repository and does not claim the method alone validates a business or technical decision.
