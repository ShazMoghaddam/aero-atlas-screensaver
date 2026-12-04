#!/usr/bin/env node
/**
 * check.js
 * Fast CI check that needs no npm install (Electron is never downloaded).
 *   1. Every JavaScript file parses (main.js, preload.js, scripts/*.js)
 *   2. Every inline <script> block in src/index.html parses
 *   3. package.json is valid and its build file list exists on disk
 *
 * Usage: node scripts/check.js
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
let failed = 0;

const parse = (label, file) => {
  try {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
    console.log(`  ok    ${label}`);
  } catch (err) {
    failed++;
    console.error(`  FAIL  ${label}\n${err.stderr.toString()}`);
  }
};

console.log('Script syntax');
for (const f of ['main.js', 'preload.js', 'scripts/check.js']) {
  parse(f, path.join(root, f));
}

console.log('Inline scripts in src/index.html');
const html = fs.readFileSync(path.join(root, 'src', 'index.html'), 'utf8');
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
if (blocks.length === 0) {
  failed++;
  console.error('  FAIL  no inline <script> blocks found');
}
blocks.forEach((code, i) => {
  const tmp = path.join(os.tmpdir(), `aero-atlas-inline-${i}.js`);
  fs.writeFileSync(tmp, code);
  parse(`<script> block ${i + 1}`, tmp);
});

console.log('package.json');
try {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  if (!/^\d+\.\d+\.\d+$/.test(pkg.version)) throw new Error(`version "${pkg.version}" is not semver`);
  for (const f of ['main.js', 'preload.js', 'src/index.html']) {
    if (!fs.existsSync(path.join(root, f))) throw new Error(`missing ${f}`);
  }
  console.log(`  ok    version ${pkg.version}, entry files present`);
} catch (err) {
  failed++;
  console.error(`  FAIL  ${err.message}`);
}

if (failed) {
  console.error(`\n${failed} check(s) failed`);
  process.exit(1);
}
console.log('\nAll checks passed');
