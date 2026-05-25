# Requirement Smell Checks

Smell detection is a warning signal unless tied to a blocker rule.

## subjective language

- Definition: Subjective word with no criterion.
- Method / Theory Reference: Subjective Language Smell
- Examples: intuitive, easy, high quality
- Why It Matters: Blocks verifiability.
- Detection Heuristic: flag adjectives without threshold
- Recommended Rewrite: Replace with observable criterion.
- Related Quality Dimensions: verifiability, testability
- Gate Effect: warning

## vague pronouns

- Definition: Pronoun or referent lacks antecedent.
- Method / Theory Reference: Vague Pronoun Smell
- Examples: it, they, this
- Why It Matters: Creates reference ambiguity.
- Detection Heuristic: flag pronouns with multiple referents
- Recommended Rewrite: Replace with named actor/object.
- Related Quality Dimensions: clarity, traceability
- Gate Effect: warning

## ambiguous adverbs/adjectives

- Definition: Modifier lacks measurable threshold.
- Method / Theory Reference: Ambiguous Adverb/Adjective Smell
- Examples: quickly, reliably, minimal
- Why It Matters: Hides quality bar.
- Detection Heuristic: flag degree modifiers
- Recommended Rewrite: Add threshold or rubric anchor.
- Related Quality Dimensions: verifiability
- Gate Effect: warning

## open-ended non-verifiable terms

- Definition: Completion cannot be determined.
- Method / Theory Reference: Open-Ended Non-Verifiable Term Smell
- Examples: as needed, etc., appropriate
- Why It Matters: Prevents pass/fail.
- Detection Heuristic: flag open-ended phrases
- Recommended Rewrite: Define closure condition.
- Related Quality Dimensions: completeness, verifiability
- Gate Effect: blocker

## comparative phrases

- Definition: Comparison lacks baseline.
- Method / Theory Reference: Requirements Smells
- Examples: better, faster, more robust
- Why It Matters: No target baseline.
- Detection Heuristic: flag comparative without compared-to
- Recommended Rewrite: Name baseline and delta.
- Related Quality Dimensions: testability
- Gate Effect: warning

## superlatives

- Definition: Best/highest/lowest without scope.
- Method / Theory Reference: Requirements Smells
- Examples: best, maximum, optimal
- Why It Matters: Encourages impossible requirement.
- Detection Heuristic: flag superlatives without scope
- Recommended Rewrite: Define bounded target.
- Related Quality Dimensions: feasibility
- Gate Effect: warning

## loopholes

- Definition: Allows bypass via vague exception.
- Method / Theory Reference: Requirements Smells
- Examples: unless appropriate, where possible
- Why It Matters: Weakens gate.
- Detection Heuristic: flag exception without owner/condition
- Recommended Rewrite: Define exception owner and evidence.
- Related Quality Dimensions: consistency, approval readiness
- Gate Effect: blocker

## incomplete references

- Definition: Source or referent is missing.
- Method / Theory Reference: Requirements Ambiguity Taxonomy
- Examples: the doc, previous rule
- Why It Matters: Breaks traceability.
- Detection Heuristic: flag unnamed sources
- Recommended Rewrite: Name source-of-truth.
- Related Quality Dimensions: traceability
- Gate Effect: blocker

## negative-only statements

- Definition: Only says what not to do.
- Method / Theory Reference: Requirements Elicitation
- Examples: do not fail, avoid bad output
- Why It Matters: No desired behavior.
- Detection Heuristic: flag no positive expected behavior
- Recommended Rewrite: Add positive expected outcome.
- Related Quality Dimensions: clarity, testability
- Gate Effect: warning

## mixed rationale and requirement

- Definition: Reason and requirement are fused.
- Method / Theory Reference: INCOSE Guide to Writing Requirements
- Examples: because users want it, system shall...
- Why It Matters: Makes verification noisy.
- Detection Heuristic: flag because clauses in requirement
- Recommended Rewrite: Separate rationale field.
- Related Quality Dimensions: singularity
- Gate Effect: warning

## multiple requirements in one statement

- Definition: One sentence contains multiple shall/and/or obligations.
- Method / Theory Reference: INCOSE Guide to Writing Requirements
- Examples: do X and Y and Z
- Why It Matters: Breaks singularity.
- Detection Heuristic: flag multiple obligations
- Recommended Rewrite: Split into separate requirements.
- Related Quality Dimensions: singularity, testability
- Gate Effect: warning

## implementation detail mixed into requirement

- Definition: Premature solution embedded in need.
- Method / Theory Reference: Requirements Elicitation
- Examples: use LLM to solve...
- Why It Matters: Locks solution too early.
- Detection Heuristic: flag tool named before problem frame
- Recommended Rewrite: Separate need from solution candidate.
- Related Quality Dimensions: necessity, correctness
- Gate Effect: blocker

## missing verification method

- Definition: No way to check success.
- Method / Theory Reference: NASA Good Requirement Guidance
- Examples: works well, done
- Why It Matters: Blocks execution readiness.
- Detection Heuristic: flag no verification_method
- Recommended Rewrite: Add Verification Method field.
- Related Quality Dimensions: verifiability, testability
- Gate Effect: blocker

## missing owner or approver

- Definition: No responsible actor for decision/action.
- Method / Theory Reference: Stakeholder Mapping
- Examples: someone approves
- Why It Matters: Blocks approval readiness.
- Detection Heuristic: flag missing owner/approver
- Recommended Rewrite: Name owner or approver.
- Related Quality Dimensions: ownership, approval readiness
- Gate Effect: blocker
