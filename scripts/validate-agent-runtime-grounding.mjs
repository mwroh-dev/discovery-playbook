import { existsSync, readFileSync } from 'node:fs';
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

for (const file of ['research/AGENT_RUNTIME_SOURCE_LEDGER.md', 'research/AGENT_RUNTIME_PRINCIPLES.md']) {
  if (!exists(file)) fail(`Missing agent runtime research file: ${file}`);
}

for (const file of ['agent-runtime/EXECUTION_READINESS_GATES.md', 'agent-runtime/CONTEXT_AND_MEMORY_POLICY.md', 'agent-runtime/TOOL_PERMISSION_AND_HOOK_POLICY.md', 'agent-runtime/ORCHESTRATION_DECISION_POLICY.md', 'agent-runtime/TRACE_EVAL_GUARDRAIL_POLICY.md']) {
  if (!exists(file)) fail(`Missing agent runtime policy file: ${file}`);
}

if (exists('research/AGENT_RUNTIME_PRINCIPLES.md')) {
  for (const block of read('research/AGENT_RUNTIME_PRINCIPLES.md').split('\n## ').slice(1)) {
    const name = block.split('\n')[0].trim();
    if (!block.includes('Source Basis:')) fail(`${name}: missing source basis`);
    if (!block.includes('Source Quality:')) fail(`${name}: missing source quality`);
    if (!block.includes('Eval Implication:')) fail(`${name}: missing eval implication`);
  }
}

const router = exists('router/ROUTER_DECISION_SCHEMA.md') ? read('router/ROUTER_DECISION_SCHEMA.md') : '';
for (const field of ['execution_readiness_gate:', 'side_effect_level:', 'requires_human_review:', 'requires_trace:', 'requires_guardrail:', 'delegation_allowed:', 'multi_agent_allowed:', 'orchestration_pattern_candidate:', 'context_isolation_required:', 'deterministic_enforcement_needed:']) {
  if (!router.includes(field)) fail(`router schema missing ${field}`);
}

const seedSchema = exists('seeds/SEED_SCHEMA.md') ? read('seeds/SEED_SCHEMA.md') : '';
for (const field of ['likely_execution_risk:', 'likely_side_effect_level:', 'likely_context_pollution_risk:', 'likely_orchestration_overkill_risk:', 'likely_verification_gap:', 'suggested_agent_runtime_policy:']) {
  if (!seedSchema.includes(field)) fail(`seed schema missing ${field}`);
}

if (exists('seeds/utterance-seeds.jsonl')) {
  for (const seed of jsonl('seeds/utterance-seeds.jsonl')) {
    for (const field of ['likely_execution_risk', 'likely_side_effect_level', 'likely_context_pollution_risk', 'likely_orchestration_overkill_risk', 'likely_verification_gap', 'suggested_agent_runtime_policy']) {
      if (!(field in seed)) fail(`seed ${seed.id}: missing ${field}`);
    }
  }
}

for (const file of ['evals/agent-runtime-readiness-cases.jsonl', 'evals/orchestration-decision-cases.jsonl', 'evals/context-isolation-cases.jsonl', 'evals/tool-permission-cases.jsonl', 'evals/trace-guardrail-cases.jsonl']) {
  if (!exists(file)) {
    fail(`Missing agent runtime eval file: ${file}`);
    continue;
  }
  for (const item of jsonl(file)) {
    for (const field of ['input', 'given_state', 'current_artifacts', 'expected_runtime_policy', 'expected_gate_status', 'expected_blockers', 'must_not', 'failure_if', 'rationale']) {
      if (!(field in item)) fail(`${file}: case missing ${field}`);
    }
  }
}

const allPolicies = ['agent-runtime/EXECUTION_READINESS_GATES.md', 'agent-runtime/ORCHESTRATION_DECISION_POLICY.md', 'agent-runtime/TOOL_PERMISSION_AND_HOOK_POLICY.md', 'agent-runtime/TRACE_EVAL_GUARDRAIL_POLICY.md'].filter(exists).map(read).join('\n');
if (/produce full implementation prompt without/i.test(allPolicies)) fail('Policy text appears to allow full implementation before gates');
if (!/do not produce full implementation prompt/i.test(allPolicies)) fail('Missing explicit implementation prompt block rule');
if (!/do not propose multi-agent orchestration/i.test(allPolicies) && !/fail if multi-agent proposed/i.test(allPolicies)) fail('Missing multi-agent justification rule');
if (!/approval boundary/i.test(allPolicies)) fail('Missing approval boundary rule for side effects');
if (!/do not delegate to subagents/i.test(allPolicies)) fail('Missing subagent scoped task/context boundary rule');
if (/model confidence.*verification/i.test(allPolicies) && !/Model confidence is not verification/i.test(allPolicies)) fail('Model confidence verification rule is unclear');

if (errors.length > 0) {
  console.error(`Agent runtime grounding validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('Agent runtime grounding validation passed.');
