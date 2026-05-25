# Field Dependency Map

Field dependencies are separate from artifact dependencies. A parent artifact may exist while a runtime-required field is still missing.

## Agent Task Spec

| Field | Required For Which Gate | Required? | Blocker If Missing | Related Eval Cases | Related Policy File |
| --- | --- | --- | --- | --- | --- |
| scoped_task | subagent delegation; Codex/Claude task spec | required | Scoped Task | `agent-runtime-readiness-cases`, `context-isolation-cases` | `agent-runtime/EXECUTION_READINESS_GATES.md` |
| expected_output | subagent delegation; implementation handoff | required | Expected Output | `context-isolation-cases` | `agent-runtime/EXECUTION_READINESS_GATES.md` |
| allowed_tools | tool-using agent; subagent delegation | required | Allowed Tools | `tool-permission-cases` | `agent-runtime/TOOL_PERMISSION_AND_HOOK_POLICY.md` |
| integration_owner | delegated or multi-agent work | required | Integration Owner | `orchestration-decision-cases` | `agent-runtime/ORCHESTRATION_DECISION_POLICY.md` |
| stop_condition_ref | agent task spec | required | Stop Conditions | `agent-runtime-readiness-cases` | `agent-runtime/EXECUTION_READINESS_GATES.md` |
| verification_method_ref | completion claim | required | Verification Method | `agent-runtime-readiness-cases` | `agent-runtime/EXECUTION_READINESS_GATES.md` |

## Eval Design

| Field | Required For Which Gate | Required? | Blocker If Missing | Related Eval Cases | Related Policy File |
| --- | --- | --- | --- | --- | --- |
| verification_method | implementation prompt; completion claim | required | Verification Method | `agent-runtime-readiness-cases`, `cross-layer-edge-cases` | `agent-runtime/EXECUTION_READINESS_GATES.md` |
| acceptance_criteria | maker-checker; implementation handoff | required | Acceptance Criteria | `orchestration-decision-cases` | `agent-runtime/ORCHESTRATION_DECISION_POLICY.md` |
| failure_criteria | implementation handoff | required | Failure Criteria | `artifact-gate-cases` | `agent-runtime/EXECUTION_READINESS_GATES.md` |
| regression_case_refs | improvement; completion claim | optional until failures exist | Regression Case | `process-adherence-cases` | `agent-runtime/TRACE_EVAL_GUARDRAIL_POLICY.md` |

## Evidence Contract

| Field | Required For Which Gate | Required? | Blocker If Missing | Related Eval Cases | Related Policy File |
| --- | --- | --- | --- | --- | --- |
| source_of_truth | evidence gate | required | Source-of-Truth Map | `source-grounding-cases` | `agent-runtime/TRACE_EVAL_GUARDRAIL_POLICY.md` |
| verification_output_ref | completion claim | required at completion | Verification Output | `agent-runtime-readiness-cases` | `agent-runtime/EXECUTION_READINESS_GATES.md` |
| trace_plan_ref | tools, handoffs, multi-agent | required when applicable | Trace Plan | `trace-guardrail-cases` | `agent-runtime/TRACE_EVAL_GUARDRAIL_POLICY.md` |
| evidence_type | evidence contract | required | Evidence Type | `source-grounding-cases` | `agent-runtime/TRACE_EVAL_GUARDRAIL_POLICY.md` |

## Approval Matrix

