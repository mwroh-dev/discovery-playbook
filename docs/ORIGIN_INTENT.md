# Origin Intent

## Origin Problem

The skill was created because public phrases like:

- "think like a CEO"
- "ask the right questions"
- "AI users need better judgment"
- "delegate to many agents"
- "break large problems into small problems"
- "direct AI even when you do not fully know the domain"

are too compressed and vague.

The project translates those compressed phrases into an operational thinking harness.

## Core Motivation

The user wants to build a process for:

- asking better questions under uncertainty
- delegating work to AI without losing strategic view
- turning vague goals into verifiable artifacts
- identifying what must be known, what can be delegated, and what must be validated
- reducing ambiguity through structured interview
- maintaining meta-level oversight while breaking large problems into smaller tasks
- using analogies from engineering, full-information games, partial-information games, and real-world systems to reason better
- making "right question" concrete enough to be practiced, evaluated, and improved

## Original High-Level Concerns

### 1. CEO-like AI Delegation

The user is trying to understand what it means to "think like a CEO" when using AI:

- not micromanaging every step
- not blindly delegating
- setting objective, constraints, success criteria, evaluation method, and escalation boundary
- knowing when to ask, when to decide, and when to delegate

### 2. Full Information vs Partial Information

The user is comparing:

- AlphaGo / Go-like full-information problems
- StarCraft-like partial-information problems
- real-world projects where goals, evidence, stakeholders, and constraints are incomplete

The skill must help distinguish:

- when precise instruction is possible
- when probes and assumption ledgers are needed
- when uncertainty must be explicitly managed

### 3. Delegation Under Ignorance

The user wants to know:

- how to direct AI when they do not fully understand the domain
- what they must know themselves
- what can be delegated
- what must be validated through evidence, expert input, or evals

### 4. Meta-view While Decomposing

The user worries that:

- while decomposing large problems into small tasks, they may lose the whole-system view
- while agents focus on local tasks, the human must retain the design-map view
- artifacts and context hygiene must preserve decision anchors

### 5. Novice vs Expert Questioning

The user is asking whether:

- a well-designed harness can help novice users ask near-expert-level questions
- domain experts still have an advantage through better reality coverage, stakeholder understanding, and evaluation judgment
- the skill can narrow the gap by forcing structured uncertainty reduction

### 6. Emerging Phrase Distillation

The user is trying to turn frontier-lab compressed phrases into:

- operating concepts
- capability decomposition
- artifact rules
- QA gates
- practice loops

## Not The Goal

The goal is not:

- to produce shallow prompts
- to ask generic questions
- to route one-line inputs only
- to create an implementation orchestrator
- to make a multi-agent framework
- to replace judgment with templates
- to create a list of "good questions" without decision targets
- to treat agent execution as the default path

## Core Skill Promise

The skill should help the user move from:

```text
vague strategic concern
-> explicit uncertainty
-> right question target
-> artifact
-> QA
-> gate
-> next inquiry or handoff readiness
```

It should not merely classify input. It should improve the user's thinking process.

## Artifact Discipline For High-Level Inquiry

High-level inquiry must not end in abstract advice. It must produce or update a named artifact with required fields, QA checks, and a gate.

Origin-intent and emerging capability artifacts are contracted in `docs/EMERGING_CAPABILITY_ARTIFACT_REGISTRY.md`, templated under `templates/emerging-capability/`, and checked through `qa/EMERGING_CAPABILITY_ARTIFACT_QA_CHECKS.md`.

## Emerging Capability Extension

The original intent also includes the user's desire to reason about future roles, emerging fields, and limits of current human assumptions.

The skill should not only clarify known project requirements. It should also help formulate inquiry paths for unknown or emerging domains while preserving evidence, expert review, and safety boundaries.

## Privacy And Generalization Rule

The skill should avoid detailed real-person examples. It should use anonymous archetypes and generalized scenarios.

The point is to extract reusable inquiry structure, not to analyze real individuals.
