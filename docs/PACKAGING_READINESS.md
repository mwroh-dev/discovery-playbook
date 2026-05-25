# Packaging Readiness

## Skill Name

`discovery-to-harness`

## Skill Purpose

This skill routes vague user thinking through interview modes, source-grounded techniques, artifact updates, ambiguity/verifiability QA, gate checks, and next-best questions before any execution handoff.

## Target Usage

Use this skill when a user needs to clarify whether an idea, problem, workflow, critique, improvement loop, or handoff request is ready for the next stage.

Typical outputs include:

- Problem Frame
- Eval Design
- Evidence Contract
- Approval Boundary
- Critique Review
- Failure Log
- Context Cleanup Notes

## Entrypoints

- `SKILL.md`: compact skill runtime entrypoint
- `AGENTS.md`: cross-agent repository operating guide
- `CLAUDE.md`: Claude Code project memory

## Required Runtime Resources

- `runtime/SCOPE_BOUNDARY.md`
- `runtime/RUNTIME_PROTOCOL.md`
- `runtime/SESSION_STATE_SCHEMA.md`
- `runtime/ROUTER_TO_MODE_HANDOFF.md`
- `runtime/MODE_TECHNIQUE_EXECUTION.md`
- `runtime/ARTIFACT_UPDATE_PROTOCOL.md`
- `runtime/GATE_TRANSITION_PROTOCOL.md`
- `runtime/AGENT_RUNTIME_INTEGRATION.md`
- `runtime/RESPONSE_COMPOSITION_RULES.md`
- `modes/`
- `router/`
- `techniques/`
- `templates/`
- `seeds/`
- `evals/`

## Required QA Resources

- `qa/AMBIGUITY_TAXONOMY.md`
- `qa/QUALITY_DIMENSIONS.md`
- `qa/REQUIREMENT_SMELL_CHECKS.md`
- `qa/CONVERGENCE_SCORE.md`
- `qa/QA_REPORT_SCHEMA.md`
- `qa/ARTIFACT_QA_CHECKS.md`
- `qa/QUESTION_SELECTION_POLICY.md`
- `qa/BLOCKER_RULES.md`
- `qa/FALSE_CLARITY_RULES.md`
- `runtime/QA_INTEGRATION_PROTOCOL.md`

## Validation Command

Run:

```bash
npm test
```

## Install / Use Notes

- Keep `SKILL.md` at the skill root.
- Keep supporting folders available with the skill directory.
- Keep `AGENTS.md` and `CLAUDE.md` at the repository root for coding agents.
- Run `npm test` after installation or modification.
- Target-specific packaging must be handled separately according to that platform's current skill format.

Deep examples are required before target-specific installation because smoke tests alone do not prove the skill preserves its original high-level purpose.

Emerging capability / unknown domain examples are part of packaging readiness because smoke tests and project-level examples do not prove the skill can handle high-level future-facing ambiguity.

Examples must stay generalized and must not depend on named-person case studies.

Packaging readiness is structural. Behavioral readiness requires manual/model-run review.

## Known Non-Goals

This skill is not:

- an implementation orchestrator
- a generic prompt library
- a multi-agent execution framework
- a code-generation-first workflow
