# Validation Coverage Audit

Status: strong structural validation, limited semantic cross-layer validation.

## Currently Validated By `npm test`

- source playbook structure: `validate-playbook.mjs`
- module metadata and canonical templates: `validate-source-readiness.mjs`
- mode schema and artifact registry coverage for mode primary artifacts: `validate-modes.mjs`
- router files and core schema: `validate-router.mjs`
- seed schema and seed count coverage: `validate-seeds.mjs`
- core eval JSONL structure and counts: `validate-evals.mjs`
- mode/router readiness: `validate-mode-router-readiness.mjs`
- technique cards and required sections: `validate-technique-layer.mjs`
- technique-to-mode map coverage: `validate-technique-mode-map.mjs`
- technique eval structure: `validate-technique-evals.mjs`
- source grounding docs, source quality labels, and source-grounding evals: `validate-source-grounding.mjs`
- agent runtime grounding docs, runtime evals, seed/router runtime fields: `validate-agent-runtime-grounding.mjs`

## Not Yet Validated

- all artifact references across evals/policies are registered or mapped as fields
- template coverage for runtime artifacts
- gate blocker names are canonical
- router enum values are constrained beyond field presence
- seed runtime hint values are constrained enums
- eval `current_artifacts` and `expected_blockers` reference known artifacts/fields
- source quality vs gate impact consistency across all research ledgers
- no duplicate artifact aliases
- no unsupported "QA Report" or "Verification Output" use

## False Confidence Risks

- Current tests pass if a runtime policy mentions a missing artifact name.
- Current tests pass if eval blockers use non-canonical strings.
- Current tests pass if router fields exist but enum values are undefined.
- (Historical note) This line is from before the QA layer existed. The `qa/` layer and `scripts/validate-qa-layer.mjs` now exist and run in `npm test`.
- Current tests pass if runtime-required records are not templated.

## Recommended New Validators

- `validate-cross-layer-artifacts.mjs`: collect artifact-like references in modes, policies, evals, and check registry/field mapping.
- `validate-gate-consistency.mjs`: ensure runtime gates never allow implementation before Problem Frame, Eval Design, Verification Method, Approval Boundary where required.
- `validate-router-enums.mjs`: enforce enum values for side effects, yes/no booleans, orchestration pattern, gate status, routing confidence.
- `validate-eval-blockers.mjs`: ensure expected blockers reference registered artifacts, approved runtime fields, or canonical QA dimensions.
- `validate-template-coverage.mjs`: ensure every runtime-produced artifact has either a template or explicit field mapping.

