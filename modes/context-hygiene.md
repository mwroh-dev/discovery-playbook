# Context Hygiene

id: context-hygiene
name: Context Hygiene
purpose: Clean context pollution, stale instructions, skill misrouting, overloaded memory, outdated rules, and source-of-truth drift.

use_when:
  - The user reports stale context, wrong skill routing, repeated drift, or contaminated memory.
  - A long-running workflow needs retained/discarded context rules.
  - The next run needs a clean context pack.

do_not_use_when:
  - The issue is an undefined problem, not context drift.
  - The user asks for general critique of an artifact.

entry_signals:
  - "컨텍스트가 오염되는 것 같아"
  - "계속 딴소리해"
  - "이전 지시를 끌고 와"

negative_signals:
  - No cross-turn or memory issue is present.
  - The user wants fresh ideation.
  - The user asks for a single implementation patch.

required_inputs:
  - Observed drift or context problem
  - Current active objective

optional_inputs:
  - Prior instructions
  - Completed outputs
  - Source-of-truth documents

primary_artifacts:
  - Context Cleanup Notes
  - Active Rules
  - Deprecated Rules
  - Source-of-Truth Map
  - Next-run Context Pack

source_modules:
  - playbook/10-context-skill-hygiene/module.md
  - playbook/05-evidence-contract/module.md
  - playbook/06-behavior-spec-authority/module.md

technique_families:
  - Progressive disclosure
  - Active/completed split
  - Stale rule cleanup
  - Compaction
  - Doc gardening

minimal_questions:
  - What stale rule or context keeps leaking in?
  - What should remain active for the next run?
  - What should be archived or discarded?

exit_gate:
  - Active, deprecated, retained, discarded, and next-run context are separated.

common_misroutes:
  - Treating context drift as model quality only.
  - Adding more context instead of removing stale context.

next_modes:
  - improvement
  - harness
  - framing

## Hardening Requirements

Context-hygiene must classify context before cleanup:

- active
- completed
- deprecated
- stale
- source-of-truth

Every cleanup response must distinguish keep / discard / summarize decisions and produce either a next-run context pack or a cleanup note.

Do not rewrite prompts without failure classification when the context problem comes from a failed prior run.

## Technique Protocol

- Default starting technique: context-hygiene.
- Primary techniques: context-hygiene, evidence-mapping.
- Supporting techniques: after-action-review.
- When to switch technique: switch when the current technique cannot produce the required artifact, when evidence is missing, or when the user state matches a stronger technique in TECHNIQUE_MAP.
- Allowed question types: clarification, evidence probe, incident probe, workflow probe, assumption probe, artifact-completion probe.
- Forbidden question types: generic coaching questions, leading questions, implementation-prompt requests before framing/eval gates, red-team attacks without a target artifact.
- Required artifact: Context Cleanup Notes.
- Exit gate: Keep / discard / summarize / deprecate decisions exist.
- Common technique misuse: Adding more context instead of pruning and setting source precedence.

## QA Hook

- Artifact to QA: Context Cleanup Notes
- Likely Ambiguity Types: context ambiguity, authority ambiguity, reference ambiguity
- Quality Dimensions To Check: context stability, traceability, consistency
- Requirement Smells To Check: incomplete references
- Gate-Blocking QA Failures: active/deprecated rules not separated, source-of-truth missing
- Next-Best-Question Policy: Ask which rule/source remains active for the next run.
- Min Quality Band For Transition: 3 for next mode; 4 for runtime handoff
