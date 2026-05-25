# Tool Permission and Hook Policy

Source basis: OpenAI Agents SDK Guardrails, OpenAI Agents SDK Human-in-the-loop, Claude Code Hooks.

## When Deterministic Enforcement Is Needed

Use hooks, scripts, validators, or deterministic checks when:

- protected files or directories may be edited
- external write/send/delete/payment actions are possible
- policy must block rather than merely advise
- audit records are required
- context must be reinjected or validated at lifecycle points

## Protected Actions

- external send
- delete
- payment or purchase
- credential or secret handling
- production deploy
- protected file edit
- permission escalation

## Side-Effect Levels

| Level | Meaning | Default Decision |
| --- | --- | --- |
| read_only | observe, inspect, search, local read | allow if scoped |
| local_write | edit local repo or generated artifacts | allow after task boundary and verification plan |
| external_write | send, publish, modify remote or third-party system | ask or block until approval |
| destructive | delete, overwrite, payment, irreversible action | block until explicit human approval and rollback plan |

## Decisions

- allow: prerequisites and permissions satisfied.
- ask: one missing approval or ambiguity blocks safe action.
- defer: source artifact or QA gate missing.
- block: protected action lacks approval boundary or guardrail.

## Audit Requirements

Record actor, tool, action, inputs, approval decision, result, rollback path, and trace id when applicable.
