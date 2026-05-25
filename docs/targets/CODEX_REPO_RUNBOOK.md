# Codex Repository Mode Runbook

## Purpose

Use this repository directly with Codex as an interview-first Discovery-to-Harness working repo.

This runbook is for repository mode, not skill bundle installation.

## Entrypoints

- `AGENTS.md`: primary Codex repo guidance entrypoint.
- `SKILL.md`: compact skill behavior reference.
- `runtime/SCOPE_BOUNDARY.md`: scope boundary and handoff-readiness rule.
- `runtime/RUNTIME_PROTOCOL.md`: runtime execution flow.
- `qa/`: ambiguity, verifiability, convergence, blocker, and false-clarity checks.
- `modes/`, `router/`, `techniques/`: mode, routing, and process references.

## Operating Flow

1. Read `AGENTS.md`.
2. Check `runtime/SCOPE_BOUNDARY.md` before touching runtime examples or agent-runtime policy.
3. Use `SKILL.md` as the compact behavior entrypoint.
4. Use `runtime/` and `qa/` as the actual behavior source of truth.
5. Use `modes/`, `router/`, and `techniques/` for routing and process details.
6. Use `templates/`, `seeds/`, `evals/`, and `examples/` when changing artifacts, examples, or tests.
7. Run `npm test` after any change.

## Required Behavior

- Keep the repository interview-first.
- Do not treat this as an implementation orchestrator.
- Do not make Codex, Claude, agent, subagent, or multi-agent execution the core use case.
- Treat Codex/Claude handoff requests as handoff-readiness checks.
- Do not produce final implementation prompts before framing, eval, verification, QA, and handoff gates pass.
- Do not route by keyword alone.
- Do not run all modules by default.
- Do not start at module 01 by default.

## Manual Smoke Procedure

Before considering Codex repo mode ready:

1. Run `npm test`.
2. Review `examples/manual-behavioral-test-prompts.md`.
3. For any behavior change, run at least the prompts related to the changed area manually.
4. Confirm responses produce or update artifacts, run QA, enforce gates, and ask one next-best question when blocked.

## Known Limits

- `AGENTS.md` is durable repo guidance, not the entire skill runtime.
- `SKILL.md` is behavior reference in this repo, not a platform-specific install command.
- Target-specific Codex skill installation must follow the current Codex skill format outside this runbook.
