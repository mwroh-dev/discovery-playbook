# Claude Code Repository Mode Runbook

## Purpose

Use this repository directly with Claude Code as project memory plus interview-first skill source library.

This runbook is for repository mode, not Claude skill bundle installation.

## Entrypoints

- `CLAUDE.md`: Claude Code project memory.
- `AGENTS.md`: cross-agent repository guide.
- `SKILL.md`: compact skill entrypoint and behavior reference.
- `runtime/SCOPE_BOUNDARY.md`: first runtime file to check before modifying runtime examples or agent-runtime policy.
- `runtime/RUNTIME_PROTOCOL.md`: runtime execution flow.
- `qa/`: ambiguity, verifiability, convergence, blocker, and false-clarity checks.
- `modes/`, `router/`, `techniques/`: mode, routing, and process references.

## Operating Flow

1. Read `CLAUDE.md` as project memory.
2. Read `AGENTS.md` for cross-agent repo rules.
3. Read `SKILL.md` before changing skill behavior.
4. Check `runtime/SCOPE_BOUNDARY.md` before touching runtime examples or agent-runtime policy.
5. Use `runtime/`, `qa/`, `modes/`, `router/`, and `techniques/` as source-of-truth resources.
6. Keep `CLAUDE.md` concise. Long procedures belong in `runtime/` or `SKILL.md`, not project memory.
7. Run `npm test` after any change.

## Required Behavior

- Keep the repository interview-first.
- Do not turn `CLAUDE.md` into a giant instruction blob.
- Do not treat this as an implementation orchestrator.
- Treat Claude Code handoff requests as handoff-readiness checks.
- Do not produce Claude execution prompts before framing, eval, verification, QA, and handoff gates pass.
- Do not route by keyword alone.
- Do not run all modules by default.
- Do not start at module 01 by default.

## Manual Smoke Procedure

Before considering Claude Code repo mode ready:

1. Run `npm test`.
2. Review `examples/manual-behavioral-test-prompts.md`.
3. For any behavior change, run at least the prompts related to the changed area manually.
4. Confirm responses produce or update artifacts, run QA, enforce gates, and ask one next-best question when blocked.

## Known Limits

- `CLAUDE.md` is context, not deterministic enforcement.
- `AGENTS.md` remains the cross-agent repo guide.
- `SKILL.md` is the skill entrypoint, but target-specific Claude skill installation is handled separately.
