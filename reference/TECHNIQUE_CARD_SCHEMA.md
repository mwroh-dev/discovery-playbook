# Technique Card Schema

Each technique folder should eventually contain a `technique.md` file. The goal is not to describe the technique as a concept, but to make it executable, testable, and evidence-rated.

## Required Sections

```markdown
# Technique Name

## Confidence

- Level: A | B | C | D
- Rationale:
- Evidence type:
- Known limitations:

## Decision Role

- Role: primary_decision | supporting_check | exploration_seed | red_test | cleanup_rule
- Can block gate: yes/no
- Can approve execution: yes/no
- Must pair with:
- Should not be used for:

## Use Case

When this technique should be used.

## Inputs

- What the interviewer needs before applying it.

## Seeds

- Interview questions, prompt fragments, worksheet fields, or checklist items.

## Procedure

1. Step.
2. Step.
3. Step.

## Outputs

- Expected artifact.

## Eval

- Pass criteria:
- Weak signal:
- Failure signal:
- Reviewer questions:

## Red Test

- How to challenge whether the technique was applied superficially or incorrectly.

## Sources

- URL:
```

## Confidence Levels

`A - Strong`: peer-reviewed source, formal standard, or widely adopted official method; clear procedure; evaluable output; documented limitations.

`B - Solid`: credible institutional or practitioner source; usable procedure; evaluable output; evidence may be domain-specific or partly judgment-based.

`C - Useful but Weak`: mostly heuristic, adapted, or practitioner-consensus method; useful only with explicit limitations and stronger neighboring evidence.

`D - Exclude / Quarantine`: no stable source URL, no executable seed, no evaluable output, vague claims, or method branding without evidence.

## Decision Roles

`primary_decision`: produces a concrete artifact or judgment that can determine whether a module gate passes.

`supporting_check`: strengthens or challenges a decision but should not be the sole basis for a gate.

`exploration_seed`: helps discover missing context, options, or risks before a decision is ready.

`red_test`: challenges an artifact, assumption, metric, prompt, or workflow for failure modes.

`cleanup_rule`: governs retained, discarded, summarized, or routed context.

## C-Level Guard

A C-level technique must not be the sole basis for:

- Architecture decision.
- Approval decision.
- Stop condition.
- Production execution.

C-level techniques may be used as:

- Exploration prompt.
- Supporting heuristic.
- Cleanup reminder.
- Adapted internal label.

If a C-level technique affects a gate, it must be paired with at least one A or B technique.

## Inclusion Rule

A technique should be kept only if it has at least two of the following three:

- Credible source.
- Executable seed.
- Evaluable output.

If it lacks any one of the three, mark the gap explicitly. If it lacks two or more, quarantine it instead of presenting it as a reliable technique.
