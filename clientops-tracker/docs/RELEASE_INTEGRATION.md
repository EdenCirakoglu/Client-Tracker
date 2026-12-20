# Release Integration Decisions

## Published image receipt

20 December 2026: use [main e5cb35ac](https://github.com/EdenCirakoglu/Client-Tracker/commit/e5cb35ac996355cc09140ced397b7fe8cad687a9) for the
[customer-owned installation](PRIVATE_STAGING.md#one-operator-checklist).
The following three values belong together. Check the full SHA and both
digests before provisioning. A branch name or a PR check is not a receipt.

```bash
export RELEASE_SHA=e5cb35ac996355cc09140ced397b7fe8cad687a9
export VERIFY_API_DIGEST=sha256:26955bf0c0dc900e9ce324008c8c6e55020f5a9c495772764b230d2ffedbdc26
export VERIFY_WEB_DIGEST=sha256:b5743308dba4abbad7fdd60755f859d1bfa70596105d1c0727215014db96ead9
# Optional local rehearsal only, from clientops-tracker/ in a clean release checkout.
# Choose an unused instance, loopback port and private subnet for each run.
test "$(git rev-parse HEAD)" = "$RELEASE_SHA" || exit 1
RELEASE_INSTANCE=pilotcheck1 RELEASE_HTTPS_TRANSPORT=container \
  RELEASE_HTTPS_PORT=18929 RELEASE_SUBNET=10.243.129.0/24 \
  node scripts/verify-registry-release.mjs "$RELEASE_SHA" "$VERIFY_API_DIGEST" "$VERIFY_WEB_DIGEST"
```

Each release was pulled by digest without rebuilding either application.
Both OCI revision labels matched. Checks covered migration, readiness, proxy,
session cookies, ticket and comment visibility, CSRF, tenant isolation,
agreement and delivery, worker dispatch to captured SMTP, database outage,
decision persistence after recreation and logout revocation.

| PR                                                             | Main                                                                                                        | GitHub                                                                                                                                                                                                                                                 | Runtime | verification.json SHA-256                                          |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- | ------------------------------------------------------------------ |
| [#56](https://github.com/EdenCirakoglu/Client-Tracker/pull/56) | [9a564992](https://github.com/EdenCirakoglu/Client-Tracker/commit/9a564992c08f018d7ed639df631d87a9eb9aed83) | [CI](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/50068922064), [CodeQL](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/50068921666), [Images](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/50072745738) | 9/9     | `ee3ccdf5bb7fb74877cee76c307e7d1bee77d7c31bb5e6cb3eef616818cb54aa` |
| [#25](https://github.com/EdenCirakoglu/Client-Tracker/pull/25) | [370dc3af](https://github.com/EdenCirakoglu/Client-Tracker/commit/370dc3af8a48cf080806a56305e00ce63272e821) | [CI](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/50316853947), [CodeQL](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/50316851528), [Images](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/50319784193) | 9/9     | `caef97cd71bff469c3b21ee3297f1963331412dc2f308cf3cc22bd9282822669` |
| [#26](https://github.com/EdenCirakoglu/Client-Tracker/pull/26) | [e2918ccc](https://github.com/EdenCirakoglu/Client-Tracker/commit/e2918ccc98fa4716bc2258b9946225c6272ca29f) | [CI](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/50495917882), [CodeQL](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/50495916744), [Images](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/50497555728) | 9/9     | `70f28ddfd6497f62656a77db5c267f28f0a1ed8b79e9c474772875ca33aad31b` |
| [#29](https://github.com/EdenCirakoglu/Client-Tracker/pull/29) | [e5cb35ac](https://github.com/EdenCirakoglu/Client-Tracker/commit/e5cb35ac996355cc09140ced397b7fe8cad687a9) | [CI](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/50502371937), [CodeQL](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/50502370990), [Images](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/50504195084) | 9/9     | `20ff6aed048f20aec4fd66640440fde6685c106f25a8aae97782bde6bb9a189f` |

### Local installation and recovery

On this exact revision, CI passed 219 API tests and 65 verification helpers.
The published pair passed 45 browser scenarios in four isolated groups
(18, 14, 3, 10), with no skips, unexpected results or flakes. Checks included
invitation and recovery, bodyless summary publication in the API suite,
exact-revision decisions, separate acceptance and change requests, desktop
and mobile routes, keyboard, axe and native Chrome 200% zoom across roles.

| Exercise                                                  | Measured result on fictional data                                                                                                              |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Empty installation                                        | 32.067 s for install apply to readiness. The host, operator, database service and TLS were already prepared.                                   |
| Populated upgrade from [c066a745](#historical-receipt-49) | 62.810 s for update. All 12 table fingerprints and the accepted delivery export matched.                                                       |
| Encrypted Restic backup and separate restore              | 4.693 s snapshot, 33.078 s restore to readiness. All 12 fingerprints and the accepted export matched. Old sessions and links were invalidated. |

The operator was built separately from the matching source. The read-only
backup job, restricted roles, failed migration and startup recovery, SMTP
and database recovery, and private-CA renewal hook with Nginx reload passed.
Keep writers stopped after a failed deployment until the phase is reviewed.
Use [compatible recovery](OPERATOR_CONTROLS.md#restore-and-rollback), not
an arbitrary downgrade. The backup covers writes through snapshot start only.

Local times are not total installation effort or recovery commitments.
Trusted public TLS, real mail and alert receipt, off-host recovery and human
accessibility acceptance require [agency verification](INSTALLATION_GUIDE.md).

## Historical receipt: #49

The following measurements and semver finding belong to the previous release.
Do not install from these historical pins.

16 December 2026: [main c066a745](https://github.com/EdenCirakoglu/Client-Tracker/commit/c066a745747d269f4403ec11575dc4847eebc3ae) includes #51, #47, #27, #46 and #49.
[CI](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/49597390826),
[CodeQL analysis](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/49597390758)
and [API and web publication](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/49600871113) passed.
The [semver finding](DEPENDENCY_REMEDIATION.md#historical-audit-49) was corrected in #56.

```bash
# From clientops-tracker/ at the exact release, with Node 24, Git and Docker.
export VERIFY_RELEASE_SHA=c066a745747d269f4403ec11575dc4847eebc3ae
export VERIFY_API_DIGEST=sha256:10b602e8d61779731b7cd8b1e0f8ab1a6813ab37423838d379a2ec834db5f145
export VERIFY_WEB_DIGEST=sha256:588235d18677a406ba2239339a25440dc1fd6955d005e3a0f3a28d693c150bef
test "$(git rev-parse HEAD)" = "$VERIFY_RELEASE_SHA" || exit 1
# Choose an unused instance, local port and private subnet on each run.
RELEASE_INSTANCE=cycle16r49 RELEASE_HTTPS_PORT=18655 RELEASE_SUBNET=10.241.215.0/24 \
  RELEASE_HTTPS_TRANSPORT=container node scripts/verify-registry-release.mjs \
  "$VERIFY_RELEASE_SHA" "$VERIFY_API_DIGEST" "$VERIFY_WEB_DIGEST"
```

Both published digests were pulled without rebuilding the applications. Both
OCI revisions matched. All nine checks passed, including idempotent migrations,
HTTPS using a fixture CA, cookies, organisation isolation, exact-revision
decisions, local SMTP, outage recovery, recreation and revocation. Local
`verification.json` SHA-256: `5548a82c440bbdcd6f5072e3fee7210a151efe127086974fe3706555e7668481`.

| Separate local exercise with fictional records                                                                                  | Measured interval and result                                                                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Empty installation                                                                                                              | 25.260 s from deployment apply to readiness, with host, TLS, database service and operator image already prepared                                |
| Populated [#46 release](https://github.com/EdenCirakoglu/Client-Tracker/commit/2fe5b5692ee9a2038eefadc4b2a27d4a14313e28) to #49 | 55.803 s for update. All 12 business table fingerprints and the accepted delivery export matched.                                                |
| Encrypted local snapshot and separate restore                                                                                   | 4.135 s snapshot, 26.497 s restore to readiness. All 12 fingerprints and the accepted delivery matched. Old sessions and links were invalidated. |

The same digest pair passed 45 local browser scenarios in four isolated groups
(18, 14, 3, 10) with no skipped, unexpected or flaky results. Native 200% zoom,
keyboard and axe checks passed. Human screen-reader testing is still pending.

The separate operator image was built locally. Restic readback on a read-only
root, database and SMTP recovery, failed migration and failed startup recovery
passed locally. These intervals are neither total installation effort nor
off-host recovery commitments. Verify the [agency's own environment](PRIVATE_STAGING.md)
and hand recovery to its named operator before acceptance.

## Historical receipt: #50 only

The following pins and measurements belong to the earlier build. Do not use
them as the current installation defaults.

15 December 2026: released main `2650a9a21e9b6d5d15e6425cc5a27b90a8ee615c` (#50).
#45 shipped the registry verifier and staging preflight. #50 changed only the root
README but produced new images. Use this pair together, not the earlier #44 pair.
[Main CI](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/47828498022),
[CodeQL analysis](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/47828497481)
and [both image publications](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/47831639905)
passed. See the [full dependency audit](DEPENDENCY_REMEDIATION.md#post-launch-audit)
before using development tools. No hosted customer installation is claimed.

```bash
# Run from clientops-tracker/ in a clean checkout of the release, with Docker and Node 24.
export VERIFY_RELEASE_SHA=2650a9a21e9b6d5d15e6425cc5a27b90a8ee615c
export VERIFY_API_DIGEST=sha256:6bd4aa1c919211421cfe60931948bf16801da9f414990ee793467bc1ed545a36
export VERIFY_WEB_DIGEST=sha256:8fa1aca5e22da011b66fcb78086700fb17849a38a2cb57c40177a40eda8a3483
test "$(git rev-parse HEAD)" = "$VERIFY_RELEASE_SHA" || exit 1
# Use a new instance, unused local port and unused private subnet per run.
RELEASE_INSTANCE=dec15tls RELEASE_HTTPS_PORT=18644 RELEASE_SUBNET=10.241.184.0/24 \
  RELEASE_HTTPS_TRANSPORT=container node scripts/verify-registry-release.mjs \
  "$VERIFY_RELEASE_SHA" "$VERIFY_API_DIGEST" "$VERIFY_WEB_DIGEST"
```

Both GHCR index digests were pulled without application builds. Both OCI labels
matched. Nine checks passed including migrations, CSRF, production cookie flags,
tenant denial, captured mail, database outage/recovery, decision history across
container recreation, twelve-table fingerprint and logout replay. The first host
TLS attempt could not verify the local certificate. A fresh instance using the
verifier's in-container HTTPS client trusted the generated fixture CA, not public TLS.
SHA-256 of the successful local `verification.json`:
`7fe9f5b5d4d2b99c9f9253e9c148d5db90803580bb897cd28e4480fbdd7c08df`.

### Extended local rehearsal

The following uses the **maintenance test harness**, not scripts shipped in #50.
Keep the target image variables above. Use a separate clean harness checkout
with Node 24, pnpm 9.15.4, Git, OpenSSL, Compose v2 and Chrome. The second
fixture is empty before bootstrap. All data, SMTP and webhooks are local.
Never use this procedure to provision a real installation.

```bash
pnpm install --frozen-lockfile
export VERIFY_INSTANCE=dec15a VERIFY_DEMO_SUBNET=10.241.185.0/24 VERIFY_ACCOUNTS_SUBNET=10.241.186.0/24
export VERIFY_URL=https://localhost:8443 VERIFY_PROJECT=clientops-hardening-run-$VERIFY_INSTANCE
export ACCOUNT_SETUP_URL=https://localhost:8444 ACCOUNT_MAIL_URL=http://localhost:8026
export E2E_ALLOW_DISPOSABLE_DEMO=true BROWSER_CHANNEL=chrome
node scripts/hardening-stack.mjs start
node scripts/verify-database-roles.mjs
pnpm test:e2e --grep-invert 'login-intro.spec.ts|meridian-review.spec.ts|meridian-portal.spec.ts|portal-routes.spec.ts'
node scripts/verify-ui-acceptance.mjs
node scripts/verify-operations.mjs
node scripts/verify-controls.mjs
VERIFY_DISPOSABLE_SUBNET=10.241.187.0/24 node scripts/verify-restore.mjs
VERIFY_DISPOSABLE_SUBNET=10.241.188.0/24 node scripts/verify-deployment.mjs
node scripts/hardening-stack.mjs stop
```

Use separate new instances and free subnets for the other three CI groups.
For each: `start --review`, set VERIFY_URL to https://localhost:8462 and
WORKFLOW_MAIL_URL to http://localhost:8042, run the corresponding Playwright
files in [CI](../../.github/workflows/ci.yml), then `stop --review`. A stop
preserves volumes. Keep reports, dumps, generated certificates and private
Compose files out of Git. The raw local Playwright reports contain personal
paths and were not uploaded. Harness work was in progress during these local
runs, so these results describe the digest pair, not clean CI on a later PR.

| Test        | Observed locally, not an SLA                                                                                                                                                                                                                                                                                                      |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Chrome      | 18 core, 14 intro/review, 3 dashboards, 10 routes. No skips, unexpected or flaky results. Keyboard, axe and native 200% checks passed.                                                                                                                                                                                            |
| Fresh setup | 69.83 s for both fixtures together with cached application images. Separate empty-schema deploy apply: 25.863 s. First administrator, named reviewers and two client outcomes exercised.                                                                                                                                          |
| Recovery    | PostgreSQL pause: readiness 503 in 766 ms, authenticated 503 in 6.013 s, liveness 200. SMTP outage, restart, worker coordination, stale links and six local operator alerts verified.                                                                                                                                             |
| Backup      | Local encrypted restic backup/readback 7.235 s. Separate restore to healthy services 31.684 s. Twelve business tables, accepted delivery export, revocation, login and tenant checks passed. Writes after dump start are outside the snapshot.                                                                                    |
| Upgrade     | Populated legacy data survived migration without reseeding. Rehearsed 7eba339 owner-role conversion on a copy. Restricted update 64.372 s. Deliberate bad migration and startup stopped writers and blocked until reviewed recovery. Whole deployment exercise 479.15 s, including private-CA renewal and failed reload handling. |

These are separate measurements, not additive labour or total installation time.
Docker's exhausted default subnet pool and a reserved host port required manual
fixture selection. No separate troubleshooting labour measurement was taken.
The legacy rollback drill ran only in a disposable recovery environment with
account operations paused. It is **not** a recommended current rollback target.
Follow [operator safeguards](OPERATOR_CONTROLS.md#restore-and-rollback).
Every new merge requires exact-main CI, security review, publication and a new
digest receipt before proceeding.

## Verified release: 4 December 2026

Historical main `2f20fb75d4125ecbe7e440a13977570b379757f8` matched the approved #44 head `47b8d9fd9cd53ae60e5a60b191ec81ad129037df`. [Main CI](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/47323621562), [main CodeQL analyses](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/47323619087) and [both publications](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/47326033506) passed. The [release receipt](https://github.com/EdenCirakoglu/Client-Tracker/pull/44#issuecomment-7410788726) records the separate PR policy result, exact reproduction inputs, two report checksums and the distinction between local and customer-host verification.

| Published image                          | Verified index digest                                                     |
| ---------------------------------------- | ------------------------------------------------------------------------- |
| ghcr.io/edencirakoglu/client-tracker-api | `sha256:b05c0ce3a63c83ea2a3dcf14f5e93525e18f30c08b1c59e0da48c2cbdffcdea1` |
| ghcr.io/edencirakoglu/client-tracker-web | `sha256:4c96a1dee614eaef40df20b4463c6fc78579bcf5368c6b27caf738c5162d799e` |

Both OCI labels matched main. Nine digest-only runtime checks and three Meridian browser scenarios passed; neither image was rebuilt. No schema migration or worker transition was introduced by #44. The prior schema compatibility rules still apply. A rollback must not run the withdrawn tooling from an older install. The read-only private-staging preflight in #45 is not part of #44. A successful local outage/recovery drill is not an off-host customer restore.

## Released Meridian portal: 1 December 2026

[PR #43](https://github.com/EdenCirakoglu/Client-Tracker/pull/43) was already merged when checked. Main `1a18a5a2748787f8a60ba5f81492f399ebd15359` has the approved parents `5a5bda1` and `79e02f4`; the merged and approved trees are identical. No additional migration or worker transition. [Main CI](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/46666745982) and both [main CodeQL analyses](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/46666739633) passed. The [PR policy](https://github.com/EdenCirakoglu/Client-Tracker/runs/141859818288) passed; no separate main policy check was returned. This is not an alert-free assessment: main code-scanning alert #4 remains open.

| Published package                                                                                            | Immutable digest                                                          |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| [API publication](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/46670294262/job/142723361422) | `sha256:4e012381fb0ba01063398c4f7ef958176558e6ff4aca6fdf640ed27471419fcc` |
| [Web publication](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/46670294262/job/142723359662) | `sha256:7419191d6c965dd7a03c8316cb00562904a7e3fb0c3dff2041c841286ce71bb8` |

Both images were pulled by digest, not rebuilt. Both OCI revision labels matched main. Nine fixture checks passed: populated migration, readiness, production login cookies, CSRF/comment/privacy/organisation boundaries, exact-revision agreement and delivery decision with captured mail, database outage and recovery, fresh login with the decision intact, full container recreation and copied-cookie rejection after logout. Verification JSON SHA-256: `10b805c264108c4de62ed8c540bf5031fb3b79064124134316b8ebc194ec421b`.

Six more scenarios in `e2e/meridian-portal.spec.ts` and `e2e/meridian-review.spec.ts` passed against those same images (0 skipped, unexpected or flaky). Real Chrome; clean main checkout; disposable HTTPS at port 8513; isolated Mailpit on loopback 18143. Browser JSON SHA-256: `9edb6ae179f076624eb0335d66822bda64ee7b424d334af7ef67690451c3ef68`. Neither local TLS nor captured mail constitutes customer-host acceptance.

To reproduce, use a fresh checkout of the release, the existing nine-check `scripts/verify-registry-release.mjs` from the operator candidate (file SHA-256 `471ec754951306fae735bed0ff2ff30f8fbdf63dcfa5f142ab7904b5ebded0e6`), a new `RELEASE_INSTANCE`, unused loopback port/subnet and `RELEASE_HTTPS_TRANSPORT=container`. From the release's `clientops-tracker/` directory, run `node <path-to-verifier> <full-main-sha> <api-digest> <web-digest>` using the values above. For the browser run, publish only that fixture's Mailpit port 8025 on loopback; set `VERIFY_URL` and `VERIFY_API_URL` to its HTTPS origin, `WORKFLOW_MAIL_URL` to its local mailbox, `E2E_ALLOW_DISPOSABLE_DEMO=true`, and `BROWSER_CHANNEL=chrome`. Run `pnpm exec playwright test e2e/meridian-portal.spec.ts e2e/meridian-review.spec.ts`. Never reuse an existing verification volume or run this against customer data.

<a id="current-release-and-review-gate"></a>

## Historical release and review gate: 30 November 2026

Released: [#37 main and published-image verification](https://github.com/EdenCirakoglu/Client-Tracker/pull/37#issuecomment-7278890674), main `5a5bda189f362820a03cd4db6c4d7479b07f048c`. Its digest-tested Meridian ticket review is in the offer; the broader #43 portal is not advertised as released.

Recommend approving **only [#43](https://github.com/EdenCirakoglu/Client-Tracker/pull/43/files)** at `79e02f47b11f959329837e87fda586147a2cc5c8` against that main. Eight successful checks, including [application CI](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/46422086080), [CodeQL policy](https://github.com/EdenCirakoglu/Client-Tracker/runs/141859818288) and [protected static build](https://github.com/EdenCirakoglu/Client-Tracker/runs/141927768938); no unresolved current review thread. The developer workflow filter requires own assignment, retains organisation scope and does not expose internal queue details in ordinary client responses. Staff waiting on a proposal see the designated approver, not a prompt to decide. No new migration or worker contract. If either SHA changes, revalidate. Before merge recheck tooling expiry. After a separately approved merge verify main CI, CodeQL, image publication and both new digests without rebuilding. A static preview is not that verification.

Local integration rehearsal only: #44 adds five evidence documents over #43; both backported security tests are byte-identical. #45 then reconciles without a dependency, code or migration conflict. In both steps preserve the dated advisory evidence when resolving the single overlapping documentation file. 23 preflight fixture tests passed on that rehearsal. No remote merge or approval inferred; retarget and test each actual candidate after its parent lands.

<a id="30-november-2026-released-and-next-in-line"></a>

## Historical 30 November 2026: before the #37 merge

Published main is `cde5ed97299b480454ac6e54cb239336de434700` (#36). It includes #22, #34 and #35; neither Meridian ticket review (#37) nor the portal extension (#43) is in these images. [Main CI](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/45437018946), [CodeQL](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/45437019609), [publication](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/45440062867) and the [no-build release rehearsal](https://github.com/EdenCirakoglu/Client-Tracker/pull/36#issuecomment-7138242643) cover this SHA. Both OCI revision labels matched. API digest: `sha256:e892e74b52c495f72f66307741d86151d242a074ee03deebd511ee77751bc6bb`; web: `sha256:4756af3cb81f2ba737635f519594d5ea9cd4d1cdac0ace6f33eb101148e2fbf8`. Nine release checks and eleven login-intro scenarios passed against those images. No reason to rerun them against unchanged binaries.

1. **#37: recommend merging this candidate, not the stack.** Head `2f37d5d42f0e966e164918bc8658b6399576ec8a` on the main SHA above, [41-file diff and review evidence](https://github.com/EdenCirakoglu/Client-Tracker/pull/37#issuecomment-7138801579). All six checks still successful, including [application CI](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/45441977541) and [CodeQL policy](https://github.com/EdenCirakoglu/Client-Tracker/runs/138615695025). No migration/API/worker changes. Historical selections are read-only, writes target the reviewed proposal ID, and delivery acceptance remains separate. One copy issue: staff can read an instruction to approve even though only the designated reviewer has controls; #43 already distinguishes who acts next. Keep #37 pending explicit authorization at this head/base.
2. **#43:** Retarget to actual main only after #37's published images pass. The rehearsal found one conflict, the core CI suite selector. Keep #43's four exclusions (intro, review, portal dashboards and portal routes), their independently executed suites and main's installation-site check. Preserve the reviewed Meridian design. Recheck all four jobs, CodeQL analysis **and** policy, and private preview before considering release.
3. **#44:** Both security test blobs already match main exactly; do not reapply, remove or weaken them. The rehearsed increment is five documentation files. Retain the November 20 decision above the November 15 historical dependency review, not the reverse. Resolve dated statements as historical; verify the actual remaining diff after retargeting.
4. **#45:** Retain its registry verifier, staging preflight and private operator materials. Do not use this branch's pre-integration lockfile as the release lockfile. Reconcile its historical documentation with the actual integrated tree and recheck against the real parent. This PR is not a host acceptance record.

For **each** authorized merge: gate on the exact resulting main SHA's CI, applicable CodeQL and both image jobs. Resolve both tags to digests, check OCI revision labels and run the existing registry verifier against those digests in a new disposable project without rebuilding. Exercise newly released journeys on the pulled images. Stop before the next PR on failure. No arbitrary rollback across migration 0007: stop incompatible writers and follow the compatible image/schema restore procedure.

Rechecked the saved #36 verifier report SHA-256: `48b29adf35318574c0906f0abdce26e1b34d2448e9254e758fb2d6e884dc7534`. The release run found no legacy loader or esbuild 0.18.20 in the 130 API and 138 web installed manifests it inspected. Docker Desktop was not running on November 30; these are November 24 image results, not a new runtime test. Local integration rehearsals on November 30 are not hosted checks or main merges.

## Integration checkpoint: 20 November 2026

The owner authorized sequential merges subject to application and security gates and a no-build registry rehearsal after **each** main merge. No approval by a second human is claimed. Keep the [current checklist](ROADMAP.md) separate from the historical reviews below.

Reviewed #22 head `531ee3e8f3d6f818ad1c7a806f20de17dac591db` against `cfec6e71a51975e224a2cee9ddda2238183b8b31`: [CI](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/44792500392), [JavaScript/Actions analysis](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/44792492013) and [successful policy result](https://github.com/EdenCirakoglu/Client-Tracker/runs/136483789638). Next and its ESLint plugin move to 15.5.29; the patched PostCSS override stays scoped. The TS ESLint update removes the minimatch finding. One moderate build-tool finding remains under the documented conditional exception; not a clean full audit. Source and policy results are not release-image or host results.

The separately failing Git-connected Cloudflare `client-tracker` preview is a static-target configuration issue. Use the isolated installation-site instructions in [MONETISATION](MONETISATION.md). Its three-asset local build is not a successful Cloudflare deployment, the database/API staging host, or the live fictional walkthrough.

[#22 merged](https://github.com/EdenCirakoglu/Client-Tracker/pull/22) as `dfd50aebb52825c9bece80c550a3cc16f9a31fa4`. [Main push CI](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/44795137649) and [both GHCR jobs](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/44797572858) passed for this revision. Both pulled images' OCI revision labels matched. Neither application image was built locally.

| Published image                          | Registry digest                                                           | Installed package manifests inspected under /app    |
| ---------------------------------------- | ------------------------------------------------------------------------- | --------------------------------------------------- |
| ghcr.io/edencirakoglu/client-tracker-api | `sha256:739435d05a90b72a974da62b17db8c0e695a8cf235780dde8ec774871cd258fd` | 130; no legacy loader, Kit or esbuild 0.18.20 found |
| ghcr.io/edencirakoglu/client-tracker-web | `sha256:51f1d296083fcd21f1fa227ae8e6bbe260d80f8702740d13c8b1ceba9c366eac` | 138; same check passed                              |

The disposable rehearsal passed nine checks: populated/idempotent migrations; startup/readiness; production-mode cookie login; ticket/comment visibility and organisation isolation; agreement, release and client acceptance with captured SMTP; database outage/recovery; fresh login retaining the decision; recreation retaining the twelve-table fingerprint; logout replay rejection. Ticket status remained IN_PROGRESS when acceptance became ACCEPTED. This was not a trusted Internet host, real inbox or off-host recovery. The temporary containers were stopped, without deleting the volume.

Reproduce from the release-preparation workspace with Docker and an unused suffix, port and subnet:

```powershell
$env:RELEASE_INSTANCE='nov20-recheck'
$env:RELEASE_HTTPS_PORT='8494'
$env:RELEASE_SUBNET='10.240.76.0/24'
$env:RELEASE_HTTPS_TRANSPORT='container'
node scripts/verify-registry-release.mjs dfd50aebb52825c9bece80c550a3cc16f9a31fa4 sha256:739435d05a90b72a974da62b17db8c0e695a8cf235780dde8ec774871cd258fd sha256:51f1d296083fcd21f1fa227ae8e6bbe260d80f8702740d13c8b1ceba9c366eac
```

Original report: `test-results/clientops-published-dfd50aebb528-nov20-pr22/verification.json`, SHA-256 `d0f5f24d7426235adb7230b4b7d43f03116e459fa288d18498d92a6bdf4391ab`. Harness SHA-256 `471ec754951306fae735bed0ff2ff30f8fbdf63dcfa5f142ab7904b5ebded0e6`. [Release evidence on #22](https://github.com/EdenCirakoglu/Client-Tracker/pull/22#issuecomment-7048201194).

[#34](https://github.com/EdenCirakoglu/Client-Tracker/pull/34/files) now targets this verified main. Its reconciliation at `4fc947a5078abb3a06b10393efe3723291160836` preserved the original walkthrough files. Head [9e46be31](https://github.com/EdenCirakoglu/Client-Tracker/commit/9e46be310e35c3dfda65b6043114c670e92b73bc) adds the separate three-asset installation page, nested Wrangler config and CI smoke test. Checks for this head: [application CI](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/44808588922), [CodeQL analysis](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/44808583382), [CodeQL policy](https://github.com/EdenCirakoglu/Client-Tracker/runs/136539153747). Local frozen install, lint, formatting, browser smoke (desktop/light and mobile/dark) and Wrangler 4.162.0 dry run passed, with three files and no bindings. No migrations or worker schema changes in this increment.

The Git-connected `client-tracker` build failed on the preceding candidate **and** on the push to main. It is not the existing `proud-credit-1b94` walkthrough or an application CI job. On inspection the public walkthrough responded to a read-only request and its HTML differed from the repository copy. Do not republish that copy over it. Before merging this visitor-facing increment, connect the private static-preview target and verify that main builds upload a version without promoting a public deployment ([owner steps](MONETISATION.md#current-payment-contract-20-november-2026)). Retest the actual PR head; a Wrangler dry run without account access does not verify a hosted preview.

## Historical preparation: 16 November 2026

Main remains `cfec6e71a51975e224a2cee9ddda2238183b8b31`. No PR merge, closure,
alert dismissal, risk acceptance, paid resource or external deployment occurred.
The single current completion checklist is [ROADMAP](ROADMAP.md). The separate
preparation branch starts from #44 `8392f9026115940dd634f671c1eed9fafd676fe8`;
it adds a read-only staging preflight and practical operator/commercial materials,
not a new visual or product increment. #43's design and evidence are preserved.

### Candidate Changes and Checks

| PR                                                             | Exact head / actual parent tip                                                                  | Result and next integration action                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [#22](https://github.com/EdenCirakoglu/Client-Tracker/pull/22) | `535692ba67ef9648af22810be718c50992571658` / main `cfec6e71a51975e224a2cee9ddda2238183b8b31`    | #44 tests backported plus explicit AI-assisted per-alert verdicts. [CI passed](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/43881461471): 206 API, 30 helper, 15 browser scenarios, operational checks. [Analysis executed](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/43881251528); [policy failed](https://github.com/EdenCirakoglu/Client-Tracker/runs/133347637077). Independent security/tooling decisions still block recommending merge. |
| [#34](https://github.com/EdenCirakoglu/Client-Tracker/pull/34) | `a6a343cb9f9d278dadf9377f26d6b96d2dd90eb9` / #22 now `535692ba67ef9648af22810be718c50992571658` | Existing CI remains historical; merge-tree with refreshed parent succeeds. After approved #22 merge, retarget to main, reconcile backported tests and run fresh CI/CodeQL.                                                                                                                                                                                                                                                                                                        |
| [#35](https://github.com/EdenCirakoglu/Client-Tracker/pull/35) | `c9cda1d89f30dc01c04cc23983611302484b6c28` / #34 `a6a343cb9f9d278dadf9377f26d6b96d2dd90eb9`     | Existing CI passes, no applicable current CodeQL head result. Retarget/revalidate only after approved parent.                                                                                                                                                                                                                                                                                                                                                                     |
| [#36](https://github.com/EdenCirakoglu/Client-Tracker/pull/36) | `36a50f13eb30d4de6d26a989e3693b9f77035193` / #35 `c9cda1d89f30dc01c04cc23983611302484b6c28`     | Existing two-job CI passes. Fixture isolation and config diagnostics are retained in #37. Later head evidence cannot replace eventual main integration checks.                                                                                                                                                                                                                                                                                                                    |
| [#37](https://github.com/EdenCirakoglu/Client-Tracker/pull/37) | `5d9a02affaac6388dc54549309c49ef1cf05212e` / #36 `36a50f13eb30d4de6d26a989e3693b9f77035193`     | Workflow conflict resolved without runtime changes. [Fresh run](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/43883782112) is the authoritative final-head result; see final PR handoff. No applicable CodeQL head result, not a security pass.                                                                                                                                                                                                                    |
| [#43](https://github.com/EdenCirakoglu/Client-Tracker/pull/43) | `46c2c8575a193e0ca08088f65647552acbcef8e6` / #37 now `5d9a02affaac6388dc54549309c49ef1cf05212e` | Design unchanged; historical four-job CI/45 browser scenarios retained. New parent merge-tree identifies a workflow-only conflict: preserve all four #43 jobs and exclude intro/review/portal scenarios from core. Resolve/revalidate after approved #37 integration; do not discard portal coverage.                                                                                                                                                                             |
| [#44](https://github.com/EdenCirakoglu/Client-Tracker/pull/44) | `8392f9026115940dd634f671c1eed9fafd676fe8` / #43 `46c2c8575a193e0ca08088f65647552acbcef8e6`     | Historical CI passes; backported two test files must remain one identical copy when integrating later. Retain remaining documentation and original evidence, resolving its dated assertions explicitly.                                                                                                                                                                                                                                                                           |

Some GitHub PR responses cache the old `base.sha`; the table uses actual fetched
branch tips. #37's reconciliation commit `635b9abdc5908298c9602b1e6166fb66b7aedf6e`
preserved #36 fixture isolation and #37 review selection. Its review job reproduced
an axe/context-clock race (13/14 passed), not a rate-limit/login failure. Final
head backports #43's existing `ea13aecbe01c814c1cd367a00b8eae6088e31ffa` test fix:
frame-free assertion plus in-page axe execution. No retry, timeout increase or
accessibility assertion removal. [Failure/artifact provenance](LOGIN_INTRO.md#november-16-integration-verification)
remains visible. Historical invitation/restart failure `5068312` remains unexplained;
later passes cannot establish a cause whose original diagnostics were absent.

### Separate Dependency PRs

All below remain open against main; actual current main is cfec6e71, regardless
of cached older base SHAs. These are individual historical checks, not combined
release approval. Every listed CodeQL policy check is **neutral**, not successful
applicable analysis. No unrelated upgrade was added to this release.

| PR                     | Exact head                                 | Existing application CI                                                          | Disposition                                                                             |
| ---------------------- | ------------------------------------------ | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| #25 ESLint JS          | `3fe5de57fdcaa5d41fe4424932c8187b343e891b` | [Pass](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/42261968317) | Separate patch review against integrated main; not needed for these two advisories.     |
| #26 tsx                | `9b4cf26875211f2a4c971e5ac34d617a23cc0025` | [Pass](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/42270297694) | Separate tooling patch, refresh before any merge decision.                              |
| #27 Helmet             | `ea4eb1478bcc9dc76f460bd3556807036ffc2371` | [Pass](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/42261938601) | Separate security-header compatibility review; no automatic grouping.                   |
| #29 Express 5          | `a2ff20ab03c3b0247e31fc656e6e1c9a50415e51` | [Fail](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/42270296077) | Defer deliberate controller/route-type migration; no major framework change here.       |
| #30 React DOM/types    | `ac6061245e9c95295eb7bb8037efc0fcc2881230` | [Fail](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/42261997774) | Reconcile supported React/DOM/type pair separately before reconsidering.                |
| #38 Vitest 5           | `31716cab2a8d2bbf8acfcee409ef5a088de308b8` | [Pass](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/42990888050) | Defer coordinated major tooling work.                                                   |
| #39 Tailwind 4         | `d6f9bf950d7dd9e8db42867cfd00be4004e9d813` | [Fail](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/42990937997) | Defer; preserve the owner-reviewed visual candidate.                                    |
| #40 express-rate-limit | `9fcf20365d06d4b011aa137b09855cbd58b49ace` | [Pass](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/42990972985) | Separate compatible patch review with proxy/rate-limit tests against integrated main.   |
| #41 TypeScript ESLint  | `578de39ea1083f6dc94e1e9c5d104d333da79e04` | [Pass](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/42991120292) | Does not resolve minimatch's patched-major requirement; do not call it a remediation.   |
| #42 Vite 8             | `717b595e5fc9dfcc54d367b77604d06e71b40539` | [Pass](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/42991682042) | Defer coordinated tooling upgrade; isolated pass does not prove combined compatibility. |

### Exact Next Decision and Publication Consequence

Review #22 first at the head/base above. [Per-alert source verdicts](CSRF_REVIEW.md)
are AI-assisted and conditional, **not independent human approval**. Ask the
selected reviewer to accept/reject each classification or specify the missing
control. Eden must separately decide the two [bounded tooling proposals](DEPENDENCY_REMEDIATION.md).
No merge is requested until these gates have a recorded resolution. Successful
main push CI after an eventual approved merge automatically publishes both images.

For **every** approved merge, run from a clean checkout of the resulting main:

```powershell
$repo='EdenCirakoglu/Client-Tracker'
gh run list --repo $repo --commit $RELEASE_SHA --workflow ci.yml
gh run list --repo $repo --commit $RELEASE_SHA --workflow docker.yml
# Both workflows must succeed for this exact SHA; a tag alone is not verification.
docker pull "ghcr.io/edencirakoglu/client-tracker-api:$RELEASE_SHA"
docker pull "ghcr.io/edencirakoglu/client-tracker-web:$RELEASE_SHA"
docker image inspect "ghcr.io/edencirakoglu/client-tracker-api:$RELEASE_SHA" --format '{{json .RepoDigests}} {{json .Config.Labels}}'
docker image inspect "ghcr.io/edencirakoglu/client-tracker-web:$RELEASE_SHA" --format '{{json .RepoDigests}} {{json .Config.Labels}}'
$env:RELEASE_INSTANCE='owner-approved-run'
$env:RELEASE_HTTPS_PORT='8494' # Check availability and choose an unused fixture subnet.
$env:RELEASE_SUBNET='10.240.76.0/24'
node scripts/verify-registry-release.mjs $RELEASE_SHA $API_DIGEST $WEB_DIGEST
```

Record both immutable digests/revision labels and the generated
`test-results/clientops-published-<revision-prefix>-<instance>/` report. The script
refuses existing verification volumes and pulls by digest without rebuilding.
Its disposable/demo-mode runtime evidence is not private production-mode host
acceptance. Do not publish TLS keys or private rendered configurations.
Migration 0007 requires draining old outbox writers; preserve backups and validate
the previous **compatible** pair on a restored copy. No arbitrary old-image rollback.
The [private staging runbook](PRIVATE_STAGING.md) supplies production-mode ingress,
secret, SMTP, restore, monitoring and human acceptance separately.

## Historical Preparation: 15 November 2026

No PR is merged, retargeted, closed or approved in this preparation. No alert is
dismissed and no deployment/check configuration changes. Visual acceptance stays
with the owner: preserve PR #43 at `46c2c8575a193e0ca08088f65647552acbcef8e6`.
The isolated `release/security-integration-review-2026-11-15` branch starts there;
its incremental changes are security regression tests and release documentation,
not application/design/dependency changes. Tests can be reviewed/backported
separately; they do not establish a security disposition.

### Refreshed Stack

Fetched main remains `cfec6e71a51975e224a2cee9ddda2238183b8b31`. Its existing
[main CI, publications and immutable image evidence](RELEASE_CFEC6E71.md) remain
valid for that maintenance revision, not for the product stack. No registry
rehearsal was repeated: source/release revision did not change. The PR #43
[four-job CI run](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/43719140818)
and [matched visual evidence](MERIDIAN_COMPOSITION_REVIEW.md) remain historical
evidence for their recorded sources; no new visual claim is made here.

| Draft PR                                                       | Actual head                                | Base ref (actual current tip)                                                       | Current conclusion / integration work                                                                                                                                                                                                                                                                                                                                        |
| -------------------------------------------------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [#22](https://github.com/EdenCirakoglu/Client-Tracker/pull/22) | `9e25bc27d73ae1756c8fc185223704417de8642b` | main, `cfec6e71a51975e224a2cee9ddda2238183b8b31`                                    | Mergeable; [normal CI passes](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/42499222820), [analysis executes](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/42499216703), but [CodeQL policy fails: one high alert](https://github.com/EdenCirakoglu/Client-Tracker/runs/128788230364). Next independent review, not ready for merge approval. |
| [#34](https://github.com/EdenCirakoglu/Client-Tracker/pull/34) | `a6a343cb9f9d278dadf9377f26d6b96d2dd90eb9` | feature/agency-onboarding-notifications, `9e25bc27d73ae1756c8fc185223704417de8642b` | Mergeable; [CI passes](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/42504475000). No applicable CodeQL result in head checks; refresh against approved main later.                                                                                                                                                                                           |
| [#35](https://github.com/EdenCirakoglu/Client-Tracker/pull/35) | `c9cda1d89f30dc01c04cc23983611302484b6c28` | feature/journal-brand-product-hunt, `a6a343cb9f9d278dadf9377f26d6b96d2dd90eb9`      | Mergeable; [CI passes](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/42865593388); Workers build fails separately. No current CodeQL result in head checks.                                                                                                                                                                                                   |
| [#36](https://github.com/EdenCirakoglu/Client-Tracker/pull/36) | `36a50f13eb30d4de6d26a989e3693b9f77035193` | feature/first-customer-guidance, `c9cda1d89f30dc01c04cc23983611302484b6c28`         | Mergeable; [both CI jobs pass](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/43063977172); Workers fails. Later fixture-isolation/diagnostic fixes must survive integration.                                                                                                                                                                                  |
| [#37](https://github.com/EdenCirakoglu/Client-Tracker/pull/37) | `6b07dee441281b959cbc2cb64fd4e5fdc89fcc56` | feature/logo-intro, `36a50f13eb30d4de6d26a989e3693b9f77035193`                      | **Conflicting base**; [historical CI passes](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/42926264757), not verification of the later #36 integration. Workers fails; no current CodeQL result.                                                                                                                                                              |
| [#43](https://github.com/EdenCirakoglu/Client-Tracker/pull/43) | `46c2c8575a193e0ca08088f65647552acbcef8e6` | feature/meridian-ticket-review, `6b07dee441281b959cbc2cb64fd4e5fdc89fcc56`          | Mergeable against its present base; four CI jobs pass; Workers fails; no current CodeQL result. Design remains unchanged and owner acceptance pending.                                                                                                                                                                                                                       |

The #37 API response still reported cached `base.sha` `23484934143dc4f885d70b34a172337053fd8d61`;
the fetched base branch and branch API resolve to `36a50f13eb30d4de6d26a989e3693b9f77035193`.
Read-only `git merge-tree --write-tree origin/feature/meridian-ticket-review origin/feature/logo-intro`
returned exit 1: only `.github/workflows/ci.yml` conflicts. The notification test
auto-merges. Reconcile the browser-job selection while retaining #36's isolated
fixtures/config-response diagnostics and #37's scope-review helper/new tests.
Do not take an entire older workflow or test file. #43 already carries the later
CI isolation; no changes to these branches were needed or performed here.

### Security and Tooling Gates

[Fresh request-path/cookie review](CSRF_REVIEW.md) separates reproducible controls
from the independent decisions on alerts #1 and #3. The former is present on the
exact #22 head; the latter remains open on main, not a second new #22 policy alert.
The two [full-audit development findings](DEPENDENCY_REMEDIATION.md) remain
unresolved; proposed temporary restrictions are **not accepted**. A clean runtime
npm audit is not a clean full audit, OS scan or application-security assessment.

### Cloudflare: Diagnosed Separately

The owner-supplied November 15 log for Worker `client-tracker`, build
`583b8eab-070e-49d4-945f-2066a39e9955`, establishes this failure:

- Clone succeeded. No dependencies/build output were detected for caching.
- The configured deploy command was `npx wrangler preview`; npm installed
  unpinned Wrangler `4.162.0` because none was present.
- It exited 1: Wrangler configuration lacks the required `previews` block.
  This is a configuration failure before application compilation, not flaky CI.
- [Cloudflare documents that requirement](https://developers.cloudflare.com/workers/previews/configuration/).
  Adding only `previews: {}` would address this first validation error, **not**
  prove a valid or authorized application deployment.

GitHub check `132827219764` reports this separate Worker build, not the successful
four-job application CI. The configured root directory and any separate build
command are still unconfirmed: the cache message alone cannot identify the root.
No Wrangler/OpenNext deployment configuration exists in the reviewed repository.
The working portal is Next.js standalone + Express + PostgreSQL + worker + Nginx
under Compose, not a ready-made Workers service. A Workers port is not authorized.

The existing public `proud-credit-1b94` site is a different static fictional
walkthrough. Read-only HTTP check returned 200 and title
`ClientOps Tracker | Fictional walkthrough preview`; it was not modified.
Keep its already working release untouched. Owner next input: confirm whether
`client-tracker` is meant to preview a **separate static artifact**, and provide
its configured root/build settings. Only after target approval should a narrowly
scoped, pinned Wrangler/static-assets configuration be prepared. No preview
command, deployment, check removal or Git-connection change was performed.

### Next Eligible Action

Review **#22**, head `9e25bc27d73ae1756c8fc185223704417de8642b`, base
`cfec6e71a51975e224a2cee9ddda2238183b8b31`, with the independent security packet.
It is eligible for review, **not currently recommended for merge**. Keep the
sequence #22 -> #34 -> #35 -> #36 -> #37 -> #43 as separately approved decisions.
After each approved parent lands, retarget the next PR to actual main, inspect
the incremental diff, resolve conflicts and rerun normal CI plus applicable
CodeQL analysis **and policy**. Do not merge a product PR into its feature base.

Every approved main merge automatically publishes API/web images after successful
main CI. Record the resulting SHA, exact main CI and both publication jobs, image
revision labels and digests. Pull both by digest without rebuilding; verify
migrations, login, workflow/tenant denial, restart persistence and applicable
recovery in an isolated stack before advancing. Migration 0007 and the outbox
worker require compatible writers: stop/drain incompatible older API/workers,
back up, migrate explicitly, then start the supported pair. An arbitrary older
image is not a rollback plan. [Private staging gates](PRIVATE_STAGING.md) remain
separate from these source/release checks.

## Historical 6 November Decisions

## Post-Merge Update

The owner has now merged #20 as `e114a0e64c9736b84db2fdb2d9ed330c650eb136`.
[Exact-main CI, both publications and digest-pinned runtime verification](RELEASE_E114A0E.md)
passed. #31 now targets main with that history reconciled; its current dependency
results and review boundary are in [TSUP9_REVIEW.md](TSUP9_REVIEW.md). No other PR
was merged/closed and no risk was accepted in this run. For every future approved
merge, require new main CI, both publications and digest-only runtime verification.

The pre-merge snapshot below is historical, including its PR heads and statuses.
Its unapproved tooling decisions and restrictions still require explicit review.

## Historical Pre-Merge Snapshot

Preparation only. All 15 PRs remain open and unmerged. No auto-merge, merge queue,
closure, alert dismissal, real-recipient email, checkout or deployment is authorized.
Main remains `38b6ef17f2a2399c5d444da153081167e2b9feae`.
Historical checks remain tied to their original revisions.

## Expired Tooling Decision

The November 4 deadline passed **without acceptance**. The earlier proposed
exception is not an active approval. Customer installation is blocked until
the owner explicitly decides or the dependency is remediated.

| Item                     | Current evidence / proposed decision                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Advisory                 | [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99), moderate, esbuild <=0.24.2; patched >=0.25.0                                                                                                                                                                                                                                                                                                    |
| Exact path               | API devDependency `drizzle-kit@0.31.11 > @esbuild-kit/esm-loader@2.6.5 > @esbuild-kit/core-utils@3.3.2 > esbuild@0.18.20`                                                                                                                                                                                                                                                                                                 |
| Invocation / exposure    | Migration generation and optional Studio/config loading. The advisory concerns esbuild's development HTTP server/CORS; the application does not invoke that server. This is exposure analysis, not a fix.                                                                                                                                                                                                                 |
| Supported remedy checked | Registry stable Kit remains 0.31.11; it still declares the legacy loader. Direct Kit esbuild ^0.25.4 does not replace the nested copy. [Drizzle releases](https://github.com/drizzle-team/drizzle-orm/releases) list 1.0 release candidates with broader changes; no compatible stable parent remedy was established. Do not force a legacy-loader override or a release-candidate ORM migration just to clear the count. |
| Proposed scope           | Temporary source-review/trusted-build use only. No customer installation, public Studio or esbuild serve. Generate only from reviewed repository schemas in isolated local/CI tooling, without customer credentials or untrusted config. Keep tools out of runtime images and verify image contents after approved publication.                                                                                           |
| Owner / approver         | Repository maintainer monitors upstream and prepares a supported replacement; Eden Cirakoglu must explicitly approve/reject the bounded exception. No acceptance inferred from silence or CI.                                                                                                                                                                                                                             |
| Proposed expiry          | 20 November 2026, or before any customer installation, whichever occurs first. This is a new proposal, not an automatic extension of the missed deadline. Review weekly and immediately on a supported fix or changed exposure.                                                                                                                                                                                           |
| Exit / rejection         | Adopt supported parent/loader removal with generation, populated migration, restricted grants and restore verification. If exception rejected, keep source release blocked until that remedy is reviewed.                                                                                                                                                                                                                 |

## Audit Refresh

On November 6, maintenance production audit reports zero known production npm
findings. The full audit is not clean. PR31's supported tsup 9/esbuild 0.28.2 fix
remains separate and unmerged; maintenance/product still carry tsup's
[GHSA-g7r4-m6w7-qqqr](https://github.com/advisories/GHSA-g7r4-m6w7-qqqr).

A **new** moderate development finding is also visible:
[GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249),
root `typescript-eslint@8.61.0 > @typescript-eslint/typescript-estree@8.61.0 >
minimatch@10.2.5` through parser/type-utils/utils/project-service paths (seven
paths, one advisory). Affected >=7 <11.0.1, patched >=11.0.1. The actual invocation
is ESLint's repository TypeScript project/glob handling, not a request endpoint.
Use trusted configurations and bounded repository inputs; do not claim fixed.
PR24's estree 8.72 still declares minimatch ^10.2.2 and therefore is **not** the
supported remedy for this new issue. Maintainer: investigate a parent release
supporting minimatch 11 in a separate tooling candidate. Owner review is required
before first installation; no new tooling exception is approved here. Full audit
continues to fail visibly. These audits cover neither OS packages nor application
logic, CodeQL results, secrets or external services.

## PR-by-PR Disposition

Heads/bases below were rechecked before edits. Final preparation heads/check links
are recorded in the PR handoff after CI. None of the historical greens establish
combined-release compatibility.

| PR  | Inspected head                             | Base        | Checks / disposition                                                                                                                                                                                                                     |
| --- | ------------------------------------------ | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 14  | `f89d51bad8681d78b4d91f8999f294d12d40aaf7` | main        | Prior CI/CodeQL pass. Nodemailer 10.0.9 superseded by main ^10.1.7; recommend separately authorized closure, not downgrade.                                                                                                              |
| 20  | `4a37eb3890a5e39368dd05fa3194e301284492fc` | main        | Prior CI and policy success. First PR for source review; overdue Kit decision and new tooling finding explicit.                                                                                                                          |
| 21  | `e3a7c5a6acb4b20e54507ced7f3c21fabfcdef85` | main        | CI pass, CodeQL neutral/missing. Superseded only after #20's Vite 7.3.7 replacement merges; no closure now.                                                                                                                              |
| 22  | `f2be50394906d355e51a81cf4cc186bf467c4185` | maintenance | CI/analysis execution pass, **CodeQL policy failure: one high alert #1**. See product CSRF review; retain stack until separately approved maintenance merge.                                                                             |
| 23  | `92535ce8e9829003cfd4a045916e1fec33e722d3` | main        | CI pass, CodeQL neutral. Defer Vite 8 coordinated with Vitest 5.                                                                                                                                                                         |
| 24  | `68e2d648665950f8b9aa68a4ca9e7382c26c705b` | main        | CI pass, CodeQL neutral. Candidate TypeScript ESLint update, not combined approval; does not fix current minimatch finding.                                                                                                              |
| 25  | `ac7b02e415231c5eb090d8437d0294b409ccf71e` | main        | CI pass, CodeQL neutral. Compatible-looking ESLint JS patch; refresh and verify actual plugin combination separately.                                                                                                                    |
| 26  | `3653a7ea73bace5666436f69d030b79236368479` | main        | CI pass, CodeQL neutral. tsx patch candidate; verify development/migration CLI paths after refresh.                                                                                                                                      |
| 27  | `4a1efd8ac65b0828a72ddf99729bda19c9b7fdf1` | main        | CI pass, CodeQL neutral. Helmet minor candidate; verify CSP/headers/Swagger after refresh.                                                                                                                                               |
| 28  | `a4bbf764021360a29aec492b67b98acf9852ff1c` | main        | CI pass, CodeQL neutral. Defer coordinated Vitest 5/Vite 8 change.                                                                                                                                                                       |
| 29  | `566cb91cdcd77176653528b5ed6293672b32b7ea` | main        | CI fails controller route-parameter typechecks. Express 5 needs deliberate migration, not automatic merge.                                                                                                                               |
| 30  | `4d219cec704ed950a9041b79dcda76a928af1f24` | main        | CI build failure, React 19.2.7 vs DOM 19.3.1. Align supported runtime/types before reconsidering.                                                                                                                                        |
| 31  | `c1e1efcd7cbeba5725584a426e8f7b2f76e80b15` | maintenance | Prior CI/CodeQL policy success. Supported tsup/esbuild fix; retarget/recheck only after approved #20 main.                                                                                                                               |
| 32  | `56697e3257913f09cfa8d7f39dbeaf9e0cf686ba` | main        | CI pass, CodeQL neutral. Superseded after #20 merges; preserve its Kit and wrapped-error changes.                                                                                                                                        |
| 33  | `2b449dfa6496f0e4f2937c47c65c263edf578a52` | main        | CI fails Typecheck; subsequent browser-artifact privacy step also fails with no browser run. CodeQL neutral. Zod 4.6.6-only bump superseded by reviewed 4.6.7 migration/tests in #20; closure only after replacement merge and approval. |

## Separate Approval Gates

1. Review #20 against current main and decide the documented risk proposal.
   No merge occurs in this preparation.
2. After an explicitly approved #20 merge, require successful **main CI at the
   resulting SHA**, both API/web publication jobs, and independent runtime
   verification of pulled **digest-pinned images without rebuilding**. Cover
   migration/startup, accounts, representative workflow, outage recovery and
   persistence in a separately named stack.
3. Then retarget #31 to that approved main, inspect its incremental diff and
   obtain fresh CI plus actual analysis and policy-check conclusions. Request
   a separate merge decision. Repeat the exact-main CI/publication/digest checks.
4. Then reconcile #22 against approved main: keep product behavior, both security
   and recipient tests, all historical migrations and supported lock resolutions.
   Regenerate with pinned pnpm, never take an old lockfile wholesale. Retarget,
   inspect incremental diff, run fresh CI/CodeQL and resolve the alert disposition.
   After separate approval, repeat main CI and both digest-pinned image checks.

Every approved main merge can trigger automatic API/web image publication after
successful push CI. Publication is not deployment or customer acceptance.
Migration 0007 requires draining incompatible older account-only writers/workers
and a matching API/worker combination. Preserve verified backup, explicit
privileged provisioning/migrations and restricted runtime roles. Recovery uses a
tested schema-compatible pair or repair-forward, not arbitrary older images.

The original invitation/restart failure at 5068312 remains unexplained because
its log omitted diagnostic details. Later strict passes do not establish cause.
Use improved safe phase/status diagnostics; keep assertions and deadlines intact.
