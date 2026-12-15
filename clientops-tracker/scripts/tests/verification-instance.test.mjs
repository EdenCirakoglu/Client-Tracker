import assert from 'node:assert/strict';
import test from 'node:test';
import { fixtureName, fixtureImages, requireFreshVolumes } from '../lib/verification-instance.mjs';

test('a named rehearsal refuses either existing database before provisioning', () => {
  const projects = ['demo', 'accounts'];
  for (const existing of projects) {
    assert.throws(
      () => requireFreshVolumes(projects, (name) => (name === existing ? 'populated' : '')),
      /Existing fixture/,
    );
  }
  requireFreshVolumes(projects, () => '');
});

test('named fixtures isolate both projects, local tags and restart targets', () => {
  assert.equal(fixtureName('clientops-accounts', 'first'), 'clientops-accounts-run-first');
  const project = fixtureName('clientops-hardening', 'first');
  assert.notEqual(project, fixtureName('clientops-hardening', 'second'));
  assert.equal(fixtureImages(project, {}).HARDENING_API_IMAGE, `${project}-api:local`);
  for (const invalid of ['', '../prod', 'main/1', 'two words']) {
    assert.throws(() => fixtureName('clientops-accounts', invalid));
  }
});

test('registry verification rejects partial pairs, mutable tags and unnamed projects', () => {
  const env = {
    VERIFY_INSTANCE: 'first',
    VERIFY_RELEASE_SHA: 'a'.repeat(40),
    VERIFY_API_DIGEST: 'sha256:' + '1'.repeat(64),
    VERIFY_WEB_DIGEST: 'sha256:' + '2'.repeat(64),
  };
  const images = fixtureImages('test', env);
  assert.equal(
    images.HARDENING_API_IMAGE,
    'ghcr.io/edencirakoglu/client-tracker-api@' + env.VERIFY_API_DIGEST,
  );
  assert.equal(
    images.HARDENING_WEB_IMAGE,
    'ghcr.io/edencirakoglu/client-tracker-web@' + env.VERIFY_WEB_DIGEST,
  );
  for (const field of Object.keys(env)) {
    assert.throws(() => fixtureImages('test', { ...env, [field]: undefined }));
  }
  assert.throws(() => fixtureImages('test', { ...env, VERIFY_WEB_DIGEST: 'latest' }));
});
