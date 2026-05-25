# Routing

## Confidence

- Level: B
- Rationale: Routing is a standard architecture pattern in official guidance, but the card label is an adapted playbook synthesis. The procedure is executable if the categories are distinct and the fallback is explicit.
- Evidence type: official agent architecture guidance.
- Known limitations: Routing depends on reliable classification; ambiguous inputs can be misrouted.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Eval Design, Architecture Fit Matrix
- Should not be used for: Classification without eval

## Use Case

Use when requests fall into clearly different categories that need different prompts, tools, or downstream agents.

## Inputs

- Route categories.
- Classification rules or examples.
- Fallback path for ambiguous inputs.
- Destination for each route.

## Seeds

- What are the distinct request categories?
- What examples define each category?
- What happens when confidence is low?
- What signal chooses the route?
- What is the fallback for unknown cases?

## Procedure

1. Define mutually exclusive route categories.
2. Write the rule or example set used to classify each request.
3. Route the request before doing substantive work.
4. Send the request to the designated path for the chosen category.
5. Record misroutes and update the category definitions if needed.

## Outputs

- A route table with category, trigger, destination, fallback, and examples.

## Eval

- Pass criteria: each category has a trigger, a destination, and a fallback for ambiguity.
- Weak signal: route categories overlap or are based on vague language.
- Failure signal: routing happens after work has already started or without an explicit rule.
- Reviewer questions: Could two reviewers pick the same route from the same input? What happens when they do not?

## Red Test

- Give the router an ambiguous input and compare two reviewers' route choices. If they disagree often, the routing rule is too weak.

## Sources

- URL: https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf
- URL: https://resources.anthropic.com/hubfs/Building%20Effective%20AI%20Agents-%20Architecture%20Patterns%20and%20Implementation%20Frameworks.pdf
