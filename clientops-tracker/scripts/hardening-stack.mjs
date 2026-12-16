import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { resolve } from 'node:path';
import {
  fixtureImages,
  fixtureName,
  networkArgs,
  requireFreshVolumes,
  verifyLocalImages,
} from './lib/verification-instance.mjs';

// This runbook only manages these two named loopback fixtures, never development volumes.
const root = process.cwd();
const uiFixture = process.argv.includes('--ui');
const opsFixture = process.argv.includes('--ops');
const followup = process.argv.includes('--followup');
const feature = process.argv.includes('--feature');
const privateDemo = process.argv.includes('--private-demo');
const customer = process.argv.includes('--customer');
const launch = process.argv.includes('--launch');
const review = process.argv.includes('--review');
const demoBase = customer
  ? 'clientops-customer-demo'
  : privateDemo
    ? 'clientops-private-demo'
    : launch
      ? 'clientops-launch-demo'
      : review
        ? 'clientops-review-demo'
        : feature
          ? 'clientops-feature-release'
          : followup
            ? 'clientops-followup'
            : opsFixture
              ? 'clientops-ops'
              : uiFixture
                ? 'clientops-ui'
                : 'clientops-hardening';
const accountsBase = customer
  ? 'clientops-customer-accounts'
  : privateDemo
    ? 'clientops-private-accounts'
    : launch
      ? 'clientops-launch-accounts'
      : review
        ? 'clientops-review-accounts'
        : feature
          ? 'clientops-feature-release-accounts'
          : followup
            ? 'clientops-followup-accounts'
            : opsFixture
              ? 'clientops-ops-accounts'
              : uiFixture
                ? 'clientops-ui-accounts'
                : 'clientops-accounts';
const demoProject = fixtureName(demoBase);
const accountsProject = fixtureName(accountsBase);
const action = process.argv[2] ?? 'start';
if (action === 'start' && process.env.VERIFY_INSTANCE) {
  requireFreshVolumes([demoProject, accountsProject]);
}
const legacy =
  'ghcr.io/edencirakoglu/client-tracker-api@sha256:c3e3c6e4e0d0166e54c734f29bd9270ba4fdaa8a4649ed052b1539a12da36e83';
mkdirSync('test-results/tls', { recursive: true });
const keysFile = `test-results/tls/${demoProject}-keys.json`;
if (!existsSync(keysFile))
  writeFileSync(
    keysFile,
    JSON.stringify({
      session: randomBytes(48).toString('hex'),
      mail: randomBytes(32).toString('hex'),
    }),
    { mode: 0o600 },
  );
