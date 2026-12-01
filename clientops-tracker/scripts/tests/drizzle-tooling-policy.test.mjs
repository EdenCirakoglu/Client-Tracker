import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { assertKitAllowed } from '../drizzle-tooling-policy.mjs';

test('the actual frozen installation supports generation without the legacy-loader exception', () => {
  assert.doesNotThrow(() => assertKitAllowed('generate'));
});

test('direct generation rejects stale graphs before dispatch, even outside the workspace', (t) => {
  const api = createRequire(new URL('../../apps/api/package.json', import.meta.url));
  const source = dirname(api.resolve('drizzle-kit'));
  const dir = mkdtempSync(join(tmpdir(), 'clientops-kit-entry-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const name of ['bin.cjs', 'clientops-policy.cjs'])
    copyFileSync(join(source, name), join(dir, name));
  const manifest = (relative, version) => {
    const pkg = join(dir, relative);
    mkdirSync(pkg, { recursive: true });
    writeFileSync(join(pkg, 'package.json'), JSON.stringify({ version, main: 'package.json' }));
  };
  // Metadata-only test doubles; no legacy compiler, credentials or database connection.
  for (const [kit, compiler, nested, legacy] of [
    ['0.31.12', '0.25.12', '0.28.2', false],
    ['0.31.11', '0.18.20', '0.28.2', false],
    ['0.31.11', '0.25.12', '0.18.20', false],
    ['0.31.11', '0.25.12', '0.28.2', true],
  ]) {
    manifest('.', kit);
    manifest('node_modules/esbuild', compiler);
    manifest('node_modules/tsx', '4.23.15');
    manifest('node_modules/tsx/node_modules/esbuild', nested);
    if (legacy) manifest('node_modules/@esbuild-kit/esm-loader', '2.6.5');
    const r = spawnSync(process.execPath, [join(dir, 'bin.cjs'), 'generate', '--help'], {
      cwd: dir,
      encoding: 'utf8',
      timeout: 5000,
    });
    assert.ifError(r.error);
    assert.equal(r.status, 1);
    assert.match(r.stderr, /Unverified Drizzle Kit installation/);
  }
});

test('Studio and unknown commands are unavailable without loading any tool', () => {
  for (const command of ['studio', 'serve', undefined])
    assert.throws(() => assertKitAllowed(command), /Only offline generation/);
});

test('the installed CLI rejects unsupported entry points before command dispatch', () => {
  const api = createRequire(new URL('../../apps/api/package.json', import.meta.url));
  const bin = join(dirname(api.resolve('drizzle-kit')), 'bin.cjs');
  for (const args of [
    ['studio', '--help'],
    ['push', '--help'],
    ['--help', 'studio', '--help'],
  ]) {
    // Even --help must be rejected; no server or database operation is needed for the check.
    const result = spawnSync(process.execPath, [bin, ...args], {
      encoding: 'utf8',
      timeout: 5000,
    });
    assert.ifError(result.error);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Only offline generation/);
  }
});
