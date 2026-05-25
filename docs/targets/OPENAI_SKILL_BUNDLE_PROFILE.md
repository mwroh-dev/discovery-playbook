# OpenAI / Agent Skills Bundle Profile

## Purpose

Prepare this repository as an interview-first OpenAI / Agent Skills-compatible skill bundle.

## Required Bundle Root

- `SKILL.md` must be at the bundle root.

## Required Supporting Resources

- `runtime/`
- `modes/`
- `router/`
- `techniques/`
- `qa/`
- `templates/`
- `seeds/`
- `evals/`
- `examples/`
- `docs/USAGE.md`
- `docs/PACKAGING_READINESS.md`

## Exclude / Optional

- `AGENTS.md` may be kept in repo but is not the core skill entrypoint.
- `CLAUDE.md` may be kept in repo but is not the core skill entrypoint.
- Node validation scripts are useful for development but may not be needed in a deployed bundle unless the target supports them.

## Bundle Rule

Do not create a monolithic `SKILL.md`.

Keep progressive disclosure:

- `SKILL.md` is compact.
- Detailed behavior lives in supporting files.

## Validation

Run `npm test` before creating or copying the bundle.

## Known Limits

Do not invent platform-specific upload or install commands.

Final installation must follow the current OpenAI / Agent Skills target format.
