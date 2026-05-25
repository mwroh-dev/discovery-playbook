# Execution Readiness Gates

Source basis: OpenAI Codex Prompting Guide, OpenAI Agents SDK guardrails/HITL docs, Claude Code Common Workflows, Anthropic Building Effective Agents.

## Full Implementation Prompt

- Required Artifacts: Problem Frame, Success/Failure Criteria, Task Boundary, Eval Design, Verification Method.
- Required QA Status: ambiguity and verifiability blockers resolved or explicitly accepted.
- Required Evidence: source files, requirements, or user-confirmed assumptions.
- Required Approval Boundary: required if any side effect is possible.
- Forbidden Next Action If Missing: do not produce full implementation prompt.

## Codex Task Spec

- Required Artifacts: Problem Frame, Agent Task Spec, Eval Rubric, Stop Conditions, Verification Method.
- Required QA Status: task boundary and success/failure criteria explicit.
- Required Evidence: referenced files, expected outputs, validation command or review method.
- Required Approval Boundary: required for writes outside allowed scope or external side effects.
- Forbidden Next Action If Missing: do not produce Codex handoff spec.

## Claude Code Task Spec

- Required Artifacts: Problem Frame, Task Boundary, Expected Output, Verification Method, Context Boundary.
- Required QA Status: plan-before-editing gate satisfied.
- Required Evidence: current repo context or user-provided artifact.
- Required Approval Boundary: required for protected or side-effectful actions.
- Forbidden Next Action If Missing: do not produce Claude Code handoff spec.

## Agent Task Spec

- Required Artifacts: Agent Task Spec, Eval Rubric, Evidence Contract, Approval Boundary, Stop Conditions.
- Required QA Status: verifiability and traceability ready.
- Required Evidence: claim-evidence map and validation path.
- Required Approval Boundary: required for any mutating or external action.
- Forbidden Next Action If Missing: do not produce agent task spec without stop condition.

## Multi-Agent Orchestration Plan

- Required Artifacts: Architecture Fit, Workflow / Trigger / Tool Map, Eval Rubric, Context Boundary, Merge/Review Plan.
- Required QA Status: explicit justification for specialization, parallelism, context overflow, or security boundary.
- Required Evidence: task decomposition and acceptance criteria.
- Required Approval Boundary: required for side-effectful worker actions.
- Forbidden Next Action If Missing: do not propose multi-agent orchestration.

## Subagent Delegation

- Required Artifacts: Scoped Task, Expected Output, Allowed Tools, Context Boundary, Integration Owner.
- Required QA Status: delegation does not block on shared unresolved context.
- Required Evidence: why delegation is better than local execution.
- Required Approval Boundary: required when worker can mutate or call external tools.
- Forbidden Next Action If Missing: do not delegate to subagents.

## External Write / Send / Delete / Payment Action

- Required Artifacts: Approval Matrix, Evidence Contract, Rollback Plan, Audit Log.
- Required QA Status: risk and side-effect level classified.
- Required Evidence: user approval and source-of-truth confirmation.
- Required Approval Boundary: mandatory.
- Forbidden Next Action If Missing: block action and request human review.

## Completion Claim

- Required Artifacts: Verification Output or QA Report.
- Required QA Status: relevant tests, validation, lint, reproduction, trace, or review completed.
- Required Evidence: command output, trace, audit, or explicit reviewer decision.
- Required Approval Boundary: required for release or external effects.
- Forbidden Next Action If Missing: do not declare completion.
