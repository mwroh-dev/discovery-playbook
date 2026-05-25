# Workflow / Trigger / Tool Map Module

## Metadata

- Module ID: 03-workflow-trigger-tool-map
- Primary Artifact: Workflow / Trigger / Tool Map
- Required Inputs:
  - Problem Frame
  - Reality Map or stakeholder notes
- Optional Inputs:
  - Existing SOPs
  - Tool/API inventory
  - Logs or process traces
- Produces:
  - Workflow map
  - Trigger map
  - Tool inventory
  - Side-effect classification
- Enables:
  - Evidence Contract
  - Architecture Fit
  - Approval Matrix
- Do Not Use When:
  - The task has no workflow, trigger, tool, or operational process
  - The current goal is only terminology cleanup
- Common Misuse:
  - Drawing a desired future flow as if it were the current flow
  - Omitting side effects because tools are familiar
- Minimum Viable Output:
  - Start condition
  - End condition
  - At least one actor
  - At least one tool or explicit no-tool statement
  - Side-effect classification for mutating actions
- Strong Completion Signal:
  - A reviewer can locate where automation starts, stops, reads, writes, escalates, and hands off

## Purpose

Map how work starts, moves, touches tools, creates side effects, and ends.

## When To Use

- The workflow crosses people, systems, or documents.
- Automation trigger conditions are unclear.
- Tool permissions or side effects may create risk.

## Interview Flow

1. Map the current service or process.
2. Identify important domain events.
3. Classify start, stop, and escalation triggers.
4. Inventory tools and systems.
5. Classify side effects by risk and reversibility.

## Technique Sequence

- [Service Blueprint](./service-blueprint/technique.md)
- [Process Mapping](./process-mapping/technique.md)
- [Event Storming](./event-storming/technique.md)
- [Trigger Taxonomy](./trigger-taxonomy/technique.md)
- [Tool Inventory](./tool-inventory/technique.md)
- [Side-effect Classification](./side-effect-classification/technique.md)

## Outputs

- `Workflow Map`
- `Trigger Map`
- `Tool Inventory`
- `Side-effect Classification`

## Gate

Proceed only if the start condition, end condition, human steps, system steps, tools, and side effects are visible.

## Stop / Escalate

- The team cannot describe the actual workflow.
- The trigger is too broad or ambiguous.
- Tool side effects cannot be classified.

## Cleanup Rule

Keep the as-is workflow separate from proposed automation changes.
