# Context / Skill Hygiene Module

## Metadata

- Module ID: 10-context-skill-hygiene
- Primary Artifact: Context / Skill Hygiene Rules
- Required Inputs:
  - Active modules or workflow
  - Tools, skills, documents, or memory sources
  - Expected run length or handoff pattern
- Optional Inputs:
  - Existing context logs
  - Skill descriptions
  - Documentation inventory
- Produces:
  - Context loading rules
  - Skill routing rules
  - Context budget
  - Active/completed state split
  - Stale rule cleanup rules
  - Compaction notes
  - Doc gardening plan
  - Cleanup cadence
- Enables:
  - Long-running execution
  - Skill/tool hygiene
  - Future router design
- Do Not Use When:
  - The task is one-shot, stateless, and has no retained context
  - No tools, skills, memory, or documents are involved
- Common Misuse:
  - Keeping completed outputs as active instructions
  - Writing skill descriptions so broad that they trigger everywhere
- Minimum Viable Output:
  - Active context list
  - Completed/archive rule
  - One stale-rule cleanup action
  - Cleanup cadence
- Strong Completion Signal:
  - A reviewer can tell what to keep, load later, summarize, archive, and discard

## Purpose

Prevent stale rules, excessive context, completed work, or broad skill triggers from polluting later execution.

## When To Use

- The task is long-running or multi-stage.
- Skills, tools, memories, or documents are loaded conditionally.
- Old instructions could conflict with current work.

## Interview Flow

1. Define progressive disclosure rules.
2. Treat skill descriptions as routing metadata.
3. Set a context budget.
4. Split active and completed state.
5. Define stale-rule cleanup.
6. Define compaction behavior.
7. Garden docs by role and lifecycle.
8. Set cleanup cadence.

## Technique Sequence

- [Progressive Disclosure](./progressive-disclosure/technique.md)
- [Skill Description as Router](./skill-description-as-router/technique.md)
- [Context Budget](./context-budget/technique.md)
- [Active/Completed Split](./active-completed-split/technique.md)
- [Stale Rule Cleanup](./stale-rule-cleanup/technique.md)
- [Compaction](./compaction/technique.md)
- [Doc Gardening](./doc-gardening/technique.md)
- [Cleanup Cadence](./cleanup-cadence/technique.md)

## Outputs

- `Context Loading Rules`
- `Skill Routing Rules`
- `Context Budget`
- `Active / Completed State Split`
- `Stale Rule Cleanup Rules`
- `Compaction Notes`
- `Doc Gardening Plan`
- `Cleanup Cadence`

## Gate

Proceed only if active instructions, archived notes, retained context, discarded context, and cleanup cadence are explicit.

## Stop / Escalate

- Current rules conflict with stale rules.
- Skill descriptions trigger too broadly.
- Compaction may drop state needed for safe execution.

## Cleanup Rule

At the end of each run, keep only active decisions, open risks, and next actions in active context.
