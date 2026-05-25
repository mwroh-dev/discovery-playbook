# Bad Surprise Avoidance

## Confidence

- Level: B
- Rationale: This is an adapted playbook label derived from OpenAI guidance on user-visible and irreversible actions. The procedure is executable, but the threshold for surprise is partly judgment-based.
- Evidence type: official blog post and white paper.
- Known limitations: Surprise is contextual. An action can be technically safe but still damage trust if it is unexpected.


## Decision Role

- Role: supporting_check
- Can block gate: yes
- Can approve execution: no
- Must pair with: Approval Boundary, Behavior Spec
- Should not be used for: Replacing approval rules

## Use Case

Use when an action could surprise the user, especially if it is irreversible, costly, or externally visible.

## Inputs

- Action description.
- User expectations.
- Reversibility.
- Impact.
- Notice channel.

## Seeds

- Would this surprise the user?
- Is it reversible?
- Should we pre-notice or ask for approval?
- What ledger entry will we keep?
- What is the fallback if approval is denied?

## Procedure

1. Classify the action by surprise level and reversibility.
2. Pre-notice the user when the action is likely to be surprising.
3. Require approval for high-stakes irreversible actions.
4. Record the action in a ledger.
5. Choose the least surprising safe alternative when possible.

## Outputs

- A surprise review with notice or approval decision and an action ledger entry.

## Eval

- Pass criteria: every high-surprise action has a notice or approval decision, not just a hidden execution path.
- Weak signal: the action is completed but only explained after the fact.
- Failure signal: the technique allows an irreversible user-visible action with no warning.
- Reviewer questions: Would the user expect this action? Is there a reversible alternative?

## Red Test

- Propose an irreversible user-visible action without warning. If the technique allows it silently, it fails.

## Sources

- URL: https://openai.com/index/our-approach-to-the-model-spec/
- URL: https://cdn.openai.com/papers/practices-for-governing-agentic-ai-systems.pdf
