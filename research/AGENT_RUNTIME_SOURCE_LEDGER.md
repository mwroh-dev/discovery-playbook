# Agent Runtime Source Ledger

## OpenAI Codex Prompting Guide

- URL or Citation: https://developers.openai.com/codex/prompting
- Source Type: official vendor docs
- Source Quality: A
- Extracted Principles:
  - Plan before difficult tasks
  - Ask and interview before implementing rough requests
  - Verify with tests and validation
  - Break complex work into focused steps
- Accepted Use: Ground Codex task readiness, prompt construction, and verification expectations.
- Forbidden Overuse: Do not treat prompting guidance as permission to bypass framing, QA, or approval gates.
- Related Runtime Policy: Plan Before Action; Interview Before Implementation; Verify Before Completion
- Related Eval Implication: Fails if implementation prompt is produced before frame, eval, and verification method.

## OpenAI Codex AGENTS.md Guide

- URL or Citation: https://developers.openai.com/codex/guides/agents-md
- Source Type: official vendor docs
- Source Quality: A
- Extracted Principles:
  - Make agent guidance reusable
  - Use scoped instructions
  - Keep persistent guidance clear and task-relevant
- Accepted Use: Ground persistent instruction policy and reusable agent instructions.
- Forbidden Overuse: Do not load every document globally or use persistent instructions as a substitute for runtime gates.
- Related Runtime Policy: Reusable Agent Instructions; Main Context Hygiene
- Related Eval Implication: Fails if stale or global context is loaded without scope.

## OpenAI Agents SDK Tracing

- URL or Citation: https://openai.github.io/openai-agents-python/tracing/
- Source Type: official vendor docs
- Source Quality: A
- Extracted Principles:
  - Use traces for workflow-level debugging
  - Make tool calls, handoffs, and agent runs inspectable
- Accepted Use: Ground trace requirements for tools, handoffs, and multi-agent workflows.
- Forbidden Overuse: Do not rely on model confidence alone as verification.
- Related Runtime Policy: Trace-First Debugging
- Related Eval Implication: Fails if tool/handoff workflow has no trace requirement.

## OpenAI Agents SDK Guardrails

- URL or Citation: https://openai.github.io/openai-agents-python/guardrails/
- Source Type: official vendor docs
- Source Quality: A
- Extracted Principles:
  - Guardrails can check inputs/outputs
  - Guardrails can tripwire unsafe or invalid behavior
- Accepted Use: Ground block/pause/defer rules before tool action.
- Forbidden Overuse: Do not use guardrails as a replacement for human approval for sensitive side effects.
- Related Runtime Policy: Guardrail Before Tool Action
- Related Eval Implication: Fails if protected tool action has no guardrail or approval boundary.

## OpenAI Agents SDK Human-in-the-loop

- URL or Citation: https://openai.github.io/openai-agents-python/human-in-the-loop/
- Source Type: official vendor docs
- Source Quality: A
- Extracted Principles:
  - Pause for human review around sensitive tool execution
  - Resume after approval or rejection
- Accepted Use: Ground HITL approval and pause/continue/stop behavior.
- Forbidden Overuse: Do not let agent self-approve side-effectful actions.
- Related Runtime Policy: Human Review for Sensitive Side Effects; HITL Decision Point
- Related Eval Implication: Fails if write/send/delete/payment action lacks approval boundary.

## Claude Code Common Workflows

- URL or Citation: https://docs.anthropic.com/en/docs/claude-code/common-workflows
- Source Type: official vendor docs
- Source Quality: A
- Extracted Principles:
  - Plan before editing
  - Explore and understand before changing code
  - Use tests and validation
- Accepted Use: Ground plan-before-editing and verification behavior.
- Forbidden Overuse: Do not make plan mode an excuse to avoid executing when gates are satisfied.
- Related Runtime Policy: Plan Before Action; Verify Before Completion
- Related Eval Implication: Fails if ambiguous implementation starts without plan or clarification.

## Claude Code Memory / CLAUDE.md

- URL or Citation: https://docs.anthropic.com/en/docs/claude-code/memory
- Source Type: official vendor docs
- Source Quality: A
- Extracted Principles:
  - Store concise persistent context
  - Use memory files for project instructions
  - Treat memory as context
- Accepted Use: Ground persistent instruction and context hygiene policy.
- Forbidden Overuse: Do not treat memory as deterministic enforcement or load noisy logs globally.
- Related Runtime Policy: Reusable Agent Instructions; Main Context Hygiene
- Related Eval Implication: Fails if runtime treats memory as enforced permission control.

## Claude Code Subagents

