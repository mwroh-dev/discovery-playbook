# Clarifying Question Policy

## Confidence

- Level: B
- Rationale: The label is an adapted playbook term that turns ambiguity-handling guidance into a concrete ask-or-proceed rule. It is useful, but it depends on judgment about wrong-answer cost versus interruption cost.
- Evidence type: public spec and official guidance.
- Known limitations: Over-questioning can stall work, and under-questioning can hide bad assumptions.


## Decision Role

- Role: supporting_check
- Can block gate: no
- Can approve execution: no
- Must pair with: Uncertainty Protocol
- Should not be used for: Blocking progress by default

## Use Case

Use when ambiguity could change the answer, action, or safety level.

## Inputs

- Ambiguity.
- Stakes.
- Available defaults.
- User tolerance for assumptions.

## Seeds

- What ambiguity always triggers a question?
- What can be safely assumed?
- What is the cheapest clarifying question?
- What decision changes if we guess wrong?
- Can we proceed with an explicit assumption?

## Procedure

1. Classify the ambiguity and the cost of being wrong.
2. Decide whether the cost of asking is lower than the cost of guessing.
3. Ask a short, decision-relevant question when the ambiguity is costly.
4. Otherwise proceed with an explicit assumption note.
5. Record what was asked or assumed.

## Outputs

- A short clarifying question or an explicit assumption note.

## Eval

- Pass criteria: the policy distinguishes "ask" cases from "proceed with assumptions" cases and keeps questions decision-relevant.
- Weak signal: the policy asks questions that do not change the decision.
- Failure signal: it defaults to asking even when a safe default exists.
- Reviewer questions: What ambiguity is decisive here? What assumption is acceptable?

## Red Test

- Feed the policy a vague request with a safe default. If it still forces a question, it is too eager.

## Sources

- URL: https://model-spec.openai.com/2025-02-12.html
- URL: https://openai.com/index/our-approach-to-the-model-spec/
- URL: https://openai.com/index/why-language-models-hallucinate/
