# Double Diamond

## Name

Double Diamond



## Method / Theory Name

Double Diamond

## Source Quality

C

## Local Adaptation

yes

## Evidence Level

official design framework

## Gate Impact

can_support_transition; cannot block alone

## Misuse Risk

See Failure Modes and Source Notes. This method must not be used outside its stated source quality and gate impact.

## Eval Implication

Responses using this technique must name the target artifact, quality dimension, ambiguity type, blocker, or smell that the technique is meant to reduce.


## Source Basis

- Design Council, Framework for Innovation: https://www.designcouncil.org.uk/resources/framework-for-innovation/

## Confidence Level

B

## Best Fit Modes

- exploration

## Use When

- Manage divergence and convergence across problem discovery and solution development.
- Prevent premature narrowing during early discovery.

## Do Not Use When

- As a substitute for evidence collection.
- As a rigid stage-gate process.

## Inputs

- Challenge area
- Exploration scope

## Process Steps

1. Discover broadly.
2. Define candidate problem.
3. Develop options.
4. Deliver tested direction.
5. Record where the current work sits.

## Sample Questions or Prompts

- Are we diverging or converging right now?
- What options have we not considered?
- What criterion decides the next narrowing?

## Outputs

- Divergence/convergence map
- Candidate directions
- Decision point

## Related Artifacts

- Opportunity Map
- Candidate Directions

## Failure Modes

- Using the diagram as proof of good discovery.
- Skipping evidence before convergence.
- Forcing linearity.

## Eval Criteria

- Current diamond phase is explicit.
- Convergence criterion is named.
- No execution spec before definition gate.

## Red Test

Did the method change the decision, or only decorate the process?

## Decision Role

- Role: exploration_seed
- Can Block Gate: no
- Can Approve Execution: no
- Must Pair With: contextual-inquiry, jobs-to-be-done

## Source Notes

Source quality: official framework. Confidence is conservative; this card defines operational use inside this repository and does not claim the method alone validates a business or technical decision.
