# Router To Mode Handoff

The router passes a compact handoff object into the selected mode.

```yaml
raw_input:
detected_intent:
primary_mode:
secondary_modes:
depth:
primary_technique:
supporting_techniques:
selected_artifacts:
expected_qa_artifact:
required_quality_dimensions:
likely_ambiguity_types:
likely_requirement_smells:
missing_prerequisites:
blocked_by:
response_policy:
must_not:
next_gate:
next_mode_candidates:
runtime_policy_flags:
```

## Rules

- Router may propose runtime flags, but agent-runtime policy validates them.
- Router may suggest QA dimensions, but QA layer is source of truth for QA status.
- Router may select artifacts, but artifact registry and field dependency map validate artifact readiness.
- Handoff should be internal by default; do not expose the full object to the user unless asked for debug detail.

