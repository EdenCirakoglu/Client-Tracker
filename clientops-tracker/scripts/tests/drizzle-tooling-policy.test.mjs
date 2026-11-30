import assert from 'node:assert/strict';
import test from 'node:test';
import { assertKitAllowed } from '../drizzle-tooling-policy.mjs';

test('trusted generation stops on the UTC boundary, not after another day', () => {
  const end = Date.parse('2026-12-02T00:00:00Z');
  assert.doesNotThrow(() => assertKitAllowed('generate', end - 1));
  for (const time of [end, end + 1, NaN])
    assert.throws(() => assertKitAllowed('generate', time), /exception expired/);
});

test('Studio and unknown commands are not within the exception even before expiry', () => {
  for (const command of ['studio', 'serve', undefined])
    assert.throws(() => assertKitAllowed(command, 0), /Only offline generation/);
});
