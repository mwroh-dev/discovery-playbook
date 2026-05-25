# Gate Transition Protocol

Gate status is computed from mode exit gate, QA gate status, blocker rules, runtime execution readiness gates, field dependency map, router next gate, and agent-runtime policy.

## Rules

- A mode gate alone is not enough for execution.
- QA gate can block or defer transition.
- Agent runtime gate can block execution even if QA passes.
- `needs_human_review` must not be downgraded to `pass`.
- `warn` allows low-risk continuation only when no critical blocker exists.
- `blocked` must produce a blocker-targeted next question or fallback.

## Transition Examples

- Exploration → Framing: allowed when candidate direction and uncertainty list exist.
- Framing → Shaping: allowed when problem, non-goals, failure condition, and success criteria exist with minimum quality band 3.
- Framing → Harness: allowed only if quality band is 4+ and Verification Method exists.
- Shaping → Harness: allowed when workflow, task boundary, input/output, and side effects are visible.
- Harness → Critique: allowed when task spec, eval, evidence, approval boundary, and stop condition exist.
- Critique → Improvement: allowed when weakness, assumption, evidence gap, or test is identified.
- Improvement → Context Hygiene: allowed when stale context, wrong routing, context pollution, or overloaded instruction history is part of the failure.

