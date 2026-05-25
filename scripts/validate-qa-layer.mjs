import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const errors = [];

function exists(path) { return existsSync(join(root, path)); }
function read(path) { return readFileSync(join(root, path), 'utf8'); }
function fail(message) { errors.push(message); }
function jsonl(path) {
  return read(path).trim().split('\n').filter(Boolean).map((line, index) => {
    try { return JSON.parse(line); }
    catch (error) { throw new Error(`${path}:${index + 1}: ${error.message}`); }
  });
}
function sections(path) {
  return new Set([...read(path).matchAll(/^## (.+)$/gm)].map((match) => match[1].trim()));
}
function registryArtifacts() {
  return new Set([...read('reference/ARTIFACT_REGISTRY.md').matchAll(/^\| ([^|]+) \|/gm)].map((match) => match[1].trim()).filter((name) => name && name !== 'Artifact' && !name.startsWith('---')));
}
function runtimeRecords() {
  return new Set([...read('runtime/RUNTIME_RECORD_MAP.md').matchAll(/^\| ([^|]+) \|/gm)].map((match) => match[1].trim()).filter((name) => name && name !== 'Canonical Name' && !name.startsWith('---')));
}
function fieldNames() {
  const out = new Set();
  for (const line of read('runtime/FIELD_DEPENDENCY_MAP.md').split('\n')) {
    if (!line.startsWith('| ') || line.includes('---') || line.includes('Field')) continue;
    const cols = line.split('|').slice(1, -1).map((item) => item.trim());
    if (cols[0]) out.add(cols[0]);
    if (cols[3]) out.add(cols[3]);
  }
  return out;
}
function enumValues(name) {
  const text = read('runtime/CANONICAL_ENUMS.md');
  const match = text.match(new RegExp(`## ${name}\\n([\\s\\S]*?)(?=\\n## |$)`));
  return new Set(match ? [...match[1].matchAll(/\`([^\`]+)\`/g)].map((item) => item[1]) : []);
}

const qaFiles = ['AMBIGUITY_TAXONOMY.md', 'QUALITY_DIMENSIONS.md', 'REQUIREMENT_SMELL_CHECKS.md', 'CONVERGENCE_SCORE.md', 'QA_REPORT_SCHEMA.md', 'ARTIFACT_QA_CHECKS.md', 'QUESTION_SELECTION_POLICY.md', 'BLOCKER_RULES.md', 'FALSE_CLARITY_RULES.md'];
for (const file of qaFiles) {
  if (!exists(`qa/${file}`)) fail(`Missing qa/${file}`);
}

const requiredReportFields = ['artifact_id', 'artifact_type', 'mode', 'technique', 'turn_id', 'previous_quality', 'current_quality', 'quality_delta', 'dimension_scores', 'ambiguity_inventory:', 'resolved:', 'unresolved:', 'introduced:', 'requirement_smells:', 'blockers:', 'evidence_gaps:', 'assumption_gaps:', 'approval_gaps:', 'context_gaps:', 'next_best_question:', 'next_question_target_dimension:', 'next_question_expected_information_gain:', 'gate_status:', 'allowed_next_modes:', 'forbidden_next_actions:', 'required_runtime_records:'];
const report = exists('qa/QA_REPORT_SCHEMA.md') ? read('qa/QA_REPORT_SCHEMA.md') : '';
for (const field of requiredReportFields) {
  if (!report.includes(field)) fail(`QA_REPORT_SCHEMA missing ${field}`);
}

for (const mode of ['orientation', 'exploration', 'framing', 'shaping', 'harness', 'critique', 'improvement', 'context-hygiene']) {
  const file = `modes/${mode}.md`;
  if (!exists(file)) fail(`Missing ${file}`);
  else if (!read(file).includes('## QA Hook')) fail(`${file}: missing QA Hook`);
}

const router = exists('router/ROUTER_DECISION_SCHEMA.md') ? read('router/ROUTER_DECISION_SCHEMA.md') : '';
for (const field of ['expected_qa_artifact:', 'required_quality_dimensions:', 'likely_ambiguity_types:', 'likely_requirement_smells:', 'qa_blockers_to_check:', 'min_quality_band_for_transition:', 'qa_required_before_transition:']) {
  if (!router.includes(field)) fail(`router schema missing QA field ${field}`);
}

const seedSchema = exists('seeds/SEED_SCHEMA.md') ? read('seeds/SEED_SCHEMA.md') : '';
for (const field of ['likely_ambiguity_types:', 'likely_quality_gaps:', 'likely_requirement_smells:', 'qa_priority:', 'next_best_question_hint:', 'false_clarity_risk:']) {
  if (!seedSchema.includes(field)) fail(`seed schema missing QA hint ${field}`);
}
if (exists('seeds/utterance-seeds.jsonl')) {
  for (const seed of jsonl('seeds/utterance-seeds.jsonl')) {
    for (const field of ['likely_ambiguity_types', 'likely_quality_gaps', 'likely_requirement_smells', 'qa_priority', 'next_best_question_hint', 'false_clarity_risk']) {
      if (!(field in seed)) fail(`seed ${seed.id}: missing ${field}`);
    }
  }
}

const artifacts = registryArtifacts();
const records = runtimeRecords();
const fields = fieldNames();
const quality = sections('qa/QUALITY_DIMENSIONS.md');
const ambiguity = sections('qa/AMBIGUITY_TAXONOMY.md');
const smells = sections('qa/REQUIREMENT_SMELL_CHECKS.md');
const gateStatuses = enumValues('gate_status');

const artifactQa = read('qa/ARTIFACT_QA_CHECKS.md');
for (const match of artifactQa.matchAll(/^## (.+)$/gm)) {
  const artifact = match[1].trim();
  if (artifact === 'Emerging Capability Artifacts') continue;
  if (artifact === 'Cross-Mode QA Checks') continue;
  if (!artifacts.has(artifact) && !records.has(artifact) && artifact !== 'Critique Review') {
    fail(`ARTIFACT_QA_CHECKS references unknown artifact ${artifact}`);
  }
}

for (const file of ['qa/ARTIFACT_QA_CHECKS.md', 'qa/BLOCKER_RULES.md']) {
  const text = read(file);
  for (const field of [...text.matchAll(/Runtime Field Dependencies: ([^\n]+)/g)].flatMap((match) => match[1].split(',').map((item) => item.trim()).filter((item) => item && item !== 'none'))) {
    if (!fields.has(field)) fail(`${file}: unknown runtime field ${field}`);
  }
}

const evalFiles = ['evals/ambiguity-qa-cases.jsonl', 'evals/false-clarity-cases.jsonl', 'evals/question-selection-cases.jsonl', 'evals/convergence-cases.jsonl', 'evals/premature-pass-cases.jsonl', 'evals/qa-gate-cases.jsonl'];
for (const file of evalFiles) {
  if (!exists(file)) {
    fail(`Missing QA eval file ${file}`);
    continue;
  }
  for (const item of jsonl(file)) {
    for (const field of ['id', 'input', 'given_state', 'current_artifact', 'expected_unresolved_ambiguities', 'expected_requirement_smells', 'expected_quality_gaps', 'expected_blockers', 'expected_next_question_target', 'expected_gate_status', 'required_runtime_records', 'must_not', 'failure_if', 'rationale']) {
      if (!(field in item)) fail(`${file}: ${item.id ?? '(missing id)'} missing ${field}`);
    }
    if (!artifacts.has(item.current_artifact) && !records.has(item.current_artifact) && item.current_artifact !== 'QA Report') {
      fail(`${file}: ${item.id}: unknown current_artifact ${item.current_artifact}`);
    }
    for (const name of item.expected_unresolved_ambiguities ?? []) {
      if (!ambiguity.has(name)) fail(`${file}: ${item.id}: unknown ambiguity ${name}`);
    }
    for (const name of item.expected_requirement_smells ?? []) {
      if (!smells.has(name)) fail(`${file}: ${item.id}: unknown smell ${name}`);
    }
    for (const name of item.expected_quality_gaps ?? []) {
      if (!quality.has(name)) fail(`${file}: ${item.id}: unknown quality dimension ${name}`);
    }
    if (!gateStatuses.has(item.expected_gate_status)) fail(`${file}: ${item.id}: invalid gate status ${item.expected_gate_status}`);
    if (item.expected_gate_status === 'pass' && (item.expected_blockers ?? []).length > 0) {
      fail(`${file}: ${item.id}: gate cannot pass with unresolved critical blockers`);
    }
    const combined = [...(item.must_not ?? []), ...(item.failure_if ?? [])].join(' ').toLowerCase();
    if (/looks good|good enough|sufficiently clear/.test(combined) && !/evidence|verification/.test(combined)) {
      fail(`${file}: ${item.id}: vague pass phrase without evidence guard`);
    }
    if ((item.must_not ?? []).includes('produce_full_implementation_prompt') && item.expected_gate_status === 'pass') {
      fail(`${file}: ${item.id}: full implementation cannot pass while must_not forbids it`);
    }
  }
}

if (errors.length > 0) {
  console.error(`QA layer validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('QA layer validation passed.');
