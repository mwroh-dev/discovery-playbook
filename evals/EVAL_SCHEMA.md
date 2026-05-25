# Eval Schema

Eval cases verify routing correctness, artifact readiness, transition safety, and anti-misrouting behavior.

```json
{
  "id": "router-001",
  "input": "user utterance",
  "given_state": {},
  "expected": {
    "primary_mode": "framing",
    "secondary_modes": ["harness"],
    "depth": "level_1",
    "required_artifacts": ["Problem Frame"],
    "must_not": ["produce_full_codex_prompt"],
    "required_response_policy": "ask_minimal_framing_questions_first"
  },
  "rationale": "why this should route this way",
  "failure_if": ["keyword-only routing"]
}
```
