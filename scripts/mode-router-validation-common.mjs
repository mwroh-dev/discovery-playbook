import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export const root = process.cwd();
export const modes = ["orientation","exploration","framing","shaping","harness","critique","improvement","context-hygiene"];
export const depths = ['level_0', 'level_1', 'level_2'];
export const responsePolicies = ["answer_orientation_with_training_focus","expand_options_without_locking_frame","ask_minimal_framing_questions_first","shape_workflow_and_io_contract","do_not_write_full_codex_prompt_yet","produce_harness_spec_after_prerequisites","lightweight_assumption_proxy_evidence_check","run_full_failure_mode_review","convert_failure_to_regression_and_constraints","route_to_context_hygiene_if_stale_instruction_detected","prefer_smallest_useful_intervention","block_execution_until_approval_boundary_exists","request_missing_artifact_before_critique","defer_architecture_until_eval_burden_visible"];
export const modeFiles = modes.map((mode) => `modes/${mode}.md`);

export function read(path) {
  return readFileSync(join(root, path), 'utf8');
}

export function pathExists(path) {
  return existsSync(join(root, path));
}

export function jsonl(path) {
  return read(path)
    .split('\n')
    .filter((line) => line.trim().length > 0)
    .map((line, index) => {
      try {
        return JSON.parse(line);
      } catch (error) {
        throw new Error(`${path}:${index + 1}: invalid JSON: ${error.message}`);
      }
    });
}

export function markdownFiles(path) {
  return readdirSync(join(root, path)).filter((name) => name.endsWith('.md'));
}

export function fail(errors, message) {
  errors.push(message);
}

export function finish(errors, successMessage) {
  if (errors.length > 0) {
    console.error(`${successMessage.replace('passed', 'failed')} with ${errors.length} issue(s):`);
    for (const error of errors) console.error(`- ${error}`);
    process.exit(1);
  }
  console.log(successMessage);
}
