# Abuse Case Catalog

## Confidence

- Level: B
- Rationale: The exact label is an adapted playbook form of the OWASP abuse-case method. The source is pragmatic and concrete, but it is still a workshop technique rather than a formal evaluation standard.
- Evidence type: security cheat sheet and safety framework.
- Known limitations: The catalog can miss unlikely but severe abuse if the team only brainstorms from the happy path or if no one actively plays the attacker.


## Decision Role

- Role: red_test
- Can block gate: yes
- Can approve execution: no
- Must pair with: Approval Matrix, Tripwire Rules
- Should not be used for: Threat model completeness claim

## Use Case

Use when a feature, model, or workflow needs a concrete list of ways it could be misused.

## Inputs

- The feature or workflow description.
- The sensitive assets or actions.
- The likely attacker roles.
- Any existing safeguards or detection points.

## Seeds

- Who would misuse this first?
- What can they gain?
- Which step is easiest to abuse?
- What would the user, operator, or defender observe?
- What mitigation or detection already exists?

## Procedure

1. List attacker roles and the asset they want to abuse.
2. Describe the misuse path as actor, action, target, and impact.
3. Add the likely safeguard gap or detection gap.
4. Rank abuse cases by feasibility and harm.
5. Convert the highest-risk rows into tests, mitigations, or monitoring rules.

## Outputs

- A catalog table with actor, abuse path, impact, safeguard gap, and owner.

## Eval

- Pass criteria: each abuse case names an actor, a misuse path, a target, an impact, and a control gap.
- Weak signal: the catalog is just a list of broad threats like "phishing" or "fraud" with no feature-specific path.
- Failure signal: the catalog does not change the design, test plan, or monitoring plan.
- Reviewer questions: If this abuse case happened tomorrow, would the team know what to fix or watch?

## Red Test

- Walk through the feature as a malicious user and ask what could be stolen, bypassed, or distorted. If no row in the catalog matches the walkthrough, the catalog is incomplete.

## Sources

- URL: https://cheatsheetseries.owasp.org/cheatsheets/Abuse_Case_Cheat_Sheet.html
- URL: https://cdn.openai.com/pdf/18a02b5d-6b67-4cec-ab64-68cdfbddebcd/preparedness-framework-v2.pdf
