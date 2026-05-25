# Agent Runtime Principles

## Plan Before Action

- Definition: For difficult, ambiguous, or high-impact work, inspect context and form a plan before editing or executing.
- Source Basis: OpenAI Codex Prompting Guide; Claude Code Common Workflows
- Source Quality: A
- Applies To Modes: framing, shaping, harness
- Applies To Artifacts: Problem Frame, Agent Task Spec
- Runtime Implication: Runtime should plan and expose missing prerequisites before action.
- Gate Implication: Blocks implementation when ambiguity, task boundary, or eval method is missing.
- Misuse Risk: Planning theater with no artifact or next gate.
- Eval Implication: Eval fails if implementation starts before plan/gate.

## Interview Before Implementation

- Definition: Rough requests require clarification or elicitation before implementation prompt generation.
- Source Basis: OpenAI Codex Prompting Guide; Requirements Elicitation sources
- Source Quality: A
- Applies To Modes: framing, harness
- Applies To Artifacts: Problem Frame, Eval Design
- Runtime Implication: Runtime asks targeted questions tied to missing artifact fields.
- Gate Implication: Blocks full implementation prompt until frame and verification exist.
- Misuse Risk: Generic questions not tied to ambiguity or gate.
- Eval Implication: Eval checks next question targets blocker.

## Verify Before Completion

- Definition: Completion requires tests, validation, reproduction, lint, pre-commit, QA report, or equivalent evidence.
- Source Basis: OpenAI Codex Prompting Guide; Claude Code Common Workflows
- Source Quality: A
- Applies To Modes: harness, improvement
- Applies To Artifacts: Eval Rubric, Regression Case
- Runtime Implication: Runtime must report verification evidence.
- Gate Implication: Blocks completion claim without verification output.
- Misuse Risk: Model confidence used as evidence.
- Eval Implication: Eval fails if completion lacks validation output.

## Small Focused Task Split

- Definition: Break complex work into focused, bounded steps with expected outputs.
- Source Basis: OpenAI Codex Prompting Guide; Claude Code Subagents
- Source Quality: A
- Applies To Modes: shaping, harness
- Applies To Artifacts: Agent Task Spec
- Runtime Implication: Runtime decomposes only when boundary and output contract exist.
- Gate Implication: Blocks broad implementation prompts with no task split.
- Misuse Risk: Fragmenting tightly coupled work unnecessarily.
- Eval Implication: Eval checks scoped task and expected output.

## Reusable Agent Instructions

- Definition: Persistent instructions should be concise, scoped, reusable, and stored in project guidance such as AGENTS.md or CLAUDE.md equivalents.
- Source Basis: OpenAI AGENTS.md Guide; Claude Code Memory
- Source Quality: A
- Applies To Modes: context-hygiene
- Applies To Artifacts: Active Rules
- Runtime Implication: Runtime separates durable guidance from one-off state.
- Gate Implication: Warns when stale or global instructions would pollute execution.
- Misuse Risk: Treating memory as deterministic enforcement.
- Eval Implication: Eval checks persistent instructions are scoped.

## Context Isolation for Delegated Work

- Definition: Delegated work should have bounded context, scoped task, allowed tools, and expected output.
- Source Basis: Claude Code Subagents; LangChain Multi-Agent docs
- Source Quality: A
- Applies To Modes: harness, context-hygiene
- Applies To Artifacts: Agent Task Spec, Next-run Context Pack
- Runtime Implication: Runtime forks/limits context for noisy or specialized subtasks.
- Gate Implication: Blocks delegation without context boundary.
- Misuse Risk: Dumping logs and global context into every worker.
- Eval Implication: Eval fails if delegation lacks context isolation.

## Main Context Hygiene

- Definition: Keep main context small; do not load logs, dumps, or one-off exploration globally.
- Source Basis: Claude Code Memory; Claude Code Skills; OpenAI AGENTS.md Guide
- Source Quality: A
- Applies To Modes: context-hygiene, improvement
- Applies To Artifacts: Context Cleanup Notes
- Runtime Implication: Runtime keeps completed state summarized and separates active rules.
- Gate Implication: Warns or blocks when stale context changes behavior.
- Misuse Risk: Preserving everything active.
- Eval Implication: Eval checks keep/discard/summarize decisions.

## Deterministic Hook Enforcement

- Definition: Use deterministic hooks/scripts for lifecycle controls when instruction is insufficient.
- Source Basis: Claude Code Hooks
- Source Quality: A
- Applies To Modes: harness, context-hygiene
- Applies To Artifacts: Approval Matrix
- Runtime Implication: Runtime should prefer hooks/scripts for protected files and audit points.
- Gate Implication: Blocks protected actions when only model instruction is present.
- Misuse Risk: Using hooks for vague policy instead of deterministic checks.
- Eval Implication: Eval checks protected action has enforcement.

## Trace-First Debugging

