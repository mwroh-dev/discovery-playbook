# Progressive Disclosure + Skill Routing

## Source

- URL: https://learn.microsoft.com/en-us/agent-framework/journey/adding-skills
- URL: https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/implement-tool-use
- URL: https://platform.openai.com/docs/guides/tools/tool-choice
- Type: product documentation, API documentation
- Author / Org: Microsoft; Anthropic; OpenAI
- Year: Not stated
- Original language: English

## Why Relevant

These sources show that tool and skill descriptions act as routing metadata, and that full instructions should be loaded only when relevant.

## Key Ideas

- Keep front-door descriptions short and precise.
- Load detailed instructions on demand.
- Tool descriptions should state what the tool does, when to use it, and how it behaves.
- Tool choice can be guided or forced.

## Related Techniques

- Progressive Disclosure
- Skill Description as Router
- Context Budget

## Raw Notes

- A skill description is not just documentation; it is a routing control.
- Over-broad descriptions cause false triggers.
- Under-specified descriptions cause missed triggers.

## Follow-up Questions

- What minimum description is enough for routing?
- Where should the harness override model choice?
