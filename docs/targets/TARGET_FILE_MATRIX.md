# Target File Matrix

Use this matrix to keep interview-first target profiles consistent across repository mode and skill bundle mode. Run `npm test` after profile changes.

| File / Directory | Codex repo mode | Claude Code repo mode | OpenAI skill bundle | Claude skill bundle | Required / Optional | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `AGENTS.md` | yes | reference | optional | optional | required for repo modes | Cross-agent repo operating guide, not skill runtime. |
| `CLAUDE.md` | optional | yes | optional | optional | required for Claude Code repo mode | Claude Code project memory, not deterministic enforcement. |
| `SKILL.md` | yes | yes | yes | yes | required | Compact skill entrypoint. |
| `runtime/` | yes | yes | yes | yes | required | Detailed operational protocol. |
| `modes/` | yes | yes | yes | yes | required | Thinking-state protocols. |
| `router/` | yes | yes | yes | yes | required | Router schema and policies. |
| `techniques/` | yes | yes | yes | yes | required | Process technique cards. |
| `qa/` | yes | yes | yes | yes | required | Ambiguity/verifiability/convergence QA. |
| `agent-runtime/` | yes | yes | yes | yes | required | Downstream handoff readiness policy. |
| `templates/` | yes | yes | yes | yes | required | Artifact templates. |
| `seeds/` | yes | yes | yes | yes | required | Routing and technique hints. |
| `evals/` | yes | yes | yes | yes | required for validation | Runtime/eval cases; may be development-only if target cannot use them. |
| `examples/` | yes | yes | yes | yes | required for smoke tests | Source, runtime, handoff, and packaging smoke examples. |
| `docs/` | yes | yes | partial | partial | required for packaging docs | Include at least `docs/USAGE.md` and packaging readiness docs in bundles. |
| `research/` | yes | yes | optional | optional | optional for deployed bundle | Source grounding and method registry; useful for maintenance. |
| `scripts/` | yes | yes | optional | optional | required for repository validation | Useful if target supports Node validation. |
| `package.json` | yes | yes | optional | optional | required for repository validation | Provides `npm test`. |
