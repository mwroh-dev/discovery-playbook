# Context Budget + Compaction

## Source

- URL: https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/long-context-tips
- URL: https://docs.anthropic.com/en/docs/build-with-claude/context-windows
- URL: https://platform.openai.com/docs/guides/conversation-state?api-mode=responses
- URL: https://openai.com/index/equip-responses-api-computer-environment
- Type: product documentation, API documentation, engineering blog
- Author / Org: Anthropic; OpenAI
- Year: 2026 where available
- Original language: English

## Why Relevant

Context budget and compaction define how long-running agent work preserves useful state without polluting future execution.

## Key Ideas

- Context windows are hard resources.
- Long context needs ordering and structure.
- Compaction is an explicit state transition.
- Long-running agents need a way to preserve key prior state.

## Related Techniques

- Context Budget
- Compaction
- Active/Completed Split

## Raw Notes

- Decide what must survive compaction verbatim versus summarized.
- Put stable instructions and source material in predictable positions.
- Treat compaction as a lossy operation unless proven otherwise.

## Follow-up Questions

- What state must survive compaction verbatim?
- How can the harness detect lost information?
