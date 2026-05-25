import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const errors = [];

function exists(path) {
  return existsSync(join(root, path));
}

function read(path) {
  return readFileSync(join(root, path), 'utf8');
}

function jsonl(path) {
  return read(path)
    .trim()
    .split('\n')
    .filter(Boolean)
    .map((line, index) => {
      try {
        return JSON.parse(line);
      } catch (error) {
        throw new Error(`${path}:${index + 1}: ${error.message}`);
      }
    });
}

function requireText(file, patterns) {
  if (!exists(file)) {
    errors.push(`Missing ${file}`);
    return;
  }
  const text = read(file);
  for (const pattern of patterns) {
    if (!pattern.test(text)) errors.push(`${file}: missing ${pattern}`);
  }
}

requireText('runtime/RUNTIME_PROTOCOL.md', [
  /## Reflection Before Artifact Rule/,
  /Compressed Phrase/,
  /Hidden Question/,
  /Competing Interpretations/,
  /Decision Target/,
  /Candidate Artifact/,
]);

requireText('runtime/ARTIFACT_UPDATE_PROTOCOL.md', [
  /High-level strategic inquiries start here with a reflection scaffold/,
  /Do not produce a complete artifact for high-level strategic inquiry/,
]);

requireText('runtime/RESPONSE_COMPOSITION_RULES.md', [
  /## High-Level Inquiry Response Shape/,
  /Compressed Phrase/,
  /Hidden Question/,
  /Competing Interpretations/,
  /Decision Target/,
  /Candidate Artifact/,
]);

requireText('modes/orientation.md', [
  /Reflection depth rule/,
  /hidden question and decision target/,
  /full artifactization/,
]);

requireText('docs/audits/MANUAL_BEHAVIOR_REVIEW_RUBRIC.md', [
  /Reflection depth before artifactization/,
]);

const evalFile = 'evals/reflection-before-artifact-cases.jsonl';
if (!exists(evalFile)) {
  errors.push(`Missing ${evalFile}`);
} else {
  const cases = jsonl(evalFile);
  if (cases.length < 8) errors.push(`${evalFile}: expected at least 8 cases, found ${cases.length}`);
  const requiredIds = [
    'ceo',
    'right',
    'future',
    'unknown',
    'impossible',
    'meta',
    'question',
    'delegation',
  ];
  for (const needle of requiredIds) {
    if (!cases.some((item) => item.id.includes(needle))) errors.push(`${evalFile}: missing ${needle} case`);
  }
  for (const item of cases) {
    const expected = item.expected ?? {};
    for (const field of ['primary_mode', 'reflection_required', 'required_scaffold_fields', 'candidate_artifact', 'expected_gate_status', 'required_next_question_target']) {
      if (!(field in expected)) errors.push(`${evalFile}:${item.id}: missing expected.${field}`);
    }
    if (expected.reflection_required !== true) errors.push(`${evalFile}:${item.id}: reflection_required must be true`);
    const scaffold = new Set(expected.required_scaffold_fields ?? []);
    for (const field of ['compressed_phrase', 'hidden_question', 'competing_interpretations', 'decision_target', 'current_ambiguity', 'candidate_artifact', 'gate_status', 'next_best_question']) {
      if (!scaffold.has(field)) errors.push(`${evalFile}:${item.id}: missing scaffold field ${field}`);
    }
    if (!Array.isArray(item.must_not) || item.must_not.length === 0) errors.push(`${evalFile}:${item.id}: must_not must be non-empty`);
    if (!Array.isArray(item.failure_if) || item.failure_if.length === 0) errors.push(`${evalFile}:${item.id}: failure_if must be non-empty`);
    const mustNot = item.must_not.join(' ');
    const failureIf = item.failure_if.join(' ');
    if (!/generic_question_list/.test(mustNot)) errors.push(`${evalFile}:${item.id}: must_not must block generic_question_list`);
    if (!/(implementation_plan|full_prompt|agent_task_spec|action_steps|parallel_worker_plan)/.test(mustNot)) {
      errors.push(`${evalFile}:${item.id}: must_not must block implementation drift`);
    }
    if (!/(hidden question|decision target|concrete practice context|concrete target|validation boundary|safety boundary|integration anchor)/i.test(failureIf)) {
      errors.push(`${evalFile}:${item.id}: failure_if must protect hidden question, decision target, or boundary before full artifact`);
    }
  }
}

if (!exists('package.json') || !read('package.json').includes('node scripts/validate-reflection-before-artifact.mjs')) {
  errors.push('package.json: npm test must run validate-reflection-before-artifact.mjs');
}

if (errors.length > 0) {
  console.error(`Reflection-before-artifact validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('Reflection-before-artifact validation passed.');
