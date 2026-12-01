import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { assertKitAllowed } from '../drizzle-tooling-policy.mjs';

test('the actual frozen installation supports generation without the legacy-loader exception', () => {
  assert.doesNotThrow(() => assertKitAllowed('generate'));
});

test('legacy and unreviewed installations never receive a time window to run', () => {
  const clean = { kit: '0.31.11', compilers: ['0.25.12', '0.28.2'], legacyLoader: false };
  for (const changed of [
    { legacyLoader: true },
    { compilers: ['0.18.20', '0.28.2'] },
    { compilers: ['0.25.12', '0.18.20'] },
    { kit: '0.31.12' },
  ])
    assert.throws(
      () => assertKitAllowed('generate', () => ({ ...clean, ...changed })),
      /Unverified/,
    );
});

test('Studio and unknown commands are unavailable without loading any tool', () => {
  for (const command of ['studio', 'serve', undefined])
    assert.throws(
      () => assertKitAllowed(command, () => assert.fail('should not load')),
      /Only offline generation/,
    );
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
    assert.match(result.stderr, /only offline Drizzle Kit generation/);
  }
});