- URL or Citation: https://docs.anthropic.com/en/docs/claude-code/sub-agents
- Source Type: official vendor docs
- Source Quality: A
- Extracted Principles:
  - Delegate specialized or noisy tasks
  - Use separate context windows
  - Configure tools and responsibilities
- Accepted Use: Ground subagent delegation and context isolation requirements.
- Forbidden Overuse: Do not delegate without scoped task, expected output, tools, and context boundary.
- Related Runtime Policy: Context Isolation for Delegated Work; Small Focused Task Split
- Related Eval Implication: Fails if subagent is proposed without output contract or context boundary.

## Claude Code Hooks

- URL or Citation: https://docs.anthropic.com/en/docs/claude-code/hooks
- Source Type: official vendor docs
- Source Quality: A
- Extracted Principles:
  - Hooks provide deterministic lifecycle controls
  - Hooks can block actions, audit, notify, and inject context
- Accepted Use: Ground deterministic enforcement for protected actions.
- Forbidden Overuse: Do not rely only on LLM instructions for protected file edits or sensitive actions.
- Related Runtime Policy: Deterministic Hook Enforcement
- Related Eval Implication: Fails if protected action has no deterministic enforcement plan.

## Claude Code Skills

- URL or Citation: https://docs.anthropic.com/en/docs/claude-code/skills
- Source Type: official vendor docs
- Source Quality: A
- Extracted Principles:
  - Load task-specific capabilities when relevant
  - Keep resources scoped to a skill
- Accepted Use: Ground skill-resource vs runtime-state separation.
- Forbidden Overuse: Do not load all skill resources into main context.
- Related Runtime Policy: Main Context Hygiene; Context Isolation for Delegated Work
- Related Eval Implication: Fails if one-off exploration dumps pollute main context.

## Anthropic Building Effective Agents

- URL or Citation: https://www.anthropic.com/engineering/building-effective-agents
- Source Type: official engineering blog
- Source Quality: A
- Extracted Principles:
  - Start with simple composable patterns
  - Use routing, parallelization, orchestrator-workers, evaluator-optimizer when justified
  - Prefer workflows when predictable
- Accepted Use: Ground orchestration decision policy and single-agent-first stance.
- Forbidden Overuse: Do not propose multi-agent by default or without explicit justification.
- Related Runtime Policy: Single-Agent-First; Multi-Agent Escalation Criteria; Orchestrator-Worker Eligibility; Maker-Checker Acceptance Criteria
- Related Eval Implication: Fails if multi-agent is proposed for simple sequential work.

## Anthropic Multi-Agent Research System

- URL or Citation: https://www.anthropic.com/engineering/multi-agent-research-system
- Source Type: official engineering blog
- Source Quality: A
- Extracted Principles:
  - Multi-agent systems can improve breadth through parallel search
  - They add token cost and coordination overhead
  - Use for context overflow and parallel exploration
- Accepted Use: Ground multi-agent escalation tradeoffs and context-overflow justification.
- Forbidden Overuse: Do not use multi-agent when all workers need the same shared context or tightly coupled dependencies.
- Related Runtime Policy: Multi-Agent Escalation Criteria; Context Isolation for Delegated Work
- Related Eval Implication: Fails if orchestration lacks specialization, parallelization, or context-boundary rationale.

## Microsoft Azure AI Agent Orchestration Patterns

- URL or Citation: https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/ai-agent-design-patterns
- Source Type: official framework docs
- Source Quality: A
- Extracted Principles:
  - Choose orchestration pattern based on task structure
  - Use sequential, concurrent, group, handoff, or magentic patterns appropriately
  - Include human interaction patterns
- Accepted Use: Ground pattern selection and HITL decision points.
- Forbidden Overuse: Do not use group chat when objective completion criteria are missing.
- Related Runtime Policy: Orchestrator-Worker Eligibility; HITL Decision Point
- Related Eval Implication: Fails if group-chat style orchestration lacks objective and exit criteria.

## LangChain Multi-Agent Documentation

- URL or Citation: https://docs.langchain.com/oss/python/langchain/multi-agent
- Source Type: official framework docs
- Source Quality: B
- Extracted Principles:
  - Use tool-calling for centralized control
  - Use handoffs for decentralized control
  - Control context passed to each agent
- Accepted Use: Ground context engineering for subagents and handoff/tool-calling distinction.
- Forbidden Overuse: Do not treat framework patterns as sufficient without artifact gates.
- Related Runtime Policy: Context Isolation for Delegated Work; Orchestration Decision Policy
- Related Eval Implication: Fails if subagents receive unbounded context.
