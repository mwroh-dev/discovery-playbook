# Concept Consistency Audit

> **Status: Superseded — historical snapshot.** From an earlier build phase, before the runtime/QA layers and `SKILL.md` existed. The canonical vocabulary layer it asks for has since been added (`runtime/CANONICAL_TERM_ALIASES.md`, `runtime/CANONICAL_ENUMS.md`) and `npm test` passes. Kept for build history.

Status: partially ready. The repository is conceptually coherent, but runtime integration needs a thin alias/canonical vocabulary layer before final skill construction.

| Inconsistent Term | Files Affected | Recommended Canonical Term | Rename Required? | Notes |
| --- | --- | --- | --- | --- |
| artifact / output / deliverable / result | `README.md`, `ARTIFACT_REGISTRY.md`, mode files, `techniques/*.md`, evals | Artifact | Alias mapping is enough | `Output` is acceptable inside technique cards, but runtime should normalize produced records as artifacts. |
| gate / blocker / blocked_by / stop condition | `GLOSSARY.md`, `router/ROUTER_DECISION_SCHEMA.md`, `agent-runtime/*.md`, eval JSONL | Gate for pass/fail checkpoint; Blocker for unmet prerequisite; Stop Condition for pause/escalate rule | Alias mapping required | Runtime should compute blockers from gates. Do not treat every blocker as a stop condition. |
| QA report / eval result / verification output | `agent-runtime/EXECUTION_READINESS_GATES.md`, `TRACE_EVAL_GUARDRAIL_POLICY.md`, evals | Verification Output for execution evidence; QA Report for structured readiness review; Eval Result for test-case judgment | Rename not required, but registry/template gap exists | These are runtime-required records but not canonical artifacts yet. |
| mode / module | `README.md`, `modes/*.md`, source module dirs | Mode for conversational state; Module for source playbook unit | No rename | Current docs mostly respect this. Runtime must not collapse modes into source modules. |
| technique / method / theory | `techniques/*.md`, `research/METHOD_THEORY_REGISTRY.md`, `modes/TECHNIQUE_MAP.md` | Technique for operational process card; Method/Theory for source-grounded basis | No rename | Technique cards now include `Method / Theory Name`, which is the correct bridge. |
| source quality / confidence level / evidence level | `TECHNIQUE_CARD_SCHEMA.md`, `techniques/*.md`, `research/SOURCE_QUALITY_RUBRIC.md` | Source Quality for source authority; Confidence Level for technique operational confidence; Evidence Level for narrative explanation | Alias mapping required | Runtime should not compare these as the same enum. |
| approval boundary / human review / HITL | `ARTIFACT_REGISTRY.md`, `agent-runtime/*.md`, `research/AGENT_RUNTIME_PRINCIPLES.md` | Approval Boundary for artifact; Human Review / HITL for runtime action | No rename | Human review must be triggered by approval boundary rules, not replace the artifact. |
| context hygiene / context isolation / memory policy | `10-context-skill-hygiene`, `modes/context-hygiene.md`, `agent-runtime/CONTEXT_AND_MEMORY_POLICY.md` | Context Hygiene for cleanup mode; Context Isolation for delegated/noisy runtime boundary | No rename | These are adjacent but distinct. Runtime should use context isolation as an execution policy inside context hygiene or delegation. |
| side effect / tool permission / protected action | `GLOSSARY.md`, `agent-runtime/TOOL_PERMISSION_AND_HOOK_POLICY.md`, evals | Side Effect for state change; Protected Action for action class; Tool Permission for runtime access level | Alias mapping required | Side-effect level should become a router/runtime enum. |
| trace / evidence / audit | `GLOSSARY.md`, `Evidence Contract`, `agent-runtime/TRACE_EVAL_GUARDRAIL_POLICY.md` | Evidence for claim support; Trace for execution event record; Audit Log for approval/action record | No rename | These are complementary, not synonyms. |

## Required Before Runtime

- Add a canonical alias table or constants file for runtime terms.
- Normalize router enum values for side-effect level, runtime gate status, and orchestration pattern.
- Add canonical definitions for `QA Report`, `Verification Output`, `Trace Plan`, and `Context Boundary` if they remain runtime artifacts.

