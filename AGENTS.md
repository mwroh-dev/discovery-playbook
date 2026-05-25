# AGENTS.md

## Project Purpose

This repository defines a stage-aware, interview-first Discovery-to-Harness skill.

It converts vague user thinking into:

- problem frames
- evaluation criteria
- evidence requirements
- approval boundaries
- critique reviews
- improvement loops
- context cleanup plans

It is not primarily an implementation orchestrator. Codex, Claude, subagent, or multi-agent execution is downstream handoff readiness only.

## Repository Map

- `playbook/01-*` through `playbook/10-*`: source modules and module-local technique folders (numeric prefixes preserved)
- `reference/`: ARTIFACT_REGISTRY.md, GLOSSARY.md, DEPENDENCY_GRAPH.md, TECHNIQUE_CARD_SCHEMA.md, RED_TEST_REVIEW.md
- `modes/`: conversational thinking protocols
- `router/`: routing schema, conflict rules, depth policy, prerequisite rules, transition rules, and response policy
- `techniques/`: source-grounded process technique cards
- `qa/`: ambiguity, verifiability, convergence, blocker, and false-clarity checks
- `runtime/`: detailed execution protocol and runtime normalization maps
- `agent-runtime/`: downstream handoff readiness policy for coding agents and orchestration
- `templates/`: canonical artifact templates
- `seeds/`: routing, technique, QA, and runtime hints
- `evals/`: JSONL cases for validators and future runtime checks
- `examples/`: source, runtime, handoff-boundary, downstream-policy, and filled-template examples
- `docs/audits/`: cross-layer audit reports
- `research/`: source ledgers, method registry, and source quality rules

## Required Workflow For Agents

1. Read `runtime/SCOPE_BOUNDARY.md`.
2. Read `SKILL.md` before changing final skill behavior.
3. Use `runtime/RUNTIME_PROTOCOL.md` for execution flow.
4. Use `qa/` for ambiguity, verifiability, and convergence checks.
5. Use `runtime/RUNTIME_RECORD_MAP.md` and `runtime/FIELD_DEPENDENCY_MAP.md` for runtime records.
6. Run `npm test` after changes.
7. Do not create final packaging unless explicitly requested.

## Commands

- `npm test`: run all repository validators.

## Do Not

- Do not make this an implementation orchestrator.
- Do not make agent, Codex, Claude, or multi-agent execution the core use case.
- Do not bypass interview-first scope.
- Do not skip QA.
- Do not treat filled templates as proof of clarity.
- Do not treat model confidence as evidence.
- Do not route by keyword alone.
- Do not run all modules by default.
- Do not start at module 01 by default.
- Do not produce full implementation prompts before framing, eval, verification, QA, and handoff gates pass.
- Do not add new modes, techniques, theories, or architecture unless explicitly requested.
- Do not create a monolithic `SKILL.md`.
- Do not package the skill unless explicitly requested.

## Definition Of Done

- Relevant validator added or updated if behavior changes.
- `npm test` passes.
- New concepts are source-grounded or marked as local heuristic.
- Runtime records are registered or mapped.
- QA gates and evals are updated when behavior changes.
- README or audit docs are updated only when useful.
