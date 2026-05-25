# Active/Completed Split + Stale Rule Cleanup

## Source

- URL: https://docs.cline.bot/getting-started/understanding-context-management
- URL: https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/reduce-prompt-leak
- URL: https://docs.gitlab.com/development/documentation/testing/
- Type: product documentation, guardrail documentation, documentation testing guide
- Author / Org: Cline; Anthropic; GitLab
- Year: Not stated
- Original language: English

## Why Relevant

These sources support separating live working context from completed outputs and regularly auditing stale prompt or documentation content.

## Key Ideas

- Completed outputs can be dropped before active work.
- Prompt content should be audited and minimized.
- Documentation quality needs automated checks and review flow.

## Related Techniques

- Active/Completed Split
- Stale Rule Cleanup
- Cleanup Cadence

## Raw Notes

- Old outputs can become false live instructions.
- Stale rules increase prompt leak and conflict risk.
- Maintenance should be automated where possible.

## Follow-up Questions

- Which outputs are safe to discard after the task advances?
- Which rules are revalidated automatically?
