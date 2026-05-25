# Proxy Detection

## Confidence

- Level: B
- Rationale: The exact label `Proxy Detection` is an adapted playbook term, but it is grounded in credible UX and co-design literature about proxy users, surrogate evidence, and distance from direct experience.
- Evidence type: UX report, academic papers.
- Known limitations: Proxy evidence can be useful for orientation but is weak for pain, risk, and adoption claims if the real target is not observed.


## Decision Role

- Role: supporting_check
- Can block gate: yes
- Can approve execution: no
- Must pair with: Stakeholder Map, Eval Design
- Should not be used for: Rejecting all proxy evidence

## Use Case

Use when a stakeholder, metric, or expert is being treated as a stand-in for the real user or real operating experience.

## Inputs

- Stakeholder map.
- Claims about users, pain, behavior, or outcomes.
- Metrics or reports that may be indirect evidence.
- Knowledge of who actually experiences the workflow.

## Seeds

- Is this claim based on direct experience or a proxy?
- Who is the real target of the claim?
- How far removed is the proxy from the real user or event?
- Is the proxy acceptable for this decision?
- What evidence would be required to close the gap?

## Procedure

1. Tag each claim by evidence type: direct experience, proxy report, expert judgment, metric inference, or assumption.
2. Identify the real target that the claim is meant to represent.
3. Measure how far the proxy is from the real user or event.
4. Mark which claims are acceptable to keep and which require direct evidence.
5. Replan interviews, observations, or tests to replace weak proxies where it matters.

## Outputs

- A proxy register or evidence table with claim, evidence type, real target, proxy distance, and acceptability.

## Eval

- Pass criteria: claims are tagged by evidence type and the most important ones trace back to direct observation or a justified proxy.
- Weak signal: a proxy is treated as equivalent to the real user without explanation.
- Failure signal: pain, risk, or adoption claims rest only on proxies when direct evidence is feasible.
- Reviewer questions: What would change if the proxy were removed? Which claims still need direct observation?

## Red Test

- Replace each proxy-based claim with "we have not observed the real user." If the decision does not change, the proxy was probably overtrusted.

## Sources

- URL: https://media.nngroup.com/media/reports/free/Intranet_Portals-_UX_Design_Experience_from_Real-Life_Projects.pdf
- URL: https://www.sciencedirect.com/science/article/pii/S0953543804000256
- URL: https://www.sciencedirect.com/science/article/pii/S0142694X15000435
