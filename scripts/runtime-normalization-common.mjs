import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export const root = process.cwd();

export function exists(path) {
  return existsSync(join(root, path));
}

export function read(path) {
  return readFileSync(join(root, path), 'utf8');
}

export function jsonl(path) {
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

export function markdownFiles(path) {
  return readdirSync(join(root, path)).filter((file) => file.endsWith('.md'));
}

export function finish(errors, label) {
  if (errors.length > 0) {
    console.error(`${label} failed with ${errors.length} issue(s):`);
    for (const error of errors) console.error(`- ${error}`);
    process.exit(1);
  }
  console.log(`${label} passed.`);
}

export function registryArtifacts() {
  const text = read('reference/ARTIFACT_REGISTRY.md');
  return new Set(
    [...text.matchAll(/^\| ([^|]+) \|/gm)]
      .map((match) => match[1].trim())
      .filter((name) => name && name !== 'Artifact' && !name.startsWith('---')),
  );
}

export function runtimeRecords() {
  const text = read('runtime/RUNTIME_RECORD_MAP.md');
  const rows = [];
  for (const line of text.split('\n')) {
    if (!line.startsWith('| ') || line.includes('---') || line.includes('Canonical Name')) continue;
    const cols = line.split('|').slice(1, -1).map((item) => item.trim());
    rows.push({
      name: cols[0],
      representation: cols[1],
      parent: cols[2],
      gate: cols[3],
      source: cols[4],
      template: cols[5],
      validator: cols[6],
      notes: cols[7],
    });
  }
  return rows;
}

export function fieldDependencies() {
  const text = read('runtime/FIELD_DEPENDENCY_MAP.md');
  const fields = new Set();
  let parent = null;
  for (const line of text.split('\n')) {
    const heading = line.match(/^## (.+)$/);
    if (heading) {
      parent = heading[1].trim();
      continue;
    }
    if (!line.startsWith('| ') || line.includes('---') || line.includes('Field')) continue;
    const field = line.split('|')[1]?.trim();
    const blocker = line.split('|')[4]?.trim();
    if (field) fields.add(field);
    if (blocker) fields.add(blocker);
    if (parent && field) fields.add(`${parent}.${field}`);
  }
  return fields;
}

export function enumValues() {
  const text = read('runtime/CANONICAL_ENUMS.md');
  const values = {};
  let current = null;
  for (const line of text.split('\n')) {
    const heading = line.match(/^## (.+)$/);
    if (heading) {
      current = heading[1].trim();
      continue;
    }
    if (current && line.startsWith('- Allowed values:')) {
      values[current] = [...line.matchAll(/`([^`]+)`/g)].map((match) => match[1]);
    }
  }
  return values;
}

