# Evidence Contract

## Confidence

- Level: B
- Rationale: The technique is an adapted playbook term, but it is grounded in W3C PROV, SLSA provenance, and GitHub artifact attestation guidance. The output is a claim-to-evidence matrix that can be inspected for completeness.
- Evidence type: formal standard and official platform docs.
- Known limitations: Strongest for digital artifacts with stable provenance. It is weaker for conversational judgments or claims that depend on tacit context.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Source-of-Truth Map, Log Schema
- Should not be used for: Approving execution alone

## Use Case

Use when a claim, output, or acceptance decision must be tied to specific evidence before it is trusted.

## Inputs

- Claim class.
- Candidate evidence sources.
- Artifact or trace references.
- Approval or acceptance boundary.

## Seeds

- What claim is being made?
- What evidence class supports this claim?
- Is the evidence cryptographic, trace-based, artifact-based, or human approval?
- Which evidence is mandatory before acceptance?
- What evidence is missing right now?

## Procedure

1. Identify the claim type and the minimum evidence class required for that claim.
2. List the evidence sources available for the claim.
3. Mark which sources are primary, derived, or approval evidence.
4. Record the acceptance rule that says when the claim can pass.
5. Record the gap if the claim cannot be supported yet.

## Outputs

- A claim-to-evidence contract with evidence class, sources, gaps, and acceptance rule.

## Eval

- Pass criteria: every claim has a declared evidence class, named sources, and a clear acceptance rule.
- Weak signal: the contract lists evidence categories but does not say what is required to pass.
- Failure signal: a reviewer can approve the claim without the evidence the contract says is mandatory.
- Reviewer questions: Which claim type is this? Which evidence source wins if sources conflict?

## Red Test

- Remove one required evidence source and check whether the claim still appears approvable. If it does, the contract is too loose.

## Sources

- URL: https://dvcs.w3.org/hg/prov/raw-file/default/model/prov-dm.html
- URL: https://slsa.dev/spec/v1.1/provenance
- URL: https://docs.github.com/en/actions/concepts/security/artifact-attestations
