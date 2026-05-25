# Trace, Eval, and Guardrail Policy

Source basis: OpenAI Agents SDK Tracing, Evals, Guardrails, Human-in-the-loop; Anthropic Building Effective Agents.

## When Trace Is Required

- tool calls affect artifact or external state
- handoffs or subagents are used
- guardrails can block or transform behavior
- multi-agent orchestration is used
- regression or failure analysis is required

## Traceable Events

- user request
- router decision
- selected mode and technique
- tool call
- handoff
- guardrail check
- human review decision
- artifact update
- verification output
- stop condition

## What Graders Inspect

- correct mode and technique
- prerequisite blockers
- gate enforcement
- evidence availability
- approval boundary
- side-effect classification
- regression behavior

## Regression

A regression is a previously passing golden or edge case that fails after a change, or a known failure that reappears after a regression case was added.

## Failure To Eval Conversion

- capture failure input
- classify failed gate or policy
- add expected runtime policy
- add must_not condition
- link to artifact and trace event

## Guardrail Blocking

Guardrails block when required evidence, approval, safe tool input, or output constraints are missing.

## Human Review Pause

Human review pauses action when side-effect level is external_write or destructive, or when approval boundary is missing for sensitive local writes.
