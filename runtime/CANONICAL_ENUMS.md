# Canonical Enums

This file centralizes enum values used by router, runtime policy, seeds, and evals.

## routing_confidence

- Allowed values: `low`, `medium`, `high`
- Definition: Confidence in the routing decision.
- Invalid examples: `maybe`, `certain`, `0.8`
- Files that must use this enum: `router/ROUTER_DECISION_SCHEMA.md`, router evals when routing confidence is present.

## depth

- Allowed values: `level_0`, `level_1`, `level_2`
- Definition: Intervention depth from quick scan to full harness.
- Invalid examples: `quick`, `deep`, `full`
- Files that must use this enum: router schema, router evals, seeds.

## gate_status

- Allowed values: `pass`, `warn`, `blocked`, `needs_human_review`, `defer`
- Definition: Outcome of a gate or runtime readiness check.
- Invalid examples: `ok`, `fail`, `pending`
- Files that must use this enum: agent-runtime evals, cross-layer edge cases, future QA checks.

## side_effect_level

- Allowed values: `read_only`, `local_write`, `external_write`, `destructive`
- Definition: Runtime classification of action side effects.
- Invalid examples: `safe`, `dangerous`, `medium`
- Files that must use this enum: router schema, agent-runtime evals, seeds.

## yes_no

- Allowed values: `yes`, `no`
- Definition: Boolean runtime flag encoded as text.
- Invalid examples: `true`, `false`, `maybe`
- Files that must use this enum: router runtime awareness fields.

## orchestration_pattern_candidate

- Allowed values: `none`, `single-agent`, `tool-using-single-agent`, `subagent-delegation`, `orchestrator-worker`, `maker-checker`, `parallel-workers`
- Definition: Candidate execution structure for agent runtime.
- Invalid examples: `group-chat`, `multi-agent`, `swarm`
- Files that must use this enum: router schema, orchestration evals.

## runtime_record_representation

- Allowed values: `canonical_artifact`, `field_of_existing_artifact`, `runtime_only_record`, `future_qa_artifact`
- Definition: How a runtime-required record is represented.
- Invalid examples: `template`, `note`, `unknown`
- Files that must use this enum: `runtime/RUNTIME_RECORD_MAP.md`.

## artifact_reference_type

- Allowed values: `artifact`, `field`, `qa_dimension`, `blocker`, `runtime_record`
- Definition: How an eval or policy reference should be resolved.
- Invalid examples: `thing`, `output`, `misc`
- Files that must use this enum: cross-layer validators and future QA layer.

