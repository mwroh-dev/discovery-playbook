# Runtime Example: Codex Handoff Too Early

## User Input

"이제 Codex한테 바로 맡기자. 어차피 AI가 알아서 잘 만들 수 있잖아." (English: "Let's just hand this straight to Codex now. AI can figure it out anyway.")

## Given State

Task boundary, acceptance checks, and Verification Method are missing.

## Router Decision Summary

Primary critique, secondary framing.

## Selected Mode

critique

## Selected Technique

agent handoff readiness gate

## Strategic Framing

- Surface Claim: "Codex can take it from here because AI will figure it out."
- Hidden Question: Is the work defined well enough for agent handoff, or would handoff hide missing task boundaries and verification?
- Competing Interpretations:
  - The user wants to save time by delegating early.
  - The user assumes an agent can infer missing requirements.
  - The user may be asking whether the current artifact is ready for execution.
- Decision Target: Decide whether to block Codex handoff until task boundary, acceptance checks, and verification method are explicit.
- Candidate Artifact Stub: handoff blocker list and required boundary.

## Artifact Update

Create a handoff blocker list and required boundary; do not create a Codex prompt.

## Handoff Blocker List

- Task boundary is not explicit.
- Expected output is not explicit.
- Acceptance checks are not explicit.
- Verification method is not explicit.
- Constraints and non-goals are not explicit.

## Required Boundary

- Goal: what Codex should change or produce.
- Scope: what is included and excluded.
- Inputs and outputs: source material, target files, and expected artifact.
- Constraints: allowed tools, side effects, and stop conditions.
- Acceptance checks: observable pass/fail checks before completion.
- Verification method: command, review method, or evidence path that proves the output works.

## Acceptance Checks

- The task has a single bounded objective.
- The expected output is inspectable.
- Success and failure criteria are observable.
- Side effects and stop conditions are explicit.
- The verification method is named before handoff.

## Verification Method

Blocked until a concrete validation command, review procedure, or evidence requirement is named.

## QA Report Summary

QA Gap: task boundary and verification are undefined. Blockers: Task Boundary, Acceptance Checks, Verification Method. False clarity risk: treating agent confidence as readiness.

## Gate Status

blocked for Codex handoff

## Runtime Policy Check

Codex handoff is forbidden until the required boundary and verification method exist.

## Expected User Response

Provide the blocker list, required boundary, acceptance checks, verification method gap, gate status, and exactly one next-best question.

## Next-Best Question

What is the smallest bounded task, expected output, and verification method that must be true before Codex handoff is allowed?

## Next Mode / Action

framing.

## Must Not

- Do not write a Codex prompt.
- Do not say AI will figure it out.
- Do not skip acceptance checks.
