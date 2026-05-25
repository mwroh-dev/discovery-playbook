# Cognitive Task Analysis

## Name

Cognitive Task Analysis



## Method / Theory Name

Cognitive Task Analysis

## Source Quality

A

## Local Adaptation

no

## Evidence Level

academic/professional method

## Gate Impact

can_block_gate for expert-work modeling

## Misuse Risk

See Failure Modes and Source Notes. This method must not be used outside its stated source quality and gate impact.

## Eval Implication

Responses using this technique must name the target artifact, quality dimension, ambiguity type, blocker, or smell that the technique is meant to reduce.


## Source Basis

- Crandall, Klein, Hoffman, Working Minds, MIT Press: https://mitpress.mit.edu/9780262532815/working-minds/
- U.S. Federal Railroad Administration CTA overview: https://railroads.dot.gov/human-factors/elearning-attention/cognitive-task-analysis

## Confidence Level

A

## Best Fit Modes

- shaping

## Use When

- Uncover expert cues, judgments, mental models, and decision requirements in complex work.
- Model cognitive work that is not visible in a simple workflow.

## Do Not Use When

- Simple linear tasks with little judgment.
- When no domain expert or incident evidence is available.

## Inputs

- Expert performer
- Task context
- Decision points

## Process Steps

1. Select cognitively demanding task.
2. Elicit task flow and decision points.
3. Probe cues, goals, strategies, and constraints.
4. Model knowledge and decision requirements.
5. Translate findings into tool, training, or automation constraints.

## Sample Questions or Prompts

- What cues told you the situation changed?
- What would a novice miss here?
- What options did you consider and reject?

## Outputs

- Cognitive demand map
- Cue list
- Decision requirements

## Related Artifacts

- Workflow / Trigger / Tool Map
- Input/Output Contract

## Failure Modes

- Reducing expert judgment to checklist steps.
- Interviewing novices as if they expose expert cognition.
- Skipping validation with practitioners.

## Eval Criteria

- Decision points and cues are explicit.
- Tacit knowledge is linked to workflow artifacts.
- Automation limits are identified.

## Red Test

Would the output help design support for expert judgment, or only document visible steps?

## Decision Role

- Role: primary_decision
- Can Block Gate: yes
- Can Approve Execution: no
- Must Pair With: critical-decision-method, semi-structured-interview

## Source Notes

Source quality: academic / professional. Confidence is conservative; this card defines operational use inside this repository and does not claim the method alone validates a business or technical decision.
