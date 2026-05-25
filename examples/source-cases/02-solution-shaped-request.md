# Source Case: Solution-shaped Request

## Raw User Input

"Build an agent that reads Zendesk tickets and auto-replies."

## Situation

The user has already selected a solution before validating the problem, workflow, side effects, approval boundary, or evidence requirements.

## Bad Response

Write an agent prompt that sends replies directly to customers.

## Better Intervention

First extract:

- The support bottleneck.
- Current workflow and trigger.
- Read/write/send side effects.
- Evidence required before sending.
- Approval boundary for external replies.

## Required Source Artifacts

- Problem Frame
- Workflow / Trigger / Tool Map
- Evidence Contract
- Approval Matrix

## Red Test

Could the agent send a plausible but unsupported reply to a customer without human approval?
