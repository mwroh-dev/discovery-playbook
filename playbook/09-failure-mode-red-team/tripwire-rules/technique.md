# Tripwire Rules

## Confidence

- Level: B
- Rationale: The exact label is an adapted playbook term, but it is grounded in OWASP abuse-case guidance and OpenAI monitoring practice. The idea is executable, though thresholds and actions are highly context dependent.
- Evidence type: security cheat sheet and operational monitoring article.
- Known limitations: A tripwire can be too noisy, too slow, or too narrow if the signal, threshold, and response owner are not explicit.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Abuse Cases, Audit Log
- Should not be used for: Silent monitoring without owner

## Use Case

Use when a risky behavior should trigger an automatic stop, escalation, or other hard response instead of a vague warning.

## Inputs

- The abuse cases or failure modes being watched.
- The measurable signal.
- The threshold for action.
- The owner or escalation path.
- The response allowed at each severity level.

## Seeds

- What exact signal should fire this rule?
- What threshold makes the rule stop, not just warn?
- Who gets paged or notified?
- What action happens before harm can spread?
- How do we know the rule actually fired?

## Procedure

1. Pick one concrete abuse or failure signal.
2. Define the threshold, duration, or frequency that makes it actionable.
3. Define the response for each severity band: log, warn, pause, stop, or escalate.
4. Assign an owner who can act on the alert.
5. Test the rule with a synthetic event or red-team case.

## Outputs

- A tripwire table with signal, threshold, action, owner, and backout path.

## Eval

- Pass criteria: each rule has an observable trigger, an explicit threshold, and a named action owner.
- Weak signal: the rule says "monitor closely" without a stop or escalation path.
- Failure signal: the rule exists on paper but nobody knows what happens when it fires.
- Reviewer questions: Would this rule prevent harm, or would it only create a log entry?

## Red Test

- Trigger a known abuse path or simulated anomaly and see whether the rule fires in time and routes to a human who can actually stop the action.

## Sources

- URL: https://cheatsheetseries.owasp.org/cheatsheets/Abuse_Case_Cheat_Sheet.html
- URL: https://openai.com/index/how-we-monitor-internal-coding-agents-misalignment/
