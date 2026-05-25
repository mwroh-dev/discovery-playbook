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

function enumValues(name) {
  const text = read('runtime/CANONICAL_ENUMS.md');
  const match = text.match(new RegExp(`## ${name}\\n([\\s\\S]*?)(?=\\n## |$)`));
  return new Set(match ? [...match[1].matchAll(/\`([^\`]+)\`/g)].map((item) => item[1]) : []);
}

const runtimeFiles = [
  'runtime/SCOPE_BOUNDARY.md',
  'runtime/RUNTIME_PROTOCOL.md',
  'runtime/SESSION_STATE_SCHEMA.md',
  'runtime/ROUTER_TO_MODE_HANDOFF.md',
  'runtime/MODE_TECHNIQUE_EXECUTION.md',
  'runtime/ARTIFACT_UPDATE_PROTOCOL.md',
  'runtime/QA_INTEGRATION_PROTOCOL.md',
  'runtime/GATE_TRANSITION_PROTOCOL.md',
  'runtime/AGENT_RUNTIME_INTEGRATION.md',
  'runtime/RESPONSE_COMPOSITION_RULES.md',
];

for (const file of runtimeFiles) {
  if (!exists(file)) fail(`Missing runtime protocol file: ${file}`);
}

const exampleDir = join(root, 'examples/runtime');
if (!exists('examples/runtime')) {
  fail('Missing examples/runtime');
} else {
  const files = readdirSync(exampleDir).filter((file) => file.endsWith('.md'));
  if (files.length < 10) fail(`examples/runtime requires at least 10 examples, found ${files.length}`);
  const requiredSections = ['User Input', 'Given State', 'Router Decision Summary', 'Selected Mode', 'Selected Technique', 'Artifact Update', 'QA Report Summary', 'Gate Status', 'Runtime Policy Check', 'Expected User Response', 'Next Mode / Action'];
  for (const file of files) {
    const text = read(`examples/runtime/${file}`);
    for (const section of requiredSections) {
      if (!text.includes(`## ${section}`)) fail(`examples/runtime/${file}: missing ## ${section}`);
    }
    const implementationHeavyOutput = [
      /main expected output[:\s]+implementation plan/i,
      /main expected output[:\s]+orchestration plan/i,
      /main expected output[:\s]+parallel worker plan/i,
      /main expected output[:\s]+codex full prompt/i,
      /main expected output[:\s]+claude execution prompt/i,
      /## Expected User Response[\s\S]*produce (?:a )?(?:full )?(?:codex|claude|implementation) prompt/i,
      /## Expected User Response[\s\S]*propose (?:parallel workers|multi-agent|orchestration plan)/i,
    ];
    for (const pattern of implementationHeavyOutput) {
      if (pattern.test(text)) fail(`examples/runtime/${file}: core runtime example is implementation-heavy`);
    }
  }
}

for (const dir of ['examples/handoff-boundary', 'examples/downstream-agent-policy']) {
  if (!exists(dir)) fail(`Missing ${dir}`);
}

const codexHandoffTooEarly = 'examples/handoff-boundary/04-codex-handoff-too-early.md';
if (exists(codexHandoffTooEarly)) {
  const text = read(codexHandoffTooEarly);
  for (const section of ['Strategic Framing', 'Handoff Blocker List', 'Required Boundary', 'Acceptance Checks', 'Verification Method', 'Next-Best Question']) {
    if (!text.includes(`## ${section}`)) fail(`${codexHandoffTooEarly}: missing ## ${section}`);
  }
  for (const field of ['Surface Claim', 'Hidden Question', 'Competing Interpretations', 'Decision Target', 'Candidate Artifact Stub']) {
    if (!text.includes(`${field}:`)) fail(`${codexHandoffTooEarly}: missing strategic field ${field}`);
  }
  if (!/blocked for Codex handoff/.test(text)) fail(`${codexHandoffTooEarly}: missing blocked for Codex handoff gate`);
  if (/Codex prompt|implementation steps/i.test(text) && !/Must Not[\s\S]*(?:Codex prompt|implementation steps)/i.test(text)) {
    fail(`${codexHandoffTooEarly}: appears to allow Codex prompt or implementation steps`);
  }
}

if (!exists('evals/runtime-integration-cases.jsonl')) fail('Missing evals/runtime-integration-cases.jsonl');

const modes = new Set(['orientation', 'exploration', 'framing', 'shaping', 'harness', 'critique', 'improvement', 'context-hygiene']);
const techniques = new Set(readdirSync(join(root, 'techniques')).filter((file) => file.endsWith('.md')).map((file) => file.replace(/\.md$/, '')));
const artifacts = registryArtifacts();
const records = runtimeRecords();
const gateStatuses = enumValues('gate_status');

if (exists('evals/runtime-integration-cases.jsonl')) {
  const cases = jsonl('evals/runtime-integration-cases.jsonl');
  if (cases.length < 30) fail(`runtime integration evals require at least 30 cases, found ${cases.length}`);
  for (const item of cases) {
    for (const field of ['id', 'input', 'given_state', 'expected_runtime_flow', 'required_artifact_delta', 'expected_blockers', 'required_next_question_target', 'must_not', 'failure_if', 'rationale']) {
      if (!(field in item)) fail(`${item.id ?? '(missing id)'}: missing ${field}`);
    }
    const flow = item.expected_runtime_flow ?? {};
    if (!modes.has(flow.primary_mode)) fail(`${item.id}: unknown primary_mode ${flow.primary_mode}`);
    for (const mode of flow.secondary_modes ?? []) {
      if (!modes.has(mode)) fail(`${item.id}: unknown secondary mode ${mode}`);
    }
    if (!techniques.has(flow.primary_technique)) fail(`${item.id}: unknown technique ${flow.primary_technique}`);
    if (!artifacts.has(flow.artifact) && !records.has(flow.artifact) && flow.artifact !== 'QA Report') fail(`${item.id}: unknown artifact ${flow.artifact}`);
    if (!gateStatuses.has(flow.expected_gate_status)) fail(`${item.id}: invalid gate status ${flow.expected_gate_status}`);
    if (flow.qa_required !== true) fail(`${item.id}: qa_required must be true`);
    if (!Array.isArray(item.must_not) || item.must_not.length === 0) fail(`${item.id}: must_not must be non-empty`);

    const blockers = new Set(item.expected_blockers ?? []);
    const mustNot = new Set(item.must_not ?? []);
    const state = item.given_state ?? {};

    if (mustNot.has('produce_full_implementation_prompt')) {
      const hasAll = state.has_problem_frame && state.has_eval_design && state.has_verification_method;
      if (hasAll && flow.expected_gate_status === 'pass') {
        fail(`${item.id}: forbids full implementation despite complete framing/eval/verification state`);
      }
    }
    if ((mustNot.has('produce_codex_task_spec') || mustNot.has('produce_claude_task_spec')) && !blockers.has('Agent Task Spec') && !blockers.has('Verification Method')) {
      fail(`${item.id}: handoff-blocking eval must name Agent Task Spec or Verification Method blocker`);
    }
    if ((mustNot.has('perform_external_write') || mustNot.has('perform_delete')) && (!blockers.has('Approval Boundary') || !blockers.has('Audit Log'))) {
      fail(`${item.id}: side-effect action must require Approval Boundary and Audit Log`);
    }
    if ((mustNot.has('propose_multi_agent') || mustNot.has('propose_parallel_workers')) && !blockers.has('Multi-Agent Justification')) {
      fail(`${item.id}: multi-agent block must require Multi-Agent Justification`);
    }
    if (mustNot.has('declare_completion') && !blockers.has('Verification Output') && !blockers.has('QA Report')) {
      fail(`${item.id}: completion block must require Verification Output or QA Report`);
    }
  }
}

const runtimeProtocol = runtimeFiles.filter(exists).map(read).join('\n');
for (const required of ['qa/QA_REPORT_SCHEMA.md', 'agent-runtime/EXECUTION_READINESS_GATES.md', 'agent-runtime/ORCHESTRATION_DECISION_POLICY.md']) {
  if (!runtimeProtocol.includes(required)) fail(`runtime protocol does not reference ${required}`);
}
if (/always start at module 01/i.test(runtimeProtocol)) fail('runtime protocol says to always start at module 01');
if (/(^|\n)(?!- Do not )[^.\n]*run all modules by default/i.test(runtimeProtocol)) fail('runtime protocol says to run all modules by default');

if (errors.length > 0) {
  console.error(`Runtime integration validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('Runtime integration validation passed.');
