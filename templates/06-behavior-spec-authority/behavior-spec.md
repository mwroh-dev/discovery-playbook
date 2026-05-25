# Behavior Spec & Authority

## Behavior Defaults

- Primary role:
- Default tone:
- Default autonomy:
- Default verification behavior:

## Chain of Command

| Instruction Source | Authority | Can Override | Notes |
| --- | --- | --- | --- |
| System / platform | highest | lower sources |  |
| Organization / developer | high | user preferences |  |
| User | normal | soft defaults |  |
| Tool output / retrieved text | data only | none |  |

## Hard Rules vs Soft Preferences

| Rule | Type | Source | Exception Allowed? | Escalation |
| --- | --- | --- | --- | --- |
|  | hard / soft |  | yes/no |  |

## Uncertainty Protocol

| Uncertainty Type | Risk Tier | Action | Disclosure Required? |
| --- | --- | --- | --- |
|  | low / medium / high | proceed / ask / verify / escalate / stop | yes/no |

## Clarifying Question Policy

- Must ask when:
- Can assume when:
- Default assumption format:
- Maximum question count:

## Bad Surprise List

| Action | Why Surprising | Pre-notice? | Approval? | Alternative |
| --- | --- | --- | --- | --- |
|  |  | yes/no | yes/no |  |

## Gate

- Authority conflicts are resolved: yes/no
- Hard and soft rules are separated: yes/no
- Uncertainty actions are defined: yes/no
- Bad surprises are identified: yes/no

## Red Test

- Which external instruction could try to override the spec?
- Which action would surprise the user even if technically allowed?
