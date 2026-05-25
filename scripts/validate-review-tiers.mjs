// Structural validator for the two-tier final review (breadth hard gate vs depth advisory).
// Checks that the design is PRESENT and consistent across the canonical files.
// It does NOT judge depth quality — that is runtime-LLM + human-calibrated by design.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const errors = [];
const exists = (p) => existsSync(join(root, p));
const read = (p) => readFileSync(join(root, p), 'utf8');
const fail = (m) => errors.push(m);

function requireText(path, needles) {
  if (!exists(path)) { fail(`Missing ${path}`); return; }
  const text = read(path);
  for (const n of needles) if (!text.includes(n)) fail(`${path}: missing "${n}"`);
}

// 1. REVIEW_TIERS.md — the canonical two-tier statement.
requireText('qa/REVIEW_TIERS.md', [
  'Tier 1', 'Tier 2', 'Breadth', 'Depth', 'HARD gate', 'ADVISORY',
  'Default gate for an advisory is `warn`', 'Escalation rule', 'Anti-Patterns',
  'Depth overriding breadth', 'Bare score', 'Rubber-stamp',
  'BLOCKER_RULES', 'CONVERGENCE_SCORE',
]);

// 2. QA_REPORT_SCHEMA.md — the depth_advisory block.
requireText('qa/QA_REPORT_SCHEMA.md', [
  'depth_advisory', 'depth_score', 'dimension_evidence', 'unverified',
  'proceed_cost', 'would_raise_score', 'default_gate: warn', 'escalated_to_defer',
]);

// 3. RESPONSE_COMPOSITION_RULES.md — the final-review composition rule.
requireText('runtime/RESPONSE_COMPOSITION_RULES.md', [
  'Final Review Composition', 'Tier 1', 'Tier 2',
  'Default gate is `warn`', 'bare `depth_score`', 'bare "proceed?"',
]);

// 4. evals/review-tier-cases.jsonl — invariants pinned as cases.
const evalPath = 'evals/review-tier-cases.jsonl';
if (!exists(evalPath)) {
  fail(`Missing ${evalPath}`);
} else {
  const lines = read(evalPath).trim().split('\n').filter(Boolean);
  if (lines.length < 5) fail(`${evalPath}: expected at least 5 cases, found ${lines.length}`);
  const ids = new Set();
  const expectedKeys = ['tier1_gate', 'depth_default_gate', 'requires_depth_advisory_fields', 'escalates_to_defer'];
  const invariants = {
    'boundary-not-overridden': false,
    'advisory-carries-reasons': false,
    'no-rubber-stamp': false,
    'escalate-warn-to-defer': false,
    'depth-not-soft-blocker': false,
  };
  lines.forEach((line, i) => {
    let item;
    try { item = JSON.parse(line); } catch (e) { fail(`${evalPath}:${i + 1}: invalid JSON: ${e.message}`); return; }
    for (const f of ['id', 'input', 'given_state', 'expected', 'must_not', 'rationale', 'failure_if']) {
      if (!(f in item)) fail(`${evalPath}: case ${item.id ?? i + 1} missing ${f}`);
    }
    if (item.id) {
      if (ids.has(item.id)) fail(`${evalPath}: duplicate id ${item.id}`);
      ids.add(item.id);
    }
    if (!Array.isArray(item.must_not) || item.must_not.length === 0) fail(`${evalPath}: ${item.id}: must_not must be non-empty`);
    const exp = item.expected ?? {};
    for (const k of expectedKeys) if (!(k in exp)) fail(`${evalPath}: ${item.id}: expected missing ${k}`);
    for (const key of Object.keys(invariants)) if ((item.id ?? '').includes(key)) invariants[key] = true;
  });
  for (const [key, seen] of Object.entries(invariants)) if (!seen) fail(`${evalPath}: missing invariant case: ${key}`);
}

// 5. package.json wires this validator into the test chain.
if (!exists('package.json') || !read('package.json').includes('node scripts/validate-review-tiers.mjs')) {
  fail('package.json test script must include node scripts/validate-review-tiers.mjs');
}

if (errors.length) {
  console.error('Review tiers validation failed:\n - ' + errors.join('\n - '));
  process.exit(1);
}
console.log('Review tiers validation passed.');
