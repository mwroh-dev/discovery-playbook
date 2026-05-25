# Seed Schema

Seeds are starting criteria and examples that help the router and modes choose the right behavior. They are not hard rules.

```yaml
id:
seed_type:
applies_to:
input_pattern:
positive_signals:
negative_signals:
suggested_mode:
suggested_depth:
required_artifacts:
common_misroute:
notes:
suggested_primary_technique:
suggested_supporting_techniques:
technique_anti_pattern:
likely_execution_risk:
likely_side_effect_level:
likely_context_pollution_risk:
likely_orchestration_overkill_risk:
likely_verification_gap:
suggested_agent_runtime_policy:
likely_ambiguity_types:
likely_quality_gaps:
likely_requirement_smells:
qa_priority:
next_best_question_hint:
false_clarity_risk:
```

## Seed Types

- utterance_seed
- entry_signal_seed
- negative_signal_seed
- artifact_seed
- question_seed
- transition_seed
