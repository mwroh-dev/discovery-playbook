# Router

The router selects the smallest useful thinking protocol for the current user input and state.

It decides:

- primary mode
- secondary modes
- depth
- missing prerequisites
- selected artifacts
- blocked actions
- response policy
- next gate
- next mode candidates

## Operating Rules

- Do not route by keyword alone.
- Do not call all 10 source modules for every input.
- Do not produce execution prompts before prerequisites are satisfied.
- Prefer the smallest useful intervention.
- Use primary, secondary, and next modes rather than forcing a single mode.
- Treat seeds as starting criteria, not hard rules.
- Treat evals as checks against premature execution and bad transitions.
