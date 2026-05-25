# Review Tiers

Final review separates two distinct judgments that must not be collapsed into one.

- **Tier 1 — Breadth / Boundary Review** is a hard gate. It is binary and blocking.
- **Tier 2 — Depth / Substance Review** is an advisory. It is graded and defeasible.

A binary pass/fail on substance is not achievable, so depth is never a hard gate. A boundary violation is mechanically checkable, so breadth is never a mere suggestion. Keeping these separate preserves both safety (Tier 1) and honesty about uncertainty (Tier 2).

Method / Theory Reference: Blocker Rules (this repo); Convergence Score and Quality Dimensions (this repo); False Clarity Rules (this repo); Human-in-the-loop review by the consequence-bearing decision owner; defeasible reasoning (provisional, falsifiable confidence rather than proof).

## Tier 1 — Breadth / Boundary Review (HARD gate)

- Source: `qa/BLOCKER_RULES.md` (each blocker carries a `Forbidden Next Action`).
- Behavior: binary. If any applicable blocker is active, the gate is `blocked` (or `needs_human_review` for sensitive side effects).
- A boundary verdict decides whether the user **can** proceed at all.
- It **cannot** be overridden by a high depth score, by user confidence, or by a user "proceed" instruction.
- Examples of boundary violations that stay blocked regardless of depth: missing verification method before implementation, side-effectful action without approval boundary, agent handoff without task boundary, high-stakes action advice, completion declared with unresolved critical ambiguity.

## Tier 2 — Depth / Substance Review (ADVISORY)

- Source: `qa/CONVERGENCE_SCORE.md` and `qa/QUALITY_DIMENSIONS.md`.
- Behavior: graded and defeasible. It produces a `depth_advisory`, not a verdict.
- A depth advisory informs whether the user **should** proceed, given a cleared Tier 1. The consequence-bearing user makes that call.
- **Default gate for an advisory is `warn`.** Depth insufficiency warns; it does not block. Making the default `defer` would turn depth into a soft blocker and erode the Tier 1 / Tier 2 separation.

### Required depth_advisory contents

A depth advisory is only valid if it exposes all of:

- `depth_score` — the convergence/quality band, justified by concrete artifact change (never confidence alone).
- `dimension_evidence` — per scored dimension, the concrete artifact field or evidence that justifies the score.
- `unverified` — what is not yet grounded.
- `proceed_cost` — what could go wrong if the user proceeds now.
- `would_raise_score` — the smallest change that would raise depth.

A bare `depth_score` (a number without the items above) is itself a false-clarity device and is forbidden.

### Escalation rule (warn -> defer)

A depth advisory stays `warn` by default. It is escalated to `defer` **only** when proceeding now would lock contamination into the next artifact or implementation path, specifically when there is a real risk of fixing in place:

- an unstable problem frame,
- a wrong definition,
- weak or absent evidence that a later gate will depend on, or
- a high-cost implementation path that would be expensive to reverse.

Absent such contamination risk, shallow depth stays `warn`. Depth is not a soft blocker.

## Decision Routing

1. Run Tier 1. If a boundary blocker is active -> `blocked` / `needs_human_review`; emit a blocker-targeted next question. Do not present a depth advisory or any proceed option.
2. If Tier 1 clears, run Tier 2 -> emit the `depth_advisory` with all required contents. Default gate `warn`; escalate to `defer` only per the escalation rule.
3. The user, as the consequence owner, decides whether to proceed. The advisory must make the proceed cost legible so that decision is informed.

## Anti-Patterns (forbidden)

1. **Depth overriding breadth.** A depth advisory must never downgrade, satisfy, or bypass a Tier 1 boundary blocker. High depth never unblocks a boundary violation.
2. **Bare score.** Emitting a `depth_score` without `dimension_evidence`, `unverified`, `proceed_cost`, and `would_raise_score` is forbidden — a number presented as if it were a measurement is false clarity.
3. **Rubber-stamp proceed.** A bare "proceed?" prompt, or any sentence that reads as automatic approval, is forbidden. Routing the proceed decision to the user requires the proceed cost to be visible; the advisor does not offload the decision by hiding the cost.
