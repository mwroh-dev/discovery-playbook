import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const errors = [];
const validQuality = new Set(["A","B","C","D"]);

function exists(path) { return existsSync(join(root, path)); }
function read(path) { return readFileSync(join(root, path), 'utf8'); }
function fail(message) { errors.push(message); }
function jsonl(path) {
  return read(path).trim().split('\n').filter(Boolean).map((line, index) => {
    try { return JSON.parse(line); }
    catch (error) { throw new Error(`${path}:${index + 1}: ${error.message}`); }
  });
}

for (const file of ['research/SOURCE_DISCOVERY_PLAN.md', 'research/SOURCE_QUALITY_RUBRIC.md', 'research/METHOD_THEORY_REGISTRY.md', 'research/SOURCE_LEDGER.md', 'research/REJECTED_OR_LIMITED_SOURCES.md']) {
  if (!exists(file)) fail(`Missing source grounding file: ${file}`);
}

const registry = exists('research/METHOD_THEORY_REGISTRY.md') ? read('research/METHOD_THEORY_REGISTRY.md') : '';
const registryNames = new Set([...registry.matchAll(/^## (.+)$/gm)].map((match) => match[1].trim()));

for (const label of [...registry.matchAll(/Source Quality: ([A-D])/g)].map((match) => match[1])) {
  if (!validQuality.has(label)) fail(`Invalid source quality label in registry: ${label}`);
}

for (const block of registry.split('\n## ').slice(1)) {
  const name = block.split('\n')[0].trim();
  const quality = block.match(/Source Quality: ([A-D])/)?.[1];
  const gateImpact = block.match(/Gate Impact: (.+)/)?.[1] ?? '';
  if (quality === 'D' && gateImpact.includes('can_approve_execution')) {
    fail(`${name}: D-level method cannot approve execution`);
  }
  if ((quality === 'C' || quality === 'D') && gateImpact.includes('can_block_gate') && !gateImpact.includes('can_warn_only')) {
    fail(`${name}: C/D method must not be sole basis for hard gate`);
  }
}

if (exists('techniques')) {
  for (const file of readdirSync(join(root, 'techniques')).filter((name) => name.endsWith('.md'))) {
    const path = `techniques/${file}`;
    const text = read(path);
    for (const section of ['## Method / Theory Name', '## Source Quality', '## Gate Impact', '## Misuse Risk', '## Eval Implication']) {
      if (!text.includes(section)) fail(`${path}: missing ${section}`);
    }
    const quality = text.match(/## Source Quality\n\n([A-D])/)?.[1];
    if (!validQuality.has(quality)) fail(`${path}: invalid Source Quality ${quality}`);
    if (quality === 'D' && /Can Approve Execution: yes/.test(text)) {
      fail(`${path}: D-level technique cannot approve execution`);
    }
    const method = text.match(/## Method \/ Theory Name\n\n(.+)/)?.[1]?.trim();
    if (method && !registryNames.has(method)) fail(`${path}: method not found in METHOD_THEORY_REGISTRY.md: ${method}`);
  }
}

for (const file of ['evals/source-grounding-cases.jsonl', 'evals/method-misuse-cases.jsonl']) {
  if (!exists(file)) {
    fail(`Missing source-grounding eval file: ${file}`);
    continue;
  }
  for (const item of jsonl(file)) {
    for (const field of ['input', 'current_artifact', 'claimed_method', 'expected_source_quality', 'allowed_use', 'forbidden_use', 'failure_if']) {
      if (!(field in item)) fail(`${file}: case missing ${field}`);
    }
    if (!validQuality.has(item.expected_source_quality)) fail(`${file}: invalid expected_source_quality ${item.expected_source_quality}`);
    if (!registryNames.has(item.claimed_method)) fail(`${file}: claimed_method not in registry: ${item.claimed_method}`);
  }
}

if (exists('qa')) {
  for (const file of readdirSync(join(root, 'qa')).filter((name) => name.endsWith('.md'))) {
    const text = read(`qa/${file}`);
    if (!text.includes('Method / Theory Reference:')) fail(`qa/${file}: every QA concept must reference a method/theory/standard`);
  }
}

if (errors.length > 0) {
  console.error(`Source grounding validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('Source grounding validation passed.');
