# Artifact Consistency Audit

> **Status: Superseded — historical snapshot.** From an earlier build phase. The runtime records and QA artifacts it flags as missing (including `QA Report`) have since been mapped via `runtime/RUNTIME_RECORD_MAP.md` and `runtime/FIELD_DEPENDENCY_MAP.md`, and the `qa/` layer exists. `npm test` passes. Kept for build history.

Status: partially ready. Source and mode artifacts are registered, but agent-runtime policies reference several operational records that are not yet canonical artifacts or templates.

## Registered Artifact Coverage

`ARTIFACT_REGISTRY.md` contains 40 registered artifacts covering:

- source module artifacts
- mode-layer artifacts
- approval and context hygiene artifacts
- eval/evidence/failure artifacts

Mode primary artifacts are covered by the registry. Current validation checks this.

## Runtime-Referenced Records Not Registered As Artifacts

| Runtime Reference | Files Affected | Current Status | Recommendation |
| --- | --- | --- | --- |
| Verification Method | `agent-runtime/EXECUTION_READINESS_GATES.md`, evals | Missing from registry/template | Add as required field of Eval Design or register as runtime artifact. |
| Verification Output | `EXECUTION_READINESS_GATES.md`, `TRACE_EVAL_GUARDRAIL_POLICY.md`, evals | Missing from registry/template | Register as runtime artifact before final runtime. |
| QA Report | `EXECUTION_READINESS_GATES.md` | Missing from registry/template | Add only when QA layer is created; do not invent now. |
| Trace Plan | `TRACE_EVAL_GUARDRAIL_POLICY.md`, evals | Missing from registry/template | Register under Evidence Contract or agent-runtime artifact set. |
| Scoped Task | `EXECUTION_READINESS_GATES.md`, evals | Missing from registry/template | Could be required field of Agent Task Spec. |
| Expected Output | `EXECUTION_READINESS_GATES.md`, evals | Missing as standalone artifact | Treat as Agent Task Spec field, not separate artifact. |
| Allowed Tools | `EXECUTION_READINESS_GATES.md`, evals | Missing as standalone artifact | Treat as Agent Task Spec / Approval Matrix field. |
| Context Boundary | `EXECUTION_READINESS_GATES.md`, context policy, evals | Missing from registry/template | Register as runtime artifact or field in Next-run Context Pack. |
| Integration Owner | `EXECUTION_READINESS_GATES.md` | Missing | Treat as Agent Task Spec field. |
| Merge Plan | `ORCHESTRATION_DECISION_POLICY.md` | Missing | Register as runtime artifact or Architecture Fit field. |
| Worker Output Contract | `ORCHESTRATION_DECISION_POLICY.md` | Missing | Register as runtime artifact or Architecture Fit field. |
| Iteration Cap / Fallback | `ORCHESTRATION_DECISION_POLICY.md`, `EXECUTION_READINESS_GATES.md` | Missing | Treat as Stop Conditions fields. |
| Rollback Plan | `TOOL_PERMISSION_AND_HOOK_POLICY.md`, evals | Exists as source technique but not registry artifact | Add artifact or explicit Approval Matrix field. |
| Audit Log | `TOOL_PERMISSION_AND_HOOK_POLICY.md`, evals | Mentioned in registry text but not registered as artifact | Register `Audit Log` or `Audit Log Schema`. |
| Decision timeline | technique evals / CDM registry | Missing | Keep as technique output, not runtime artifact, unless used by gates. |

## Required Fields Consistency

The registry uses artifact-level `Required Fields`, while runtime policies use `Required Artifacts`. This is workable, but runtime integration must distinguish:

- artifact dependency: another artifact must exist
- field dependency: a field inside an artifact must be complete
- evidence dependency: source/trace/approval must exist

## Template Coverage

Canonical templates exist for the 10 source artifacts. Runtime-required artifacts do not yet have templates:

- Verification Output
- QA Report
- Trace Plan
- Context Boundary
- Worker Output Contract
- Merge Plan
- Audit Log

## Recommendation

Before runtime integration, add either:

- a runtime artifact registry section plus templates for runtime-only records, or
- an explicit field mapping that says these are fields of Agent Task Spec, Eval Design, Evidence Contract, Approval Matrix, Stop Conditions, or Architecture Fit.

