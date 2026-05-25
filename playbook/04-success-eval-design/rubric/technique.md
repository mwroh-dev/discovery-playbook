# Rubric

## Confidence

- Level: A
- Rationale: Rubric-based evaluation is a standard and widely adopted judging practice, and the sources support explicit scoring criteria, transparency, and repeatability.
- Evidence type: official product/research article, official API documentation, academic reliability paper.
- Known limitations: Rubrics can become overfit to the examples used to write them, and too much granularity can create false precision.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Human Calibration, Golden Cases
- Should not be used for: Automated approval without evidence

## Use Case

Use when outputs are partly subjective and the team needs a shared scoring standard that different reviewers can apply consistently.

## Inputs

- Eval objective.
- Sample outputs or reference outputs.
- Decision dimensions to score.
- Known failure modes or disqualifiers.

## Seeds

- What dimensions should the reviewer score separately?
- What does a top-score answer do that a mid-score answer does not?
- Which defect should automatically fail the output?
- What is one concrete example of each score level?
- What evidence must the reviewer cite when assigning the score?

## Procedure

1. Choose the scoring shape: binary, ordinal, or point scale.
2. Define each dimension in observable terms.
3. Write one positive and one negative example for the most important scores.
4. Add disqualifying conditions and tie-break rules.
5. Pilot the rubric on sample outputs and revise unclear criteria.

## Outputs

- A scored rubric with dimensions, score anchors, examples, and disqualifiers.

## Eval

- Pass criteria: each score level is defined by observable behavior and at least one example or anchor.
- Weak signal: the rubric uses adjectives like "good" or "high quality" without examples.
- Failure signal: two reviewers score the same output differently and cannot point to a rubric clause that explains the difference.
- Reviewer questions: Can the rubric be applied without guessing author intent? Does every low score have a clear reason?

## Red Test

- Ask a reviewer to score a borderline output without seeing the reference score. If they cannot justify the score from the rubric alone, the rubric is too vague.

## Sources

- URL: https://cdn.openai.com/pdf/d5eb7428-c4e9-4a33-bd86-86dd4bcf12ce/GDPval.pdf
- URL: https://developers.openai.com/api/docs/guides/evaluation-best-practices
- URL: https://repository.upenn.edu/entities/publication/9d20b664-5252-4f55-ab92-81bc9d1f11fc
