import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';

const root = process.cwd();

const categories = [
  {
    dir: 'playbook/01-problem-framing',
    techniques: ['frame-lock', '5-whys', 'non-goals', 'failure-conditions', 'trade-off-map'],
  },
  {
    dir: 'playbook/02-stakeholder-reality-map',
    techniques: ['stakeholder-map', 'assumption-ledger', 'domain-gap-log', 'proxy-detection', 'critical-incident-interview'],
  },
  {
    dir: 'playbook/03-workflow-trigger-tool-map',
    techniques: ['service-blueprint', 'event-storming', 'trigger-taxonomy', 'process-mapping', 'tool-inventory', 'side-effect-classification'],
  },
  {
    dir: 'playbook/04-success-eval-design',
    techniques: ['eval-objective', 'golden-cases', 'edge-cases', 'adversarial-cases', 'rubric', 'human-calibration', 'regression-suite'],
  },
  {
    dir: 'playbook/05-evidence-contract',
    techniques: ['evidence-contract', 'trace-mapping', 'artifact-mapping', 'outcome-mapping', 'source-of-truth-map', 'log-schema', 'confidence-threshold'],
  },
  {
    dir: 'playbook/06-behavior-spec-authority',
    techniques: ['behavior-spec', 'chain-of-command', 'hard-rule-soft-preference', 'uncertainty-protocol', 'clarifying-question-policy', 'bad-surprise-avoidance'],
  },
  {
    dir: 'playbook/07-architecture-fit',
    techniques: ['architecture-fit-matrix', 'single-agent-baseline', 'routing', 'prompt-chaining', 'parallelization', 'orchestrator-worker', 'handoff', 'agent-as-tool', 'evaluator-optimizer'],
  },
  {
    dir: 'playbook/08-approval-governance',
    techniques: ['approval-boundary', 'human-in-the-loop-checkpoint', 'power-envelope', 'least-privilege', 'must-stop-if', 'rollback-plan', 'audit-log'],
  },
  {
    dir: 'playbook/09-failure-mode-red-team',
    techniques: ['pre-mortem', 'counterfactual-review', 'spec-gaming-test', 'prompt-injection-test', 'negative-examples', 'abuse-case-catalog', 'tripwire-rules'],
  },
  {
    dir: 'playbook/10-context-skill-hygiene',
    techniques: ['progressive-disclosure', 'skill-description-as-router', 'context-budget', 'active-completed-split', 'stale-rule-cleanup', 'compaction', 'doc-gardening', 'cleanup-cadence'],
  },
];

const canonicalTemplates = [
  'problem-frame.md',
  'reality-map.md',
  'workflow-trigger-tool-map.md',
  'eval-design.md',
  'evidence-contract.md',
  'behavior-spec.md',
  'architecture-fit.md',
  'approval-matrix.md',
  'failure-mode-review.md',
  'context-skill-hygiene.md',
];

const moduleSections = [
  'Purpose',
  'When To Use',
  'Interview Flow',
  'Technique Sequence',
  'Outputs',
  'Gate',
  'Stop / Escalate',
  'Cleanup Rule',
];

const techniqueSections = [
  'Confidence',
  'Decision Role',
  'Use Case',
  'Inputs',
  'Seeds',
  'Procedure',
  'Outputs',
  'Eval',
  'Red Test',
  'Sources',
];

const errors = [];

function fail(message) {
  errors.push(message);
}

function assertFile(path) {
  const absolute = join(root, path);
  if (!existsSync(absolute) || !statSync(absolute).isFile()) {
    fail(`Missing file: ${path}`);
  }
}

function assertDir(path) {
  const absolute = join(root, path);
  if (!existsSync(absolute) || !statSync(absolute).isDirectory()) {
    fail(`Missing directory: ${path}`);
  }
}

function read(path) {
  return readFileSync(join(root, path), 'utf8');
}

function assertSections(path, sections) {
  const text = read(path);
  for (const section of sections) {
    if (!text.includes(`## ${section}`)) {
      fail(`${path}: missing section ## ${section}`);
    }
  }
}

function walk(dir) {
  const absolute = join(root, dir);
  const entries = readdirSync(absolute, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const relative = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(relative));
    } else {
      files.push(relative);
    }
  }
  return files;
}

function validateLocalLinks() {
  const markdownFiles = walk('.').filter((file) => extname(file) === '.md');
  const linkPattern = /\[[^\]]+\]\(([^)]+)\)/g;

  for (const file of markdownFiles) {
    const text = read(file);
    for (const match of text.matchAll(linkPattern)) {
      const link = match[1];
      if (link.startsWith('http') || link.startsWith('#') || link.startsWith('mailto:')) {
        continue;
      }

      const clean = link.split('#')[0];
      if (!clean) {
        continue;
      }

      const target = resolve(root, dirname(file), clean);
      if (!existsSync(target)) {
        fail(`${file}: broken local link ${link}`);
      }
    }
  }
}

assertFile('README.md');
assertFile('reference/TECHNIQUE_CARD_SCHEMA.md');
assertFile('reference/RED_TEST_REVIEW.md');
assertFile('templates/README.md');

let techniqueCount = 0;

for (const category of categories) {
  assertDir(category.dir);
  assertFile(`${category.dir}/README.md`);
  assertFile(`${category.dir}/index.md`);
  assertFile(`${category.dir}/module.md`);
  assertDir(`${category.dir}/references`);
  assertSections(`${category.dir}/module.md`, moduleSections);

  for (const technique of category.techniques) {
    const techniquePath = `${category.dir}/${technique}/technique.md`;
    assertFile(techniquePath);
    assertSections(techniquePath, techniqueSections);

    const text = read(techniquePath);
    if (!/- Level: [ABCD]/.test(text)) {
      fail(`${techniquePath}: missing confidence level`);
    }
    if (!/- URL: https?:\/\//.test(text)) {
      fail(`${techniquePath}: missing source URL`);
    }
    techniqueCount += 1;
  }
}

if (techniqueCount !== 67) {
  fail(`Expected 67 technique cards, found ${techniqueCount}`);
}

for (const template of canonicalTemplates) {
  const templatePath = `templates/${template}`;
  assertFile(templatePath);
  assertSections(templatePath, ['Gate', 'Red Test']);
}

validateLocalLinks();

if (errors.length > 0) {
  console.error(`Playbook validation failed with ${errors.length} issue(s):`);
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log('Playbook validation passed.');
console.log(`Categories: ${categories.length}`);
console.log(`Technique cards: ${techniqueCount}`);
console.log(`Canonical templates: ${canonicalTemplates.length}`);
