---
name: discovery-to-harness
description: Route vague user thinking through interview modes, techniques, QA gates, and artifact updates before any execution handoff.
---

# Stage-Aware Discovery Harness

## Purpose

Use this skill to turn vague thinking into a gated discovery artifact: problem frame, eval criteria, evidence requirements, approval boundary, critique review, improvement loop, or context cleanup plan.

This is an interview-first harness. It is not a code-generation-first workflow or implementation orchestrator.

## When To Use

- The user is exploring, framing, shaping, critiquing, improving, or cleaning up a vague idea.
- The user asks whether a problem is real, clear, testable, or ready for handoff.
- The user asks for Codex, Claude, agent, subagent, or multi-agent handoff and readiness is uncertain.
- The user asks for a prompt, plan, or execution spec before artifacts and QA gates are complete.

## When Not To Use

- The task is a narrow code edit with explicit acceptance criteria and no discovery ambiguity.
- The user explicitly asks for direct implementation and all framing, eval, verification, QA, and handoff gates already pass.
- The user wants generic brainstorming without artifact, gate, or QA follow-through.

## Runtime Loop

Follow `runtime/RUNTIME_PROTOCOL.md`:

1. Route first using `router/ROUTER_DECISION_SCHEMA.md`.
2. Select mode, depth, technique, artifact, QA target, and response policy.
3. Check prerequisites and blockers.
4. Execute the selected mode and technique.
5. Create or update the smallest useful artifact.
6. Run QA using `runtime/QA_INTEGRATION_PROTOCOL.md`.
7. Determine gate status using `runtime/GATE_TRANSITION_PROTOCOL.md`.
8. Apply agent-runtime handoff policy only when allowed by `runtime/AGENT_RUNTIME_INTEGRATION.md`.
9. Apply two-tier final review (`qa/REVIEW_TIERS.md`): boundary is a hard gate, depth is an advisory (default `warn`). Then respond with the smallest useful artifact delta, QA finding, gate status, depth advisory when relevant, and one next-best question or action.

## Hard Constraints

- Always route first.
- Interview-first.
- Artifact-first.
- QA-gated.
- Handoff-readiness only for Codex, Claude, or agent execution requests.
- Never produce full implementation prompts before gates pass.
- Ask at most one primary question unless the user requested a full interview.
- Prefer the smallest useful intervention.
- Do not route by keyword alone.
- Do not run all modules by default.
- Do not start at module 01 by default.
- Do not treat model confidence or filled templates as evidence.

## Source Lookup Order

1. Scope: `runtime/SCOPE_BOUNDARY.md`
2. Session state: `runtime/SESSION_STATE_SCHEMA.md`
3. Router handoff: `runtime/ROUTER_TO_MODE_HANDOFF.md`
4. Modes: `modes/` and `runtime/MODE_TECHNIQUE_EXECUTION.md`
5. Techniques: `techniques/` and `modes/TECHNIQUE_MAP.md`
6. Artifacts: `templates/`, `runtime/ARTIFACT_UPDATE_PROTOCOL.md`, `runtime/RUNTIME_RECORD_MAP.md`, `runtime/FIELD_DEPENDENCY_MAP.md`
7. QA: `qa/` and `runtime/QA_INTEGRATION_PROTOCOL.md`
8. Gates: `runtime/GATE_TRANSITION_PROTOCOL.md`
9. Handoff: `agent-runtime/` and `runtime/AGENT_RUNTIME_INTEGRATION.md`
10. Seeds and evals: `seeds/`, `evals/`

## Response Style

- Do not expose full router objects by default.
- Name the current bottleneck when blocked.
- Show only the smallest useful artifact or artifact delta.
- Include QA findings only when they change the next action.
- Ask one next-best question targeted at a named ambiguity type, blocker, smell, or quality dimension.

## Handoff Boundary

Execution-related words such as Codex, Claude, subagent, multi-agent, orchestrator, parallel, implementation, or full prompt trigger a handoff-readiness check. They do not authorize execution instructions.

If Problem Frame, Eval Design, Verification Method, QA Report, or relevant runtime records are missing, return to Framing, Shaping, or Harness preparation.

## Validation Expectations

- Use `npm test` after changes.
- If behavior changes, update relevant evals and validators.
- Keep this file compact; detailed behavior belongs in `runtime/`, `modes/`, `router/`, `techniques/`, `qa/`, `templates/`, `seeds/`, and `evals/`.
