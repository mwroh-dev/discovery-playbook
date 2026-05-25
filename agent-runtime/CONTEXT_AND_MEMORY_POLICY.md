# Context and Memory Policy

Source basis: OpenAI AGENTS.md Guide, Claude Code Memory / CLAUDE.md, Claude Code Subagents, Claude Code Skills, LangChain multi-agent context control.

## Persistent Instructions

Belongs here:

- stable project conventions
- build/test commands
- durable coding or writing standards
- repository-specific boundaries

Does not belong here:

- one-off logs
- temporary exploration notes
- completed task transcripts
- unverified assumptions

## Skill Resources

Belongs here:

- reusable methods
- templates
- source-backed playbook docs
- examples and evals

Must not be loaded globally unless relevant to the selected mode, technique, artifact, or gate.

## Runtime State

Belongs here:

- current objective
- active blockers
- selected mode and technique
- artifact completion status
- current gate decision

Completed state should be summarized or archived, not kept active.

## Subagent Context

Belongs here:

- scoped task
- expected output
- allowed tools
- context boundary
- integration instructions

Subagents must not receive unrelated logs, broad source libraries, or all prior conversation by default.

## Pollution Prevention

- Do not load all references globally.
- Fork or isolate context for noisy research or sidecar work.
- Summarize completed work into artifacts.
- Discard stale assumptions or mark them deprecated.
- Reinject only active rules needed for the next action.

## Stale Instruction Handling

If an old instruction conflicts with current objective, route to context-hygiene and create Active Rules / Deprecated Rules before execution.
