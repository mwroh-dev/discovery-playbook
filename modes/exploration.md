# Exploration

id: exploration
name: Exploration
purpose: Expand the possibility space before locking the problem frame.

use_when:
  - The user has an idea but has not selected the problem.
  - The user wants to compare directions or identify opportunities.
  - The user asks whether something is worth exploring.

do_not_use_when:
  - The user needs a hard gate, approval boundary, or execution spec now.
  - The problem frame is already locked and the next need is workflow shaping.

entry_signals:
  - "이거 해볼 만할까?"
  - "아이디어를 넓혀줘"
  - "어떤 방향이 가능하지?"

negative_signals:
  - A single target user and failure condition are already fixed.
  - The user asks for Codex-ready execution.
  - The user asks to review a specific artifact.

required_inputs:
  - Idea or opportunity statement

optional_inputs:
  - Target audience hypotheses
  - Market or workflow context
  - Constraints

primary_artifacts:
  - Opportunity Map
  - Candidate Directions
  - Bottleneck Hypotheses

source_modules:
  - playbook/01-problem-framing/module.md
  - playbook/02-stakeholder-reality-map/module.md

technique_families:
  - Trade-off map
  - Stakeholder map
  - Proxy detection

minimal_questions:
  - What possibility are we expanding?
  - Which audience or workflow might care?
  - What would make this direction not worth pursuing?

exit_gate:
  - At least two candidate directions and one selection criterion are explicit.

common_misroutes:
  - Prematurely locking a problem frame.
  - Generating implementation tasks before comparing options.

next_modes:
  - framing
  - critique
  - orientation

## Technique Protocol

- Default starting technique: double-diamond.
- Primary techniques: double-diamond, jobs-to-be-done, contextual-inquiry.
- Supporting techniques: stakeholder-mapping, design-thinking.
- When to switch technique: switch when the current technique cannot produce the required artifact, when evidence is missing, or when the user state matches a stronger technique in TECHNIQUE_MAP.
- Allowed question types: clarification, evidence probe, incident probe, workflow probe, assumption probe, artifact-completion probe.
- Forbidden question types: generic coaching questions, leading questions, implementation-prompt requests before framing/eval gates, red-team attacks without a target artifact.
- Required artifact: Opportunity Map.
- Exit gate: Candidate directions and uncertainty list exist.
- Common technique misuse: Narrowing to one implementation before exploring alternatives.

## QA Hook

- Artifact to QA: Opportunity Map
- Likely Ambiguity Types: generality, scope ambiguity, evidence ambiguity
- Quality Dimensions To Check: clarity, necessity, evidence sufficiency
- Requirement Smells To Check: comparative phrases, superlatives
- Gate-Blocking QA Failures: candidate directions missing, uncertainty list missing
- Next-Best-Question Policy: Ask the question that separates the highest-value candidate direction.
- Min Quality Band For Transition: 3 for Framing

