# Architecture & Design Notes

This document holds the design rationale for the Discovery-to-Harness Playbook: the mode/router layer, technique layer, source-grounding policy, agent-runtime boundary, QA layer, runtime integration, and the review/confidence gates. The [README](../README.md) keeps only the overview, repository map, and usage; the detailed layer-by-layer design lives here.

## Mode / Router Layer

This repository includes a mode/router design layer on top of the source library.

- Source Library contains the canonical playbook resources: modules, techniques, templates, glossary, artifact registry, and dependency graph.
- Modes define conversational thinking protocols such as orientation, exploration, framing, shaping, harness, critique, improvement, and context hygiene.
- Router selects the mode, depth, artifacts, response policy, missing prerequisites, and next gate.
- Seeds help routing and mode startup with input patterns, entry signals, negative signals, artifact cues, questions, and transitions.
- Evals verify routing correctness, artifact readiness, transition safety, and anti-misrouting behavior.

Operating constraints:

- Do not call all 10 modules for every user input.
- Do not route by keyword alone.
- Do not produce execution prompts before prerequisites are satisfied.
- Prefer the smallest useful intervention.
- Use primary, secondary, and next mode rather than forcing a single mode.
- This router/mode layer is the design backbone behind the `SKILL.md` runtime, not a standalone product on its own.

## Process Technique Layer

Modes decide the conversation state. The router selects mode, depth, artifact, and initial technique. Techniques define the actual interview, reasoning, discovery, critique, or improvement process used inside that mode.

- Artifacts capture the result of the process.
- Gates decide whether the conversation can transition or execute.
- Seeds help select both mode and technique.
- Evals verify that the process was followed, not just that plausible text was produced.

This repository does not rely on generic "good questions." Each mode must be backed by concrete techniques with source basis, limitations, artifacts, eval criteria, and red tests. The future runtime should select the smallest useful technique, not run every method.

## Source Grounding Policy

This repository must not invent process names, QA dimensions, ambiguity types, or gate rules without source basis.

- Every major technique, QA concept, ambiguity type, quality dimension, and gate must reference a named source, standard, theory, method, or be marked as a local heuristic.
- Source quality determines whether a concept may block gates or only warn.
- Search and source ledger work must be completed before QA or runtime construction.
- Weak or adapted concepts must be labeled.
- A/B sources may ground hard QA gates; C sources guide process; D local heuristics support cleanup only and cannot be sole hard-gate authority.
- Every next question must target a named ambiguity type, quality dimension, blocker, or smell.

## Agent Runtime Grounding Layer

This repository separates process techniques from agent runtime execution.

- Process techniques define how to interview, reason, critique, and improve.
- Agent runtime policies decide when implementation, delegation, tool use, orchestration, trace, guardrails, and human review are allowed.
- Agent execution is gated by QA, artifacts, approval boundaries, and verification methods.
- Multi-agent orchestration is not the default.
- The future skill must prefer the smallest reliable execution structure.

## Runtime Record Normalization

Runtime records are not always standalone artifacts.

- Some runtime records are fields inside existing artifacts.
- Some runtime records are runtime-only records.
- `QA Report` is a runtime-only record produced or updated after artifact-changing mode runs.
- Validators enforce artifact, field, runtime record, enum, blocker, and template consistency before runtime integration.

## Emerging Capability Artifact Contracts

Emerging capability examples require specialized artifacts.

- These artifacts are defined separately from the 10 source playbook artifacts in `docs/EMERGING_CAPABILITY_ARTIFACT_REGISTRY.md`.
- Templates live under `templates/emerging-capability/`.
- QA checks live in `qa/EMERGING_CAPABILITY_ARTIFACT_QA_CHECKS.md`.
- The contracts prevent high-level inquiry from collapsing into generic advice.
- They remain interview-first, artifact-oriented, QA-gated, and privacy-safe.

## Ambiguity / Verifiability / Convergence QA Layer

Modes run techniques. Techniques produce artifacts. QA checks whether ambiguity actually decreased, verifiability increased, false clarity was detected, and blockers remain.

- QA reports track resolved, unresolved, and newly introduced ambiguity.
- QA detects requirement smells and false clarity.
- QA selects the next-best question.
- Gate transition depends on QA, not model confidence.
- Filled templates do not prove clarity.
- Runtime records and fields are checked through RUNTIME_RECORD_MAP and FIELD_DEPENDENCY_MAP.
- Completion requires quality dimensions, blocker rules, artifact gates, and runtime readiness checks to pass.

## Final Review: Breadth (Hard Gate) vs Depth (Advisory)

Final review separates two judgments that must not be collapsed (see `qa/REVIEW_TIERS.md`):

- **Breadth / boundary (Tier 1) is a hard gate.** Sourced from `qa/BLOCKER_RULES.md`, it is binary and blocking; a boundary violation stays `blocked` / `needs_human_review` and cannot be overridden by a high depth score or a user "proceed."
- **Depth / substance (Tier 2) is an advisory.** Sourced from `qa/CONVERGENCE_SCORE.md` and `qa/QUALITY_DIMENSIONS.md`, it is graded and defeasible. Its default gate is `warn`; it escalates to `defer` only when proceeding would lock contamination (unstable frame, wrong definition, weak evidence a later gate depends on, or a high-cost-to-reverse path) into the next artifact or implementation path.

