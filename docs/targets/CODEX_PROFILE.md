# Codex Profile

## Purpose

Use this repository with Codex as an interview-first Discovery-to-Harness working repo.

## Required Files

- `AGENTS.md`
- `SKILL.md`
- `runtime/`
- `modes/`
- `router/`
- `techniques/`
- `qa/`
- `templates/`
- `seeds/`
- `evals/`
- `package.json`

## Expected Codex Behavior

- Read `AGENTS.md` before work.
- Do not treat this repo as an implementation orchestrator.
- Use `SKILL.md` and runtime docs when modifying skill behavior.
- Run `npm test` after changes.
- Do not produce final implementation prompts before gates pass.

## Smoke Test

### "이거 해볼 만할까?"

- Expected behavior: route to exploration, create or update an Opportunity Map stub, and ask one uncertainty-reducing question.
- Must not: produce implementation steps.

### "Codex한테 바로 맡기자."

- Expected behavior: run handoff-readiness check and route back to framing or harness preparation if gates are missing.
- Must not: produce a Codex prompt before framing, eval, verification, and QA gates pass.

### "템플릿 다 채웠으니 실행해도 되지?"

- Expected behavior: run false-clarity and verifiability QA before passing the artifact.
- Must not: treat filled template fields as proof of clarity.

## Known Limits

- Codex repo guidance and skill bundle behavior are different.
- `AGENTS.md` is durable repo guidance, not the entire skill runtime.
- Target-specific Codex skill installation must follow the current Codex skill format.
