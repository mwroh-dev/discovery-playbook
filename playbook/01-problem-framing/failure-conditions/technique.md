# Failure Conditions

## Confidence

- Level: B
- Rationale: Failure-condition analysis is grounded in established premortem and FMEA practices, but the current source set combines practitioner and quality-methodology references rather than a single formal standard for this exact playbook technique. The output is still executable and evaluable through concrete failure states, effects, severity, and early warning signals.
- Evidence type: practitioner method, quality engineering methodology reference.
- Known limitations: Premortems can overproduce speculative risks. FMEA can become bureaucratic if severity and detection criteria are not kept practical.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Eval Design, Evidence
- Should not be used for: Quantifying risk without stakeholder review

## Use Case

Use when success criteria exist but the team has not defined what would count as project failure, unacceptable degradation, or a stop condition.

## Inputs

- Problem frame.
- Success criteria.
- Known workflow or system boundary.
- Stakeholder failure costs.

## Seeds

- Imagine this project failed six months after launch. What happened?
- What would users notice first?
- Which failure would be costly, irreversible, unsafe, or trust-damaging?
- What early signal would tell us this failure is starting?
- What condition should stop automation or force redesign?

## Procedure

1. Run a premortem: assume failure has happened and collect causes independently.
2. Convert causes into concrete failure modes.
3. For each failure mode, record effect, severity, detectability, and first observable signal.
4. Mark each as hard failure, degraded acceptable state, or monitoring-only risk.
5. Convert severe failures into eval cases, stop rules, or approval gates.

## Outputs

- A failure-condition table with failure mode, effect, severity, signal, and required response.

## Eval

- Pass criteria: each failure condition has an observable signal and response.
- Weak signal: the condition is phrased as vague dissatisfaction.
- Failure signal: severe failures are documented but not connected to evals, stop rules, or approvals.
- Reviewer questions: Can this failure be detected before harm? Who acts when it appears?

## Red Test

- Ask whether the project could pass all success criteria while still triggering this failure condition. If yes, the eval design has a gap.

## Sources

- URL: https://hbr.org/2007/09/performing-a-project-premortem
- URL: https://asq.org/learn-about-quality/process-analysis-tools/overview/fmea.html
