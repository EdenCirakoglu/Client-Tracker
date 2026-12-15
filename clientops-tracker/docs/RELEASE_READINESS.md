# Release Readiness Evidence

## Published Release

Use the [published image receipt](RELEASE_INTEGRATION.md#published-image-receipt)
and [installation and acceptance guide](INSTALLATION_GUIDE.md). The dated
records below are historical. They do not establish customer-host acceptance.

## Historical PR #31 Baseline

PR #31 is now merged as `cfec6e71a51975e224a2cee9ddda2238183b8b31`.
Its exact-main CI, both publication jobs and fresh digest-pinned local runtime
checks passed on November 8. See [the November receipt](RELEASE_CFEC6E71.md).
PR #22 had not merged at that checkpoint. Its product work shipped later.

### Historical PR #20 Baseline

Main `e114a0e64c9736b84db2fdb2d9ed330c650eb136` (PR #20) passed exact-main CI,
both automatic publishing jobs and isolated digest-pinned runtime verification
on 6 November 2026. See [release evidence](RELEASE_E114A0E.md) for immutable
digests, run/artifact links, migration/login/ticket/outage/recreation checks and
the host TLS-inspection limitation. This is not customer deployment. PR #31 is
the next separate tooling candidate; PR #22 remains unmerged.

## Historical Launch Baseline: 2026-10-21

As rechecked on 2026-10-21, main is `bc7eeaf131a606da39470ef9aec406a661eb7b08`.
PR #16 and PR #17 are merged. Main [CI](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/37227250895)
and [API/web image publication](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/37228239554)
passed. [LAUNCH_BASELINE.md](LAUNCH_BASELINE.md) records the new unchanged-baseline
checks, registry digests, security findings and maintenance candidate. This does
not relabel earlier screenshots or prove runtime acceptance of this image pair.
The single current progress checklist is [ROADMAP.md](ROADMAP.md).

## Historical Feature Review

The request-to-acceptance, scope approval, progress summary and delivery-planning
work is preserved in [PR #16](https://github.com/EdenCirakoglu/Client-Tracker/pull/16).
Application revision `33391a705a5a086a3cd0754345f81682448f9935` passed
[complete CI](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/37216620255):
111 API tests, 25 helper tests, 12 combined browser scenarios, native 200% zoom,
populated upgrade/restore and deployment failure recovery. The later evidence
privacy regression brings helper coverage to 26. Exact revisions, artifact hash,
local results and preview commands are in [FEATURE_RELEASE_VERIFICATION.md](FEATURE_RELEASE_VERIFICATION.md).
Subsequent PR-head/main CI and automatic publication have their own runs; these
source-built results are not new published-image runtime verification.

## Historical Published-Image Evidence

PR #5 was merged as `bcbb95311a3ab9384eabbc5ed8134b86cb419985`. Its historical
deployment-sequence review and real-environment handoff remain in
[RELEASE_CANDIDATE.md](RELEASE_CANDIDATE.md) and [FOLLOWUP_READINESS.md](FOLLOWUP_READINESS.md).

PR #4 merged as `7eba339b37a2aa948ef4f6ed019d268816d4ec99`. Main CI and image publication passed. Both published digest-pinned images passed separate local verification without rebuilding, including nine browser scenarios, database outage recovery, durable email retry and persistence. See [exact release evidence and commands](RELEASE_7EBA339.md). This evidence remains for that revision only. Public deployment has not occurred.

## Operations UI and Account Hardening: Historical PR Evidence

For historical PR #4 checkpoints, see [operations review evidence](OPERATIONS_READINESS.md). The dated sections below are retained historical checkpoints, not the current branch or release status. The [bdc7494 verification](RELEASE_BDC749.md) remains evidence for that earlier release only.

[PR #3](https://github.com/EdenCirakoglu/Client-Tracker/pull/3) was draft and unmerged at this historical checkpoint. Tested application revision:
`4614642887c69bf112efb32dd59c6dff3d583b9e`. The evidence-only commit that records
these results follows it; later head checks are linked from the PR, not assigned
retroactively to these captures. Earlier session and registry results below keep
their original revisions.

### Review Boundaries

- API commit `835748e`: bounded ticket queues, full-scope SQL metrics and private
  activity; tenant filters run before pagination. No new UI schema migration.
- Visual commit `b672d64`: role dashboards, teal semantic themes, collapsible
  navigation, breadcrumbs, account menu and consistent account forms.
- Test/runbook commit `db77509`: retains all session/account/history/triage tests,
  adds five API tests and three browser scenarios. Later focused fixes cover rail
  tooltip geometry, table word wrapping, mobile account overflow and filter races.
- `4614642`: fixes rapid URL filter updates; browser coverage asserts combined
  selections, reload and Back navigation. No assertions were removed or skipped.

Design, role walkthrough, exact environment/commands and report locations:
[UI_REFINEMENT.md](UI_REFINEMENT.md). Queue, metric and activity contracts:
[DASHBOARD_QUERIES.md](DASHBOARD_QUERIES.md). Session design and provisioning:
[SESSION_HARDENING.md](SESSION_HARDENING.md).

### Actual Verification

| Gate                          | Result at `4614642`                                                                                                                                                                                        |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Local source checks           | `pnpm lint`, `pnpm typecheck`, `pnpm format:check`: passed                                                                                                                                                 |
| Local API/configuration tests | `pnpm test`: 60 passed in seven files, 41.13s; dedicated `clientops_hardening_test` database and local Mailpit                                                                                             |
| Host production builds        | `pnpm build`: both API and Next.js passed                                                                                                                                                                  |
| Compose syntax                | Development and production example `config --quiet`: passed, separately from runtime                                                                                                                       |
| Local container runtime       | `node scripts/hardening-stack.mjs start --ui`: both images built; two isolated HTTPS stacks migrated and healthy                                                                                           |
| Local browser/accessibility   | `pnpm test:e2e`: nine passed in 75.47s, zero failed/skipped/flaky; isolated Chrome                                                                                                                         |
| Local restart                 | Both UI sessions and all eight business tables survived PostgreSQL/API/web/Nginx restart                                                                                                                   |
| Hosted CI                     | [34612080774](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/34612080774): passed; exact clean head, 60 API tests, both builds, both Compose checks and nine Chromium/axe scenarios (74.55s) |
| Registry/public deployment    | No hardening/UI images published; no DigitalOcean or public deployment triggered                                                                                                                           |

The [hosted browser/upgrade artifact](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/34612080774/artifacts/10268678796)
was downloaded and inspected. SHA-256:
`872d20cda34061a825eb909727544e8b2bd2911a92c0901cb5e846957516a710`.
It records clean `4614642`, nine expected passes with zero failures/skips/flaky
results, and `populatedFromLegacyThisRun=true`. All eight original business-table
hashes match before/after migration without reseeding. No `.pem` or `.key` files
are in the artifact. Retention currently ends 2026-12-10. This verifies images
built on the CI runner, not new GHCR publication or public hosting.

Local report `test-results/browser-results.json` records clean `4614642`, start
`2026-09-11T14:48:10.306Z`; SHA-256
`cc0eac207761926f435cc9f8e65effa666002fbc4a867f079455d901ea3bdcf0`.
HTML report: `playwright-report/index.html`. Local-only supplemental menu capture
checked both open themes with zero axe violations (`test-results/ui-menu-checks.json`).
These reports are ignored and later runs may replace them.

`test-results/ui-persistence.json` records the separate local restart check at
`4614642`, with matching before/after business hashes:

- UI demo: `ec7e8e613a76107669faae0116ff3e021a20531460bdc0bf7e19d9281691fc13`.
- Provisioned accounts: `605d91046890203681b7d4f6db9c5c0e9525eb3711fa96ec89d7e9abfefb9206`.
- Development, readiness, registry, earlier hardening and earlier account fixtures
  still match their previously recorded fingerprints. None was reset or migrated.
- Separate API-test/demo fingerprint comparison at `7db2562` also remained identical:
  `7590747cf88b0a58a4603d11ec72d80cb11238607374df27856135e43e3d9dc9`.
  It remains evidence for that run, not a fingerprint of the later browser-written data.

### Reproduced Findings

Screenshot inspection found a collapsed tooltip wrapping vertically and ordinary
table words splitting unnecessarily. Intrinsic-width tooltips and normal table
word wrapping now have geometry assertions. A 390px account check then exposed
page-wide grid overflow; the account table now scrolls within its own focusable
region. Both themes, form feedback, short viewports and long names were inspected.

[CI at `0efc1d7`](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/34608714833)
exposed a test reading computed opacity before the ticket form mounted. The capture
showed a healthy form; explicit destination readiness and a locator-based CSS
assertion corrected the test without weakening it.
[CI at `bfbe35f`](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/34611122945)
exposed an actual rapid-filter race: a stale status survived later selections.
An isolated browser reproduction lost two of three simultaneous selections before
the fix and preserved all three afterwards. Existing and new regression checks pass.

### Evidence and Remaining Work

[SCREENSHOTS.md](SCREENSHOTS.md) indexes inspected before/after captures and their
provenance. Baseline and final fixtures are both fictional but are not identical
database snapshots; differences in counts are not performance comparisons.

Native browser 200% zoom and screen-reader review remain manual acceptance work;
automated reflow checks use effective CSS widths, not native zoom. Axe checks are
not a claim of full accessibility compliance. Other legacy collections still need
pagination. No SLA engine, notifications, workspace switcher or live LLM is implied.
Review/merge, backup/restore drills, monitoring, trusted production HTTPS/domain,
secrets, SMTP sender/TLS/delivery operations, security-event audit retention and
release/rollback procedures remain the next milestone. Local self-signed HTTPS and
Mailpit are not verification of production services. Historic pulled-image proof
still belongs only to `3fa8d7f51a3dc9bfc9225697085131d75d9ec197`.

## Evidence Follow-Up: 2026-09-11

PR #2's three documentation changes were reviewed at
`97299924206f2f2c5f6b1c9de8da7d04ef78f889`; they distinguish hosted CI builds from
separate local verification of pulled registry images. [PR #2](https://github.com/EdenCirakoglu/Client-Tracker/pull/2)
was marked ready after its passing check and merged normally with explicit approval.

| Gate                            | Revision                                        | Actual result                                                                                   |
| ------------------------------- | ----------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| PR #2 CI                        | `97299924206f2f2c5f6b1c9de8da7d04ef78f889`      | [34368834452](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/34368834452), passed |
| Main CI after evidence merge    | `419308ab41e9c2a03d506c4395586feee4e45b31`      | [34593145295](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/34593145295), passed |
| Automatic image publication     | `419308ab41e9c2a03d506c4395586feee4e45b31`      | [34593476555](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/34593476555), passed |
| Local pulled-image verification | `3fa8d7f51a3dc9bfc9225697085131d75d9ec197` only | Prior evidence below remains unchanged; no claim that it verifies `419308a`                     |

## Secure Sessions and Accounts: In Review

Implementation branch: `feat/secure-sessions-accounts`, based on `419308a`.
The application now uses PostgreSQL-backed revocable HttpOnly cookie sessions,
synchronizer CSRF tokens, server idle/absolute expiry, one-time administrator
bootstrap, administrator invitations, password setup/recovery/change and access
revocation. An additive migration preserves the original business records.
Design, configuration, exact commands and report locations:
[SESSION_HARDENING.md](SESSION_HARDENING.md).

### Tested Implementation Revision

[Draft PR #3](https://github.com/EdenCirakoglu/Client-Tracker/pull/3), code revision
`2341e61432e7087ae7f92c2083b8363d72b97dd5`. The evidence-only commit recording
these results follows that revision; it does not change the tested application.
Later PR-head checks are linked from the PR, not retroactively assigned to this run.

| Gate                                          | Actual result at the code revision above                                                                                                                                                      |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Local lint/typecheck/format                   | `pnpm lint`, `pnpm typecheck`, `pnpm format:check`: passed                                                                                                                                    |
| Local API/configuration tests                 | `pnpm test`: 55 passed, six files, 38.56s; 37 earlier regressions retained                                                                                                                    |
| Host builds                                   | `pnpm build`: API and Next.js production builds passed                                                                                                                                        |
| Compose syntax                                | Development and production `config --quiet`: passed separately from runtime                                                                                                                   |
| Local runtime                                 | `node scripts/hardening-stack.mjs start`: API/web built; both isolated HTTPS stacks healthy                                                                                                   |
| Local browser/axe                             | `pnpm test:e2e`: six passed, zero failed/skipped/flaky, 36.2s, isolated Chrome                                                                                                                |
| Hosted CI                                     | [34599463537](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/34599463537): success; exact clean head checkout, 55 tests, builds, Compose and six Chromium/axe scenarios (34.2s) |
| Populated upgrade                             | Fresh legacy fixture migrated without reseeding; original columns in all eight business tables unchanged                                                                                      |
| Persistence                                   | Sessions and business data survived PostgreSQL/API/web/Nginx restart in both new fixtures                                                                                                     |
| Existing databases                            | Original development and both earlier verification databases still match their previously recorded hashes                                                                                     |
| Hardening image publication/public deployment | Neither performed; this implementation remains in an unmerged draft PR                                                                                                                        |

The [hosted browser artifact](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/34599463537/artifacts/10263912740)
was downloaded and inspected. SHA-256:
`5999e3ed7decd1783b78effd1f0efc7211fb8936c53fe69ae223fd2093ca6364`.
It contains HTML/JSON reports, screenshots and `hardening-upgrade.json` with
`workingTreeDirty=false`, `populatedFromLegacyThisRun=true` and matching before/after
hashes. It contains no `.pem` or `.key` files. Current artifact expiry: 2026-12-10.
The explicit `config.metadata.revision` and recorded `git rev-parse HEAD` identify
the tested head; Playwright's automatic CI metadata may also display GitHub's
synthetic PR merge reference, which was not the checkout used here.

Local reports (workspace-relative, ignored and replaced by later runs):

- `playwright-report/index.html` and `test-results/browser-results.json`.
- JSON: revision `2341e61`, clean tree, Chrome, start `2026-09-11T12:34:43.146Z`;
  SHA-256 `9cc333a1ea8b09f251ef0d813a6b910fc0fd9a98c566b0d88b32d41f862cfb14`.
- `test-results/session-persistence.json`: revision `2341e61`, restart checks and
  old database comparisons. Demo SHA-256 before/after:
  `51e0e4b81b9636ab6128c38f6c0b1bde3c0cd2622b18244515107a6dd66de25b`;
  provisioned-account fixture:
  `0560745c4ab09c3aae99b0cf0061a7f4bdc563c29f32190f79900eda6e9e46f2`.
  The demo fingerprint also remained unchanged across the final 55-test API run.
- `test-results/upgrade-proof-3b5ba32.json`: earlier independent fresh local upgrade
  proof at `3b5ba32`; preserved as evidence for that revision only. Latest fresh
  upgrade evidence is in the hosted artifact above.
- Three inspected account screenshots are retained in [SCREENSHOTS.md](SCREENSHOTS.md).
  Operational captures and additional account attachments remain in browser reports.

### Findings Corrected

- Initial local account runs reproduced a same-document setup-link state defect;
  new link fragments now reset the form. Error assertions were scoped away from
  Next.js's route announcer.
- [CI at `3b5ba32`](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/34597404376)
  exposed a test navigating away before server logout completed. The test now waits
  for revocation, the login redirect and a 401 probe, with delayed-logout coverage.
- [CI at `52f279d`](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/34598478938)
  exposed a test filling the previous page's Name field during navigation. The
  downloaded screenshot confirmed native required-field validation, not an email
  failure. Tests now await the specific destination heading/table and newly created
  organisation. Two consecutive local runs passed all 12 scenario executions.
- A configuration regression reproduced acceptance of the copied production example
  secret. Startup now rejects `replace_with` placeholders; three configuration tests
  cover this guard and HTTPS requirements. No security/browser checks were removed,
  skipped or replaced with retries to obtain a passing run.

### Review Map

- API middleware/services/routes: PostgreSQL sessions, CSRF, current privileges,
  invitations/recovery/bootstrap and shared rate limits; JWT verification removed.
- Drizzle schema/migration and CLI: additive account/session tables and demo flags;
  one-time bootstrap, no automatic production seeding.
- Frontend auth/client/account pages: credentialed requests, old credential cleanup,
  role-controlled account management, setup/recovery/change forms and logout feedback.
- Test helpers, 18 new tests, six browser scenarios, isolated Compose/Nginx and root
  CI: security boundaries, upgrade safety, HTTPS cookies and local captured mail.
- README, project summary and security/API/database/deployment/runbook documents:
  current contracts, exact commands, evidence and public-launch limitations.

The hardening implementation PR must remain draft and unmerged. No hardening images
are published and no DigitalOcean/public deployment is triggered. Real SMTP,
trusted production TLS/domain/renewal, secrets, backups/restore, monitoring,
durable email delivery and account-security audit retention remain launch work.

## Merged and Published: 2026-09-09

[PR #1](https://github.com/EdenCirakoglu/Client-Tracker/pull/1) was merged using a
normal two-parent merge commit, preserving the checkpoint history:
`3fa8d7f51a3dc9bfc9225697085131d75d9ec197`.

| Gate                 | Tested revision                                      | Result                                                                                                                                                                         |
| -------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Final PR CI          | `e1bedcdcd13107f1d6dfe6ee79f1fa5af4d2a51b`           | [34366664478](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/34366664478): passed; 37 API tests, four browser scenarios (19.5s), all source/build/Compose checks |
| Main CI              | `3fa8d7f51a3dc9bfc9225697085131d75d9ec197`           | [34367236859](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/34367236859): passed; 37 API tests, four browser scenarios (19.1s), all source/build/Compose checks |
| GHCR publication     | Same main SHA                                        | [34367701514](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/34367701514): API and web jobs both passed                                                          |
| Pulled-image runtime | Same main SHA and matching published digests         | Four Chrome/axe scenarios passed (23.3s); migrations, login, ticket/comments, triage and persistence passed without local image builds                                         |
| Existing databases   | Original development and earlier readiness databases | Before/after counts and fingerprints unchanged                                                                                                                                 |
| Public deployment    | None                                                 | Not performed; DigitalOcean workflow not triggered                                                                                                                             |

See [registry verification](REGISTRY_VERIFICATION.md) for exact image references,
digests, commands, browser report locations, CI artifacts and persistence hashes.
The evidence documentation is recorded after the tested merge; it is not presented
as part of the already-published images. Earlier PR evidence below remains tied to
its own tested revision.

## Final Merge Review: 2026-09-09

Review started at PR #1 head `9625fe8bc15be80c0447d40bfb6935dd7938d2cb`.
The user authorized a normal merge after passing current CI, followed by automatic
image publication and isolated verification of the published images. DigitalOcean
and public deployment remain outside this milestone.

The README directory diagram now puts workflows at the actual Git root. Review
covered role/tenant boundaries, token verification, secret exclusion, disposable
database guards, triage transactions, Dockerfiles and exact-revision CI/publication
gates. No additional blocking tenant/privacy defect was found.

Three new database regressions failed before the fix: history-write errors left
ticket edits and comments committed despite HTTP 500, and concurrent identical
updates wrote three status events. Ticket updates now lock the current row and
commit their history in the same transaction; comments also commit atomically
with history. Category updates now record `CATEGORY_CHANGED`. No routes, schema,
seed contract or existing checks were removed. All 37 API tests pass locally,
including the three reproduced regressions. Hosted checks for this follow-up,
the main SHA and registry verification are recorded separately above, not implied
by the earlier PR results below.

## Historical PR Milestone: 2026-09-08

The remainder of this report records the earlier draft-PR milestone only. Its
no-merge/no-publication statements describe that tested revision and date.

## Repository and Revisions

- [Draft PR #1](https://github.com/EdenCirakoglu/Client-Tracker/pull/1), branch
  `review/release-readiness-2026-09-08`.
- Git root: `Client Tracker/`; pnpm workspace: `clientops-tracker/`.
- Remote main was verified as `611ca06184e33646ce521e511acf31afacf1cd98`.
  The newer implementation was local staged work, not a hidden remote branch.
- Checkpoint `d79da2c` preserves all 117 reviewed staged files and earlier work.
  Main history was not rewritten. No force push, merge or deployment was performed.
- `aab46bd`: scoped ticket UI, metric definitions and browser report improvements.
- `b2a1ffcb0c08d4dc04be6c0a2e9103308dfe2261`: local four-scenario pass;
  first hosted run exposed a transient enabled-button contrast defect.
- `fe4c4d39b9cb42c46fd4f646f080cdb075274fe8`: fixes the reproduced contrast
  transition and adds an explicit enabled-opacity assertion. Both local and hosted
  checks passed for this application revision.

The index was reviewed from the actual Git root. Real environment files, private
keys, tokens, database dumps, dependencies, builds, reports, browser profiles and
the sibling handoff bundle were excluded. Root workflows and README are included.
See [CHANGE_INVENTORY.md](CHANGE_INVENTORY.md) for the full preserved implementation;
the checkpoint also retains the previous pass's detailed historical report.

## Screenshot Findings

| Finding                        | Investigation and outcome                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header crosses ticket content  | Reproduced in the old full-page image, not the live viewport. Live scrolling at 0, 300 and 700px kept the header at y=0 with height 64px. The capture had started while scrolled, stitching sticky/fixed chrome into the middle of the document. Capture now resets document scroll to zero; viewport scroll attachments and an unobscured-control assertion are in the browser report. No AppShell redesign. |
| Mobile columns off-screen      | At 390px the bounded table was 356px wide with 984px content. ArrowRight moved scrollLeft from 0 to 40; the far edge was reachable without root overflow. Status and priority now also appear beneath each mobile ticket title. A regression checks initial badge visibility and keyboard access to the far-right Created column.                                                                             |
| Dropdown feedback              | Status, priority and category now announce Saving changes / Changes saved. A nearby alert explains failures, retaining the last persisted value. Real API updates survive refresh. An explicitly injected HTTP 503 verifies unsaved changes are not presented as saved.                                                                                                                                       |
| Open versus workload           | Open counts only OPEN; unresolved adds IN_PROGRESS and WAITING_FOR_CLIENT. Dashboard shows the unresolved total separately. Workload is labelled unresolved and counts assigned outstanding tickets, not only OPEN. Full definitions and the resolution-cycle limitation are in [API.md](API.md#dashboard).                                                                                                   |
| Actual hosted contrast failure | First CI run measured 3.51:1 contrast on an enabled Create ticket button. Local animation-frame sampling reproduced enabled opacity starting at 0.6 and rising to 1. Shared Button now transitions colours only, making enabled opacity immediately 1. The axe rule is retained, not suppressed or delayed.                                                                                                   |

The existing visual design was preserved. No Figma reference was available.
Updated images are listed in [SCREENSHOTS.md](SCREENSHOTS.md), including
ticket-detail, mobile-tickets, mobile-tickets-scrolled, ticket-update-saved and
ticket-update-error. Error evidence is labelled fault injection, not a real outage.

## Checks Actually Run

Windows local checks use Node.js 24, pnpm 9.15.4, Docker Desktop Linux containers
and fresh-profile Chrome. Commands run from the pnpm workspace:

| Command / operation                                                                           | Result                                                                                                                                 |
| --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm.cmd lint`                                                                               | Passed.                                                                                                                                |
| `pnpm.cmd typecheck`                                                                          | Passed, including browser test TypeScript.                                                                                             |
| `pnpm.cmd test`                                                                               | 34 passed across four files (33 baseline plus metric regression). Repeated for demo-isolation verification.                            |
| `pnpm.cmd build`                                                                              | Both API and Next.js production builds passed.                                                                                         |
| `pnpm.cmd format:check`                                                                       | Passed.                                                                                                                                |
| `docker compose config --quiet`                                                               | Passed; configuration validation only.                                                                                                 |
| `docker compose -f docker-compose.prod.yml --env-file .env.production.example config --quiet` | Passed; configuration validation only.                                                                                                 |
| API/web image build, in-image migration and guarded seed                                      | Passed against the isolated Compose network. Local image tags only.                                                                    |
| `pnpm.cmd test:e2e` on b2a1ffc                                                                | Four passed, 69.0 seconds. Final fe4c4d3 run: four passed in 49.9 seconds, zero skipped/flaky/unexpected. Chrome, not hosted Chromium. |
| Complete demo fingerprint around API tests and container restart                              | Identical; details below.                                                                                                              |

Initial sandboxed test/build invocations could not resolve ancestor paths in
esbuild. Approved unrestricted retries passed; no source workaround or skipped
checks was used. The local Docker build used the documented optional trusted AVG
public CA mount; TLS verification was not disabled.

The first local expanded browser attempt passed three scenarios and failed on an
ambiguous alert locator (save error plus Next.js route announcer). Scoping to main
content fixed the assertion; the complete rerun passed. Successful requests still
use the real Express API and PostgreSQL. Only the error-path PATCH is intercepted.

## Hosted CI

- First run: [34236867782](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/34236867782),
  exact fresh checkout of b2a1ffc, **failed** the browser contrast check; all prior
  lint/typecheck/format/migration/API/build/Compose/image/startup steps passed.
  Three browser scenarios passed, one failed (11.7 seconds).
- [First-run browser artifact](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/34236867782/artifacts/10060374357)
  preserves the failure, report and actual captures.
- Corrected revision fe4c4d39b9cb42c46fd4f646f080cdb075274fe8:
  [run 34237500695](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/34237500695)
  **completed successfully**. Logs confirm exact fresh checkout, frozen install,
  lint, typecheck, formatting, migration, 34 API tests, both builds, both Compose
  validations, image builds/startup and all four browser scenarios (20.9 seconds).
- [Successful browser evidence](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/34237500695/artifacts/10060665834)
  contains the HTML/JSON reports, scroll attachments and fresh screenshots.
  Artifact ID 10060665834; SHA-256
  `a2cb7cb20eda179826942b568167369b76c8243a8e97d086df4afbd0e48441b7`.
  GitHub currently expires this artifact on 2026-12-07; committed screenshots remain.
- This report records the tested application revision. A subsequent docs/screenshots
  evidence commit does not change application or test source and is rechecked by CI.
  [PR Checks](https://github.com/EdenCirakoglu/Client-Tracker/pull/1/checks) and the PR
  description identify the latest tested evidence revision and its run.

CI uses a fresh Ubuntu runner, explicitly checks out
`github.event.pull_request.head.sha`, records `git rev-parse HEAD`, and installs
with the frozen lockfile. It retains isolated PostgreSQL migrations/tests and all
four real Compose browser scenarios with axe assertions. Reports record the
revision and dirty-tree flag. CI screenshots go to a fresh test-results directory,
not the repository's historical image folder.

## Browser Reproduction and Reports

API test output from `pnpm test` is not browser evidence. The separate command is:

```powershell
# From clientops-tracker/, with the isolated stack freshly seeded and healthy:
$env:VERIFY_URL='http://localhost:8180'
$env:E2E_ALLOW_DISPOSABLE_DEMO='true'
$env:BROWSER_CHANNEL='chrome'
pnpm.cmd test:e2e
```

[Exact first-run setup and requirements](BROWSER_TESTS.md) includes image builds,
migration, guarded reset and optional Playwright Chromium installation.
The four scenarios cover:

1. Real admin/developer/client workflow, client privacy, persisted advisory triage,
   comments, enum filters, empty states, scroll positions, mobile table access,
   dropdown saving/success/failure and refresh persistence.
2. Swagger through the same Nginx origin.
3. Mobile keyboard focus containment, Escape and focus restoration.
4. Invalid JWT recovery and cross-tab logout.

Local HTML: `playwright-report/index.html`; open with
`pnpm exec playwright show-report playwright-report`.
JSON: `test-results/browser-results.json`. Failure/scroll attachments:
`test-results/`. Public fictional captures: `docs/assets/screenshots/`.
Generated reports are intentionally ignored in Git. CI uploads both formats and
only that run's screenshots in `browser-evidence-<full-head-sha>`.

The local reports record a dirty tree because screenshots and evidence documents
were awaiting commit; application/test source matched their recorded revision.
This is distinguished from CI's fresh checkout. Axe scans at 1440px desktop and
390px mobile are focused coverage, not a full assistive-technology or device audit.

## Database and Container Evidence

Tests require explicit TEST_DATABASE_URL and DISPOSABLE_DATABASE_NAME and cannot
fall back to the development URL. Seeds require an exact disposable demo/test
designation, SEED_RESET=true, and non-production mode. The original database on
5432 was not reset. The local test cluster is clientops_test on 55433, separate
from the production-style clientops_verify_demo Compose volume.

On b2a1ffc, after the browser workflow, before and after all 34 API tests, and after restarting
all four containers, the complete read-only database fingerprint was identical:

```text
2023a5d23d021d70bc5752c7046a215bfee78da3bc94792507b7c46bdac78ee0
```

Counts: 2 clients, 4 users, 3 projects, 9 tickets, 7 comments, 12 events,
2 releases, 4 suggestions. No seeding occurred between those comparisons.

Actual runtime checks are separate from Compose config validation: API and web
images built, migrations ran as `node dist/migrate.js` inside the API image with
host `postgres`, Nginx served the browser and API, and all four services became
healthy. Only loopback Nginx port 8180 is exposed locally. Host-run migrations use
a host-accessible database address; the Compose hostname is not host-resolvable.

## Remaining Release Steps

- Keep PR #1 draft for human review. Merging and public deployment are a later,
  separately approved milestone.
- Image publication is not verified here. PR CI builds local runner images but
  does not push them; the main-only publishing workflow is a separate gate.
- No public deployment exists from this work. VPS, DNS, HTTPS, real production
  secrets, backups/restore verification and protected deployment environment remain.
- JWTs are stored in localStorage, persist across sessions and lack server-side
  logout revocation/refresh. Secure HTTP-only cookies and CSRF/session policy are
  production hardening, not completed work.
- Demo credentials are local-only. Secure production account provisioning remains
  to be implemented; never seed public production with password123.
- Resolution-cycle metrics, pagination, rate limiting, database-aware readiness
  and monitoring remain limitations. Current health is process liveness.
- Swagger's contract is public unless gated at the edge. Drizzle Studio and
  GitHub Actions UI screenshots are not fabricated from terminal output.