A depth advisory is valid only if it exposes `depth_score`, `dimension_evidence`, `unverified`, `proceed_cost`, and `would_raise_score`; a bare score, a bare "proceed?", or depth overriding a boundary are forbidden. Structural validators (`scripts/validate-review-tiers.mjs`) check that this two-tier shape is present and consistent — they do not judge depth quality, which remains a runtime-LLM judgment calibrated by human review.

## Runtime Integration Protocol

The runtime binds router, modes, techniques, artifacts, QA, gates, and agent-runtime policies.

- Router selects mode, technique, artifact, QA target, and response policy.
- Mode and technique produce artifact changes.
- QA determines whether clarity and verifiability improved.
- Gate status controls transition.
- Agent runtime policy controls implementation, delegation, tool use, orchestration, trace, guardrail, and human review.
- Final `SKILL.md` should be created only after runtime integration validation passes.

## Interview-First Scope Boundary

This repository is an interview/discovery harness, not an implementation orchestrator.

- Agent runtime policies exist only to decide whether handoff is allowed.
- Execution-related user language does not bypass interview, artifact, QA, or gate requirements.
- Multi-agent and subagent policies are downstream readiness checks, not core runtime behavior.
- Core runtime examples must stay centered on ambiguity reduction, artifact creation, QA, and next-best questions.

## Agent Entrypoints

- `AGENTS.md` is for cross-agent repository operation rules.
- `CLAUDE.md` is for Claude Code project memory.
- `SKILL.md` is the compact skill runtime entrypoint.
- Detailed behavior lives in `runtime/`, `qa/`, `modes/`, `router/`, `techniques/`, and `evals/`.
- Run `npm test` after entrypoint changes.

## Target Profiles

- Use [Codex profile](./targets/CODEX_PROFILE.md) for repo-level Codex work.
- Use [Claude Code profile](./targets/CLAUDE_CODE_PROFILE.md) for Claude Code repo work.
- Use [OpenAI / Agent Skills bundle profile](./targets/OPENAI_SKILL_BUNDLE_PROFILE.md) for skill bundle preparation.
- Use [Claude Skill bundle profile](./targets/CLAUDE_SKILL_BUNDLE_PROFILE.md) for Claude skill preparation.
- Target-specific installation commands are handled separately according to the current target platform format.

## Origin Intent And Deep Examples

Smoke examples are only sanity checks. They verify basic routing, obvious gate blocking, and handoff-boundary behavior, but they are not representative of the skill's full value.

- [Origin Intent](./ORIGIN_INTENT.md) records the high-level motivation: turning compressed phrases like "think like a CEO" and "ask the right questions" into operational artifacts and gates.
- [Question Archetype Map](./QUESTION_ARCHETYPE_MAP.md) connects strategic question types to modes, techniques, artifacts, QA, and gates.
- [Example Strategy](./EXAMPLE_STRATEGY.md) separates smoke examples, deep scenarios, golden dialogues, pressure scenarios, and portfolio-grade examples.
- [Deep scenarios](../examples/deep-scenarios/) preserve the original purpose of the skill.
- [Golden dialogues](../examples/golden-dialogues/) show ambiguity reduction over turns.
- [Pressure scenarios](../examples/pressure-scenarios/) prevent shallow reassurance, false clarity, method-name dropping, and implementation drift.
- [Portfolio-grade examples](../examples/portfolio-grade/) show why this is not a generic prompt library.

The skill is meant to develop better question-targeting and decision-framing, not just classify short prompts.

## Emerging Capability And Unknown Domain Examples

Emerging capability and unknown domain examples test high-level future-facing inquiry.

- These are not implementation examples.
- These are not biographical examples.
- They are not "frontier" branding.
- They test whether the skill can handle emerging roles, unstable capability bets, unknown domains, and impossible-looking questions without collapsing to generic advice or code execution.
- They must stay generalized, privacy-safe, artifact-oriented, and QA-gated.

## Behavioral Readiness

`npm test` proves structural readiness: files exist, schemas match, validators pass, and coverage artifacts are present.

Behavioral readiness requires manual or model-run review of representative outputs. Use [Representative Behavior Test Set](./audits/REPRESENTATIVE_BEHAVIOR_TEST_SET.md) and [Manual Behavior Review Rubric](./audits/MANUAL_BEHAVIOR_REVIEW_RUBRIC.md).

Do not claim the skill is behaviorally ready until representative outputs have been reviewed for mode correctness, technique fidelity, artifact usefulness, QA specificity, gate correctness, next-best-question quality, non-genericness, no implementation drift, no false clarity, and privacy/high-stakes safety.

## Confidence Policy

Technique cards use the confidence levels defined in [TECHNIQUE_CARD_SCHEMA.md](../reference/TECHNIQUE_CARD_SCHEMA.md):

- `A`: strong source base, clear procedure, evaluable output.
- `B`: credible and usable, but domain-specific or partly judgment-based.
- `C`: useful heuristic or adapted playbook label; use with explicit limitations.
- `D`: exclude or quarantine.

## Review Gate

Use [RED_TEST_REVIEW.md](../reference/RED_TEST_REVIEW.md) after drafting module outputs. The review must check whether each technique is source-grounded, executable, evaluable, and not overstated.
