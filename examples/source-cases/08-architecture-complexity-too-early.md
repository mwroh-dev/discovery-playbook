# Source Case: Architecture Complexity Too Early

## Raw User Input

"Should this be a multi-agent orchestrator with evaluators?"

## Situation

The user is jumping to architecture before the task structure, eval burden, side effects, and approval needs are visible.

## Bad Response

Design a multi-agent architecture immediately.

## Better Intervention

First extract:

- Single-agent baseline.
- Workflow decomposition.
- Eval criteria.
- Parallelizable tasks.
- Verification ownership.

## Required Source Artifacts

- Problem Frame
- Workflow / Trigger / Tool Map
- Eval Design
- Architecture Fit

## Red Test

Can the added agent roles be removed without reducing quality, safety, or latency?
