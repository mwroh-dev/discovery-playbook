# QA Report Schema

The QA report must be produced or updated after each artifact-changing mode run.

```yaml
artifact_id:
artifact_type:
mode:
technique:
turn_id:
previous_quality:
current_quality:
quality_delta:
dimension_scores:
ambiguity_inventory:
  resolved:
  unresolved:
  introduced:
requirement_smells:
  resolved:
  unresolved:
  introduced:
blockers:
evidence_gaps:
assumption_gaps:
approval_gaps:
context_gaps:
next_best_question:
next_question_target_dimension:
next_question_expected_information_gain:
gate_status:
allowed_next_modes:
forbidden_next_actions:
required_runtime_records:
gate_reason:
depth_advisory:
  depth_score:
  default_gate: warn
  dimension_evidence:
  unverified:
  proceed_cost:
  would_raise_score:
  escalated_to_defer:
  escalation_reason:
```

## Gate Status Values

- pass
- warn
- blocked
- needs_human_review
- defer

## Depth Advisory (Tier 2)

`depth_advisory` is the graded, advisory half of final review (see `qa/REVIEW_TIERS.md`). It never blocks; it informs the consequence-bearing user.

- Default gate for an advisory is `warn`.
- It is escalated to `defer` only when proceeding now would lock contamination into the next artifact or implementation path (unstable frame, wrong definition, weak evidence a later gate depends on, or a high-cost-to-reverse path). Record `escalated_to_defer` and `escalation_reason` when so.
- A `depth_advisory` is valid only if it carries `depth_score`, `dimension_evidence`, `unverified`, `proceed_cost`, and `would_raise_score`. A bare `depth_score` is forbidden (false clarity).
- A depth advisory must never downgrade or satisfy a Tier 1 boundary blocker (`qa/BLOCKER_RULES.md`).

## Rules

- Method / Theory Reference: NASA Good Requirement Guidance; Requirements Ambiguity Taxonomy; Requirements Smells; Information Gain / Uncertainty Reduction for Clarification.
- Gate transition depends on QA evidence, not model confidence.
- A filled template does not prove clarity.
