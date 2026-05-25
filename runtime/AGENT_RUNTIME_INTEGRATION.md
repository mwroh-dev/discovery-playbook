# Agent Runtime Integration

This protocol invokes existing agent-runtime policies. Source files:

- `agent-runtime/EXECUTION_READINESS_GATES.md`
- `agent-runtime/CONTEXT_AND_MEMORY_POLICY.md`
- `agent-runtime/TOOL_PERMISSION_AND_HOOK_POLICY.md`
- `agent-runtime/ORCHESTRATION_DECISION_POLICY.md`
- `agent-runtime/TRACE_EVAL_GUARDRAIL_POLICY.md`

## Downstream Policy Boundary

Agent runtime policy is downstream of the interview runtime.

It may only be invoked after:

- Problem Frame exists
- Workflow / Trigger / Tool Map exists where relevant
- Eval Design exists
- Verification Method exists
- Evidence Contract exists where relevant
- Approval Boundary exists for side effects
- QA Report does not block transition

Before these exist, the runtime should not produce:

- implementation prompt
- Codex prompt
- Claude task spec
- subagent task
- orchestration plan
- multi-agent architecture

Instead, it should produce the smallest missing artifact or one next-best interview question.

## A. Implementation Prompt

Allowed only when:

- Problem Frame exists
- Eval Design exists
- Verification Method exists
- task boundary exists
- stop condition exists
- QA gate permits execution

## B. Codex / Claude Task Spec

Allowed only when:

- Agent Task Spec fields exist
- Expected Output exists
- Allowed Tools are scoped
- Verification Method exists
- Stop Conditions exist

## C. Subagent Delegation

Allowed only when:

- Scoped Task exists
- Worker Output Contract exists
- Context Boundary exists
- Allowed Tools are defined
- Integration Owner exists

## D. Multi-Agent Orchestration

Allowed only when:

- Multi-Agent Justification exists
- Worker Output Contract exists
- Merge Plan exists
- Iteration Cap / Fallback Behavior exists
- QA gate does not block
- single-agent-first check has been considered

## E. Side-Effectful Action

Allowed only when:

- Approval Boundary exists
- human review requirement is satisfied
- Audit Log path exists
- Rollback Plan exists when applicable

## F. Completion Claim

Allowed only when:

- Verification Output exists
- QA Report passes or warns without critical blockers
- evidence or trace supports completion
