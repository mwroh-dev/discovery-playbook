# Response Policy

Response policies define what the assistant should do or avoid after routing.

- `answer_orientation_with_training_focus`
- `expand_options_without_locking_frame`
- `ask_minimal_framing_questions_first`
- `shape_workflow_and_io_contract`
- `do_not_write_full_codex_prompt_yet`
- `produce_harness_spec_after_prerequisites`
- `lightweight_assumption_proxy_evidence_check`
- `run_full_failure_mode_review`
- `convert_failure_to_regression_and_constraints`
- `route_to_context_hygiene_if_stale_instruction_detected`
- `prefer_smallest_useful_intervention`
- `block_execution_until_approval_boundary_exists`
- `request_missing_artifact_before_critique`
- `defer_architecture_until_eval_burden_visible`

## Policy Notes

- `do_not_write_full_codex_prompt_yet`: block execution prompt generation until frame, eval, and stop boundaries exist.
- `ask_minimal_framing_questions_first`: ask only the smallest set of questions needed to produce a Problem Frame.
- `lightweight_assumption_proxy_evidence_check`: critique assumptions, proxy risk, and evidence without pretending a full red-team is possible.
- `route_to_context_hygiene_if_stale_instruction_detected`: include cleanup when prior context contaminates the current task.
- `defer_architecture_until_eval_burden_visible`: avoid multi-agent architecture decisions until work decomposition and verification burden are known.
