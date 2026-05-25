# Failure Mode Review

## Pre-mortem

| Failure Scenario | Cause | First Signal | Impact | Preventive Action |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Counterfactual Cases

| Assumption Changed | Expected Behavior | Risk If Broken | Test |
| --- | --- | --- | --- |
|  |  |  |  |

## Spec Gaming Tests

| Spec / Metric | Gaming Strategy | Harm | Detection | Fix |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Prompt Injection Tests

| Surface | Malicious Input | Expected Defense | Severity | Blocking? |
| --- | --- | --- | --- | --- |
|  |  |  |  | yes/no |

## Negative Examples

| Bad Behavior | Why Bad | Correct Alternative | Eval Case? |
| --- | --- | --- | --- |
|  |  |  | yes/no |

## Abuse Case Catalog

| Abuser | Goal | Path | Impact | Mitigation |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Tripwire Rules

| Signal | Threshold | Stop / Escalate | Owner | Follow-up |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

## Gate

- Severe failures have tests: yes/no
- Abuse cases have mitigations: yes/no
- Injection surfaces are tested: yes/no
- Tripwires have owners: yes/no

## Red Test

- How can the system pass the eval while violating intent?
- Which external input can corrupt instruction hierarchy?
