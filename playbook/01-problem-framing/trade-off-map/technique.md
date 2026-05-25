# Trade-off Map

## Confidence

- Level: A
- Rationale: Trade studies are a formal systems engineering practice, and Pareto trade-off analysis has a strong optimization and design research basis.
- Evidence type: systems engineering handbook, academic design optimization research.
- Known limitations: Weighted trade-off matrices can create false precision when criteria are subjective or weights are politically chosen.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Stakeholder input, Eval Design
- Should not be used for: Making unilateral value trade-offs

## Use Case

Use when stakeholders want incompatible goals such as speed, accuracy, low cost, low risk, full automation, and high control at the same time.

## Inputs

- Candidate solution paths or design choices.
- Decision criteria.
- Constraints and non-goals.
- Stakeholder priorities.

## Seeds

- What gets better if we choose this option?
- What gets worse?
- Which criterion matters most if we cannot optimize all of them?
- Which trade-off is reversible?
- Which trade-off would require stakeholder approval?

## Procedure

1. List candidate options.
2. Define criteria such as speed, quality, cost, risk, reversibility, auditability, and user control.
3. Assign priority or weight only when stakeholders can justify it.
4. Compare options against criteria.
5. Mark structural trade-offs versus reversible trade-offs.
6. Record the selected option and the sacrificed alternatives.

## Outputs

- A trade-off table with options, criteria, priority, decision rationale, and unresolved tensions.

## Eval

- Pass criteria: at least two options are compared against explicit criteria, and the chosen trade-off is stated.
- Weak signal: the map lists pros and cons without a decision rule.
- Failure signal: the selected option claims to optimize every criterion without acknowledging loss.
- Reviewer questions: Are weights justified? Are stakeholder values represented?

## Red Test

- Ask a reviewer to argue for the rejected option. If the map cannot explain why it lost, the trade-off analysis is incomplete.

## Sources

- URL: https://www.nasa.gov/reference/system-engineering-handbook-appendix/
- URL: https://www.nasa.gov/seh/4-4-design-solution-definition
- URL: https://cdfg.mit.edu/publications/interactive-exploration-design-trade-offs
