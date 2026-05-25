# Mode Schema

Modes are conversational thinking protocols. They are not source module categories and they are not keyword buckets.

Each mode file must contain the following contract fields:

```yaml
id:
name:
purpose:
use_when:
do_not_use_when:
entry_signals:
negative_signals:
required_inputs:
optional_inputs:
primary_artifacts:
source_modules:
technique_families:
minimal_questions:
exit_gate:
common_misroutes:
next_modes:
```

## Rules

- A mode selects the thinking state for the next response.
- A mode may reference multiple source modules.
- A mode must name the artifact it is trying to produce or inspect.
- A mode must state when not to use it.
- A mode must expose an exit gate so routing can transition safely.
- A mode must not replace the source playbook.
