# Orientation

id: orientation
name: Orientation
purpose: Align the user on how to think, learn, train, or reason about Discovery-to-Harness work before choosing a concrete artifact.

use_when:
  - The user asks how to think about the work.
  - The user asks what skill, mindset, or frontier-style practice to train.
  - The user needs a learning path rather than a project artifact.

do_not_use_when:
  - The user already has a concrete problem and needs scope, gates, or execution boundaries.
  - The user asks for implementation handoff or automation specs.

entry_signals:
  - "어떻게 사고해야 해?"
  - "프론티어식으로 보려면?"
  - "무슨 역량을 길러야 해?"

negative_signals:
  - Specific acceptance criteria are already provided.
  - A tool action or implementation request is the immediate need.
  - The user asks to critique a concrete artifact.

required_inputs:
  - Raw learning or orientation question
  - Known target domain if available

optional_inputs:
  - Prior attempts
  - Current skill gaps
  - Reference examples

primary_artifacts:
  - Thinking Profile
  - Current Gap
  - Training Focus

source_modules:
  - reference/GLOSSARY.md
  - reference/ARTIFACT_REGISTRY.md
  - playbook/01-problem-framing/module.md

technique_families:
  - Problem framing
  - Assumption ledger
  - Context hygiene

minimal_questions:
  - What decision or work do you want this thinking to improve?
  - Are you trying to learn a method, judge a project, or prepare execution?
  - What would better thinking change in the next action?

exit_gate:
  - The user has a named training focus and the next practical artifact is explicit.
  - For high-level strategic inputs, the hidden question and decision target are explicit before full artifactization.

common_misroutes:
  - Treating orientation as a full workshop.
  - Jumping to Harness because the user mentions agents or Codex as an aspiration.

next_modes:
  - exploration
  - framing
  - critique

## Hardening Requirements

Orientation must not stop at explanation.
It must convert abstract language into:

- hidden question
- decision target
- competing interpretations
- candidate artifact
- QA gap
- gate status
- one next-best question

Orientation must not generate:

- generic career advice
- bulk question lists
- full roadmap before decision target
- implementation plan

## Technique Protocol

- Default starting technique: socratic-questioning.
- Primary techniques: socratic-questioning, after-action-review.
- Supporting techniques: semi-structured-interview.
- When to switch technique: switch when the current technique cannot produce the required artifact, when evidence is missing, or when the user state matches a stronger technique in TECHNIQUE_MAP.
- Reflection depth rule: for abstract phrases such as "think like a CEO", "ask the right question", future roles, unknown domains, or delegation under ignorance, start with a reflection scaffold before producing maps, roadmaps, or practice loops.
- Allowed question types: clarification, evidence probe, incident probe, workflow probe, assumption probe, artifact-completion probe.
- Forbidden question types: generic coaching questions, leading questions, implementation-prompt requests before framing/eval gates, red-team attacks without a target artifact.
- Required artifact: Thinking Profile.
- Exit gate: User has selected a training focus or thinking gap, or has selected a decision target that justifies moving to a working artifact.
- Common technique misuse: Turning orientation into a full workshop, generic coaching, or a full capability roadmap before the hidden question and decision target are known.

## QA Hook

- Artifact to QA: Thinking Profile
- Likely Ambiguity Types: pragmatic ambiguity, context ambiguity
- Quality Dimensions To Check: clarity, context stability
- Requirement Smells To Check: subjective language
- Gate-Blocking QA Failures: training focus missing; hidden question missing for high-level inquiry; decision target missing before full artifactization
- Next-Best-Question Policy: Ask one question targeting the hidden question, decision target, or thinking gap that changes next action.
- Min Quality Band For Transition: 3 for Exploration; 3 for Framing
