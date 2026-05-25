# Domain Gap Log

## Confidence

- Level: C
- Rationale: The exact label `Domain Gap Log` is an adapted playbook term. The evidence supports the underlying practice of tracking domain knowledge gaps, but the log format itself is a local operationalization.
- Evidence type: academic papers on domain knowledge gaps.
- Known limitations: The technique can drift into open-ended note-taking unless each gap is typed, owned, and tied to a decision or eval dependency.


## Decision Role

- Role: supporting_check
- Can block gate: yes
- Can approve execution: no
- Must pair with: Assumption Ledger
- Should not be used for: Domain decisions without expert validation

## Use Case

Use when unfamiliar terminology, hidden rules, or missing domain context could cause the team to misread the problem or design the wrong evaluation.

## Inputs

- Problem frame.
- Domain artifacts or policies.
- Stakeholder explanations.
- Access to a domain expert or source of truth.

## Seeds

- Which term do we not understand yet?
- Which rule or constraint is missing?
- What actor, exception, or transition is undocumented?
- Is this a vocabulary gap or a knowledge gap?
- Which gap blocks evaluation or approval design?

## Procedure

1. Capture each gap as a specific term, rule, actor, or constraint.
2. Classify the gap type and the source that should resolve it.
3. Note whether the gap blocks framing, workflow mapping, or evaluation.
4. Assign an owner and a follow-up path for closure or deferral.
5. Recheck the log before finalizing assumptions or automation boundaries.

## Outputs

- A domain gap log with gap type, impact, source, owner, status, and closure path.

## Eval

- Pass criteria: each gap is specific, typed, and assigned to a source or owner.
- Weak signal: the log only says "need more context" without naming the missing context.
- Failure signal: known gaps stay hidden, unlabeled, or unowned while decisions move forward.
- Reviewer questions: Does closing this gap change the problem frame, the workflow map, or the eval design?

## Red Test

- Ask whether each logged gap would change a decision if it were resolved. If not, it may be noise rather than a real gap.

## Sources

- URL: https://www.sciencedirect.com/science/article/pii/S0164121211002561
- URL: https://www.sciencedirect.com/science/article/abs/pii/S0164121208000216
