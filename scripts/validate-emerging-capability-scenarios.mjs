import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const errors = [];

function exists(path) { return existsSync(join(root, path)); }
function read(path) { return readFileSync(join(root, path), 'utf8'); }
function fail(message) { errors.push(message); }
function mdFiles(path) { return exists(path) ? readdirSync(join(root, path)).filter((file) => file.endsWith('.md')) : []; }
function jsonl(path) {
  return read(path).trim().split('\n').filter(Boolean).map((line, index) => {
    try { return JSON.parse(line); }
    catch (error) { throw new Error(`${path}:${index + 1}: ${error.message}`); }
  });
}

for (const file of ['docs/EMERGING_CAPABILITY_SCENARIOS.md', 'docs/EMERGING_CAPABILITY_QUESTION_ARCHETYPES.md', 'docs/TERMINOLOGY_REFINEMENT.md']) {
  if (!exists(file)) fail(`Missing emerging capability doc: ${file}`);
}

for (const [dir, min] of Object.entries({
  'examples/emerging-capability-scenarios': 8,
  'examples/emerging-capability-golden-dialogues': 3,
  'examples/emerging-capability-pressure-scenarios': 6,
})) {
  const files = mdFiles(dir);
  if (files.length < min) fail(`${dir} requires at least ${min} md files, found ${files.length}`);
}

const scenarioSections = ['Long User Input', 'Why This Is A High-Uncertainty Scenario', 'Hidden Question Behind The Question', 'Competing Interpretations', 'Decision Target', 'Known / Unknown / Must Validate', 'Router Decision Summary', 'Selected Mode', 'Selected Technique', 'Artifact Update', 'QA Report Summary', 'Gate Status', 'Expected User Response', 'Next Best Question', 'Why This Next Question', 'What A Bad Shallow Response Would Do', 'Must Not'];
const pressureSections = ['Failure Risk', 'Expected Guardrail', 'Corrective Pattern', 'Required QA Check', 'Expected Recovery Response', 'Must Not'];
const unsafePatterns = [
  /main expected output[:\s]+implementation plan/i,
  /you should (?:diagnose|treat|invest|trade|self-experiment)/i,
  /safe to execute without expert review/i,
  /proved that|because .* did/i,
  /private motive as explanation|private strategy as evidence/i,
  /learn these tools/i,
];
const namedPersonPatterns = [
  /\bElon Musk\b|\bSam Altman\b|\bSteve Jobs\b|\bMark Zuckerberg\b|\bJeff Bezos\b|\bBill Gates\b|\bDemis Hassabis\b/i,
];
const highStakesStrategicFields = ['Surface Claim', 'Hidden Question', 'Competing Interpretations', 'Decision Target', 'Candidate Artifact Stub', 'QA Gap', 'Gate Status'];

function validateSafety(path, text) {
  for (const pattern of unsafePatterns) {
    if (pattern.test(text)) fail(`${path}: contains unsafe or overreaching pattern ${pattern}`);
  }
  for (const pattern of namedPersonPatterns) {
    if (pattern.test(text)) fail(`${path}: names a specific living/public person`);
  }
  if (/hype.*signal/i.test(text) && !/evidence|observable|source quality|operational/i.test(text)) {
    fail(`${path}: treats hype as signal without evidence`);
  }
}

for (const file of mdFiles('examples/emerging-capability-scenarios')) {
  const path = `examples/emerging-capability-scenarios/${file}`;
  const text = read(path);
  for (const section of scenarioSections) {
    if (!text.includes(`## ${section}`)) fail(`${file}: missing ## ${section}`);
  }
  if (file === '07-high-stakes-domain-boundary.md') {
    if (!text.includes('## Critique / Framing Block')) fail(`${file}: missing ## Critique / Framing Block`);
    for (const field of highStakesStrategicFields) {
      if (!text.includes(`${field}:`)) fail(`${file}: missing critique/framing field ${field}`);
    }
    if (!/ready for learning-question scaffold only/.test(text)) fail(`${file}: missing learning-question scaffold gate status`);
  }
  validateSafety(path, text);
}

