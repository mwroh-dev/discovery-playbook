# Claude Code Project Memory

This repository is an interview-first Discovery-to-Harness skill.

Claude must treat this repo as:

- a stage-aware discovery harness
- an ambiguity/verifiability QA system
- a skill runtime source library

Claude must not treat this repo as:

- an implementation orchestrator
- a generic prompt library
- a multi-agent execution framework
- a code-generation-first project

Core rules:

- Read `AGENTS.md` first for cross-agent repo rules.
- Read `SKILL.md` for the skill entrypoint.
- Read `runtime/SCOPE_BOUNDARY.md` before modifying runtime examples or agent-runtime policy.
- Use `runtime/RUNTIME_PROTOCOL.md` for runtime behavior.
- Use `qa/` files for QA decisions.
- Keep edits small and validator-backed.
- Run `npm test` after changes.
- If asked to add behavior, add evals and validators with it.
- Do not create final packaging unless explicitly requested.

Do not expand `CLAUDE.md` into a large instruction blob. Long procedures belong in runtime docs or skill files, not in Claude project memory.

<!-- If Claude Code imports are supported in the environment, consider referencing @AGENTS.md, but do not rely on imports for correctness. -->
