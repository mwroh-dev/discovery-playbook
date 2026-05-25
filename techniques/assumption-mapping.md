# Assumption Mapping

## Name

Assumption Mapping



## Method / Theory Name

Assumption Mapping

## Source Quality

C

## Local Adaptation

yes

## Evidence Level

professional heuristic

## Gate Impact

can_warn_only; pair with evidence for gates

## Misuse Risk

See Failure Modes and Source Notes. This method must not be used outside its stated source quality and gate impact.

## Eval Implication

Responses using this technique must name the target artifact, quality dimension, ambiguity type, blocker, or smell that the technique is meant to reduce.


## Source Basis

- Google Design Sprint Kit, Assumptions Mapping: https://designsprintkit.withgoogle.com/methodology/phase2-define/assumptions-mapping
- Uncertainty Project, Assumptions Mapping: https://www.theuncertaintyproject.org/tools/assumptions-mapping

## Confidence Level

B

## Best Fit Modes

- framing
- critique

## Use When

- Prioritize assumptions by importance and evidence.
- Decide what must be tested before committing.

## Do Not Use When

- As a replacement for field research.
- When assumptions are not connected to a decision.

## Inputs

- Claims, plan, or candidate direction

## Process Steps

1. List assumptions.
2. Rate importance to decision.
3. Rate current evidence.
4. Identify high-importance low-evidence assumptions.
5. Convert priority assumptions into tests.

## Sample Questions or Prompts

- What must be true for this to work?
- Which assumption is most dangerous if false?
- What is the cheapest credible test?

## Outputs

- Assumption map
- Priority test list

## Related Artifacts

- Assumption Ledger
- Validation Tests

## Failure Modes

- Mapping obvious assumptions only.
- No evidence scale.
- No follow-up test.

## Eval Criteria

- High-risk assumptions are visible.
- Each priority assumption has evidence need.
- Gate blockers are explicit.

## Red Test

Can the map tell what not to build yet?

## Decision Role

- Role: primary_decision
- Can Block Gate: yes
- Can Approve Execution: no
- Must Pair With: evidence-mapping, evaluation-rubric-design

## Source Notes

Source quality: professional / practitioner. Confidence is conservative; this card defines operational use inside this repository and does not claim the method alone validates a business or technical decision.
