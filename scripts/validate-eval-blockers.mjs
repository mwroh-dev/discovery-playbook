import { exists, fieldDependencies, finish, jsonl, registryArtifacts, runtimeRecords } from './runtime-normalization-common.mjs';

const errors = [];
const artifacts = registryArtifacts();
const runtimeNames = new Set(runtimeRecords().map((record) => record.name));
const fields = fieldDependencies();
const futureQaBlockers = new Set(['QA Report', 'QA Status', 'future_qa_blocker']);
const namedBlockers = new Set([
  'Acceptance Criteria',
  'Failure Criteria',
  'Success Criteria',
  'Evidence Contract',
  'Evidence Type',
  'Human Review',
  'Allowed Actions',
  'Protected Actions',
  'Multi-Agent Justification',
  'Orchestration Pattern',
  'Explicit Approval',
  'Relevance Filter',
  'Active/Completed Split',
  'Deterministic Enforcement',
  'Guardrail',
  'Fallback',
  'Objective Completion Criteria',
]);

function allowed(value) {
  return artifacts.has(value) || runtimeNames.has(value) || fields.has(value) || namedBlockers.has(value) || futureQaBlockers.has(value);
}

const files = [
  'evals/agent-runtime-readiness-cases.jsonl',
  'evals/orchestration-decision-cases.jsonl',
  'evals/context-isolation-cases.jsonl',
  'evals/tool-permission-cases.jsonl',
  'evals/trace-guardrail-cases.jsonl',
  'evals/cross-layer-edge-cases.jsonl',
];

for (const file of files) {
  if (!exists(file)) {
    errors.push(`Missing eval file: ${file}`);
    continue;
  }
  for (const item of jsonl(file)) {
    const blockers = item.expected_blockers ?? [];
    if (!Array.isArray(blockers)) errors.push(`${file}:${item.id}: expected_blockers must be array`);
    for (const blocker of blockers) {
      if (!allowed(blocker)) errors.push(`${file}:${item.id}: unknown blocker ${blocker}`);
      if (futureQaBlockers.has(blocker) && item.expected_gate_status === 'pass') {
        errors.push(`${file}:${item.id}: future QA blocker cannot be treated as pass before QA layer`);
      }
    }
  }
}

finish(errors, 'Eval blocker validation');
