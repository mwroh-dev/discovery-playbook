# Evidence Contract

## Claim Types

| Claim Type | Required Evidence | Source-of-Truth | Confidence Threshold | Approval Needed? |
| --- | --- | --- | --- | --- |
|  | trace / artifact / log / human approval / external source |  |  | yes/no |

## Trace Map

| Step | Input | Tool / Actor | Decision | Output | Trace ID |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

## Artifact Map

| Artifact | Location | Claim Supported | Reviewer | Retention |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Outcome Map

| Output | Downstream Outcome | Metric / Signal | Lag | Confidence |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Source-of-Truth Map

| Data Type | Primary Source | Conflict Rule | Owner | Refresh Cadence |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Log Schema

| Field | Required? | Purpose | Sensitive? | Retention |
| --- | --- | --- | --- | --- |
| timestamp | yes | event ordering | no |  |
| actor | yes | accountability | maybe |  |
| action | yes | reconstruction | no |  |
| trace_id | yes | correlation | no |  |

## Gate

- High-impact claims have evidence: yes/no
- Source conflicts have rules: yes/no
- Logs support reconstruction: yes/no
- Low confidence blocks risky action: yes/no

## Red Test

- Which claim could be accepted without enough evidence?
- Which source conflict would break trust?
