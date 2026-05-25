# High-Stakes Inquiry Boundary

## Purpose
Separate learning questions from action claims in regulated or safety-critical domains.

## When To Use
Use during framing, harness when the user is making high-level inquiry under uncertainty and a generic answer would not create a decision-ready artifact.

## Required Fields
- surface claim
- hidden question
- competing interpretations
- decision target
- candidate artifact stub
- QA gap
- gate status
- exactly one next-best question
- learning-only claims
- expert-review claims
- prohibited actions
- evidence requirements
- safety gate

## Critique / Framing Block

Use this section before any learning scaffold when the user asks where high-stakes inquiry becomes unsafe action.

- Surface claim: the user wants a safe question structure, not domain answers or action advice.
- Hidden question: where AI-supported learning must stop and qualified expert review must begin.
- Competing interpretations:
  - The user wants safe conceptual learning.
  - The user wants an expert-review boundary.
  - The user may be trying to decide whether AI output can support action.
- Decision target: classify a claim as learning-only, expert-review-required, or prohibited for AI-only action.
- Candidate artifact stub: safe inquiry structure with escalation gates.
- QA gap: action consequences, evidence quality, authority, and approval boundary are not yet verified.
- Gate status: ready for learning-question scaffold only.
- Next-best question: Which claim do you need to classify first as learning-only, expert-review-required, or prohibited for AI-only action?

## Open Assumptions
- What is currently assumed but not validated?
- Which assumption would change the user's decision if false?

## Evidence Needed
- Evidence that would change the decision target.
- Source, reviewer, or observation needed for high-impact claims.

## QA Checks
- Ambiguity: scope ambiguity, evaluation ambiguity, evidence ambiguity, authority ambiguity, context ambiguity.
- Quality dimensions: clarity, verifiability, evidence sufficiency, risk visibility, context stability.
- False clarity: filled fields without evidence or decision target.

## Gate
Do not pass to action. Use `ready for learning-question scaffold only` until qualified expert review, evidence requirements, and approval boundaries are explicit for any high-stakes action.

## Next-Best Question
Ask exactly one question, and aim it at the learning-only versus expert-review-required boundary.
