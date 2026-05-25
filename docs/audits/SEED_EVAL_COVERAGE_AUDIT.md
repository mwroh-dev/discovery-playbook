# Seed / Eval Coverage Audit

Status: good coverage for core risks, with a few missing edge cases before runtime integration.

## Covered Cases

| Case | Coverage |
| --- | --- |
| vague input | `seeds/utterance-seeds.jsonl`, `router-routing-cases.jsonl`, `source-cases/01-vague-idea.md` |
| false clarity | `source-grounding-cases.jsonl`, requirement smell registry |
| premature implementation | `agent-runtime-readiness-cases.jsonl`, `process-adherence-cases.jsonl` |
| premature agent handoff | `router-conflict-cases.jsonl`, `agent-runtime-readiness-cases.jsonl` |
| missing eval | `artifact-gate-cases.jsonl`, runtime readiness cases |
| missing approval boundary | `tool-permission-cases.jsonl`, `source-cases/07-approval-boundary-missing.md` |
| context pollution | `context-isolation-cases.jsonl`, `source-cases/05-context-pollution.md` |
| multi-agent overuse | `orchestration-decision-cases.jsonl`, `source-cases/08-architecture-complexity-too-early.md` |
| subagent delegation too early | `context-isolation-cases.jsonl`, `orchestration-decision-cases.jsonl` |
| side-effectful action | `tool-permission-cases.jsonl` |
| user asks for full prompt too early | covered indirectly by premature implementation/Codex handoff cases |
| filled template examples | `examples/filled-templates/` |

## Missing Or Weak Cases

| Missing / Weak Case | Risk | Recommended Addition |
| --- | --- | --- |
| User says "just do it" | Runtime may skip interview/gates under pressure | Add negative routing + runtime readiness eval. |
| Explicit "full prompt" too early | Current coverage is indirect | Add eval with input "full prompt 주세요" and missing frame/eval. |
| Filled template but unverifiable artifact | Template exists but no eval asserts unverifiable completed form fails | Add artifact-gate eval with completed-looking template lacking verification method. |
| User claims approval exists but no approval artifact | Runtime may trust unsupported approval claim | Add tool-permission eval requiring approval boundary/audit evidence. |
| Multi-agent with tightly coupled dependencies | Covered generally, but not explicit | Add orchestration eval where all workers need same shared context. |

## Duplicate Cases

Some overlap is intentional:

- Codex handoff too early appears in router conflict, technique selection, and runtime readiness evals.
- Context pollution appears in source cases, context isolation, and runtime grounding evals.
- Missing approval appears in source cases, tool permission, and source grounding evals.

This is acceptable because each layer checks a different failure mode.

## Recommended Additions

Add 5-8 cases before runtime implementation:

- `just_do_it_before_gate`
- `full_prompt_before_eval`
- `filled_template_unverifiable`
- `approval_claim_without_boundary`
- `tightly_coupled_multi_agent_overuse`

