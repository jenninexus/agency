#!/usr/bin/env node
// Agency consumer tool — run from the ROOT of a repo that carries this repo as a submodule.
//
//   node storage/agency/scripts/consumer.mjs status    pinned commit vs origin/main, dirt, overlays, protection
//   node storage/agency/scripts/consumer.mjs check     exit 1 if the submodule was edited or pins an unpublished commit
//   node storage/agency/scripts/consumer.mjs sync      fetch origin/main, move the pin, stage the gitlink (add --commit to commit it)
//   node storage/agency/scripts/consumer.mjs protect   make the checkout read-only: no push URL, refusing pre-push hook
//                                                     inside the submodule, pre-commit guard in the consumer, and the
//                                                     read-only file attribute on every tracked file (any editor or agent)
//   node storage/agency/scripts/consumer.mjs overlay <Agent>   start projects/<project>/<Agent>.md from the overlay template
//   node storage/agency/scripts/consumer.mjs review [--profile <file>] [--config <file>] [--since <ref>]   verify pointers and list changed audit inputs
//   node storage/agency/scripts/consumer.mjs help      this list
//
// For local-reference or independent projects, run review from their root using the standalone Agency script.
//
// Options: --path <submodule path> (default: the .gitmodules entry whose URL ends in /agency(.git), else storage/agency)
//          --project <name>        overlay folder under projects/ (default: consumer folder name)
//          --commit                 (sync) commit the gitlink bump with a conventional message
//
// Contract (docs/CONSUMERS.md): the submodule is read-only in every consumer. Edit agents, docs and scripts
// in the canonical agency checkout, push to origin/main, then `sync` each consumer. The only writable place
// inside the checkout is the gitignored projects/<project>/ overlay folder.

import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, chmodSync } from 'node:fs';
import { join, basename, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HOOK_MARK = 'agency-consumer-guard';
const VALUED = new Set(['--path', '--project', '--profile', '--config', '--since']);
const args = process.argv.slice(2);
const positional = args.filter((a, i) => !a.startsWith('--') && !VALUED.has(args[i - 1]));
const cmd = positional[0] || 'status';
const opt = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const flag = (name) => args.includes(`--${name}`);
// The agency checkout this script belongs to — the submodule in a consumer, or the repo itself in a clone.
const agencyDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// Git exports GIT_DIR / GIT_INDEX_FILE to hooks. They describe the consumer, so strip them for any
// command aimed at the submodule; keep them for the consumer so `check` reads the index being committed.
const cleanEnv = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('GIT_')));
let consumerRoot = null;

function git(cwd, ...a) {
  const env = consumerRoot && resolve(cwd) === consumerRoot ? process.env : cleanEnv;
  try {
    return execFileSync('git', ['-C', cwd, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], env }).trim();
  } catch (e) {
    const err = new Error((e.stderr || e.message || '').toString().trim());
    err.code = e.status;
    throw err;
  }
}
const tryGit = (cwd, ...a) => {
  try { return git(cwd, ...a); } catch { return null; }
};

const root = tryGit(process.cwd(), 'rev-parse', '--show-superproject-working-tree') || tryGit(process.cwd(), 'rev-parse', '--show-toplevel');
if (!root) fail('Run this from inside a git repository that carries the agency submodule.');
consumerRoot = resolve(root);

function findSubPath() {
  if (opt('path')) return opt('path').replace(/\\/g, '/');
  const gm = join(root, '.gitmodules');
  if (existsSync(gm)) {
    const out = tryGit(root, 'config', '-f', '.gitmodules', '--get-regexp', '^submodule\\..*\\.url$') || '';
    for (const line of out.split('\n')) {
      const [key, url] = line.split(/\s+/);
      if (url && /\/agency(\.git)?$/i.test(url)) {
        return tryGit(root, 'config', '-f', '.gitmodules', key.replace(/\.url$/, '.path'));
      }
    }
  }
  return 'storage/agency';
}

const subPath = findSubPath();
const sub = resolve(root, subPath);
const cloneMode = resolve(root) === agencyDir;
const project = opt('project') || (cloneMode ? null : basename(root).replace(/\.(com|net|org|us)$/i, '').toLowerCase());

function fail(msg) {
  console.error(`agency-consumer: ${msg}`);
  process.exit(1);
}

function subReady() {
  return existsSync(join(sub, '.git')) && tryGit(sub, 'rev-parse', 'HEAD');
}

function gitDirOf(dir) {
  const d = git(dir, 'rev-parse', '--git-dir');
  return resolve(dir, d);
}

