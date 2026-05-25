import { fail, finish, jsonl, modes, pathExists, read, responsePolicies } from './mode-router-validation-common.mjs';

const errors = [];
const requiredFiles = ['router/ROUTER.md', 'router/ROUTER_DECISION_SCHEMA.md', 'router/conflict-rules.md', 'router/depth-policy.md', 'router/prerequisite-rules.md', 'router/transition-rules.md', 'router/response-policy.md'];
const requiredFields = ['raw_input:', 'detected_intent:', 'primary_mode:', 'secondary_modes:', 'depth:', 'routing_confidence:', 'missing_prerequisites:', 'selected_artifacts:', 'blocked_by:', 'response_policy:', 'next_gate:', 'next_mode_candidates:'];

for (const file of requiredFiles) {
  if (!pathExists(file)) fail(errors, `Missing router file: ${file}`);
}

if (pathExists('router/ROUTER_DECISION_SCHEMA.md')) {
  const schema = read('router/ROUTER_DECISION_SCHEMA.md');
  for (const field of requiredFields) {
    if (!schema.includes(field)) fail(errors, `ROUTER_DECISION_SCHEMA missing ${field}`);
  }
}

if (pathExists('router/response-policy.md')) {
  const text = read('router/response-policy.md');
  for (const policy of responsePolicies) {
    if (!text.includes(policy)) fail(errors, `response-policy.md missing policy ${policy}`);
  }
}

for (const file of ['evals/router-routing-cases.jsonl', 'evals/router-conflict-cases.jsonl', 'evals/negative-routing-cases.jsonl', 'evals/mode-output-cases.jsonl', 'evals/artifact-gate-cases.jsonl', 'evals/transition-cases.jsonl']) {
  if (!pathExists(file)) continue;
  for (const item of jsonl(file)) {
    const expected = item.expected ?? {};
    if (expected.primary_mode && !modes.includes(expected.primary_mode)) fail(errors, `${file}: unknown primary_mode ${expected.primary_mode}`);
    for (const mode of expected.secondary_modes ?? []) {
      if (!modes.includes(mode)) fail(errors, `${file}: unknown secondary mode ${mode}`);
    }
    if (expected.required_response_policy && !responsePolicies.includes(expected.required_response_policy)) fail(errors, `${file}: unknown response policy ${expected.required_response_policy}`);
  }
}

finish(errors, 'Router validation passed.');
