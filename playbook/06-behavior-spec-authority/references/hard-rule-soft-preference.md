# Hard Rule vs Soft Preference

## Source

- URL: https://openai.com/index/our-approach-to-the-model-spec/
- URL: https://model-spec.openai.com/2025-02-12.html
- Type: blog post, public model behavior spec
- Author / Org: OpenAI
- Year: 2025, 2026 where available
- Original language: English

## Why Relevant

This separation prevents preferences from being treated as hard constraints and hard constraints from being casually overridden.

## Key Ideas

- Hard rules are non-overridable.
- Defaults are steerable starting points.
- Preferences can be changed within safety and authority boundaries.

## Related Techniques

- Hard Rule vs Soft Preference
- Chain of Command
- Behavior Spec

## Raw Notes

- Label each rule as hard, default, or preference.
- In regulated or high-risk domains, some preferences may become hard rules.

## Follow-up Questions

- Which preferences become hard in specific domains?
- Who can change soft preferences?
