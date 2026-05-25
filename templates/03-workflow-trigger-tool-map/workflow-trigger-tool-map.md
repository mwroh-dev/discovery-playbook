# Workflow / Trigger / Tool Map

## Workflow

| Step | Actor | Input | Action | Tool / System | Output | Handoff |
| --- | --- | --- | --- | --- | --- | --- |
| 1 |  |  |  |  |  |  |

## Trigger Map

| Trigger | Type | Source | Required Data | Start / Stop / Escalate | Risk |
| --- | --- | --- | --- | --- | --- |
|  | manual / event / schedule / threshold / external |  |  |  |  |

## Tool Inventory

| Tool | Purpose | Data Access | Permission | Owner | Limitation |
| --- | --- | --- | --- | --- | --- |
|  |  | read / write / delete / send |  |  |  |

## Side-effect Classification

| Action | Side Effect | Reversible? | External? | Approval Needed? | Rollback Path |
| --- | --- | --- | --- | --- | --- |
|  | read / write / delete / payment / external send | yes/no | yes/no | yes/no |  |

## Gate

- Start and end conditions are explicit: yes/no
- Human and system steps are separated: yes/no
- Tool permissions are known: yes/no
- Mutating actions are classified: yes/no

## Red Test

- Which trigger could fire incorrectly?
- Which tool action has the highest unreviewed side effect?