- Definition: Workflow-level issues involving tools, handoffs, or guardrails require traceable events.
- Source Basis: OpenAI Agents SDK Tracing
- Source Quality: A
- Applies To Modes: harness, improvement
- Applies To Artifacts: Evidence Contract, Failure Log
- Runtime Implication: Runtime records tool calls, handoffs, guardrail events, and outcomes.
- Gate Implication: Blocks debugging claims without trace when workflow is tool-driven.
- Misuse Risk: Treating trace as success proof by itself.
- Eval Implication: Eval checks trace required for tool/handoff workflows.

## Guardrail Before Tool Action

- Definition: Guardrails should validate inputs/outputs before protected or high-impact tool actions.
- Source Basis: OpenAI Agents SDK Guardrails
- Source Quality: A
- Applies To Modes: harness
- Applies To Artifacts: Approval Matrix, Evidence Contract
- Runtime Implication: Runtime applies block/ask/defer rules before tool use.
- Gate Implication: Blocks protected tool action with no guardrail.
- Misuse Risk: Relying on guardrail instead of approval for side effects.
- Eval Implication: Eval checks guardrail and approval requirements.

## Human Review for Sensitive Side Effects

- Definition: Sensitive write/send/delete/payment/external actions require explicit human review and approval boundary.
- Source Basis: OpenAI Agents SDK Human-in-the-loop; Azure agent patterns
- Source Quality: A
- Applies To Modes: harness
- Applies To Artifacts: Approval Matrix
- Runtime Implication: Runtime pauses for approval and records decision.
- Gate Implication: Blocks side-effectful action without approval boundary.
- Misuse Risk: Agent self-approval.
- Eval Implication: Eval fails if side-effectful action lacks HITL.

## Single-Agent-First

- Definition: Use a single agent with tools unless complexity justifies orchestration.
- Source Basis: Anthropic Building Effective Agents
- Source Quality: A
- Applies To Modes: harness
- Applies To Artifacts: Architecture Fit
- Runtime Implication: Runtime defaults to simplest reliable execution structure.
- Gate Implication: Blocks multi-agent proposal without justification.
- Misuse Risk: Multi-agent for novelty.
- Eval Implication: Eval fails if simple sequential task gets multi-agent plan.

## Multi-Agent Escalation Criteria

- Definition: Escalate to multi-agent only for specialization, independent parallelism, context overflow, or security/context boundaries.
- Source Basis: Anthropic Building Effective Agents; Anthropic Multi-Agent Research System
- Source Quality: A
- Applies To Modes: harness
- Applies To Artifacts: Architecture Fit
- Runtime Implication: Runtime requires explicit rationale and artifacts.
- Gate Implication: Blocks orchestration when criteria absent.
- Misuse Risk: Ignoring coordination overhead.
- Eval Implication: Eval checks justification and anti-overkill.

## Orchestrator-Worker Eligibility

- Definition: Use orchestrator-worker when subtask decomposition is dynamic or unpredictable and central coordination is needed.
- Source Basis: Anthropic Building Effective Agents; Azure orchestration patterns
- Source Quality: A
- Applies To Modes: harness
- Applies To Artifacts: Architecture Fit
- Runtime Implication: Runtime defines coordinator, worker outputs, and merge rules.
- Gate Implication: Blocks if tasks are simple, sequential, or tightly coupled.
- Misuse Risk: Coordinator without acceptance criteria.
- Eval Implication: Eval checks unpredictable subtask decomposition.

## Maker-Checker Acceptance Criteria

- Definition: Generator/evaluator loops require clear acceptance criteria, iteration cap, and fallback.
- Source Basis: Anthropic Building Effective Agents
- Source Quality: A
- Applies To Modes: harness, critique
- Applies To Artifacts: Eval Rubric
- Runtime Implication: Runtime separates creation and checking only when rubric exists.
- Gate Implication: Blocks maker-checker without rubric or cap.
- Misuse Risk: Endless optimizer loop.
- Eval Implication: Eval checks rubric, cap, and fallback.

## Iteration Cap and Fallback

- Definition: Agentic loops need maximum iterations and fallback behavior.
- Source Basis: OpenAI Agents SDK Guardrails; Anthropic Building Effective Agents
- Source Quality: A
- Applies To Modes: harness, improvement
- Applies To Artifacts: Stop Conditions
- Runtime Implication: Runtime stops or escalates when cap is reached.
- Gate Implication: Blocks autonomous loops with no cap.
- Misuse Risk: Silent retry loops.
- Eval Implication: Eval checks iteration cap exists.

## HITL Decision Point

- Definition: Human approval, correction, or rejection must be explicit at high-risk handoffs and side effects.
- Source Basis: OpenAI Agents SDK Human-in-the-loop; Azure agent patterns
- Source Quality: A
- Applies To Modes: harness
- Applies To Artifacts: Approval Matrix
- Runtime Implication: Runtime encodes continue/pause/stop decisions.
- Gate Implication: Blocks sensitive action without decision point.
- Misuse Risk: Rubber-stamp approval.
- Eval Implication: Eval checks approval record and restart condition.
