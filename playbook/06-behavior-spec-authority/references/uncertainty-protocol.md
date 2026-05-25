# Uncertainty Protocol

## Source

- URL: https://model-spec.openai.com/2025-02-12.html
- URL: https://openai.com/index/why-language-models-hallucinate/
- URL: https://openai.com/index/teaching-models-to-express-their-uncertainty-in-words/
- URL: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.800-2.ipd.pdf
- Type: public spec, research articles, NIST draft
- Author / Org: OpenAI; NIST
- Year: 2022, 2025, 2026 where available
- Original language: English

## Why Relevant

Uncertainty protocol defines what to do when the model does not know enough to act safely.

## Key Ideas

- Express uncertainty when it affects the user.
- Ask for clarification when ambiguity is costly.
- Abstention can be better than confident wrong answers.
- Uncertainty should be quantified or qualified where possible.

## Related Techniques

- Uncertainty Protocol
- Clarifying Question Policy
- Confidence Threshold

## Raw Notes

- Pick one of: ask, state assumptions, gather evidence, escalate, or abstain.
- Protocols should vary by risk tier.

## Follow-up Questions

- Should the protocol prefer abstain, hedge, or ask-first for each risk tier?
- Which uncertainty types block automation?
