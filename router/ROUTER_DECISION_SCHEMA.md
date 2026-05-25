# Router Decision Schema

The router output is a decision record, not a user-facing answer.

```yaml
raw_input:
detected_intent:
primary_mode:
secondary_modes:
depth:
routing_confidence:
missing_prerequisites:
selected_artifacts:
blocked_by:
response_policy:
primary_technique:
supporting_techniques:
technique_reason:
technique_switch_condition:
execution_readiness_gate:
side_effect_level:
requires_human_review:
requires_trace:
requires_guardrail:
delegation_allowed:
multi_agent_allowed:
orchestration_pattern_candidate:
context_isolation_required:
deterministic_enforcement_needed:
expected_qa_artifact:
required_quality_dimensions:
likely_ambiguity_types:
likely_requirement_smells:
qa_blockers_to_check:
min_quality_band_for_transition:
qa_required_before_transition:
next_gate:
next_mode_candidates:
```

## Field Rules

- `primary_mode` must be one of: orientation, exploration, framing, shaping, harness, critique, improvement, context-hygiene.
- `secondary_modes` and `next_mode_candidates` must use known mode ids.
- `depth` must be `level_0`, `level_1`, or `level_2`.
- `missing_prerequisites` should name artifacts or source conditions, not vague concerns.
- `response_policy` must be defined in [response-policy.md](./response-policy.md).
- `primary_technique` must be a file slug under `techniques/`.
- `supporting_techniques` must reference known technique slugs.
- `technique_reason` must explain why this technique fits the current state.
- `technique_switch_condition` must state when to change methods instead of continuing generic questioning.
- `blocked_by` must be explicit when the router refuses to advance to execution.


## Agent Runtime Awareness Fields

- `execution_readiness_gate`: names the runtime gate that must pass before implementation, delegation, tool use, or completion.
- `side_effect_level`: one of `read_only`, `local_write`, `external_write`, `destructive`.
- `requires_human_review`: yes/no; yes for sensitive external or destructive side effects.
- `requires_trace`: yes/no; yes for tools, handoffs, guardrails, multi-agent workflows, or failure analysis.
- `requires_guardrail`: yes/no; yes for protected tool actions or constrained outputs.
- `delegation_allowed`: yes/no; yes only when scoped task, output contract, allowed tools, and context boundary exist.
- `multi_agent_allowed`: yes/no; yes only with explicit orchestration justification.
- `orchestration_pattern_candidate`: single-agent, tool-using-single-agent, subagent-delegation, orchestrator-worker, maker-checker, parallel-workers, or none.
- `context_isolation_required`: yes/no; yes for delegated/noisy work or stale context risk.
- `deterministic_enforcement_needed`: yes/no; yes when hooks/scripts must block or audit protected behavior.


## QA Awareness Fields

- `expected_qa_artifact`: artifact that QA must inspect before transition.
- `required_quality_dimensions`: quality dimensions to score.
- `likely_ambiguity_types`: ambiguity types to inventory.
- `likely_requirement_smells`: smell checks to run.
- `qa_blockers_to_check`: blocker ids or blocker names to evaluate.
- `min_quality_band_for_transition`: minimum 0-5 quality band for target transition.
- `qa_required_before_transition`: yes/no.