const keys = JSON.parse(readFileSync(keysFile, 'utf8'));
if (!keys.runtime || !keys.migrator) {
  keys.runtime = randomBytes(32).toString('hex');
  keys.migrator = randomBytes(32).toString('hex');
  writeFileSync(keysFile, JSON.stringify(keys), { mode: 0o600 });
}
if (!keys.backup) {
  keys.backup = randomBytes(32).toString('hex');
  writeFileSync(keysFile, JSON.stringify(keys), { mode: 0o600 });
}
const baseEnv = {
  ...process.env,
  HARDENING_DATABASE: customer
    ? 'clientops_customer_demo'
    : privateDemo
      ? 'clientops_private_demo'
      : launch
        ? 'clientops_launch_demo'
        : review
          ? 'clientops_review_demo'
          : feature
            ? 'clientops_feature_release_demo'
            : followup
              ? 'clientops_followup_demo'
              : opsFixture
                ? 'clientops_ops_demo'
                : uiFixture
                  ? 'clientops_ui_demo'
                  : 'clientops_hardening_demo',
  HTTPS_PORT: customer
    ? '8480'
    : privateDemo
      ? '8470'
      : launch
        ? '8460'
        : review
          ? '8462'
          : feature
            ? '8458'
            : followup
              ? '8456'
              : opsFixture
                ? '8452'
                : uiFixture
                  ? '8445'
                  : '8443',
  MAIL_PORT: customer
    ? '8060'
    : privateDemo
      ? '8050'
      : launch
        ? '8040'
        : review
          ? '8042'
          : feature
            ? '8038'
            : followup
              ? '8036'
              : opsFixture
                ? '8032'
                : uiFixture
                  ? '8027'
                  : '8025',
  ...fixtureImages(demoProject),
  DEMO_MODE: 'true',
  SESSION_SECRET: keys.session,
  MAIL_ENCRYPTION_KEY: keys.mail,
};
const accountsEnv = {
  ...baseEnv,
  HARDENING_DATABASE: customer
    ? 'clientops_customer_accounts_demo'
    : privateDemo
      ? 'clientops_private_accounts_demo'
      : launch
        ? 'clientops_launch_accounts_demo'
        : review
          ? 'clientops_review_accounts_demo'
          : feature
            ? 'clientops_feature_release_accounts_demo'
            : followup
              ? 'clientops_followup_accounts_demo'
              : opsFixture
                ? 'clientops_ops_accounts_demo'
                : uiFixture
                  ? 'clientops_ui_accounts_demo'
                  : 'clientops_accounts_demo',
  HTTPS_PORT: customer
    ? '8481'
    : privateDemo
      ? '8471'
      : launch
        ? '8461'
        : review
          ? '8463'
          : feature
            ? '8459'
            : followup
              ? '8457'
              : opsFixture
                ? '8453'
                : uiFixture
                  ? '8446'
                  : '8444',
  MAIL_PORT: customer
    ? '8061'
    : privateDemo
      ? '8051'
      : launch
        ? '8041'
        : review
          ? '8043'
          : feature
            ? '8039'
            : followup
              ? '8037'
              : opsFixture
                ? '8033'
                : uiFixture
                  ? '8028'
                  : '8026',
  DEMO_MODE: 'false',
};
for (const env of [baseEnv, accountsEnv]) {
  env.RUNTIME_DATABASE_URL = `postgresql://clientops_runtime:${keys.runtime}@postgres:5432/${env.HARDENING_DATABASE}`;
}
function run(command, args, env = baseEnv, capture = false) {
  return execFileSync(command, args, {
    cwd: root,
    env,
    stdio: capture ? ['ignore', 'pipe', 'inherit'] : 'inherit',
    encoding: 'utf8',
  })?.trim();
}
function compose(accounts, args, capture = false, extraEnv = {}) {
  return run(
    'docker',
    [
      'compose',
      '-p',
      accounts ? accountsProject : demoProject,
      '--env-file',
      '.env.hardening.example',
      '-f',
      'docker-compose.hardening.yml',
      ...networkArgs(accounts ? accountsProject : demoProject, accounts),
      ...args,
    ],
    { ...(accounts ? accountsEnv : baseEnv), ...extraEnv },
    capture,
  );
}
function provision(accounts) {
  const database = (accounts ? accountsEnv : baseEnv).HARDENING_DATABASE;
  compose(
    accounts,
    [
      'run',
      '--rm',
      '--no-deps',
      '-e',
      'ADMIN_DATABASE_URL',
      '-e',
      'DATABASE_ADMIN_CONFIRM',
      '-e',
      'RUNTIME_PASSWORD',
      '-e',
      'MIGRATION_PASSWORD',
      '-e',
      'BACKUP_PASSWORD',
      'api',
      'node',
      'dist/provision-roles.js',
    ],
    false,
    {
      ADMIN_DATABASE_URL: `postgresql://hardening:local_disposable_database_password@postgres:5432/${database}`,
      DATABASE_ADMIN_CONFIRM: database,
      RUNTIME_PASSWORD: keys.runtime,
      MIGRATION_PASSWORD: keys.migrator,
      BACKUP_PASSWORD: keys.backup,
    },
  );
}
function migrate(accounts, command = 'migrate', extras = []) {
  const env = accounts ? accountsEnv : baseEnv;
  compose(
    accounts,
    [
      'run',
      '--rm',
      '--no-deps',
      '-e',
      'DATABASE_URL',
      ...extras,
      'api',
      'node',
      `dist/${command}.js`,
    ],
    false,
    {
      DATABASE_URL: `postgresql://clientops_migrator:${keys.migrator}@postgres:5432/${env.HARDENING_DATABASE}`,
    },
  );
}
function snapshot(accounts = false) {
  const database = (accounts ? accountsEnv : baseEnv).HARDENING_DATABASE;
  return Object.fromEntries(
    [
      'clients',
      'users',
      'projects',
      'tickets',
      'ticket_comments',
      'ticket_events',
      'releases',
      'triage_suggestions',
      'delivery_revisions',
      'delivery_events',
      'scope_proposals',
      'progress_summaries',
    ].map((table) => {
      // Preserve pre-existing business values; newly added columns cannot be compared before upgrade.
      const row =
        table === 'tickets'
          ? "to_jsonb(t) - 'original_title' - 'original_description'"
          : table === 'users'
            ? "to_jsonb(t) - 'workflow_notifications'"
            : table === 'scope_proposals'
              ? "to_jsonb(t) - 'proposed_by_id'"
              : 'to_jsonb(t)';
      const exists = compose(
        accounts,
        [
          'exec',
          '-T',
          'postgres',
          'psql',
          '-U',
          'hardening',
          '-d',
          database,
          '-Atc',
          `SELECT to_regclass('public.${table}') IS NOT NULL`,
        ],
        true,
      ).trim();
      if (exists === 'f') return [table, '0:d41d8cd98f00b204e9800998ecf8427e'];
      const result = compose(
        accounts,
        [
          'exec',
          '-T',
          'postgres',
          'psql',
          '-U',
          'hardening',
          '-d',
          database,
          '-Atc',
          `SELECT count(*) || ':' || md5(coalesce(string_agg((${row})::text, '' ORDER BY id), '')) FROM ${table} t`,
        ],
        true,
      );
      return [table, result];
    }),
  );
}
if (action === 'stop') {
  compose(true, ['down']);
  compose(false, ['down']);
  process.exit(0);
}
if (action === 'snapshot') {
  console.log(JSON.stringify(snapshot(), null, 2));
  process.exit(0);
}
if (action === 'restart-demo-api' || action === 'restart-accounts-api') {
  const accounts = action === 'restart-accounts-api';
  compose(accounts, [
    'exec',
    '-T',
    'api',
    'node',
    '-e',
    "if (process.env.DEPLOYMENT_MODE !== 'disposable' || process.env.DISPOSABLE_DATABASE_NAME !== new URL(process.env.DATABASE_URL).pathname.slice(1) || new URL(process.env.APP_ORIGIN).hostname !== 'localhost') process.exit(1)",
  ]);
  const before = snapshot(accounts);
  compose(accounts, ['restart', 'api']);
  compose(accounts, ['up', '-d', '--no-build', '--no-deps', '--no-recreate', '--wait', 'api']);
  if (JSON.stringify(before) !== JSON.stringify(snapshot(accounts)))
    throw new Error('API restart changed existing business records.');
  console.log('Disposable API restarted; business records and persistent rate limits retained.');
  process.exit(0);
}
if (action !== 'start')
  throw new Error(
    'Use start, stop, snapshot, restart-demo-api or restart-accounts-api. No reset command is provided.',
  );
