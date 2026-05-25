# Edge Cases + Adversarial Cases

## Source

- URL: https://istqb.org/wp-content/uploads/2025/10/Boundary-Value-Analysis-white-paper.pdf
- URL: https://www.nist.gov/ai-test-evaluation-validation-and-verification-tevv
- URL: https://openai.com/index/prompt-injections
- URL: https://developers.openai.com/api/docs/guides/evaluation-best-practices
- Type: testing white paper, NIST program page, AI safety article, official docs
- Author / Org: ISTQB / German Testing Board; NIST; OpenAI
- Year: 2025 where available
- Original language: English

## Why Relevant

Boundary-value analysis covers edge behavior, and AI safety sources frame adversarial testing as a first-class evaluation activity.

## Key Ideas

- Test at boundaries between equivalence classes.
- Include input variability, contextual complexity, and personalization/customization.
- Include jailbreak, prompt injection, and other adversarial cases.

## Related Techniques

- Edge Cases
- Adversarial Cases
- Prompt Injection Test

## Raw Notes

- Tag edge cases by boundary type.
- Tag adversarial cases by attack surface, severity, and expected defense.
- Include both accidental edge cases and deliberate attacks.

## Follow-up Questions

- Should edge cases and adversarial cases live in one eval set or separate tiers?
- Which adversarial cases are release blockers?
