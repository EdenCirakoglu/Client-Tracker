import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

// Share the same Compose names with Playwright restarts and the recovery tools.
export function fixtureName(base, instance = process.env.VERIFY_INSTANCE) {
  if (instance === undefined) return base;
  assert.match(instance, /^[a-z0-9]{1,20}$/, 'Use a short, unique lowercase fixture suffix');
  return `${base}-run-${instance}`;
}

export function networkArgs(project, accounts = false) {
  const subnet = accounts ? process.env.VERIFY_ACCOUNTS_SUBNET : process.env.VERIFY_DEMO_SUBNET;
  if (!subnet) return [];
  assert(process.env.VERIFY_INSTANCE, 'Custom networks require a named verification instance');
  assert.match(subnet, /^10\.\d{1,3}\.\d{1,3}\.0\/24$/);
  const path = `test-results/tls/${project}-network.json`;
  writeFileSync(
    path,
    JSON.stringify({ networks: { default: { ipam: { config: [{ subnet }] } } } }),
  );
  return ['-f', path];
}

export function fixtureImages(project, env = process.env) {
  const { VERIFY_RELEASE_SHA: revision, VERIFY_API_DIGEST: api, VERIFY_WEB_DIGEST: web } = env;
  if ([revision, api, web].every((value) => value === undefined)) {
    return {
      HARDENING_API_IMAGE: `${project}-api:local`,
      HARDENING_WEB_IMAGE: `${project}-web:local`,
    };
  }
  assert(env.VERIFY_INSTANCE, 'Published images require a named verification instance');
  assert.match(revision, /^[0-9a-f]{40}$/);
  for (const digest of [api, web]) assert.match(digest, /^sha256:[0-9a-f]{64}$/);
  const repo = 'ghcr.io/edencirakoglu/client-tracker';
  return { HARDENING_API_IMAGE: `${repo}-api@${api}`, HARDENING_WEB_IMAGE: `${repo}-web@${web}` };
}

export function verifyLocalImages(env) {
  for (const ref of [env.HARDENING_API_IMAGE, env.HARDENING_WEB_IMAGE]) {
    const [image] = JSON.parse(
      execFileSync('docker', ['image', 'inspect', ref], { encoding: 'utf8' }),
    );
    assert(image.RepoDigests.includes(ref), 'Pull the exact digest before starting the rehearsal');
    assert.equal(image.Config.Labels['org.opencontainers.image.revision'], env.VERIFY_RELEASE_SHA);
  }
}

export function requireFreshVolumes(
  projects,
  list = (name) =>
    execFileSync(
      'docker',
      ['volume', 'ls', '--filter', `label=com.docker.compose.project=${name}`, '-q'],
      { encoding: 'utf8' },
    ),
) {
  for (const project of projects) {
    assert.equal(
      list(project).trim(),
      '',
      `Existing fixture ${project}: choose a new VERIFY_INSTANCE; never reset the database.`,
    );
  }
}
