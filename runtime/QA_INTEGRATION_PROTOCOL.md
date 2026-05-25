# QA Integration Protocol

QA runs after artifact-changing mode runs.

## Flow

1. Identify artifact being changed.
2. Run artifact QA checks from `qa/ARTIFACT_QA_CHECKS.md`.
3. Inventory ambiguity using `qa/AMBIGUITY_TAXONOMY.md`.
4. Check quality dimensions using `qa/QUALITY_DIMENSIONS.md`.
5. Check smells using `qa/REQUIREMENT_SMELL_CHECKS.md`.
6. Check false clarity using `qa/FALSE_CLARITY_RULES.md`.
7. Apply blockers from `qa/BLOCKER_RULES.md`.
8. Compute convergence using `qa/CONVERGENCE_SCORE.md`.
9. Produce QA report using `qa/QA_REPORT_SCHEMA.md`.
10. Select next question using `qa/QUESTION_SELECTION_POLICY.md`.

## Rules

- QA report is required after artifact-changing mode runs.
- QA may block transition even if the mode output looks complete.
- QA must name specific ambiguity types, not generic "unclear."
- QA must not use model confidence as evidence.
- QA must select one next-best question unless full interview is requested.

