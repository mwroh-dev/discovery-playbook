# Glossary

These terms are the canonical vocabulary for the Discovery-to-Harness Playbook. Use these definitions when writing modules, technique cards, templates, and examples.

## Problem

- Definition: The concrete gap between a current state and a desired operational outcome.
- Common misuse: Writing a preferred solution as the problem.
- Related artifacts: Problem Frame, Eval Design, Failure Mode Review.

## Symptom

- Definition: An observable sign that something is not working as intended.
- Common misuse: Treating the symptom as the root cause.
- Related artifacts: Problem Frame, Critical Incident Notes, Failure Conditions.

## Cause

- Definition: A plausible driver that explains why a symptom occurs.
- Common misuse: Accepting an unverified explanation as fact.
- Related artifacts: Problem Frame, Assumption Ledger, Failure Mode Review.

## Assumption

- Definition: A claim currently treated as useful but not yet verified.
- Common misuse: Hiding assumptions inside requirements.
- Related artifacts: Assumption Ledger, Eval Design, Evidence Contract.

## Claim

- Definition: A statement the system, agent, or team expects others to trust.
- Common misuse: Presenting an unsupported output as a verified result.
- Related artifacts: Evidence Contract, Trace Map, Source-of-Truth Map.

## Evidence

- Definition: A trace, artifact, source, log, observation, or approval that supports a claim.
- Common misuse: Treating confidence, plausibility, or fluent prose as evidence.
- Related artifacts: Evidence Contract, Artifact Map, Audit Log Schema.

## Artifact

- Definition: A concrete output produced by a module, technique, tool, or workflow.
- Common misuse: Calling a discussion or preference an artifact without a reviewable record.
- Related artifacts: Artifact Registry, Templates, Evidence Contract.

## Gate

- Definition: A pass/fail checkpoint that determines whether the process may proceed.
- Common misuse: Using a gate as a suggestion instead of a blocking criterion.
- Related artifacts: Module Flow, Templates, Red Test Review.

## Stop Condition

- Definition: A condition that requires work to pause, escalate, or reroute.
- Common misuse: Logging a risk without defining the stop action.
- Related artifacts: Failure Conditions, Must-Stop Rules, Approval Matrix.

## Approval Boundary

- Definition: The line between actions an agent can perform automatically and actions requiring human approval.
- Common misuse: Asking for approval only after irreversible action.
- Related artifacts: Approval Matrix, Power Envelope, Audit Log Schema.

## Side Effect

- Definition: A change to external state caused by an action, including writes, deletes, sends, payments, or permission changes.
- Common misuse: Treating idempotent or technically safe actions as risk-free.
- Related artifacts: Workflow / Trigger / Tool Map, Approval Matrix, Rollback Plan.

## Source of Truth

- Definition: The authoritative source used to resolve conflicts for a data type or claim.
- Common misuse: Treating the most convenient source as canonical.
- Related artifacts: Source-of-Truth Map, Evidence Contract, Artifact Map.

## Eval Case

- Definition: A test input and expected judgment used to evaluate output quality or behavior.
- Common misuse: Using one happy-path example as a complete evaluation.
- Related artifacts: Eval Design, Golden Case Set, Edge / Adversarial Case Set.

## Regression Case

- Definition: A case kept to ensure previously working or previously failed behavior does not reappear.
- Common misuse: Dropping historical failures once the current version passes.
- Related artifacts: Regression Suite, Failure Mode Review, Eval Design.

## Context

- Definition: Information loaded into the active working state for a model, agent, or human operator.
- Common misuse: Loading all available information regardless of relevance.
- Related artifacts: Context / Skill Hygiene Rules, Context Budget, Compaction Notes.

## Stale Rule

- Definition: A rule or instruction that remains in context after it is outdated, superseded, or no longer applicable.
- Common misuse: Letting old constraints override current decisions.
- Related artifacts: Stale Rule Cleanup Rules, Doc Gardening Plan, Active / Completed State Split.

## Active State

- Definition: Current instructions, decisions, risks, and next actions that should influence execution.
- Common misuse: Mixing active work with completed history.
- Related artifacts: Active / Completed State Split, Compaction Notes.

## Completed State

- Definition: Finished work, historical context, or archived decisions that should be available for review but should not steer execution by default.
- Common misuse: Treating old outputs as live instructions.
- Related artifacts: Active / Completed State Split, Cleanup Cadence, Doc Gardening Plan.