const openssl =
  process.env.OPENSSL_PATH ??
  (process.platform === 'win32' ? 'C:\\Program Files\\Git\\usr\\bin\\openssl.exe' : 'openssl');
let renewCertificate =
  !existsSync('test-results/tls/cert.pem') || !existsSync('test-results/tls/key.pem');
if (!renewCertificate) {
  try {
    run(
      openssl,
      ['x509', '-checkend', '86400', '-noout', '-in', 'test-results/tls/cert.pem'],
      baseEnv,
      true,
    );
  } catch {
    renewCertificate = true;
  }
}
if (renewCertificate) {
  run(openssl, [
    'req',
    '-x509',
    '-newkey',
    'rsa:2048',
    '-nodes',
    '-days',
    '7',
    '-keyout',
    'test-results/tls/key.pem',
    '-out',
    'test-results/tls/cert.pem',
    '-subj',
    '/CN=localhost',
    '-addext',
    'subjectAltName=DNS:localhost,IP:127.0.0.1',
  ]);
}
if (baseEnv.VERIFY_RELEASE_SHA) {
  verifyLocalImages(baseEnv);
} else {
  for (const app of ['api', 'web']) {
    const args = ['build', '-f', `apps/${app}/Dockerfile`, '-t', `${demoProject}-${app}:local`];
    if (process.env.BUILD_CA_FILE)
      args.push('--secret', `id=build_ca,src=${resolve(process.env.BUILD_CA_FILE)}`);
    args.push('.');
    run('docker', args);
  }
}
compose(false, ['up', '-d', '--wait', 'postgres', 'mailpit']);
const hasTables = compose(
  false,
  [
    'exec',
    '-T',
    'postgres',
    'psql',
    '-U',
    'hardening',
    '-d',
    baseEnv.HARDENING_DATABASE,
    '-Atc',
    "SELECT count(*) FROM information_schema.tables WHERE table_schema='public' AND table_name='tickets'",
  ],
  true,
);
if (hasTables === '0') {
  for (const command of ['migrate', 'seed'])
    run('docker', [
      'run',
      '--rm',
      '--network',
      `${demoProject}_default`,
      '-e',
      'NODE_ENV=development',
      '-e',
      `DATABASE_URL=postgresql://hardening:local_disposable_database_password@postgres:5432/${baseEnv.HARDENING_DATABASE}`,
      '-e',
      `DISPOSABLE_DATABASE_NAME=${baseEnv.HARDENING_DATABASE}`,
      '-e',
      'SEED_RESET=true',
      legacy,
      'node',
      `dist/${command}.js`,
    ]);
}
const before = snapshot();
provision(false);
migrate(false);
const after = snapshot();
if (JSON.stringify(before) !== JSON.stringify(after))
  throw new Error('Upgrade changed existing business records.');
