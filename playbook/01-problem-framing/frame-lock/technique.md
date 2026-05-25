# Frame Lock

## Confidence

- Level: B
- Rationale: The exact label `Frame Lock` is an adapted playbook term, but it is grounded in credible design-framing and reframing literature. The procedure is executable and the output is evaluable.
- Evidence type: design thinking guide, academic design research.
- Known limitations: Locking a frame too early can create design fixation. This technique must include explicit reopen conditions.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Evidence, Non-goals
- Should not be used for: Final approval or execution authorization

## Use Case

Use when a user request is broad, solution-shaped, or unstable, and the team needs to agree on the current problem frame before moving into evaluation or architecture.

## Inputs

- Initial user request.
- Target user or affected stakeholder.
- Current explanation of the problem.
- Known constraints or non-goals.

## Seeds

- What is the current problem frame in one sentence?
- Who is the frame written for: requester, end user, operator, decision-maker, or affected non-user?
- What evidence supports this frame?
- What would make us reopen this frame?
- What is outside this frame for now?

## Procedure

1. Write the current frame as a single sentence: `For [user], the problem is [problem], because [evidence/context].`
2. Record the boundary: what is included and excluded.
3. Record the evidence behind the frame.
4. Record reopen conditions.
5. Ask the stakeholder to confirm whether this frame is good enough to evaluate against.

## Outputs

- A `Problem Frame` with problem statement, target user, evidence, boundaries, non-goals, and reopen conditions.

## Eval

- Pass criteria: the frame identifies a user, problem, evidence basis, included scope, excluded scope, and reopen trigger.
- Weak signal: the frame is phrased as a solution or implementation task.
- Failure signal: different stakeholders cannot tell whether a new request is inside or outside the frame.
- Reviewer questions: Can this frame be falsified? Can it be reopened when new evidence appears?

## Red Test

- Ask a reviewer to propose three adjacent requests. If the team cannot classify each as inside, outside, or frame-reopening, the frame is not locked.

## Sources

- URL: https://dschool.stanford.edu/s/Facilitators-Guide_Design-Thinking.pdf
- URL: https://www.sciencedirect.com/science/article/pii/S0142694X15000940
- URL: https://www.sciencedirect.com/science/article/pii/S2405872618301114
