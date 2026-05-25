# Context Hygiene / Source-of-Truth Management

## Name

Context Hygiene / Source-of-Truth Management



## Method / Theory Name

Context Hygiene / Source-of-Truth Management

## Source Quality

D

## Local Adaptation

yes

## Evidence Level

local adapted practice with source-of-truth support

## Gate Impact

can_warn_only; cleanup_rule; cannot approve execution

## Misuse Risk

See Failure Modes and Source Notes. This method must not be used outside its stated source quality and gate impact.

## Eval Implication

Responses using this technique must name the target artifact, quality dimension, ambiguity type, blocker, or smell that the technique is meant to reduce.


## Source Basis

- DAMA reference and master data management: https://www.dama-mn.org/Reference-MDM
- DAMA data management overview: https://dama.org/about-dama/what-is-data-management/
- OMG Wiki authoritative source of truth: https://www.omgwiki.org/MBSE/doku.php?id=mbse%3Aauthoritative_source_of_truth

## Confidence Level

C

## Best Fit Modes

- context-hygiene
- improvement

## Use When

- Separate active, stale, deprecated, retained, and source-of-truth context.
- Prevent old instructions or conflicting sources from contaminating future execution.

## Do Not Use When

- As an excuse to keep all prior context active.
- As a replacement for problem framing or eval design.

## Inputs

- Current objective
- Prior rules or artifacts
- Observed context drift

## Process Steps

1. Identify active objective.
2. List context to keep, discard, summarize, and deprecate.
3. Name authoritative sources and owners.
4. Resolve conflicts or mark unknowns.
5. Create next-run context pack.

## Sample Questions or Prompts

- What rule is still active?
- What should be discarded or deprecated?
- Which source wins if documents conflict?

## Outputs

- Context cleanup notes
- Source-of-truth map
- Next-run context pack

## Related Artifacts

- Context Cleanup Notes
- Active Rules
- Deprecated Rules
- Next-run Context Pack

## Failure Modes

- Adding more context instead of pruning.
- No authority rule.
- Silent deletion of important constraints.

## Eval Criteria

- Keep/discard/summarize/deprecate decisions exist.
- Source-of-truth precedence is explicit.
- Next-run pack is smaller and executable.

## Red Test

Could the next run avoid the observed drift using only this context pack?

## Decision Role

- Role: cleanup_rule
- Can Block Gate: yes
- Can Approve Execution: no
- Must Pair With: evidence-mapping, after-action-review

## Source Notes

Source quality: professional / adapted practice. Confidence is conservative; this card defines operational use inside this repository and does not claim the method alone validates a business or technical decision.