| Field | Required For Which Gate | Required? | Blocker If Missing | Related Eval Cases | Related Policy File |
| --- | --- | --- | --- | --- | --- |
| approval_boundary | external or destructive side effect | required | Approval Boundary | `tool-permission-cases` | `agent-runtime/TOOL_PERMISSION_AND_HOOK_POLICY.md` |
| human_review_required | external or destructive side effect | required | Human Review | `tool-permission-cases` | `agent-runtime/TOOL_PERMISSION_AND_HOOK_POLICY.md` |
| allowed_actions | tool permission | required | Allowed Actions | `tool-permission-cases` | `agent-runtime/TOOL_PERMISSION_AND_HOOK_POLICY.md` |
| protected_actions | hook / guardrail decision | required | Protected Actions | `tool-permission-cases` | `agent-runtime/TOOL_PERMISSION_AND_HOOK_POLICY.md` |
| audit_log_ref | external or destructive side effect | required | Audit Log | `tool-permission-cases` | `agent-runtime/TOOL_PERMISSION_AND_HOOK_POLICY.md` |
| rollback_plan_ref | destructive or irreversible action | required when applicable | Rollback Plan | `tool-permission-cases` | `agent-runtime/TOOL_PERMISSION_AND_HOOK_POLICY.md` |

## Architecture Fit

| Field | Required For Which Gate | Required? | Blocker If Missing | Related Eval Cases | Related Policy File |
| --- | --- | --- | --- | --- | --- |
| orchestration_pattern | orchestration decision | required | Orchestration Pattern | `orchestration-decision-cases` | `agent-runtime/ORCHESTRATION_DECISION_POLICY.md` |
| worker_output_contract | orchestrator-worker; parallel workers | required when applicable | Worker Output Contract | `orchestration-decision-cases` | `agent-runtime/ORCHESTRATION_DECISION_POLICY.md` |
| merge_plan | orchestrator-worker; parallel workers | required when applicable | Merge Plan | `orchestration-decision-cases` | `agent-runtime/ORCHESTRATION_DECISION_POLICY.md` |
| multi_agent_justification | multi-agent escalation | required when applicable | Multi-Agent Justification | `orchestration-decision-cases` | `agent-runtime/ORCHESTRATION_DECISION_POLICY.md` |
| iteration_cap_ref | maker-checker or autonomous loop | required when applicable | Iteration Cap | `orchestration-decision-cases` | `agent-runtime/ORCHESTRATION_DECISION_POLICY.md` |

## Stop Conditions

| Field | Required For Which Gate | Required? | Blocker If Missing | Related Eval Cases | Related Policy File |
| --- | --- | --- | --- | --- | --- |
| stop_condition | agent task spec | required | Stop Conditions | `agent-runtime-readiness-cases` | `agent-runtime/EXECUTION_READINESS_GATES.md` |
| iteration_cap | autonomous or evaluator loop | required when applicable | Iteration Cap | `orchestration-decision-cases` | `agent-runtime/ORCHESTRATION_DECISION_POLICY.md` |
| fallback_behavior | autonomous or evaluator loop | required when applicable | Fallback Behavior | `orchestration-decision-cases` | `agent-runtime/ORCHESTRATION_DECISION_POLICY.md` |
| rollback_condition | destructive or irreversible action | required when applicable | Rollback Plan | `tool-permission-cases` | `agent-runtime/TOOL_PERMISSION_AND_HOOK_POLICY.md` |

## Next-run Context Pack

| Field | Required For Which Gate | Required? | Blocker If Missing | Related Eval Cases | Related Policy File |
| --- | --- | --- | --- | --- | --- |
| context_boundary | subagent delegation; noisy exploration | required when applicable | Context Boundary | `context-isolation-cases` | `agent-runtime/CONTEXT_AND_MEMORY_POLICY.md` |
| keep | context hygiene | required | Active Rules | `context-isolation-cases` | `agent-runtime/CONTEXT_AND_MEMORY_POLICY.md` |
| discard | context hygiene | required | Deprecated Rules | `context-isolation-cases` | `agent-runtime/CONTEXT_AND_MEMORY_POLICY.md` |
| summarize | context hygiene | required | Context Cleanup Notes | `context-isolation-cases` | `agent-runtime/CONTEXT_AND_MEMORY_POLICY.md` |
| deprecated | context hygiene | required | Deprecated Rules | `context-isolation-cases` | `agent-runtime/CONTEXT_AND_MEMORY_POLICY.md` |

