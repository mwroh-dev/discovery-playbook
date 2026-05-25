# Router / QA / Agent Runtime Alignment Audit

Status: mostly aligned. Router schema has enough fields to carry mode, technique, runtime, and transition decisions, but enum values and ownership boundaries need tightening before implementation.

## Supported Decisions

The router schema currently supports:

- mode selection
- secondary mode and next-mode transition
- depth
- response policy
- prerequisite blockers
- selected artifacts
- technique selection
- technique switch conditions
- execution readiness gate
- side-effect level
- human review
- trace requirement
- guardrail requirement
- delegation allowed
- multi-agent allowed
- orchestration pattern candidate
- context isolation requirement
- deterministic enforcement requirement

## Missing Router Fields

No essential field is missing for runtime integration. Optional fields that could improve traceability:

- `qa_status`
- `artifact_readiness`
- `verification_method`
- `approval_boundary_status`

These should be added only if runtime implementation needs them directly.

## Redundant Or Ambiguous Fields

| Field | Risk | Recommendation |
| --- | --- | --- |
| `blocked_by` vs `missing_prerequisites` | Both can contain blockers | Use `missing_prerequisites` for absent artifacts/fields and `blocked_by` for policy/gate reasons. |
| `execution_readiness_gate` vs `next_gate` | Could duplicate | Use `execution_readiness_gate` for runtime action gates; `next_gate` for conversational/mode transition. |
| `requires_guardrail` vs `deterministic_enforcement_needed` | Can overlap | Guardrail is model/workflow check; deterministic enforcement is hook/script/blocking control. |
| `requires_human_review` vs Approval Boundary | Human review is runtime action; Approval Boundary is artifact. |

## Fields Needing Clearer Enum Values

- `routing_confidence`: define `low`, `medium`, `high` or numeric range.
- `depth`: already has `level_0`, `level_1`, `level_2`.
- `side_effect_level`: define `read_only`, `local_write`, `external_write`, `destructive`.
- `delegation_allowed`: yes/no.
- `multi_agent_allowed`: yes/no.
- `requires_human_review`: yes/no.
- `requires_trace`: yes/no.
- `requires_guardrail`: yes/no.
- `context_isolation_required`: yes/no.
- `deterministic_enforcement_needed`: yes/no.
- `orchestration_pattern_candidate`: `none`, `single-agent`, `tool-using-single-agent`, `subagent-delegation`, `orchestrator-worker`, `maker-checker`, `parallel-workers`.

## Should Be Computed By QA

- ambiguity type
- verifiability/testability status
- false clarity smell
- artifact field completeness
- source grounding status
- QA report

Router may carry these as inputs or summaries, but should not be the source of truth.

## Should Be Computed By Agent Runtime Policy

- side-effect classification final decision
- human review requirement
- guardrail requirement
- trace requirement
- deterministic enforcement requirement
- delegation/multi-agent allowance

Router can propose these, but runtime policy should validate them.

