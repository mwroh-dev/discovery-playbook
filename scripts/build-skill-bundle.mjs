// Build an installable Agent Skill bundle from this source repo.
//
// Output: dist/<skill-name>/  (a self-contained skill directory: SKILL.md + runtime closure)
//         dist/<skill-name>.zip  (claude.ai upload form: nested <skill-name>/SKILL.md)
//
// The bundle is valid for BOTH Anthropic Claude Agent Skills and OpenAI Codex Agent Skills,
// which converge on the same shape: a folder named exactly the skill name, with SKILL.md at
// its root whose YAML frontmatter is just `name` + `description`.
//
// Run: npm run build:bundle
import { existsSync, rmSync, mkdirSync, cpSync, readFileSync, readdirSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join, dirname, resolve } from 'node:path';

const root = process.cwd();
const SKILL = 'SKILL.md';

// Runtime dependency closure: everything SKILL.md and its referenced files transitively need.
// Verified self-contained (these dirs reference nothing under docs/ examples/ research/ scripts/).
const CLOSURE = [
  'runtime', 'modes', 'router', 'qa', 'techniques',
  'templates', 'seeds', 'evals', 'agent-runtime', 'playbook', 'reference',
];

function fail(msg) { console.error(`build-skill-bundle: ${msg}`); process.exit(1); }

// 1. Read and validate SKILL.md frontmatter against the Claude + Codex spec.
if (!existsSync(join(root, SKILL))) fail(`${SKILL} not found at repo root`);
const skillText = readFileSync(join(root, SKILL), 'utf8');
const fm = skillText.match(/^---\n([\s\S]*?)\n---/);
if (!fm) fail('SKILL.md is missing YAML frontmatter');
const name = (fm[1].match(/^name:\s*(.+)$/m) || [])[1]?.trim();
const description = (fm[1].match(/^description:\s*(.+)$/m) || [])[1]?.trim();

const errs = [];
if (!name) errs.push('frontmatter: missing `name`');
else {
  if (name.length > 64) errs.push('`name` exceeds 64 characters');
  if (!/^[a-z0-9-]+$/.test(name)) errs.push('`name` must be lowercase letters, digits, hyphens only');
  if (/anthropic|claude/i.test(name)) errs.push('`name` must not contain "anthropic" or "claude"');
}
if (!description) errs.push('frontmatter: missing `description`');
else if (description.length > 1024) errs.push('`description` exceeds 1024 characters');
if (errs.length) fail('SKILL.md frontmatter invalid:\n  - ' + errs.join('\n  - '));

// Codex requires ONLY name + description. Claude additionally allows a few keys. Warn on extras.
const keys = [...fm[1].matchAll(/^([A-Za-z][\w-]*):/gm)].map((m) => m[1]);
const allowed = ['name', 'description', 'allowed-tools'];
const extra = keys.filter((k) => !allowed.includes(k));
if (extra.length) {
  console.warn(`build-skill-bundle: WARNING non-standard frontmatter key(s) present: ${extra.join(', ')}`);
  console.warn('  OpenAI Codex requires exactly `name` + `description`; remove extras for strict Codex compliance.');
}

// 2. Assemble dist/<name>/ from SKILL.md + the runtime closure.
const distRoot = join(root, 'dist');
const bundle = join(distRoot, name);
rmSync(bundle, { recursive: true, force: true });
mkdirSync(bundle, { recursive: true });
cpSync(join(root, SKILL), join(bundle, SKILL));
for (const dir of CLOSURE) {
  if (!existsSync(join(root, dir))) fail(`required closure directory missing: ${dir}/`);
  cpSync(join(root, dir), join(bundle, dir), { recursive: true });
}

// 3. Self-containment gate: every relative markdown link in the bundle must resolve INSIDE the bundle.
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}
const allFiles = walk(bundle);
const mdFiles = allFiles.filter((f) => f.endsWith('.md'));
const linkRe = /\]\(([^)]+)\)/g;
const broken = [];
for (const f of mdFiles) {
  const text = readFileSync(f, 'utf8');
  let m;
  while ((m = linkRe.exec(text)) !== null) {
    let tgt = m[1].trim();
    if (/^(https?:|mailto:|tel:|#|[a-z]+:\/\/)/i.test(tgt)) continue;
    tgt = tgt.split('#')[0].split('?')[0].trim();
    if (!tgt) continue;
    const r = resolve(dirname(f), tgt);
    const rel = f.slice(bundle.length + 1);
    if (!existsSync(r)) broken.push(`${rel} -> ${m[1]} (missing)`);
    else if (!r.startsWith(bundle + '/') && r !== bundle) broken.push(`${rel} -> ${m[1]} (escapes bundle)`);
  }
}
if (broken.length) fail(`bundle is NOT self-contained (${broken.length} broken link(s)):\n  ` + broken.join('\n  '));

// 4. Zip for claude.ai upload (must nest the skill directory: <name>/SKILL.md).
let zip = '(skipped: `zip` CLI not available — directory bundle is still valid)';
try {
  execSync(`rm -f "${name}.zip" && zip -rq "${name}.zip" "${name}"`, { cwd: distRoot, stdio: 'pipe' });
  zip = `dist/${name}.zip`;
} catch {
  /* zip optional */
}

// 5. Summary.
console.log('Skill bundle built and verified self-contained.');
console.log(`  bundle:      dist/${name}/`);
console.log(`  name:        ${name}`);
console.log(`  files:       ${allFiles.length} (markdown: ${mdFiles.length})`);
console.log(`  claude.ai:   ${zip}`);
console.log('  frontmatter: valid for Claude + Codex Agent Skills (name + description)');
