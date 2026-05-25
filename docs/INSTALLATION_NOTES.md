# Installation Notes

This repository is the **source** of the skill. The installable bundle is generated, not committed.

The skill is `discovery-to-harness`. Its `SKILL.md` frontmatter is `name` + `description` only, which is valid for **both** Anthropic Claude Agent Skills and OpenAI Codex Agent Skills (the two formats converge on the same shape).

## 1. Build the bundle

```bash
npm run build:bundle
```

This produces (both git-ignored build artifacts):

- `dist/discovery-to-harness/` — the self-contained skill directory (`SKILL.md` + runtime closure: `runtime/ modes/ router/ qa/ techniques/ templates/ seeds/ evals/ agent-runtime/ playbook/ reference/`)
- `dist/discovery-to-harness.zip` — the same directory nested for claude.ai upload

The build fails if `SKILL.md` frontmatter is invalid or the bundle is not self-contained (any markdown link escaping the bundle).

## 2. Install per platform

### Claude Code
Copy the built directory into a skills location:

```bash
# personal (all projects)
cp -r dist/discovery-to-harness ~/.claude/skills/
# or project-scoped
cp -r dist/discovery-to-harness .claude/skills/
```

Invoke with `/discovery-to-harness`, or let Claude auto-select via the description.
Docs: https://code.claude.com/docs/en/skills

### claude.ai / Claude apps
Upload `dist/discovery-to-harness.zip` in Settings → Capabilities → Skills. The zip must nest the skill directory (`discovery-to-harness/SKILL.md`), which the build already does.
Docs: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview

### Claude API (Agent Skills, beta)
Upload the built directory:

```python
from anthropic import Anthropic
from anthropic.lib import files_from_dir

client = Anthropic()
skill = client.beta.skills.create(
    display_title="Discovery-to-Harness",
    files=files_from_dir("dist/discovery-to-harness"),
)
```

Use the documented beta headers (e.g. `skills-2025-10-02`, `code-execution-2025-08-25`, `files-api-2025-04-14`). Bundle must be under 30 MB.
Docs: https://platform.claude.com/docs/en/build-with-claude/skills-guide

### OpenAI Codex (Agent Skills)
Copy the built directory into a Codex skills location so Codex discovers it:

```bash
# repo-scoped (shareable via version control)
cp -r dist/discovery-to-harness <your-repo>/.agents/skills/
# or user-scoped (all repos)
cp -r dist/discovery-to-harness ~/.agents/skills/
```

Invoke with `/skills` in Codex, or let Codex auto-select via the description. Codex requires the `SKILL.md` frontmatter to be exactly `name` + `description` (already satisfied).
Docs: https://developers.openai.com/codex/skills

## 3. Notes

- `AGENTS.md` and `CLAUDE.md` stay in the repository root for coding-agent operation; they are **not** part of the skill bundle.
- Run `npm test` before building to confirm structural integrity (28 validators).
- `npm test` proves structural readiness only. Behavioral readiness still requires manual/model-run review — see [ARCHITECTURE.md](./ARCHITECTURE.md) (Behavioral Readiness) and the audit rubric.
