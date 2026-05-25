# Pre-mortem

## Confidence

- Level: B
- Rationale: The exact label is an adapted playbook form of the HBR premortem method. The procedure is well supported as a facilitator technique for surfacing future failure causes, but it is still judgment-heavy and not a formal standard.
- Evidence type: practitioner article.
- Known limitations: It can overproduce speculative risks, drift into generic blame, or miss structural causes unless each failure is tied to an observable signal and a corrective action.


## Decision Role

- Role: red_test
- Can block gate: no
- Can approve execution: no
- Must pair with: Failure Conditions, Eval Design
- Should not be used for: Sole basis for stopping work

## Use Case

Use when a plan looks plausible and you want to find how it fails before launch, handoff, or automation.

## Inputs

- A concrete plan, feature, or decision.
- A target time horizon for failure.
- The people, systems, or customers exposed to the failure.
- Known constraints, assumptions, and dependencies.

## Seeds

- Assume this project failed in six months. What happened?
- What was the first observable sign of failure?
- What assumption turned out to be wrong?
- Which failure would be most costly to users or operators?
- What action would have prevented the failure?

## Procedure

1. State the plan and the failure horizon in one sentence.
2. Ask participants to imagine the project has already failed and list causes independently.
3. Convert each cause into a concrete failure mode with an observable signal.
4. Separate high-impact failures from low-impact annoyances.
5. Turn the severe failure modes into mitigations, eval cases, or stop rules.

## Outputs

- A failure list with cause, signal, impact, and mitigation.

## Eval

- Pass criteria: each failure mode has a concrete signal, a plausible cause, and a next action.
- Weak signal: the output contains only vague risks like "poor communication" or "low adoption."
- Failure signal: no item is actionable or testable.
- Reviewer questions: Would a reviewer know what to watch for first, and who would respond?

## Red Test

- Ask whether the project could still satisfy its success criteria while this failure mode was happening. If yes, the pre-mortem is missing an important control.

## Sources

- URL: https://hbr.org/2007/09/performing-a-project-premortem
