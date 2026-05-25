import { depths, fail, finish, jsonl, modes, pathExists, responsePolicies } from './mode-router-validation-common.mjs';

const errors = [];
const files = {
  'evals/router-routing-cases.jsonl': 40,
  'evals/router-conflict-cases.jsonl': 10,
  'evals/negative-routing-cases.jsonl': 10,
  'evals/mode-output-cases.jsonl': 24,
  'evals/artifact-gate-cases.jsonl': 10,
  'evals/transition-cases.jsonl': 10,
};

if (!pathExists('evals/EVAL_SCHEMA.md')) fail(errors, 'Missing evals/EVAL_SCHEMA.md');

for (const [file, minCount] of Object.entries(files)) {
  if (!pathExists(file)) {
    fail(errors, `Missing eval file: ${file}`);
    continue;
  }
  const items = jsonl(file);
  if (items.length < minCount) fail(errors, `${file}: expected at least ${minCount} cases, found ${items.length}`);
  const modeCounts = Object.fromEntries(modes.map((mode) => [mode, 0]));
  for (const item of items) {
    for (const field of ['id', 'input', 'given_state', 'expected', 'rationale', 'failure_if']) {
      if (!(field in item)) fail(errors, `${file}: case missing ${field}`);
    }
    const expected = item.expected ?? {};
    if (!modes.includes(expected.primary_mode)) fail(errors, `${file}: unknown primary_mode ${expected.primary_mode}`);
    modeCounts[expected.primary_mode] = (modeCounts[expected.primary_mode] ?? 0) + 1;
    if (!depths.includes(expected.depth)) fail(errors, `${file}: invalid depth ${expected.depth}`);
    if (!responsePolicies.includes(expected.required_response_policy)) fail(errors, `${file}: unknown response policy ${expected.required_response_policy}`);
    for (const mode of expected.secondary_modes ?? []) {
      if (!modes.includes(mode)) fail(errors, `${file}: unknown secondary mode ${mode}`);
    }
    if ((file.includes('conflict') || file.includes('negative')) && (!Array.isArray(expected.must_not) || expected.must_not.length === 0)) {
      fail(errors, `${file}: conflict/negative case ${item.id} requires non-empty must_not`);
    }
  }
  if (file.includes('router-routing')) {
    for (const mode of modes) {
      if ((modeCounts[mode] ?? 0) < 5) fail(errors, `${file}: ${mode} requires at least 5 routing cases`);
    }
  }
  if (file.includes('mode-output')) {
    for (const mode of modes) {
      if ((modeCounts[mode] ?? 0) < 3) fail(errors, `${file}: ${mode} requires at least 3 mode-output cases`);
    }
  }
}

finish(errors, 'Eval validation passed.');