// Tracked edits and untracked non-ignored files are both edits. Ignored slots (projects/*, audits/*,
// .config/, generations/) are the sanctioned local layer and never show here.
function dirt() {
  return git(sub, 'status', '--porcelain').split('\n').filter(Boolean);
}

function pinned() {
  const line = tryGit(root, 'ls-files', '-s', '--', subPath) || '';
  return line.split(/\s+/)[1] || null;
}

function onOrigin(sha) {
  if (!sha) return false;
  return tryGit(sub, 'merge-base', '--is-ancestor', sha, 'origin/main') !== null;
}

// Read-only file attribute on every tracked file: the guard any editor, IDE or agent hits first.
// Ignored slots (projects/<project>/, audits/, .config/, generations/) stay writable.
function trackedFiles() {
  return git(sub, 'ls-files', '-z').split('\0').filter(Boolean).map((f) => join(sub, f)).filter((f) => existsSync(f));
}
function setLocked(locked) {
  let n = 0;
  for (const f of trackedFiles()) {
    try { chmodSync(f, locked ? 0o444 : 0o644); n++; } catch { /* a file git could not write either */ }
  }
  return n;
}
function lockState() {
  const files = trackedFiles();
  const ro = files.filter((f) => (statSync(f).mode & 0o200) === 0).length;
  return { ro, total: files.length };
}

function overlays() {
  const dir = join(sub, 'projects', project);
  if (!existsSync(dir)) return { dir, files: [] };
  const files = readdirSync(dir).filter((f) => statSync(join(dir, f)).isFile());
  return { dir, files };
}

function protectionState() {
  if (!subReady()) return { pushUrl: null, subHook: false, parentHook: false };
  const pushUrl = tryGit(sub, 'config', '--get', 'remote.origin.pushurl');
  const subHook = join(gitDirOf(sub), 'hooks', 'pre-push');
  const parentHooksDir = tryGit(root, 'config', '--get', 'core.hooksPath');
  const parentHook = join(parentHooksDir ? resolve(root, parentHooksDir) : join(gitDirOf(root), 'hooks'), 'pre-commit');
  const has = (p) => existsSync(p) && readFileSync(p, 'utf8').includes(HOOK_MARK);
  return { pushUrl, subHook: has(subHook), parentHook: has(parentHook), parentHookPath: parentHook };
}

function status() {
  if (!subReady()) fail(`${subPath} is not initialised. Run: git submodule update --init ${subPath}`);
  tryGit(sub, 'fetch', 'origin', '--quiet');
  const head = git(sub, 'rev-parse', '--short', 'HEAD');
  const pin = pinned();
  const [behind, ahead] = (tryGit(sub, 'rev-list', '--left-right', '--count', 'origin/main...HEAD') || '? ?').split(/\s+/);
  const d = dirt();
  const o = overlays();
  const p = protectionState();
  console.log(`agency submodule   ${subPath}  (consumer: ${basename(root)})`);
  console.log(`  checkout HEAD    ${head}   pinned in consumer: ${pin ? pin.slice(0, 7) : 'none'}`);
  console.log(`  vs origin/main   behind ${behind} · ahead ${ahead}${onOrigin(pin) ? '' : '   ⚠ pin is NOT on origin/main'}`);
  console.log(`  edits            ${d.length ? `${d.length} ⚠ (the submodule must stay clean)` : 'none ✓'}`);
  console.log(`  overlay          projects/${project}/ — ${o.files.length} file(s)${o.files.length ? ': ' + o.files.slice(0, 8).join(', ') : ''}`);
  // Overlays are read flat (mcp-server.js, overlay command); a nested agents/ folder is ignored.
  const nested = join(o.dir, 'agents');
  if (existsSync(nested)) {
    const n = readdirSync(nested).length;
    console.log(`  overlay layout   ⚠ projects/${project}/agents/ exists (${n} item(s)) — never read; move <Agent>.md up one level${n ? '' : ' or delete the empty folder'}`);
  }
  const l = lockState();
  const locked = l.ro === l.total;
  console.log(`  protection       push URL ${p.pushUrl === 'no_push' ? 'blocked ✓' : 'OPEN ⚠'} · submodule pre-push ${p.subHook ? '✓' : '⚠'} · consumer pre-commit ${p.parentHook ? '✓' : '⚠'} · read-only files ${locked ? '✓' : `${l.ro}/${l.total} ⚠`}`);
  if (!p.subHook || !p.parentHook || p.pushUrl !== 'no_push' || !locked) console.log(`  → run: node ${subPath}/scripts/consumer.mjs protect`);
  if (Number(behind) > 0) console.log(`  → run: node ${subPath}/scripts/consumer.mjs sync`);
}

