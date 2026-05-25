# Scope Boundary

This repository is an interview and discovery harness. Agent runtime policy is downstream handoff readiness, not the core product.

## Core Scope

- infer the user's current thinking state
- run an interview or discovery mode
- select an appropriate interview or reasoning technique
- produce or update an artifact
- run QA for ambiguity, verifiability, false clarity, and blockers
- select the next-best question
- decide whether the user is ready for shaping, harness preparation, or handoff

## Downstream / Secondary Scope

- Codex / Claude task handoff readiness
- agent task spec readiness
- subagent delegation readiness
- multi-agent orchestration eligibility
- tool permission and side-effect policy
- trace, guardrail, and human review readiness

## Out Of Scope For Core Runtime

- actually implementing code
- directly orchestrating multi-agent execution
- choosing parallel workers as the main user-facing goal
- treating coding-agent architecture as the default path
- turning every interview into an implementation plan

## Rule

Agent runtime policies are consulted only when the selected mode is `harness` or when the user explicitly asks about execution handoff.

Even then, if Problem Frame, Eval Design, Verification Method, or QA Report is missing, the runtime must return to interview or shaping work rather than produce execution instructions.
