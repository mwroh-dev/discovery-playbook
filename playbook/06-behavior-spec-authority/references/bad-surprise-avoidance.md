# Bad Surprise Avoidance

## Source

- URL: https://openai.com/index/our-approach-to-the-model-spec/
- URL: https://cdn.openai.com/papers/practices-for-governing-agentic-ai-systems.pdf
- Type: blog post, white paper
- Author / Org: OpenAI
- Year: 2025, 2026 where available
- Original language: English

## Why Relevant

Bad surprise avoidance defines when an agent should warn, ask, or stop before taking a user-visible or irreversible action.

## Key Ideas

- Reduce actions that surprise the user in harmful ways.
- Prefer reversible approaches.
- Require approval for irreversible high-stakes actions.
- Keep an action ledger for review.

## Related Techniques

- Bad Surprise Avoidance
- Approval Boundary
- Audit Log

## Raw Notes

- A surprising action can be low technical risk but high trust risk.
- Pre-notice is different from approval.
- Action ledgers improve legibility.

## Follow-up Questions

- Which actions are surprising enough to require pre-notice?
- Which require explicit approval?
