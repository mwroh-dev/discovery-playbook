# Stakeholder & Reality Map Module

## Metadata

- Module ID: 02-stakeholder-reality-map
- Primary Artifact: Reality Map
- Required Inputs:
  - Problem Frame
  - Initial stakeholder hypothesis
- Optional Inputs:
  - Org chart or process ownership notes
  - Recent incidents
  - Existing metrics or proxy indicators
- Produces:
  - Stakeholder map
  - Assumption ledger
  - Domain gap log
  - Proxy risk notes
  - Critical incident notes
- Enables:
  - Workflow / Trigger / Tool Map
  - Eval Design
  - Approval Matrix
- Do Not Use When:
  - There is no candidate problem frame to test against reality
  - The task is purely internal documentation cleanup with no affected users
- Common Misuse:
  - Treating the requester as the only stakeholder
  - Treating proxy metrics as direct user evidence
- Minimum Viable Output:
  - Direct user or explicit unknown
  - Decision-maker or explicit unknown
  - Operator or explicit unknown
  - One logged assumption
- Strong Completion Signal:
  - A reviewer can identify who uses, approves, operates, benefits, and bears failure cost

## Purpose

Check whether the interview represents the real operating environment, not only the requester, manager, or proxy metric.

## When To Use

- The requester is not the end user.
- Operational, approval, or harm-bearing stakeholders are missing.
- Important claims come from proxies rather than direct experience.

## Interview Flow

1. Build a `Stakeholder Map`.
2. Record unverified claims in the `Assumption Ledger`.
3. Log domain knowledge gaps.
4. Test whether users or metrics are proxies.
5. Anchor the map with recent critical incidents.

## Technique Sequence

- [Stakeholder Map](./stakeholder-map/technique.md)
- [Assumption Ledger](./assumption-ledger/technique.md)
- [Domain Gap Log](./domain-gap-log/technique.md)
- [Proxy Detection](./proxy-detection/technique.md)
- [Critical Incident Interview](./critical-incident-interview/technique.md)

## Outputs

- `Stakeholder Map`
- `Assumption Ledger`
- `Domain Gap Log`
- `Proxy Risk Notes`
- `Critical Incident Notes`

## Gate

Proceed only if direct users, decision-makers, operators, approvers, and affected parties are identified or explicitly marked unknown.

## Stop / Escalate

- Only proxy stakeholders are available.
- Critical domain rules are unknown.
- The target metric may not represent the real outcome.

## Cleanup Rule

Keep verified stakeholder facts active. Keep assumptions in the ledger until validated or retired.
