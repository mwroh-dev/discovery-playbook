import { exists, finish, jsonl, read, registryArtifacts, runtimeRecords } from './runtime-normalization-common.mjs';

const errors = [];

const registryPath = 'docs/EMERGING_CAPABILITY_ARTIFACT_REGISTRY.md';
const templateDir = 'templates/emerging-capability';
const qaPath = 'qa/EMERGING_CAPABILITY_ARTIFACT_QA_CHECKS.md';

for (const file of [registryPath, qaPath]) {
  if (!exists(file)) errors.push(`Missing ${file}`);
}
if (!exists(templateDir)) errors.push(`Missing ${templateDir}`);

function slug(name) {
  return name
    .toLowerCase()
    .replace(/->/g, 'to')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function emergingArtifacts() {
  if (!exists(registryPath)) return [];
  return [...read(registryPath).matchAll(/^\| ([^|]+) \|/gm)]
    .map((match) => match[1].trim())
    .filter((name) => name && name !== 'Artifact' && !name.startsWith('---'));
}

const emerging = emergingArtifacts();
const emergingSet = new Set(emerging);
const qaText = exists(qaPath) ? read(qaPath) : '';

for (const artifact of emerging) {
  const template = `${templateDir}/${slug(artifact)}.md`;
  if (!exists(template)) {
    errors.push(`${artifact}: missing template ${template}`);
    continue;
  }
  const text = read(template);
  for (const section of ['Purpose', 'Required Fields', 'QA Checks', 'Gate', 'Next-Best Question']) {
    if (!text.includes(`## ${section}`)) errors.push(`${template}: missing ## ${section}`);
  }
  if (/implementation plan as the main output/i.test(text)) {
    errors.push(`${template}: must not produce implementation plan as main output`);
  }
  if (/(medical advice|legal advice|financial advice|self-experiment|\bdiagnose\b|\btreat\b)/i.test(text)) {
    errors.push(`${template}: contains high-stakes action-advice language`);
  }
  if (/(named-person case|specific living person|founder x|person x)/i.test(text)) {
    errors.push(`${template}: contains named-person case-study language`);
  }
  if (/generic question list as success/i.test(text)) {
    errors.push(`${template}: treats generic question lists as success`);
  }
  if (!qaText.includes(`## ${artifact}`)) errors.push(`${artifact}: missing QA checks`);
}

const known = new Set([...registryArtifacts(), ...emergingSet, ...runtimeRecords().map((record) => record.name)]);

function normalizeArtifactName(value) {
  return value
    .replace(/\.$/, '')
    .replace(/^Expected artifact:\s*/i, '')
    .replace(/^Artifact Delta:\s*/i, '')
    .trim();
}

function splitArtifactPhrase(value) {
  return normalizeArtifactName(value)
    .split(/\s+or\s+|\s+and\s+/i)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => part.replace(/\s+(stub|update|repair|created|adds.*)$/i, '').trim());
}

for (const file of ['evals/origin-intent-cases.jsonl', 'evals/emerging-capability-cases.jsonl']) {
  if (!exists(file)) {
    errors.push(`Missing ${file}`);
    continue;
  }
  for (const item of jsonl(file)) {
    const artifact = item.expected?.expected_artifact;
    if (artifact && !known.has(artifact)) errors.push(`${file}:${item.id}: unknown expected artifact: ${artifact}`);
  }
}

for (const file of ['docs/audits/REPRESENTATIVE_BEHAVIOR_TEST_SET.md', 'examples/manual-behavioral-test-prompts.md']) {
  if (!exists(file)) {
    errors.push(`Missing ${file}`);
    continue;
  }
  for (const line of read(file).split('\n')) {
    if (!/- Expected artifact:/i.test(line)) continue;
    for (const artifact of splitArtifactPhrase(line.replace(/^- /, ''))) {
      if (!known.has(artifact)) errors.push(`${file}: unknown expected artifact: ${artifact}`);
    }
  }
}

const runtimeMap = runtimeRecords();
const qaReport = runtimeMap.find((record) => record.name === 'QA Report');
if (!qaReport) {
  errors.push('RUNTIME_RECORD_MAP missing QA Report');
} else if (qaReport.representation === 'future_qa_artifact') {
  errors.push('QA Report must no longer be future_qa_artifact');
} else if (qaReport.representation !== 'runtime_only_record') {
  errors.push(`QA Report must be runtime_only_record, got ${qaReport.representation}`);
}

finish(errors, 'Emerging capability artifact validation');
