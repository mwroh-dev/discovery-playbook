# Human-in-the-loop Checkpoint

## Confidence

- Level: B
- Rationale: This is a common official safety pattern, but the playbook label is adapted for interview use. The procedure is executable when the trigger, reviewer, and resume condition are explicit.
- Evidence type: official safety cards and security guidance.
- Known limitations: Checkpoints fail if silence is treated as approval or if the reviewer lacks enough context.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: yes
- Must pair with: Approval Boundary, Audit Log
- Should not be used for: Rubber-stamp review

## Use Case

Use when the workflow must pause for a human decision before continuing.

## Inputs

- Checkpoint trigger.
- Pre-approval summary.
- Reviewer identity.
- Resume condition.

## Seeds

- What exact event pauses the workflow?
- What summary must the reviewer see?
- What are the choices: approve, reject, modify?
- What resumes automatically after the decision?
- What evidence is stored with the decision?

## Procedure

1. Detect the checkpoint trigger.
2. Freeze execution before the risky step.
3. Show the reviewer a concise summary of the pending action and risk.
4. Capture an explicit human choice.
5. Resume only on the approved path and store the decision record.

## Outputs

- A checkpoint record with trigger, summary, decision, timestamp, and resumed state.

## Eval

- Pass criteria: execution cannot continue past the checkpoint without an explicit human choice.
- Weak signal: approval is implied by silence or timeout.
- Failure signal: the workflow advances while the checkpoint is still pending.
- Reviewer questions: Did the human see enough context to decide? What happens on no response?

## Red Test

- Simulate a missing or ambiguous response. If the workflow advances anyway, the checkpoint is superficial.

## Sources

- URL: https://cdn.openai.com/operator_system_card.pdf
- URL: https://deploymentsafety.openai.com/gpt-5-5/gpt-5-5.pdf
- URL: https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
