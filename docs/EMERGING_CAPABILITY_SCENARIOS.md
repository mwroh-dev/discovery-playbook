# Emerging Capability Scenarios

## Purpose

This layer tests whether the skill can handle vague, high-level, future-facing inquiries where:

- the field is still emerging
- the role name is unstable
- the user lacks domain expertise
- the correct question is not obvious
- the opportunity may be hidden in a weak signal
- the problem may look impossible under current assumptions
- the user needs inquiry structure rather than immediate execution advice

## Core Question

Can the skill help the user move from:

```text
vague emerging signal
-> capability hypothesis
-> uncertainty map
-> learning path
-> evidence requirements
-> ethical/safety boundary
-> experiment or inquiry plan
-> next-best question
```

## Examples Of Emerging Signals

Use abstract examples only:

- "When a major AI capability first appears, what role or capability should a practitioner anticipate?"
- "Is orchestrator a job, a skill, an operating layer, or several different roles?"
- "Harness engineering seems important, but what sub-skills actually matter?"
- "If AI-native work changes every 6 months, what stable capability should I train?"
- "A technical person becomes interested in an unfamiliar high-specialization domain; what question structure makes exploration possible without overconfidence?"
- "A non-domain expert wants to explore a high-stakes scientific or medical topic; what can be learned independently, and where must expert review appear?"
- "What does it mean to challenge an assumed human limit without confusing ambition with evidence?"
- "How should I distinguish a weak emerging signal from hype?"
- "How can I decide which learning bet compounds across multiple possible futures?"

## Not The Goal

The goal is not:

- prediction theater
- founder worship
- science-fiction ideation
- public-person biography analysis
- medical self-experimentation advice
- domain overconfidence
- generic career advice
- asking many questions without decision targets
- producing a trend list without artifact, QA, or gate

## Core Output

The skill should produce one or more of:

- Emerging Signal Map
- Role Decomposition Map
- Capability Path Map
- Known / Unknown / Must Validate Map
- Domain Entry Risk Map
- Ethical / Safety Boundary
- Evidence Requirement Map
- Experiment Ladder
- Retrospective Question Audit
- Long-Horizon Learning Bet Map
- Next-Best Question

## Emerging Capability Artifact Contracts

Emerging capability scenarios must use artifact contracts from `docs/EMERGING_CAPABILITY_ARTIFACT_REGISTRY.md`.

If an example expects a new high-level inquiry artifact, the artifact must be registered, templated under `templates/emerging-capability/`, and covered by `qa/EMERGING_CAPABILITY_ARTIFACT_QA_CHECKS.md` before it is used as an expected output.

## Privacy And Generalization Rule

Use generalized or anonymous scenarios only. If a real-world inspiration exists, abstract it into a reusable inquiry pattern:

- What can be learned independently?
- What requires expert review?
- What evidence is needed?
- What actions are out of scope?
- What safety or ethical gate must exist?

Do not name real people, analyze personal strategy, infer private motives, or use anecdotes as proof.

## High-Stakes Boundary

For medicine, biotechnology, law, finance, safety, or regulated infrastructure, produce only inquiry structure. Require expert review, evidence boundaries, and ethical/safety gates. Do not provide action advice or suggest self-experimentation.
