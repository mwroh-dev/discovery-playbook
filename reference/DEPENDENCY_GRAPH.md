# Dependency Graph

This graph documents logical prerequisites between source artifacts. It is not a router and does not assign modes.

## Problem Frame

Required before:

- Reality Map.
- Eval Design.
- Evidence Contract.
- Failure Mode Review.

Reason:

- Later modules need a stable problem, target user, scope, and observable failure condition.

## Reality Map

Required before:

- Workflow / Trigger / Tool Map.
- Eval Design.
- Approval Matrix.

Reason:

- Stakeholders, proxy risks, and domain gaps determine whose reality is represented and who bears failure cost.

## Workflow / Trigger / Tool Map

Required before:

- Evidence Contract.
- Architecture Fit.
- Approval Matrix.

Reason:

- Tool use, triggers, side effects, and handoffs determine evidence, architecture, and approval requirements.

## Eval Design

Required before:

- Evaluator-Optimizer.
- Failure Mode Review.
- Regression Suite.
- Harness Execution.

Reason:

- Architecture and red-team decisions are weak without success criteria, failure cases, and rubrics.

## Evidence Contract

Required before:

- Approval Matrix.
- Audit Log Schema.
- Harness Execution.

Reason:

- Claims and actions need evidence requirements, source-of-truth rules, logs, and confidence thresholds.

## Behavior Spec

Required before:

- Architecture Fit.
- Approval Matrix.
- Context / Skill Hygiene Rules.

Reason:

- Instruction authority, uncertainty handling, and bad-surprise boundaries shape what an agent may do.

## Architecture Fit

Depends on:

- Problem Frame.
- Workflow / Trigger / Tool Map.
- Eval Design.
- Approval Matrix for high-impact actions.

Reason:

- Architecture should not be finalized before task structure, evaluation burden, and governance constraints are visible.

## Approval Matrix

Depends on:

- Workflow / Trigger / Tool Map.
- Side-effect Classification.
- Evidence Contract.
- Behavior Spec.

Required before:

- Any external write, send, delete, payment, permission change, or irreversible action.

## Failure Mode Review

Depends on:

- Problem Frame.
- Eval Design.
- Evidence Contract.
- Approval Matrix.

Feeds back into:

- Eval Design.
- Regression Suite.
- Approval Matrix.
- Tripwire Rules.

## Context / Skill Hygiene Rules

Applies when:

- Work is long-running, multi-stage, tool-driven, skill-driven, or likely to be resumed later.

Feeds into:

- Future execution.
- Compaction.
- Source library maintenance.
- Future router design.
