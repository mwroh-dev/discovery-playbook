# Requirements Elicitation

## Name

Requirements Elicitation



## Method / Theory Name

Requirements Elicitation

## Source Quality

A

## Local Adaptation

no

## Evidence Level

official requirements engineering practice

## Gate Impact

can_block_gate; cannot approve execution alone

## Misuse Risk

See Failure Modes and Source Notes. This method must not be used outside its stated source quality and gate impact.

## Eval Implication

Responses using this technique must name the target artifact, quality dimension, ambiguity type, blocker, or smell that the technique is meant to reduce.


## Source Basis

- IREB CPRE Requirements Elicitation: https://cpre.ireb.org/en/concept/requirements-elicitation
- SWEBOK Software Requirements chapter: https://www.computer.org/education/bodies-of-knowledge/software-engineering

## Confidence Level

A

## Best Fit Modes

- framing
- shaping
- harness

## Use When

- Identify stakeholder needs, system behavior, constraints, conflicts, and validation criteria.
- Convert vague requests into explicit requirements sources and acceptance criteria.

## Do Not Use When

- When the user is only exploring possibilities.
- When no stakeholder or system context exists.

## Inputs

- Raw request
- Stakeholder hypotheses
- Known constraints

## Process Steps

1. Identify requirement sources.
2. Separate stakeholder need from solution proposal.
3. Elicit functional behavior, quality constraints, and conflicts.
4. Record assumptions and open questions.
5. Validate against stakeholder need and gate criteria.

## Sample Questions or Prompts

- Who needs this behavior and who approves it?
- What must the system do, not do, and prove?
- Which requirement source is authoritative?

## Outputs

- Requirement set
- Source list
- Conflict log
- Acceptance criteria

## Related Artifacts

- Problem Frame
- Workflow / Trigger / Tool Map
- Agent Task Spec

## Failure Modes

- Treating preferences as requirements.
- Ignoring conflicts between sources.
- Skipping validation.

## Eval Criteria

- Each requirement has source, rationale, and validation condition.
- Conflicts are explicit.
- No execution prompt before success criteria.

## Red Test

Can a builder tell what behavior is required and how it will be accepted?

## Decision Role

- Role: primary_decision
- Can Block Gate: yes
- Can Approve Execution: no
- Must Pair With: stakeholder-mapping, evaluation-rubric-design

## Source Notes

Source quality: official framework / professional body. Confidence is conservative; this card defines operational use inside this repository and does not claim the method alone validates a business or technical decision.
