# Evidence Contract Module

## Metadata

- Module ID: 05-evidence-contract
- Primary Artifact: Evidence Contract
- Required Inputs:
  - Problem Frame
  - Claim types or expected outputs
  - Source-of-truth candidates
- Optional Inputs:
  - Workflow Map
  - Tool logs
  - Existing audit requirements
- Produces:
  - Evidence requirements
  - Trace map
  - Artifact map
  - Outcome map
  - Source-of-truth map
  - Log schema
  - Confidence thresholds
- Enables:
  - Approval Matrix
  - Audit Log Schema
  - Harness Execution
- Do Not Use When:
  - There are no claims, actions, or outputs that require trust
  - The team has not identified any claim types yet
- Common Misuse:
  - Treating model confidence as evidence
  - Treating the latest document as source of truth without conflict rules
- Minimum Viable Output:
  - One claim type
  - Required evidence for that claim
  - Source of truth
  - Low-confidence action
- Strong Completion Signal:
  - A reviewer can reject an unsupported claim using the contract

## Purpose

Define what evidence is required before claims, results, or actions are trusted.

## When To Use

- The system will make claims that affect decisions.
- Actions depend on logs, artifacts, or source-of-truth data.
- Low confidence should block or reroute execution.

## Interview Flow

1. Define evidence requirements by claim type.
2. Map execution traces.
3. Map artifacts to claims.
4. Map outputs to outcomes.
5. Identify source-of-truth priority.
6. Define required log fields.
7. Set confidence thresholds.

## Technique Sequence

- [Evidence Contract](./evidence-contract/technique.md)
- [Trace Mapping](./trace-mapping/technique.md)
- [Artifact Mapping](./artifact-mapping/technique.md)
- [Outcome Mapping](./outcome-mapping/technique.md)
- [Source-of-Truth Map](./source-of-truth-map/technique.md)
- [Log Schema](./log-schema/technique.md)
- [Confidence Threshold](./confidence-threshold/technique.md)

## Outputs

- `Evidence Contract`
- `Trace Map`
- `Artifact Map`
- `Outcome Map`
- `Source-of-Truth Map`
- `Log Schema`
- `Confidence Thresholds`

## Gate

Proceed only if each high-impact claim has a required evidence type and source-of-truth.

## Stop / Escalate

- A claim has no verifiable evidence.
- Source systems conflict without a priority rule.
- Low confidence would still trigger irreversible action.

## Cleanup Rule

Keep evidence requirements active. Archive evidence examples separately from source-of-truth rules.
