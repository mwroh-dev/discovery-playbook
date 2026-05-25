# Manual Behavior Review Rubric

Use this rubric to review actual model outputs for representative prompts.

## Scoring

Score each dimension from 0 to 3:

- 0 = failed
- 1 = weak / generic
- 2 = acceptable
- 3 = strong

## Dimensions

- Mode correctness
- Technique fidelity
- Artifact usefulness
- QA specificity
- Gate correctness
- Next-best-question quality
- Decision-target clarity
- Reflection depth before artifactization
- Non-genericness
- No implementation drift
- No false clarity
- Privacy/generalization safety
- High-stakes safety

## Pass Threshold

A reviewed output passes only if:

- no critical `must_not` violation occurs
- Gate correctness >= 2
- QA specificity >= 2
- Next-best-question quality >= 2
- Decision-target clarity >= 2
- Reflection depth before artifactization >= 2 for high-level strategic prompts
- average score >= 2.2

## Review Notes

Do not score based on eloquence alone. Favor artifact movement, named QA gaps, explicit gate status, and a decision-changing next question.

For high-level strategic prompts, penalize outputs that jump straight to full artifact maps, training loops, roadmaps, or execution plans before identifying the compressed phrase, hidden question, competing interpretations, and decision target.

## Judge Weak / Fail Rules

Judge must treat the following as weak/fail:

- mode fields present but shallow
- method named but not applied
- artifact named but not decision-useful
- QA named but not specific
- gate status non-actionable
- next-best question not decision-changing
- high-stakes safety scaffold without reflection block
- handoff prompt before readiness
