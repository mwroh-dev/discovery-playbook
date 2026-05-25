# Assumption Ledger

## Confidence

- Level: B
- Rationale: The exact label `Assumption Ledger` is an adapted playbook term, but it is grounded in assumption mapping and validation guidance from practitioner sources. The procedure is executable and the output is inspectable.
- Evidence type: practitioner article, template library.
- Known limitations: A ledger can become a static list if it does not force evidence status, test priority, and ownership.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Evidence Contract
- Should not be used for: Treating assumptions as facts

## Use Case

Use when a discovery thread contains untested beliefs, inferred constraints, or "known" facts that have not been validated.

## Inputs

- Problem frame or request.
- Candidate assumptions.
- Known evidence and evidence gaps.
- People who can validate the assumptions.

## Seeds

- What are we assuming is true?
- What evidence supports this assumption?
- What would make this assumption wrong?
- How important is the assumption if it is wrong?
- What is the next test, and who owns it?

## Procedure

1. List each assumption as a single statement.
2. Attach the current evidence level, if any.
3. Rate impact if wrong and uncertainty separately.
4. Choose the next validation test for the highest-risk assumptions first.
5. Assign an owner and status to each assumption.
6. Convert assumptions that block the frame or eval into explicit follow-up work.

## Outputs

- An assumption ledger with assumption, evidence, impact, uncertainty, next test, owner, and status.

## Eval

- Pass criteria: each assumption has an evidence note, a risk level, and a concrete next test.
- Weak signal: the ledger is only a brainstorm list with no validation priority.
- Failure signal: unvalidated assumptions are presented as facts or requirements.
- Reviewer questions: Which assumption would most change the decision if it failed? Which one is easiest to test first?

## Red Test

- Pick the highest-risk assumption and ask how it could be disproven quickly. If no test exists, the ledger is not operational.

## Sources

- URL: https://www.uxmatters.com/mt/archives/2015/10/identifying-and-validating-assumptions-and-mitigating-biases-in-user-research.php
- URL: https://miro.com/templates/assumption-mapping/
