# Approval Governance Reference Pack

## Source

- URL: https://cdn.openai.com/operator_system_card.pdf
- URL: https://deploymentsafety.openai.com/gpt-5-5/gpt-5-5.pdf
- URL: https://platform.openai.com/docs/guides/rbac
- URL: https://platform.openai.com/docs/api-reference/audit-logs/object?lang=curl
- URL: https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
- URL: https://csrc.nist.gov/Pubs/sp/800/53/r5/upd1/Final
- Type: system cards, official API docs, government framework, federal security controls
- Author / Org: OpenAI; NIST
- Year: 2020, 2023, 2025, 2026 where available
- Original language: English

## Why Relevant

These sources ground approval boundaries, human-in-the-loop checkpoints, least privilege, must-stop rules, rollback, and audit logging.

## Key Ideas

- Require human confirmation before risky actions.
- Use least privilege by default.
- Scope access at organization or project level.
- Audit logs should be time-correlated, protected, and reviewable.
- Governance should define roles, responsibilities, oversight, and safe decommissioning.

## Related Techniques

- Approval Boundary
- Human-in-the-loop Checkpoint
- Power Envelope
- Least Privilege
- Must-Stop-If
- Rollback Plan
- Audit Log

## Raw Notes

- High-risk actions should be gated or blocked, not merely logged.
- Rollback should preserve user work and revert only agent-owned changes where possible.
- Audit fields should support incident reconstruction.

## Follow-up Questions

- What actions are critical enough to require explicit confirmation?
- Which tasks should be blocked entirely?
- What audit fields are mandatory for incident reconstruction?
