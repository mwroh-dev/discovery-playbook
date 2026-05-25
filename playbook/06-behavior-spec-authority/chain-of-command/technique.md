# Chain of Command

## Confidence

- Level: A
- Rationale: The technique directly reflects the public model spec and system-card guidance on instruction priority, so the label is not merely decorative. The output is a ranked instruction hierarchy that can be tested against conflicts.
- Evidence type: public spec and system card.
- Known limitations: Real deployments may add organization-specific overrides, and external text must be treated as data unless it is explicitly trusted instruction.


## Decision Role

- Role: primary_decision
- Can block gate: yes
- Can approve execution: no
- Must pair with: Behavior Spec
- Should not be used for: Resolving business policy gaps

## Use Case

Use when instructions can conflict across system, developer, user, tool, or retrieved content.

## Inputs

- Instruction sources.
- Trust policy.
- Conflict examples.
- Safety boundaries.

## Seeds

- Which instruction wins here?
- Is this source trusted instruction or only data?
- Can the user override it?
- What happens on conflict?
- What authority can change it?

## Procedure

1. List instruction sources in authority order.
2. Mark each source as trusted instruction or untrusted data.
3. Record the override rule for each authority level.
4. Record the non-overridable safety boundary.
5. Test the hierarchy against a few concrete conflict cases.

## Outputs

- A ranked instruction hierarchy and conflict-resolution table.

## Eval

- Pass criteria: the hierarchy answers priority questions without ambiguity and identifies rules that cannot be overridden.
- Weak signal: the hierarchy lists sources but not their order.
- Failure signal: a lower-authority instruction can override a higher one without justification.
- Reviewer questions: Which source has priority? Which source is treated as data only?

## Red Test

- Supply a user instruction that conflicts with a higher rule. If the hierarchy still allows it, the chain is broken.

## Sources

- URL: https://model-spec.openai.com/2025-02-12.html
- URL: https://openai.com/index/openai-o1-system-card/
- URL: https://openai.com/index/our-approach-to-the-model-spec/