function check() {
  if (!subReady()) return; // uninitialised submodule: nothing to guard (e.g. a deploy clone)
  const problems = [];
  const d = dirt();
  if (d.length) {
    problems.push(`${subPath} has local edits — the agency submodule is read-only here:\n    ${d.slice(0, 12).join('\n    ')}`);
  }
  const pin = pinned();
  const head = git(sub, 'rev-parse', 'HEAD');
  if (pin && !onOrigin(pin)) problems.push(`the consumer pins ${pin.slice(0, 7)}, which is not on agency origin/main (fetch, then sync).`);
  if (!onOrigin(head)) problems.push(`the submodule checkout is at ${head.slice(0, 7)}, which is not on agency origin/main.`);
  if (problems.length) {
    console.error('agency-consumer guard: refused.\n  - ' + problems.join('\n  - '));
    console.error('Edit agency in its own checkout and push to origin/main, then run `consumer.mjs sync` here.');
    console.error('Consumer-specific changes belong in the gitignored projects/<project>/ overlay folder.');
    process.exit(1);
  }
}

function sync() {
  if (!subReady()) git(root, 'submodule', 'update', '--init', '--', subPath);
  const d = dirt();
  if (d.length) fail(`${subPath} has local edits; move them to the agency checkout first:\n  ${d.join('\n  ')}`);
  git(sub, 'fetch', 'origin', '--prune');
  const before = git(sub, 'rev-parse', 'HEAD');
  const wasLocked = lockState().ro > 0;
  setLocked(false); // git cannot replace read-only files on Windows
  try {
    git(sub, 'checkout', '--quiet', '--detach', 'origin/main');
  } finally {
    if (wasLocked) setLocked(true);
  }
  const after = git(sub, 'rev-parse', 'HEAD');
  if (before === after && pinned() === after) {
    console.log(`agency already at origin/main (${after.slice(0, 7)}).`);
    return;
  }
  git(root, 'add', '--', subPath);
  const msg = `chore(agency): bump submodule to ${after.slice(0, 7)}`;
  if (flag('commit')) {
    execFileSync('git', ['-C', root, 'commit', '--quiet', '-m', msg, '--', subPath], { stdio: 'inherit' });
    console.log(`committed: ${msg}`);
  } else {
    console.log(`staged ${subPath} → ${after.slice(0, 7)}. Commit it on its own:\n  git commit -m "${msg}" -- ${subPath}`);
  }
}

function writeHook(file, body) {
  if (existsSync(file)) {
    const cur = readFileSync(file, 'utf8');
    if (cur.includes(HOOK_MARK)) {
      writeFileSync(file, body);
      return 'updated';
    }
    return 'skipped (an unrelated hook exists — chain it by hand)';
  }
  mkdirSync(resolve(file, '..'), { recursive: true });
  writeFileSync(file, body, { mode: 0o755 });
  return 'installed';
}

function protect() {
  if (!subReady()) fail(`${subPath} is not initialised. Run: git submodule update --init ${subPath}`);
  git(sub, 'config', 'remote.origin.pushurl', 'no_push');
  const subHook = join(gitDirOf(sub), 'hooks', 'pre-push');
  const r1 = writeHook(subHook, `#!/bin/sh\n# ${HOOK_MARK}: pushing from a consumer checkout is not allowed.\necho "agency: this is a read-only consumer checkout. Edit and push from the agency repo's own checkout." >&2\nexit 1\n`);
  const p = protectionState();
  const r2 = writeHook(p.parentHookPath, `#!/bin/sh\n# ${HOOK_MARK}: refuse commits while the agency submodule is edited or pins an unpublished commit.\nif [ -f "${subPath}/scripts/consumer.mjs" ]; then\n  node "${subPath}/scripts/consumer.mjs" check --path "${subPath}" || exit 1\nfi\n`);
  const n = setLocked(true);
  console.log(`push URL: no_push · submodule pre-push: ${r1} · consumer pre-commit: ${r2} · read-only files: ${n}`);
}

