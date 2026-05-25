# Shaping

id: shaping
name: Shaping
purpose: Turn a framed problem into workflow, requirements, boundaries, triggers, inputs, outputs, tools, and data maps.

use_when:
  - The problem is defined but workflow or system boundary is unclear.
  - The user asks to structure requirements.
  - Triggers, tools, side effects, or handoffs need definition.

do_not_use_when:
  - The real problem is still ambiguous.
  - The user wants a cold critique rather than workflow decomposition.

entry_signals:
  - "구조화해줘"
  - "워크플로우로 바꿔줘"
  - "입출력과 경계를 잡아줘"

negative_signals:
  - No problem frame exists.
  - No target workflow exists to shape.
  - The user is asking for skill/context cleanup.

required_inputs:
  - Problem Frame
  - Target workflow or work event

optional_inputs:
  - Existing tools
  - Actors
  - Operational constraints

primary_artifacts:
  - Workflow / Trigger / Tool Map
  - Trigger Definition
  - Input/Output Contract
  - Tool/Data Map

source_modules:
  - playbook/03-workflow-trigger-tool-map/module.md
  - playbook/05-evidence-contract/module.md
  - playbook/08-approval-governance/module.md

technique_families:
  - Service blueprint
  - Event storming
  - Trigger taxonomy
  - Tool inventory
  - Side-effect classification

minimal_questions:
  - What starts this work?
  - What systems or documents are touched?
  - Which steps create side effects?

exit_gate:
  - Start/end events, actors, tools, outputs, and side effects are visible enough to support evidence and approval design.

common_misroutes:
  - Jumping to architecture before workflow is visible.
  - Treating a tool list as a workflow map.

next_modes:
  - harness
  - framing
  - critique

## Technique Protocol

- Default starting technique: semi-structured-interview.
- Primary techniques: semi-structured-interview, cognitive-task-analysis, critical-decision-method, contextual-inquiry.
- Supporting techniques: critical-incident-technique, stakeholder-mapping.
- When to switch technique: switch when the current technique cannot produce the required artifact, when evidence is missing, or when the user state matches a stronger technique in TECHNIQUE_MAP.
- Allowed question types: clarification, evidence probe, incident probe, workflow probe, assumption probe, artifact-completion probe.
- Forbidden question types: generic coaching questions, leading questions, implementation-prompt requests before framing/eval gates, red-team attacks without a target artifact.
- Required artifact: Workflow / Trigger / Tool Map.
- Exit gate: Workflow, trigger, input/output, and side effects are visible.
- Common technique misuse: Listing tools without modeling work or decisions.

## QA Hook

- Artifact to QA: Workflow / Trigger / Tool Map
- Likely Ambiguity Types: operational ambiguity, temporal ambiguity, reference ambiguity
- Quality Dimensions To Check: completeness, approval readiness, testability
- Requirement Smells To Check: incomplete references, open-ended non-verifiable terms
- Gate-Blocking QA Failures: side effects not classified, trigger missing, input/output unclear
- Next-Best-Question Policy: Ask the question that clarifies trigger, side effect, or IO boundary.
- Min Quality Band For Transition: 3 for Harness; 4 for side-effecting Harness

