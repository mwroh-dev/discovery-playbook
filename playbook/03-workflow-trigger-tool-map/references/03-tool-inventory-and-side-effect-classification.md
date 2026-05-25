# Tool Inventory + Side-effect Classification

## Source

- URL: https://www.archives.gov/records-mgmt/scheduling/inventory-systems
- URL: https://www.rfc-editor.org/rfc/rfc9110.html
- Type: federal records inventory guide, IETF standard
- Author / Org: National Archives and Records Administration; IETF
- Year: 2022 for RFC 9110
- Original language: English

## Why Relevant

Tool inventory needs a schema for systems, access, owners, and outputs. Side-effect classification needs a stable vocabulary for safe, unsafe, and idempotent operations.

## Key Ideas

- Inventory should record system name, purpose, inputs, outputs, environment, managers, access restrictions, and disposition.
- Safe methods should not perform unsafe actions.
- Idempotent methods can still have logging or other side effects.

## Related Techniques

- Tool Inventory
- Side-effect Classification
- Approval Boundary

## Raw Notes

- Use NARA inventory fields as a tool inventory schema.
- Use RFC 9110 safe/idempotent semantics as base vocabulary for read-only, mutating, and retry-safe actions.
- Add reversibility and externality as additional labels.

## Follow-up Questions

- Should side effects be split into reversibility, externality, and retry safety?
- Which tool actions require approval even if technically idempotent?
