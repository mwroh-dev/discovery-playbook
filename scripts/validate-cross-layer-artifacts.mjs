import { exists, fieldDependencies, finish, jsonl, read, registryArtifacts, runtimeRecords } from './runtime-normalization-common.mjs';

const errors = [];

for (const file of ['runtime/RUNTIME_RECORD_MAP.md', 'runtime/FIELD_DEPENDENCY_MAP.md']) {
  if (!exists(file)) errors.push(`Missing ${file}`);
}

const artifacts = registryArtifacts();
const runtime = runtimeRecords();
const fields = fieldDependencies();
const runtimeNames = new Set(runtime.map((record) => record.name));
const validRepresentations = new Set(['canonical_artifact', 'field_of_existing_artifact', 'runtime_only_record', 'future_qa_artifact']);
const requiredRecords = ['Verification Method', 'Verification Output', 'QA Report', 'Trace Plan', 'Context Boundary', 'Worker Output Contract', 'Merge Plan', 'Audit Log', 'Scoped Task', 'Expected Output', 'Allowed Tools', 'Integration Owner', 'Iteration Cap', 'Fallback Behavior', 'Rollback Plan'];

for (const record of requiredRecords) {
  if (!runtimeNames.has(record)) errors.push(`RUNTIME_RECORD_MAP missing ${record}`);
}

for (const record of runtime) {
  if (!validRepresentations.has(record.representation)) {
    errors.push(`${record.name}: invalid representation ${record.representation}`);
  }
  if (record.representation === 'field_of_existing_artifact' && !artifacts.has(record.parent)) {
    errors.push(`${record.name}: parent artifact missing from registry: ${record.parent}`);
  }
  if (record.representation === 'canonical_artifact' && !artifacts.has(record.name)) {
    errors.push(`${record.name}: canonical artifact missing from registry`);
  }
  if (record.representation === 'future_qa_artifact' && /required before.*(full implementation|execution|completion)/i.test(record.gate)) {
    errors.push(`${record.name}: future QA artifact must not be active required gate before QA layer`);
  }
}

const known = new Set([
  ...artifacts,
  ...runtimeNames,
  ...fields,
  'Acceptance Criteria',
  'Failure Criteria',
  'Success Criteria',
  'Evidence Type',
  'Human Review',
  'Allowed Actions',
  'Protected Actions',
  'Multi-Agent Justification',
  'Orchestration Pattern',
  'Objective Completion Criteria',
  'Technique Map',
  'Relevance Filter',
  'Active/Completed Split',
  'Explicit Approval',
  'Deterministic Enforcement',
  'Guardrail',
  'Fallback',
]);
const evalFiles = [
  'evals/agent-runtime-readiness-cases.jsonl',
  'evals/orchestration-decision-cases.jsonl',
  'evals/context-isolation-cases.jsonl',
  'evals/tool-permission-cases.jsonl',
  'evals/trace-guardrail-cases.jsonl',
  'evals/cross-layer-edge-cases.jsonl',
];

for (const file of evalFiles) {
  if (!exists(file)) {
    errors.push(`Missing eval file: ${file}`);
    continue;
  }
  for (const item of jsonl(file)) {
    for (const key of ['current_artifacts', 'required_artifacts', 'required_runtime_records', 'expected_blockers']) {
      const values = item[key] ?? item.expected?.[key] ?? [];
      if (!Array.isArray(values)) continue;
      for (const value of values) {
        if (!known.has(value)) errors.push(`${file}:${item.id ?? item.input}: unknown ${key} reference: ${value}`);
      }
    }
  }
}

const policyText = ['agent-runtime/EXECUTION_READINESS_GATES.md', 'agent-runtime/TRACE_EVAL_GUARDRAIL_POLICY.md'].filter(exists).map(read).join('\n');
for (const record of ['QA Report', 'Verification Output']) {
  if (policyText.includes(record) && !runtimeNames.has(record)) errors.push(`Policy references unsupported runtime record ${record}`);
}

finish(errors, 'Cross-layer artifact validation');
