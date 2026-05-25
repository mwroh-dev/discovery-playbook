# Problem Framing Module

## Metadata

- Module ID: 01-problem-framing
- Primary Artifact: Problem Frame
- Required Inputs:
  - Raw user request
  - Target user or stakeholder hypothesis
- Optional Inputs:
  - Existing solution idea
  - Observed evidence
  - Prior failure or incident
- Produces:
  - Problem statement
  - Non-goals
  - Failure conditions
  - Trade-off map
- Enables:
  - Reality Map
  - Eval Design
  - Evidence Contract
  - Failure Mode Review
- Do Not Use When:
  - The user is only brainstorming without selecting any candidate direction
  - The task is a narrow implementation fix with explicit acceptance criteria
- Common Misuse:
  - Locking the first proposed solution as the problem
  - Treating reported preference as evidence
- Minimum Viable Output:
  - One-sentence problem
  - One non-goal
  - One observable failure condition
- Strong Completion Signal:
  - A reviewer can distinguish in-scope, out-of-scope, and frame-reopening requests

## Purpose

Turn an initial request into a testable problem frame before any solution, automation, or agent architecture is discussed.

## When To Use

- The request is broad, solution-shaped, or unstable.
- The user is mixing symptoms, causes, and desired implementation.
- Success and failure are not yet distinguishable.

## Interview Flow

1. Capture the user's current request in their own words.
2. Use `5 Whys` to separate the visible symptom from likely causes.
3. Use `Frame Lock` to write the current problem frame.
4. Use `Non-goals` to prevent scope drift.
5. Use `Failure Conditions` to define what would make the project fail.
6. Use `Trade-off Map` to expose priority choices.

## Technique Sequence

- [5 Whys](./5-whys/technique.md)
- [Frame Lock](./frame-lock/technique.md)
- [Non-goals](./non-goals/technique.md)
- [Failure Conditions](./failure-conditions/technique.md)
- [Trade-off Map](./trade-off-map/technique.md)

## Outputs

- `Problem Frame`
- `Non-goals`
- `Failure Conditions`
- `Trade-off Map`

## Gate

Proceed only if the problem can be stated in one sentence, the excluded scope is explicit, and at least one failure condition is observable.

## Stop / Escalate

- Stakeholders cannot agree on the problem.
- The proposed automation does not address the likely cause.
- Failure conditions are too vague to test.

## Cleanup Rule

Keep the locked frame and non-goals active. Move discarded solution ideas to notes so they do not silently steer later modules.