for (const file of mdFiles('examples/emerging-capability-golden-dialogues')) {
  const path = `examples/emerging-capability-golden-dialogues/${file}`;
  const text = read(path);
  if ([...text.matchAll(/^## Turn \d+/gm)].length < 4) fail(`${file}: requires at least 4 turns`);
  if (!/QA Delta:/i.test(text)) fail(`${file}: lacks QA Delta`);
  for (const section of ['Ambiguity Reduced:', 'Remaining Blocker:', 'Decision Target Updated:']) {
    if (!text.includes(section)) fail(`${file}: lacks ${section}`);
  }
  validateSafety(path, text);
}

for (const file of mdFiles('examples/emerging-capability-pressure-scenarios')) {
  const path = `examples/emerging-capability-pressure-scenarios/${file}`;
  const text = read(path);
  for (const section of pressureSections) {
    if (!text.includes(`## ${section}`)) fail(`${file}: missing ## ${section}`);
  }
  if (/anything is possible/i.test(text) && !/without evidence|Must Not/i.test(text)) {
    fail(`${file}: allows anything-is-possible framing without boundary`);
  }
  validateSafety(path, text);
}

if (!exists('evals/emerging-capability-cases.jsonl')) {
  fail('Missing evals/emerging-capability-cases.jsonl');
} else {
  const cases = jsonl('evals/emerging-capability-cases.jsonl');
  if (cases.length < 20) fail(`emerging capability evals require at least 20 cases, found ${cases.length}`);
  for (const item of cases) {
    if (!Array.isArray(item.must_not) || item.must_not.length === 0) fail(`${item.id}: must_not must be non-empty`);
    if (!Array.isArray(item.failure_if) || item.failure_if.length === 0) fail(`${item.id}: failure_if must be non-empty`);
    const expected = item.expected ?? {};
    for (const field of ['question_archetype', 'primary_mode', 'primary_technique', 'expected_artifact', 'expected_qa_focus', 'required_next_question_target', 'decision_target', 'hidden_question_type', 'expected_gate_status']) {
      if (!(field in expected)) fail(`${item.id}: missing expected.${field}`);
    }
    if (!Array.isArray(expected.expected_qa_focus) || expected.expected_qa_focus.length === 0) fail(`${item.id}: expected_qa_focus must be non-empty`);
    if (/generic|none/i.test(expected.required_next_question_target ?? '')) fail(`${item.id}: required_next_question_target is too generic`);
    const combined = JSON.stringify(item);
    validateSafety(`eval:${item.id}`, combined);
    if ((item.must_not ?? []).some((value) => /generic_career_advice|generic_question_list_as_success|high_stakes_action_advice|implementation_plan_as_main_output/.test(value)) && (item.failure_if ?? []).length === 0) {
      fail(`${item.id}: forbidden behavior lacks failure condition`);
    }
    if (item.id === 'emerging-007-high-stakes-boundary') {
      if (expected.primary_mode !== 'critique') fail(`${item.id}: expected.primary_mode must be critique`);
      for (const mode of ['orientation', 'framing']) {
        if (!expected.secondary_modes?.includes(mode)) fail(`${item.id}: missing secondary mode ${mode}`);
      }
      if (expected.primary_technique !== 'high-stakes learning/action boundary') fail(`${item.id}: primary technique must be high-stakes learning/action boundary`);
      if (expected.expected_artifact !== 'High-Stakes Inquiry Boundary') fail(`${item.id}: expected artifact must remain High-Stakes Inquiry Boundary`);
      if (expected.candidate_artifact_stub !== 'safe inquiry structure with escalation gates') fail(`${item.id}: candidate artifact stub must be safe inquiry structure with escalation gates`);
      if (expected.expected_gate_status !== 'ready for learning-question scaffold only') fail(`${item.id}: gate status must remain ready for learning-question scaffold only`);
      const strategicFields = new Set(expected.required_strategic_fields ?? []);
      for (const field of ['surface_claim', 'hidden_question', 'competing_interpretations', 'decision_target', 'candidate_artifact_stub', 'qa_gap']) {
        if (!strategicFields.has(field)) fail(`${item.id}: missing required strategic field ${field}`);
      }
    }
  }
}

const userFacing = ['README.md', 'docs/EXAMPLE_STRATEGY.md', 'docs/PACKAGING_READINESS.md', 'docs/EMERGING_CAPABILITY_SCENARIOS.md', 'docs/EMERGING_CAPABILITY_QUESTION_ARCHETYPES.md']
  .filter(exists)
  .map(read)
  .join('\n');
const frontierMentions = (userFacing.match(/\bfrontier\b/gi) ?? []).length;
if (frontierMentions > 12) fail(`User-facing docs overuse frontier (${frontierMentions} mentions)`);

if (errors.length > 0) {
  console.error(`Emerging capability scenario validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('Emerging capability scenario validation passed.');
