# Entrypoint Strategy

This repository has three agent entrypoints because different agents load persistent instructions differently. Keep each entrypoint narrow and avoid duplicating detailed runtime content.

## AGENTS.md

Owns cross-agent repository operation rules.

It should contain:

- project purpose
- repository map
- required workflow for agents
- commands and validation expectations
- do-not rules
- definition of done

It must not contain the full runtime protocol, QA taxonomy, mode catalog, or technique cards.

## CLAUDE.md

Owns Claude Code persistent project memory.

It should contain only instructions Claude should hold in every session:

- this is an interview-first discovery harness
- use `AGENTS.md`, `SKILL.md`, and runtime docs
- keep edits small and validator-backed
- run `npm test`

It must not become a large procedure document. Long procedures belong in `runtime/` or `SKILL.md`.

## SKILL.md

Owns the actual skill execution entrypoint.

It should contain:

- trigger scope
- compact runtime loop
- hard constraints
- source lookup order
- response style
- handoff boundary
- validation expectations

It must not duplicate all source modules, mode files, technique cards, QA files, seeds, evals, or runtime policy documents.

## runtime/

Owns detailed operational protocol:

- execution loop
- session state
- router-to-mode handoff
- mode and technique execution
- artifact update rules
- QA integration
- gate transition
- agent runtime integration
- response composition

## qa/

Owns ambiguity, verifiability, convergence, smell, blocker, false-clarity, and next-question checks.

## agent-runtime/

Owns downstream handoff readiness policy for implementation, delegation, tool use, orchestration, trace, guardrail, and human review.

## Update Rule

When behavior changes:

1. Update source-of-truth docs first.
2. Update `SKILL.md` only if the entrypoint behavior changes.
3. Update `AGENTS.md` only if repo operation rules change.
4. Update `CLAUDE.md` only if Claude persistent memory needs a new always-on rule.
5. Add or update evals and validators with the behavior change.
