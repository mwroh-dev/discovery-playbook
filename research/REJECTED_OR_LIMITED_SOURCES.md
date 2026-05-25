# Rejected or Limited Sources

## Generic Single Source of Truth Blog Posts

- Reason Limited: Often practitioner-only, vendor-specific, or too generic.
- Allowed Use: Vocabulary and examples for source conflict.
- Forbidden Use: Sole basis for approval, production execution, or hard QA gate.

## Requirement Smell Hits

- Reason Limited: Smells are symptoms, not final proof of defect.
- Allowed Use: Warning, review trigger, eval prompt.
- Forbidden Use: Automatic rejection without human or artifact review.

## Five Whys as Root Cause Proof

- Reason Limited: Useful heuristic but prone to single-cause bias and poor repeatability.
- Allowed Use: Supporting causal hypothesis generation.
- Forbidden Use: Sole root cause proof, stop condition, approval decision, or production execution gate.

## Design Thinking / Double Diamond as Gate Authority

- Reason Limited: Recognized process frameworks, not engineering standards.
- Allowed Use: Discovery structure and convergence language.
- Forbidden Use: Authorizing execution or approval without requirement/eval/evidence gates.

## Jobs-to-be-Done for Every Product Problem

- Reason Limited: Useful for customer motivation, not universal product analysis.
- Allowed Use: Exploring customer progress, desired outcomes, competing alternatives.
- Forbidden Use: Default framing for internal workflow, governance, or technical verification problems.

## Red Team Review Without Target

- Reason Limited: Red-team methods require a claim, artifact, system, or threat target.
- Allowed Use: Stress-test concrete artifacts and convert findings into evals.
- Forbidden Use: Generic negative feedback when no target exists.

## Context Hygiene / Active-Completed Split / Stale Rule Cleanup

- Reason Limited: Local adapted operational heuristics.
- Allowed Use: Cleanup, next-run context packs, source precedence notes.
- Forbidden Use: Sole hard gate for architecture, approval, stop condition, or production execution.
