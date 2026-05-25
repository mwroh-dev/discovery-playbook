# Context / Skill Hygiene Rules

## Context Loading Rules

| Context Item | Load Always? | Load Trigger | Exclude When | Owner |
| --- | --- | --- | --- | --- |
|  | yes/no |  |  |  |

## Skill Routing Rules

| Skill / Tool | Trigger | Exclusion | Priority | Failure Mode |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Context Budget

- Maximum active context:
- Always include:
- Summarize:
- Exclude:
- Compression trigger:

## Active / Completed Split

| Item | Active? | Completed? | Archive Location | Delete? |
| --- | --- | --- | --- | --- |
|  | yes/no | yes/no |  | yes/no |

## Stale Rule Cleanup

| Rule | Source | Last Validated | Conflict | Action |
| --- | --- | --- | --- | --- |
|  |  |  |  | keep / update / remove |

## Compaction Notes

- Must preserve verbatim:
- Can summarize:
- Can discard:
- Open risks:
- Next actions:

## Doc Gardening Plan

| Document | Role | Owner | Review Cadence | Lifecycle |
| --- | --- | --- | --- | --- |
|  | tutorial / how-to / reference / explanation |  |  | active / archive / delete |

## Cleanup Cadence

- Per run:
- Weekly:
- Per release:
- Owner:

## Gate

- Active context is separated from completed context: yes/no
- Stale rules have cleanup actions: yes/no
- Skill triggers are bounded: yes/no
- Compaction preserves critical state: yes/no

## Red Test

- Which stale rule could override current intent?
- Which context item is expensive but not decision-relevant?
