# Canonical Term Aliases

This file normalizes cross-layer vocabulary without rewriting existing source documents.

| Canonical Term | Allowed Alias | Forbidden Conflation | Files Affected | Runtime Note |
| --- | --- | --- | --- | --- |
| Artifact | output, deliverable, result | Do not treat an unrecorded discussion as an artifact. | `README.md`, modes, techniques, evals | Runtime should only gate on reviewable records. |
| Blocker | blocked_by, missing prerequisite, unmet condition | Do not treat every blocker as a stop condition. | router schema, evals, runtime policies | Blocker means missing prerequisite or policy reason. |
| Gate | checkpoint, readiness check | Do not use gate as non-blocking advice. | templates, modes, runtime policies | Gate returns a canonical `gate_status`. |
| Stop Condition | must-stop, pause condition, escalation condition | Do not use stop condition as generic risk note. | Stop Conditions, Approval Matrix, runtime policies | Stop condition pauses, escalates, or reroutes work. |
| QA Report | QA result, readiness report | Do not conflate with verification output or eval result. | runtime policies, audits, QA layer | Runtime-only record produced or updated after artifact-changing mode runs. |
| Eval Result | evaluation result, grader result | Do not conflate with Verification Output. | evals, trace policy | Eval Result is a test-case judgment. |
| Verification Output | validation output, test output, reproduction output | Do not treat model confidence as verification output. | execution readiness, trace policy | Runtime-only record or Evidence Contract field. |
| Approval Boundary | approval gate, permission boundary | Do not conflate with human review event. | Approval Matrix, runtime policies | Artifact defining where human review is required. |
| Human Review | HITL, human approval, review checkpoint | Do not conflate with Approval Boundary artifact. | runtime policies, evals | Runtime action triggered by approval boundary. |
| Context Hygiene | context cleanup, stale rule cleanup | Do not conflate with context isolation for delegation. | context mode, runtime context policy | Mode/process for cleanup. |
| Context Isolation | bounded context, forked context | Do not conflate with global memory cleanup. | runtime context policy, subagent evals | Runtime policy for delegated/noisy work. |
| Memory Policy | persistent instruction policy, CLAUDE.md/AGENTS.md policy | Do not treat memory as deterministic enforcement. | runtime context policy | Durable guidance is context, not a hook. |
| Trace | trace event, workflow trace | Do not conflate with evidence or audit log. | trace policy, Evidence Contract | Execution event record. |
| Evidence | proof, support, source | Do not treat fluency or confidence as evidence. | Evidence Contract, source grounding | Claim support. |
| Audit Log | audit record, approval/action log | Do not conflate with trace of model reasoning. | Approval Matrix, tool policy | Records action, actor, approval, result. |
| Source Quality | source authority, source level | Do not conflate with technique confidence. | research docs, technique cards | A/B/C/D source authority. |
| Confidence Level | technique confidence | Do not conflate with model confidence. | technique cards | Operational confidence in technique card. |
| Evidence Level | source basis explanation | Do not use as source quality enum. | technique cards | Narrative description of support. |
