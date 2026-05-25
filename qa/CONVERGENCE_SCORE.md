# Convergence Score

Convergence tracks whether ambiguity decreased and verifiability increased across turns.

## Required Fields

- previous score
- current score
- delta
- dimension scores
- ambiguity inventory:
  - resolved
  - unresolved
  - introduced
- requirement smells:
  - resolved
  - unresolved
  - introduced
- blocker count
- evidence gap count
- assumption gap count
- approval gap count
- next best question target
- gate status

## Rules

- Score must be justified by concrete artifact changes.
- Score must not increase only because the model is more confident.
- Score must not increase if new critical ambiguity was introduced.
- Completion cannot be declared if critical blockers remain.
- "Looks good" is not a convergence signal.
- Filled template fields do not prove clarity.
- Method / Theory Reference: Information Gain / Uncertainty Reduction for Clarification; Requirements Ambiguity Taxonomy; Requirements Smells; NASA Good Requirement Guidance.