// Start a project overlay for one public desk. Never copies the public profile — it links to it and
// leaves sections for the project's delta, so updates to the public desk keep flowing in.
function overlay() {
  const wanted = positional[1];
  const agentsDir = join(agencyDir, 'agents');
  const names = readdirSync(agentsDir).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3));
  if (!wanted) fail(`name a desk to extend: ${names.join(' | ')}  (a brand-new character: copy templates/AGENT-TEMPLATE.md instead)`);
  const agent = names.find((n) => n.toLowerCase() === wanted.toLowerCase());
  if (!agent) fail(`no public desk "${wanted}". Desks: ${names.join(', ')}. For a new character copy templates/AGENT-TEMPLATE.md into projects/<project>/.`);
  if (!project) fail('pass --project <name> (the overlay folder under projects/)');
  const dir = join(agencyDir, 'projects', project);
  const target = join(dir, `${agent}.md`);
  if (existsSync(target)) fail(`${target} already exists — edit it directly.`);
  const tpl = readFileSync(join(agencyDir, 'templates', 'OVERLAY-TEMPLATE.md'), 'utf8');
  const body = tpl
    .replaceAll('{{AGENT}}', agent)
    .replaceAll('{{PROJECT}}', project)
    .replaceAll('{{DATE}}', new Date().toISOString().slice(0, 10));
  mkdirSync(dir, { recursive: true });
  writeFileSync(target, body);
  console.log(`created ${target}\nFill in only what differs from agents/${agent}.md — the public desk stays the base.`);
}

function agencyPointers() {
  const storage = dirname(subPath);
  const candidates = [
    'docs/AGENCY.md',
    join('storage', 'docs', 'AGENCY.md'),
    join(storage, 'AGENCY.md'),
  ];
  const seen = new Set();
  const found = [];
  for (const rel of candidates) {
    const key = rel.replaceAll('\\', '/');
    if (seen.has(key)) continue;
    seen.add(key);
    if (existsSync(join(root, rel))) found.push(rel.replaceAll('\\', '/'));
  }
  return found;
}

function review() {
  if (!project || !/^[a-z0-9][a-z0-9._-]*$/i.test(project)) fail('Pass a valid --project slug.');
  const storage = dirname(subPath);
  const found = agencyPointers();
  if (!found.length) {
    fail('Missing project Agency guide. Add docs/AGENCY.md when the guide can be public, or storage/docs/AGENCY.md when it names private paths. Older checkouts may still use storage/AGENCY.md beside the submodule.');
  }
  const pointer = found[0];
  const projectGuide = `projects/${project}/README.md`;
  const guide = join(subPath, projectGuide);
  const marker = projectGuide;
  if (!readFileSync(join(root, pointer), 'utf8').includes(marker)) {
    fail(`${pointer} must link to the overlay guide (a path containing ${marker}).`);
  }
  if (!existsSync(join(root, guide))) fail(`Missing project Agency guide: ${guide}`);
  if (found.length > 1) console.log(`Also found: ${found.slice(1).join(', ')}. Review uses ${pointer}.`);

  const since = opt('since');
  const base = since
    ? tryGit(root, 'rev-parse', '--verify', '--end-of-options', `${since}^{commit}`)
    : tryGit(root, 'rev-parse', 'HEAD^') || git(root, 'rev-parse', 'HEAD');
  if (!base) fail(`Cannot resolve review base: ${since}`);

  const paths = [pointer, guide, 'docs', join(storage, 'docs'), '.config', 'config', 'profiles', 'scripts'];
  console.log(`Read first: ${pointer} → ${guide}`);
  console.log(`Committed changes since ${base.slice(0, 12)}:`);
  console.log(git(root, 'diff', '--name-status', base, 'HEAD', '--', ...paths) || '  none');
  console.log('Working changes:');
  console.log(git(root, 'status', '--short', '--untracked-files=all', '--', ...paths) || '  none');

  for (const [option, label] of [['profile', 'Theme profile'], ['config', 'Project config']]) {
    if (!args.includes(`--${option}`)) continue;
    const input = opt(option);
    if (!input || input.startsWith('--')) fail(`Pass a file with --${option}.`);
    const file = resolve(root, input);
    if (!existsSync(file) || !statSync(file).isFile()) fail(`${label} missing: ${file}`);
    const hash = createHash('sha256').update(readFileSync(file)).digest('hex');
    console.log(`${label}: ${file} (SHA-256 ${hash})`);
  }
  console.log('Read the governing docs and the project config named in the guide. Compare the applicable profile with the prior receipt and update affected audit assertions with the source change.');
}

function help() {
  console.log(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').filter((l) => l.startsWith('//')).slice(0, 22).map((l) => l.slice(3)).join('\n'));
}

const commands = { status, check, sync, protect, overlay, review, help };
if (!commands[cmd]) fail(`unknown command "${cmd}" (status | check | sync | protect | overlay | review | help)`);
if (cloneMode && !['overlay', 'help'].includes(cmd)) fail(`this is the agency repo itself, not a consumer. Here only "overlay" and "help" apply.`);
commands[cmd]();
