# Session State Schema

Session state records the active working state. It prevents repeated work, stale context, premature execution, and accidental transition.

```yaml
current_mode:
secondary_modes:
depth:
active_artifact:
completed_artifacts:
active_qa_report:
quality_band:
unresolved_ambiguities:
requirement_smells:
blockers:
missing_prerequisites:
open_assumptions:
active_decisions:
forbidden_next_actions:
allowed_next_modes:
next_gate:
next_mode_candidates:
runtime_policy_flags:
  side_effect_level:
  requires_human_review:
  requires_trace:
  requires_guardrail:
  context_isolation_required:
  deterministic_enforcement_needed:
  delegation_allowed:
  multi_agent_allowed:
context_status:
  keep:
  discard:
  summarize:
  deprecated:
```

## Runtime Use

- Avoid repeating completed work: check `completed_artifacts` before asking for the same artifact again.
- Detect missing prerequisites: compare `active_artifact`, `missing_prerequisites`, and `FIELD_DEPENDENCY_MAP`.
- Avoid stale context: use `context_status` and route to context-hygiene when old rules conflict.
- Distinguish active vs completed artifacts: only `active_artifact`, `active_qa_report`, and `active_decisions` steer the next action by default.
- Decide whether to continue, block, ask, or transition: combine `blockers`, `quality_band`, `next_gate`, and `runtime_policy_flags`.

