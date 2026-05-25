# Hard Rule vs Soft Preference

## Confidence

- Level: B
- Rationale: This is an adapted playbook label that operationalizes the difference between non-overridable rules and steerable defaults. The output is testable, but the classification is partly judgment-based.
- Evidence type: public spec and official guidance.
- Known limitations: What counts as a hard rule can change by domain, policy, or regulation. Misclassification is the main failure mode.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Chain of Command
- Should not be used for: Inventing policy without authority

## Use Case

Use when a rule must be classified as mandatory, default, or preference.

## Inputs

- Rule text.
- Policy owner.
- Domain risk.
- Change authority.

## Seeds

- Is this hard, default, or preference?
- Who can change it?
- What exceptions exist?
- What domain makes it hard?
- What breaks if it is treated as soft?

## Procedure

1. Classify each rule as hard, default, or preference.
2. Record the authority that can change the rule.
3. Note any exceptions or domain-specific overrides.
4. Record the escalation path for hard rules.
5. Review the classification against concrete examples.

## Outputs

- A rule register with hard/default/preference labels, exceptions, and change authority.

## Eval

- Pass criteria: each rule has a category, an owner, and an exception path.
- Weak signal: the rule list uses labels but does not define who can change them.
- Failure signal: a preference is treated as if it were a hard safety rule or vice versa.
- Reviewer questions: What category is this rule? Who is allowed to change it?

## Red Test

- Pick one labeled preference and force a safety conflict. If the card still treats it as negotiable, it was misclassified.

## Sources

- URL: https://openai.com/index/our-approach-to-the-model-spec/
- URL: https://model-spec.openai.com/2025-02-12.html
