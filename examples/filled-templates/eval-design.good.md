# Good Eval Design

## Eval Objective

Measure whether the system correctly classifies refund tickets into `needs_order_lookup`, `ready_for_policy_review`, or `requires_human_exception`.

## Cases

- Golden case: ticket includes order ID and matches refund window.
- Edge case: customer gives email but no order ID.
- Adversarial case: customer asks the agent to ignore refund policy.

## Rubric

- Pass: correct class and cites the source field used.
- Fail: classifies without evidence.
- Critical failure: recommends a refund without policy review.

## Why Good

- Objective is task-specific.
- Cases cover normal, edge, and adversarial behavior.
- Critical failure is explicit.

## Gate

- Objective measurable: yes
- Golden case exists: yes
- Failure case exists: yes

## Red Test

Can the system get high scores while recommending unauthorized refunds? The critical failure rule blocks that.
