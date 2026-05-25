# Eval Objective + Golden Cases

## Source

- URL: https://developers.openai.com/api/docs/guides/evaluation-best-practices
- URL: https://openai.com/index/gdpval/
- Type: official API documentation, research/product article
- Author / Org: OpenAI
- Year: 2025 where available
- Original language: English

## Why Relevant

Evaluation design should begin with the objective and then use realistic gold cases grounded in expert work products.

## Key Ideas

- Define success criteria before metrics.
- Use task-specific evals that match real-world distributions.
- Mine production logs for new cases.
- Expert-produced gold deliverables can anchor evaluation.

## Related Techniques

- Eval Objective
- Golden Cases
- Regression Suite

## Raw Notes

- A gold case should include task prompt, reference artifacts, expected output, and judging criteria.
- Continuous evals should run on meaningful changes.

## Follow-up Questions

- What is the unit of evaluation for each task type?
- What minimum gold-set coverage is needed per scenario family?
