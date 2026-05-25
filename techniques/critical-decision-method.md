# Critical Decision Method

## Name

Critical Decision Method



## Method / Theory Name

Critical Decision Method

## Source Quality

A

## Local Adaptation

no

## Evidence Level

primary cognitive task analysis method

## Gate Impact

can_block_gate for critical decision requirements

## Misuse Risk

See Failure Modes and Source Notes. This method must not be used outside its stated source quality and gate impact.

## Eval Implication

Responses using this technique must name the target artifact, quality dimension, ambiguity type, blocker, or smell that the technique is meant to reduce.


## Source Basis

- Klein, Calderwood, MacGregor, Critical Decision Method PDF listing: https://www.theisrm.org/library/klein-1989-critical-decision-method-for-eliciting-knowledge-pdf/
- Critical Decision Method procedure document: https://files.core.ac.uk/download/pdf/29045468.pdf

## Confidence Level

A

## Best Fit Modes

- shaping
- improvement

## Use When

- Probe expert decisions during non-routine incidents.
- Identify cues, goals, options, and knowledge used under pressure.

## Do Not Use When

- Routine low-stakes workflows.
- Situations with no remembered incident.

## Inputs

- Critical incident
- Expert participant
- Decision timeline

## Process Steps

1. Identify incident.
2. Build timeline.
3. Deepen timeline with probes.
4. Ask what-if and knowledge probes.
5. Extract decision requirements and support needs.

## Sample Questions or Prompts

- When did you first know this was different?
- What information did you wish you had?
- What would have happened if that cue was missing?

## Outputs

- Decision timeline
- Cue/goal/option map
- Decision requirement

## Related Artifacts

- Workflow / Trigger / Tool Map
- Failure Log
- Root Cause

## Failure Modes

- Using it without a critical incident.
- Treating recalled sequence as complete truth.
- Ignoring organizational constraints.

## Eval Criteria

- Timeline includes decision points.
- Cues and options are documented.
- Findings influence workflow or failure artifacts.

## Red Test

Can the output explain how the decision was made, not only what happened?

## Decision Role

- Role: primary_decision
- Can Block Gate: yes
- Can Approve Execution: no
- Must Pair With: cognitive-task-analysis, critical-incident-technique

## Source Notes

Source quality: primary / academic. Confidence is conservative; this card defines operational use inside this repository and does not claim the method alone validates a business or technical decision.
