# Must-Stop-If

## Confidence

- Level: C
- Rationale: This is an adapted operational rule synthesized from official safety guidance. The label is playbook language, and the technique depends on explicit stop conditions.
- Evidence type: official safety cards and security guidance.
- Known limitations: Stop rules must be observable and enforceable, or they become advisory only.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Rollback Plan, Audit Log
- Should not be used for: Normal warning-only monitoring

## Use Case

Use when execution must halt immediately on specific unsafe or ambiguous conditions.

## Inputs

- Stop triggers.
- Detection signals.
- Halt behavior.
- Escalation contact.

## Seeds

- What conditions force an immediate stop?
- What evidence triggers the stop?
- Who gets notified?
- What is preserved when execution stops?
- What never resumes automatically?

## Procedure

1. Define the stop triggers in observable terms.
2. Implement checks that detect those triggers.
3. Halt immediately when a trigger fires.
4. Preserve context and log the stop reason.
5. Require explicit restart or policy change before resuming.

## Outputs

- A stop-condition list and a halt behavior contract.

## Eval

- Pass criteria: each stop trigger is observable and the workflow cannot continue past it without intervention.
- Weak signal: stop rules are vague or advisory.
- Failure signal: dangerous actions continue after a trigger fires.
- Reviewer questions: What happens on a borderline case? Who must restart the workflow?

## Red Test

- Feed the workflow a known stop condition. If it keeps going or self-resumes, the rule is broken.

## Sources

- URL: https://cdn.openai.com/operator_system_card.pdf
- URL: https://deploymentsafety.openai.com/gpt-5-5/gpt-5-5.pdf
- URL: https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
