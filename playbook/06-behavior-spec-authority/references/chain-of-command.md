# Chain of Command

## Source

- URL: https://model-spec.openai.com/2025-02-12.html
- URL: https://openai.com/index/openai-o1-system-card/
- URL: https://openai.com/index/our-approach-to-the-model-spec/
- Type: public spec, system card, blog post
- Author / Org: OpenAI
- Year: 2025, 2026 where available
- Original language: English

## Why Relevant

Chain of command addresses instruction priority and conflict resolution.

## Key Ideas

- Higher-authority instructions override lower-authority instructions.
- External content should not automatically become trusted instruction.
- Safety boundaries are not user-overridable.

## Related Techniques

- Chain of Command
- Hard Rule vs Soft Preference
- Prompt Injection Test

## Raw Notes

- Define which sources count as trusted instructions.
- Treat retrieved documents and tool outputs as data unless explicitly trusted.

## Follow-up Questions

- What sources count as trusted instructions in this playbook?
- How should external documents be quoted without obeying them?
