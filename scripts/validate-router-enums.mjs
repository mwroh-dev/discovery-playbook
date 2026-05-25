import { enumValues, exists, finish, jsonl, read, runtimeRecords } from './runtime-normalization-common.mjs';

const errors = [];
const enums = enumValues();

function check(value, enumName, label) {
  if (value === undefined || value === null || value === '') return;
  if (!enums[enumName]?.includes(value)) errors.push(`${label}: invalid ${enumName} value ${value}`);
}

if (!exists('runtime/CANONICAL_ENUMS.md')) errors.push('Missing runtime/CANONICAL_ENUMS.md');

const router = exists('router/ROUTER_DECISION_SCHEMA.md') ? read('router/ROUTER_DECISION_SCHEMA.md') : '';
for (const enumName of ['routing_confidence', 'depth', 'gate_status', 'side_effect_level', 'orchestration_pattern_candidate']) {
  if (!router.includes(enumName) && enumName !== 'gate_status') errors.push(`router schema does not mention ${enumName}`);
}

for (const record of runtimeRecords()) {
  check(record.representation, 'runtime_record_representation', `RUNTIME_RECORD_MAP:${record.name}`);
}

const depthEvalFiles = [
  'evals/router-routing-cases.jsonl',
  'evals/router-conflict-cases.jsonl',
  'evals/negative-routing-cases.jsonl',
  'evals/mode-output-cases.jsonl',
  'evals/artifact-gate-cases.jsonl',
  'evals/transition-cases.jsonl',
];
for (const file of depthEvalFiles) {
  if (!exists(file)) continue;
  for (const item of jsonl(file)) {
    check(item.expected?.depth, 'depth', `${file}:${item.id}`);
  }
}

const runtimeEvalFiles = [
  'evals/agent-runtime-readiness-cases.jsonl',
  'evals/orchestration-decision-cases.jsonl',
  'evals/context-isolation-cases.jsonl',
  'evals/tool-permission-cases.jsonl',
  'evals/trace-guardrail-cases.jsonl',
  'evals/cross-layer-edge-cases.jsonl',
];
for (const file of runtimeEvalFiles) {
  if (!exists(file)) {
    errors.push(`Missing runtime eval file: ${file}`);
    continue;
  }
  for (const item of jsonl(file)) {
    check(item.expected_gate_status, 'gate_status', `${file}:${item.id}`);
    check(item.given_state?.side_effect_level, 'side_effect_level', `${file}:${item.id}`);
    check(item.given_state?.orchestration_pattern_candidate, 'orchestration_pattern_candidate', `${file}:${item.id}`);
  }
}

if (exists('seeds/utterance-seeds.jsonl')) {
  for (const seed of jsonl('seeds/utterance-seeds.jsonl')) {
    check(seed.suggested_depth, 'depth', `seed:${seed.id}`);
    check(seed.likely_side_effect_level, 'side_effect_level', `seed:${seed.id}`);
  }
}

finish(errors, 'Router enum validation');