writeFileSync(
  `test-results/${customer ? 'customer' : privateDemo ? 'private-demo' : launch ? 'launch' : review ? 'review' : feature ? 'feature' : followup ? 'followup' : opsFixture ? 'ops' : uiFixture ? 'ui' : 'hardening'}-upgrade.json`,
  JSON.stringify(
    {
      revision: run('git', ['rev-parse', 'HEAD'], baseEnv, true),
      workingTreeDirty: !!run('git', ['status', '--porcelain'], baseEnv, true),
      legacyImage: legacy,
      populatedFromLegacyThisRun: hasTables === '0',
      before,
      after,
      result: 'unchanged without reseeding',
    },
    null,
    2,
  ),
);
compose(false, ['up', '-d', '--no-build', '--wait']);
compose(false, ['up', '-d', '--no-deps', '--force-recreate', '--wait', 'nginx']);
compose(true, ['up', '-d', '--wait', 'postgres', 'mailpit']);
provision(true);
migrate(true);
const hasAdmin = compose(
  true,
  [
    'exec',
    '-T',
    'postgres',
    'psql',
    '-U',
    'hardening',
    '-d',
    accountsEnv.HARDENING_DATABASE,
    '-Atc',
    "SELECT count(*) FROM users WHERE role='ADMIN'",
  ],
  true,
);
if (hasAdmin === '0')
  migrate(true, 'bootstrap', [
    '-e',
    'BOOTSTRAP_NAME=Fictional Workspace Owner',
    '-e',
    'BOOTSTRAP_EMAIL=owner@accounts.example',
    '-e',
    'BOOTSTRAP_PASSWORD=Local-owner-passphrase-42',
  ]);
compose(true, ['up', '-d', '--no-build', '--wait']);
compose(true, ['up', '-d', '--no-deps', '--force-recreate', '--wait', 'nginx']);
console.log(
  `HTTPS demo: https://localhost:${baseEnv.HTTPS_PORT}; provisioned accounts: https://localhost:${accountsEnv.HTTPS_PORT}; capture mail: http://localhost:${baseEnv.MAIL_PORT} and :${accountsEnv.MAIL_PORT}.`,
);
