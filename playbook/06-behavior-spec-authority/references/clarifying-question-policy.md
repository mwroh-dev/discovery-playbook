# Clarifying Question Policy

## Source

- URL: https://model-spec.openai.com/2025-02-12.html
- URL: https://openai.com/index/our-approach-to-the-model-spec/
- URL: https://openai.com/index/why-language-models-hallucinate/
- Type: public spec, blog posts
- Author / Org: OpenAI
- Year: 2025, 2026 where available
- Original language: English

## Why Relevant

Clarifying question policy decides when to ask instead of guessing, and when to proceed with explicit assumptions.

## Key Ideas

- Weigh wrong-assumption cost against the cost of extra input.
- Ask when ambiguity is costly.
- Otherwise take a reasonable path and disclose assumptions.

## Related Techniques

- Clarifying Question Policy
- Uncertainty Protocol
- Bad Surprise Avoidance

## Raw Notes

- Clarification should not be a default stall.
- Questions should be short and decision-relevant.
- High-risk ambiguity always triggers a question or approval.

## Follow-up Questions

- What ambiguity always triggers a question?
- What assumptions are safe enough to proceed with?
