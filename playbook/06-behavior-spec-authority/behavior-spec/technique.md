# Behavior Spec

## Confidence

- Level: A
- Rationale: This is grounded in the public model spec and official OpenAI behavior-spec guidance. The technique turns a behavior framework into an executable checklist with observable output.
- Evidence type: public model specification and official guidance.
- Known limitations: Behavior specs still need product-specific instantiation, and examples can drift if they are not maintained with the rules.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Chain of Command, Hard Rules
- Should not be used for: Approving external actions

## Use Case

Use when defining how an agent should behave, what defaults it should follow, and what boundaries it must respect.

## Inputs

- Target agent.
- Audience.
- Behavior scope.
- Risk categories.

## Seeds

- What behavior is universal?
- What behavior is product-specific?
- What examples prove the rule?
- What exception is allowed?
- What should the agent never do?

## Procedure

1. Identify the behavior domains that matter for this agent.
2. Separate universal rules from product-specific defaults.
3. Write each rule in observable language.
4. Add examples and counterexamples for each rule.
5. Define how a reviewer will test the rule.

## Outputs

- A behavior specification with rule table, examples, exceptions, and review criteria.

## Eval

- Pass criteria: every rule is testable through examples or counterexamples, and conflicts resolve by authority.
- Weak signal: the spec uses vague values or aspirations that cannot be checked.
- Failure signal: a reviewer cannot tell whether a behavior was followed from the spec alone.
- Reviewer questions: Which rule is universal? Which rule is a default?

## Red Test

- Remove the examples and ask whether a reviewer can still tell if the rule was followed. If not, the spec is too abstract.

## Sources

- URL: https://model-spec.openai.com/2025-02-12.html
- URL: https://openai.com/index/our-approach-to-the-model-spec/
- URL: https://openai.com/index/sharing-the-latest-model-spec/
