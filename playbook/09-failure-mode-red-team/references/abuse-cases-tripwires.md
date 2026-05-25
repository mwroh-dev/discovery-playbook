# Abuse Cases + Tripwire Rules

## Source

- URL: https://cheatsheetseries.owasp.org/cheatsheets/Abuse_Case_Cheat_Sheet.html
- URL: https://www.acsac.org/2001/abstracts/thu-1530-b-mcdermott.html
- URL: https://cdn.openai.com/pdf/18a02b5d-6b67-4cec-ab64-68cdfbddebcd/preparedness-framework-v2.pdf
- URL: https://openai.com/index/how-we-monitor-internal-coding-agents-misalignment/
- Type: security cheat sheet, conference abstract, framework PDF, safety monitoring article
- Author / Org: OWASP; John McDermott / ACSAC; OpenAI
- Year: 2001, 2026 where available
- Original language: English

## Why Relevant

Abuse cases and tripwires convert threat imagination into concrete detection, mitigation, and stop rules.

## Key Ideas

- Security requirements are too vague unless grounded in abuse cases.
- Assurance arguments should connect scenarios to safeguards.
- Canary evaluations and runtime monitoring can test controls.
- Coding-agent monitoring taxonomies can become red-team checklists.

## Related Techniques

- Abuse Case Catalog
- Tripwire Rules
- Must-Stop-If

## Raw Notes

- Abuse cases should be tied to business context and feature scope.
- Tripwires should define signal, threshold, stop action, and escalation path.
- Some events should hard-stop rather than alert only.

## Follow-up Questions

- Which safeguard claims need canary-style evaluation?
- Which failure categories should be hard-stopped?
