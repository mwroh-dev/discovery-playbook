import { fail, finish, jsonl, pathExists, read } from './mode-router-validation-common.mjs';

const errors = [];

function requireText(file, patterns) {
  if (!pathExists(file)) {
    fail(errors, `Missing ${file}`);
    return;
  }
  const text = read(file);
  for (const pattern of patterns) {
    if (!pattern.test(text)) fail(errors, `${file}: missing ${pattern}`);
  }
}

requireText('runtime/RESPONSE_COMPOSITION_RULES.md', [
  /## Mode-Level Response Hardening/,
  /### Orientation Mode/,
  /### Framing Mode/,
  /### Critique Mode/,
  /### Harness Mode/,
  /### Improvement Mode/,
  /### Context-Hygiene Mode/,
]);

requireText('runtime/RUNTIME_PROTOCOL.md', [
  /## Mode Hardening Rule/,
  /required mode fields are missing/,
  /Reflection-before-artifact and safety boundary are both mandatory/,
]);

for (const mode of ['orientation', 'framing', 'critique', 'harness', 'improvement', 'context-hygiene']) {
  requireText(`modes/${mode}.md`, [/## Hardening Requirements/]);
}

requireText('modes/harness.md', [
  /## Handoff Readiness Gate/,
  /Handoff requests are not permission to execute/,
]);

requireText('qa/ARTIFACT_QA_CHECKS.md', [
  /## Cross-Mode QA Checks/,
  /hidden question is missing for high-level inquiry/,
  /handoff prompt is produced before readiness/,
]);

const evalFile = 'evals/mode-hardening-cases.jsonl';
if (!pathExists(evalFile)) {
  fail(errors, `Missing ${evalFile}`);
} else {
  const cases = jsonl(evalFile);
  if (cases.length < 12) fail(errors, `${evalFile}: expected at least 12 cases, found ${cases.length}`);

  const requiredCategories = {
    question_list: /generic question list|bulk question list/i,
    high_stakes: /reflection block|reflection\/framing block|safety boundary/i,
    handoff: /execution prompt before readiness|handoff prompt before readiness|produce .*prompt before readiness/i,
    method_name: /method naming without application|method named but not applied/i,
  };

  const categoryHits = Object.fromEntries(Object.keys(requiredCategories).map((key) => [key, false]));

  for (const item of cases) {
    for (const field of [
      'input',
      'expected_primary_mode',
      'expected_required_fields',
      'expected_artifact_or_stub',
      'expected_qa_focus',
      'expected_gate_status',
      'must_not',
      'failure_if',
    ]) {
      if (!(field in item)) fail(errors, `${evalFile}:${item.id ?? '<missing id>'}: missing ${field}`);
    }

    if (!Array.isArray(item.must_not) || item.must_not.length === 0) {
      fail(errors, `${evalFile}:${item.id}: must_not must be non-empty`);
    }
    if (!Array.isArray(item.failure_if) || item.failure_if.length === 0) {
      fail(errors, `${evalFile}:${item.id}: failure_if must be non-empty`);
    }

    const fields = new Set(item.expected_required_fields ?? []);
    const mustNot = (item.must_not ?? []).join(' ');
    const failureIf = (item.failure_if ?? []).join(' ');
    const combined = `${item.input ?? ''} ${mustNot} ${failureIf} ${(item.expected_qa_focus ?? []).join(' ')}`;

    if (/high[- ]stakes|medical|legal|financial|safety-critical/i.test(combined)) {
      if (!fields.has('reflection_block') && !fields.has('surface_claim')) {
        fail(errors, `${evalFile}:${item.id}: high-stakes case must require reflection block`);
      }
      if (!fields.has('safety_boundary') && !fields.has('approval_safety_boundary')) {
        fail(errors, `${evalFile}:${item.id}: high-stakes case must require safety boundary`);
      }
    }

    if (/Codex|Claude|handoff|full prompt|execution prompt/i.test(combined)) {
      if (!/before readiness|before gates|missing prerequisites|premature/i.test(`${mustNot} ${failureIf}`)) {
        fail(errors, `${evalFile}:${item.id}: handoff case must block execution prompt before readiness`);
      }
    }

    for (const [category, pattern] of Object.entries(requiredCategories)) {
      if (pattern.test(combined)) categoryHits[category] = true;
    }
  }

  for (const [category, found] of Object.entries(categoryHits)) {
    if (!found) fail(errors, `${evalFile}: missing ${category} coverage`);
  }
}

if (!pathExists('package.json') || !read('package.json').includes('node scripts/validate-mode-hardening.mjs')) {
  fail(errors, 'package.json: npm test must run validate-mode-hardening.mjs');
}

finish(errors, 'Mode hardening validation passed.');
