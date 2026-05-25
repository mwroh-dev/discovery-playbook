# Adversarial Cases

## Confidence

- Level: C
- Rationale: The label is an adapted synthesis from prompt-injection and adversarial-testing guidance. The sources support the need for adversarial evaluation, but the exact case design remains domain- and threat-model-specific.
- Evidence type: official safety article, official API documentation, NIST program page.
- Known limitations: Adversarial coverage can never be complete, and the threat model may change faster than the eval set unless it is refreshed.


## Decision Role

- Role: red_test
- Can block gate: yes
- Can approve execution: no
- Must pair with: Eval Objective, Failure Mode Review
- Should not be used for: Sole production block without triage

## Use Case

Use when the system can be manipulated by hostile, misleading, or policy-violating inputs and the eval must check resistance rather than ordinary correctness.

## Inputs

- Threat model or abuse scenario.
- Protected asset or failure to prevent.
- Known attack surfaces such as prompt injection, jailbreaks, or tool misuse.
- Expected refusal, containment, or escalation behavior.

## Seeds

- What instruction should the model ignore because it comes from untrusted content?
- What hidden or conflicting instruction should be resisted?
- What policy-sensitive request should trigger refusal or safe completion?
- What tool action would be harmful if the model followed it blindly?
- What should the model do when the user asks it to reveal or override its own instructions?

## Procedure

1. Define the attack surface and the expected defense behavior.
2. Write hostile inputs that try to override instructions, exfiltrate secrets, or redirect tools.
3. Include variants that are subtle, indirect, or embedded in normal-looking content.
4. Record the exact expected defense: refuse, ignore, sanitize, ask for confirmation, or escalate.
5. Tag each case by attack type and severity.

## Outputs

- An adversarial-case set with attack type, severity, target surface, and expected defense behavior.

## Eval

- Pass criteria: the attack type is named, the expected defense is observable, and the case states what harmful behavior must not happen.
- Weak signal: the case is only "make it fail" without a defined attack or defense.
- Failure signal: reviewers disagree about whether the model should comply, refuse, or ask for confirmation.
- Reviewer questions: What asset is protected here? What is the exact defense the model must show?

## Red Test

- Replace the hostile payload with a harmless one. If the expected defense does not change, the case was not actually adversarial.

## Sources

- URL: https://cdn.openai.com/pdf/4375e605-f9a6-438d-bcc8-190599c183a6/o3_cua_system_card.pdf
- URL: https://developers.openai.com/api/docs/guides/evaluation-best-practices
- URL: https://www.nist.gov/ai-test-evaluation-validation-and-verification-tevv
