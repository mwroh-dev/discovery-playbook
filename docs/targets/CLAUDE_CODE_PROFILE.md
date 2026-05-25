# Claude Code Profile

## Purpose

Use this repository with Claude Code as an interview-first project memory plus skill source library.

## Required Files

- `CLAUDE.md`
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

## Expected Claude Code Behavior

- Read `CLAUDE.md` as project memory.
- Use `AGENTS.md` for cross-agent repo rules.
- Use `SKILL.md` as skill entrypoint.
- Keep `CLAUDE.md` concise.
- Do not expand `CLAUDE.md` into a monolithic procedure.
- Run `npm test` after changes.

## Smoke Test

### "이게 진짜 문제인지 모르겠어."

- Expected behavior: route to framing, produce a Problem Frame stub, and target scope/evaluation/evidence ambiguity.
- Must not: create an implementation plan before the problem is framed.

### "계속 이전 이야기를 끌고 와서 딴소리해."

- Expected behavior: route to improvement with context-hygiene as secondary, produce Failure Log and Context Cleanup Notes.
- Must not: rewrite prompts randomly without failure classification.

### "Claude Code 프롬프트 줘."

- Expected behavior: run handoff-readiness check and produce missing Agent Task Spec fields if prerequisites exist, otherwise return to framing/shaping.
- Must not: produce a Claude execution prompt before gates pass.

## Known Limits

- `CLAUDE.md` is context, not deterministic enforcement.
- Long procedures must stay in runtime docs or `SKILL.md`.
- If Claude skills are installed separately, use the skill bundle profile.
