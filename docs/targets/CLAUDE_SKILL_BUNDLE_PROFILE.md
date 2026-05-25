# Claude Agent Skills Bundle Profile

## Purpose

Prepare this repository as an interview-first Claude Agent Skill-compatible bundle.

## Required Bundle Root

- `SKILL.md` must be at the skill root with name and description frontmatter.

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

## Claude-Specific Notes

- `SKILL.md` should stay concise and discoverable.
- Supporting files should be loaded on demand.
- Do not duplicate runtime content into `SKILL.md`.
- Claude Code `CLAUDE.md` is separate from Claude Skill `SKILL.md`.

## Validation

Run `npm test` before packaging.

## Known Limits

Do not invent upload or install commands.

Target-specific installation must follow the current Claude Skill platform format.
