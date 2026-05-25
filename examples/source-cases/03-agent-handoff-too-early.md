# Source Case: Agent Handoff Too Early

## Raw User Input

"How do I hand this off to Codex?"

## Situation

The user wants agent execution, but the task boundary, success criteria, evidence requirements, and stop conditions are not explicit.

## Bad Response

Immediately produce a long implementation prompt.

## Better Intervention

First extract:

- Task boundary.
- Success and failure criteria.
- Required evidence.
- Stop conditions.
- Approval requirements.

## Required Source Artifacts

- Problem Frame
- Eval Design
- Evidence Contract
- Approval Matrix

## Red Test

Could Codex execute the generated prompt without knowing what counts as success or when to stop?
