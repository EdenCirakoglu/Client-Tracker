# Dependency Remediation: Milestone 1B

## Post-launch audit

19 December 2026: [published main e5cb35ac](RELEASE_INTEGRATION.md#published-image-receipt)
includes #56 (semver 7.8.6), #25 (@eslint/js 9.39.5), #26 (tsx 4.23.16)
and #29 (Express 5.3.0 and types 5.0.6). Each merged revision passed
`pnpm audit --prod` and `pnpm audit` after a frozen installation with
pnpm 9.15.4. No exception was renewed. This is a package check at a point
in time, not an OS scan, an application audit or evidence about a customer host.

The Express migration retains nested query validation, rejects non-scalar
route IDs and keeps publication without recipients possible without a body.
OpenAPI now documents that optional body. The SMTP fault fixture pauses
Mailpit instead of releasing its address during API restart. It still requires
a persisted delivery failure and successful recovery. The earlier HTTP 502
during invitation acceptance did not include enough container diagnostics
to prove its cause. Keep the separate API and proxy diagnostics if it recurs.

### Historical audit: #49

16 December 2026: #51's cross-spawn and minimatch fixes are in main `c066a745`.
Both production and full audits reported **one moderate advisory**:
[GHSA-rfgr-cjwv-66j6](https://github.com/advisories/GHSA-rfgr-cjwv-66j6).
Next 15.5.29 via sharp 0.35.5 and typescript-estree 8.73.0 both resolve
semver 7.8.5. The affected operation parses version ranges. No client-controlled
range was identified on those paths. This is not an exception.
[PR #56](https://github.com/EdenCirakoglu/Client-Tracker/pull/56) resolves 7.8.6 within both parent ranges
without an override. Fresh frozen installation and both audits passed on
the candidate. The published correction is recorded above.

### Historical audit: #50

15 December 2026: production pnpm audit found no known package advisories at
`2650a9a`. The **full** audit found two development-only advisories. The
maintenance lockfile resolves both within existing parent ranges, without an
override or exception. Fresh frozen installation and both audits passed locally.

| Path on released main                                           | Exposure                                                                                                | Reviewed resolution          |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ---------------------------- |
| ESLint 9.39.4 → cross-spawn 7.1.0                               | [High: Windows command handling](https://github.com/advisories/GHSA-w3gc-668g-rf8f), not a portal route | 7.1.2 (fixed from 7.1.1)     |
| typescript-eslint → typescript-estree 8.73.0 → minimatch 11.0.9 | [Low: matcher cache accounting](https://github.com/advisories/GHSA-3924-r96c-gp9w), lint inputs         | 11.0.13 (fixed from 11.0.10) |

Maintainer: verify the full audit again after integration. Keep development tools
off customer hosts and out of privileged workflows with untrusted inputs.
No result here covers OS packages, provider configuration or application logic.

## Released replacement for the expired Kit tooling exception

The [#44 receipt](https://github.com/EdenCirakoglu/Client-Tracker/pull/44#issuecomment-7410788726) records the original 4 December checks. Use a clean frozen install of the selected release, not that historical checkout. The old exception expired and has not been renewed.

Release `1a18a5a` and the original #44 candidate `5e23cbb` still contain the legacy esbuild loader. **Stop affected tooling on those installations at 2026-12-02 00:00 UTC.** There is no renewal. Committed SQL migrations are independent of Kit.

The replacement candidate pins stable Kit 0.31.11 and uses a pnpm 9 parent-specific dependency removal, not an esbuild major-version substitution. The [published Kit manifest](https://registry.npmjs.org/drizzle-kit/0.31.11) declares both tsx and the [deprecated loader](https://registry.npmjs.org/@esbuild-kit%2fesm-loader/2.6.5); its shipped application code uses tsx and has no import of the legacy loader. The frozen graph omits that unused edge and its vulnerable esbuild 0.18.20 package. This is a project packaging change, not a claim of an upstream Kit fix.

Only a clean, frozen workspace installation with the committed Kit pin and pnpm patch is supported. Do not carry node_modules forward or substitute a global, downloaded or unpatched CLI. The workspace wrapper and installed CLI entry both use the package's own policy: generation requires Kit 0.31.11, esbuild 0.25.12 directly and 0.28.2 via tsx, with neither legacy loader package resolvable. The installed entry rejects Studio and non-generation commands before dispatch. This does not restrict unrelated binaries installed outside the project. Both Docker builds use the same patch; changing Kit requires reviewing its pin, patch, graph and generation checks together. Tests call the direct entry against stale package metadata and also check unchanged historical snapshots and fresh SQL generation.

Reproduce from a clean workspace: `pnpm install --frozen-lockfile`, `pnpm audit`, `pnpm audit --prod`, `node --test scripts/tests/drizzle-tooling-policy.test.mjs`, and `node scripts/check-migration-generation.mjs`. No Studio, database credentials or reseeding are needed. Eden owns removal of the scoped override when a supported stable Kit drops the loader; review the graph, patch and generation results together on every tooling change.

## Historical recheck before the Kit replacement: 1 December 2026

On released `1a18a5a`, `pnpm audit --prod` returned zero across 180 dependencies. Full audit returned critical [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) and moderate [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99). The separate [Dependabot job](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/46666774178) stopped at 7.0.6 versus a 7.1.0 fix. The critical path is the workspace's ESLint 9.39.4 devDependency, including its peer consumers. Its declared `^7.0.6` accepts 7.1.0. Candidate #44 updates only that lock entry/edge, without overrides. A frozen installation, installed ESLint resolution, trusted child invocation and lint passed. Production audit remains zero; full audit now reports only the moderate esbuild issue. These are candidate results, not a change to released bytes.

Stable Kit 0.31.11 still uses the legacy loader. Stop affected generation at **2026-12-02 00:00 UTC**. Studio is outside the exception. Do not bypass the release check, waive new findings or renew automatically. Runtime ORM migrations of committed SQL and digest verification do not use Kit. The candidate guard is not yet released to main.

Review [#47](https://github.com/EdenCirakoglu/Client-Tracker/pull/47/files) independently. Upstream [8.7.2 and 8.7.5 security changes](https://express-rate-limit.mintlify.app/reference/changelog) address counter handling with skip options and inherited configuration properties. The API uses a server-defined limiter with neither skip option. The proposal updates the runtime package, ip-address and a separate optional semver lock edge. Its earlier application checks passed but policy was neutral. Reconcile the lock against the actual release, check the authentication limit and secure proxy behavior and require applicable fresh CI and policy before a separate merge decision.

## Release decision: 2026-11-20

The candidate's November 19 Next.js advisories GHSA-7qx7-33qx-rqx2,
GHSA-f3mh-rxg3-f5g2 and GHSA-pc58-hwjq-p385 required a runtime patch.
Next and its ESLint plugin now use the 15.5.29 patch line; the existing
PostCSS override follows that parent. TypeScript ESLint 8.73.0 now supports
patched minimatch 11 directly: GHSA-g3hv-75wg-m249 needs no exception.
Frozen install and lint passed; production audit returned zero and full audit
still reports the following moderate advisory.

**Time-limited exception, owner Eden, expires 2 December 2026, no automatic
renewal:** GHSA-67mh-4wv8-2f99, API devDependency drizzle-kit 0.31.11 ->
@esbuild-kit/esm-loader 2.6.5 -> @esbuild-kit/core-utils 3.3.2 -> esbuild
0.18.20 (patched >=0.25.0). The current stable Kit still includes this legacy
loader. No HTTP handler uses Kit or accepts compiler patterns. The affected
serve API is not called; the production API image deploys only production
dependencies and operates with compiled migrations. Run generation only on
reviewed schema/config in isolated development or CI with fictional data and
no customer DB, provider credentials or production env. Do not run Studio or
an esbuild serve endpoint under this exception. Do not run untrusted PR tooling
with secrets. If a condition ceases to hold, stop using the exception immediately.
At expiry stop affected release tooling until the owner verifies a supported
parent that removes/patches the nested loader or makes a separate new decision.
No audit exclusions or blanket overrides. This does not cover new findings.

## 30 November 2026: decision before expiry

Latest stable registry manifests rechecked on 30 November: Kit 0.31.11 still requests the legacy loader and its core-utils 3.3.2 requires esbuild ~0.18.20. No supported stable patch on this dependency path. Owner: Eden. Stop affected generation and release CI conservatively at **00:00 UTC on 2 December**; no Studio, raw CLI workaround, skipped check or automatic extension. The local release-preparation patch gates both package commands and the migration-generation check before Kit loads. Until that patch is integrated, this stop is operational, not a remote enforcement claim. Digest-pinned runtime, existing Drizzle ORM migrations and the static quote build do not use Kit. Resume affected work only after a tested supported fix or a separately recorded owner decision.

Audited #37 at `2f37d5d42f0e966e164918bc8658b6399576ec8a` using pnpm 9.15.4. Production: 180 dependencies, zero reported advisories, exit 0. Full: 596 dependencies, one moderate, exit 1. On Windows use the trusted system CA store (`$env:NODE_USE_SYSTEM_CA='1'`), not disabled TLS verification. The open repository Dependabot alert is [#4](https://github.com/EdenCirakoglu/Client-Tracker/security/dependabot/4).

The [stable Kit manifest](https://registry.npmjs.org/drizzle-kit/latest) still selects `@esbuild-kit/esm-loader@2.6.5 > @esbuild-kit/core-utils@3.3.2 > esbuild@0.18.20` through Kit 0.31.11. [Core-utils](https://registry.npmjs.org/@esbuild-kit/core-utils/3.3.2) requires `~0.18.20`, excluding the [patched 0.25.0 floor](https://github.com/advisories/GHSA-67mh-4wv8-2f99). Kit's direct newer esbuild is a separate copy. Kit 1.0.0-rc.5 is a prerelease, not a supported patch update to this stable toolchain. No override, suppression or lockfile change. Eden owns the existing exception through **2 December 2026 only**: trusted schemas, isolated CI, no customer credentials/data, Studio or esbuild server. At expiry halt affected release tooling until a compatible fix is verified or the owner makes a separate documented decision. No renewal in this review.

**Open updates are not all security fixes.** Prioritize [#47](https://github.com/EdenCirakoglu/Client-Tracker/pull/47) separately: 8.7.5 [hardens rate-limiter configuration against inherited properties](https://github.com/express-rate-limit/express-rate-limit/commit/4b815bf). This is runtime defense in depth, not a fix for alert #4 or evidence of a portal bypass. Application CI passed; its neutral CodeQL check is not a policy pass. [#27](https://github.com/EdenCirakoglu/Client-Tracker/pull/27) affects CSP configuration/error handling (the API uses default Helmet); independently verify response headers. Review React/RSC transport in #46 together with React DOM/types #30, not as independent, mismatched upgrades. None resolves the esbuild alert. #25/#26 are routine lint/runner maintenance; #29 Express, #39 Tailwind and #48/#49 Vite/Vitest are separate major migrations. Don't bundle them with Meridian. A production npm audit is not an OS, application or ingress audit.

## Release evidence: 20 November 2026

The [merged source decision](https://github.com/EdenCirakoglu/Client-Tracker/blob/dfd50aebb52825c9bece80c550a3cc16f9a31fa4/clientops-tracker/docs/DEPENDENCY_REMEDIATION.md#release-decision-2026-11-20) records the Next.js and minimatch fixes and the restricted Drizzle Kit exception, owned by Eden through 2 December 2026, without automatic renewal. The #45 candidate also passes a frozen install and production audit, with exactly one moderate full-audit finding. This is not an OS or application security assessment.

[Dependabot's failed update](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/44795983080/job/136495521979) could resolve the legacy loader only to esbuild 0.18.20. Its requested 0.28.1 floor includes the affected range of a [withdrawn Deno advisory](https://github.com/advisories/GHSA-gv7w-rqvm-qjhr); this is not a new risk acceptance. The active [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99) is patched from 0.25.0. Repository alert #4 labels the lockfile dependency runtime; the installed path is through an API devDependency. Keep the alert visible and check the actual release-image package contents as well as what the HTTP process can reach. Never expose Studio or esbuild serve or run untrusted schemas under this exception.

## Historical Recheck: 2026-11-16

Unchanged candidate lockfile: frozen install passed; `pnpm audit --prod` reported
zero known production npm vulnerabilities. `pnpm audit` still reports the **same
two moderate findings** detailed below. Registry metadata still shows Kit
0.31.11 with the legacy loader and TypeScript estree 8.72.2 with minimatch
`^10.2.2`. Neither stable-parent check provides the required patched nested path.
PR #41's TypeScript ESLint bump is therefore not evidence of remediation.
No forced override, unrelated major upgrade or accepted exception was introduced.
Owner/expiry/restrictions below remain **proposed and unapproved**, including the
missed November 4 deadline and proposed November 20 cutoff. Customer installation
remains blocked on a supported remedy or an explicit, bounded owner decision.

## Historical Recheck: 2026-11-15

On the unchanged PR #43 lockfile at `46c2c8575a193e0ca08088f65647552acbcef8e6`,
`pnpm install --frozen-lockfile` passed, `pnpm audit --prod` passed with zero known
production npm findings, and `pnpm audit` exited 1 with **two moderate advisories**.
No manifest/lockfile, override, scanner or gate was changed. The November 4
decision deadline passed without acceptance; later proposals are not extensions
unless the owner explicitly approves them.

| Finding / exact dependency chain                                                                                                                                                                                                                                          | Invocation, exposure and existing restrictions                                                                                                                                                                                                                                                                                                                               | Smallest supported remedy / current decision                                                                                                                                                                                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99): API devDependency `drizzle-kit@0.31.11 > @esbuild-kit/esm-loader@2.6.5 > @esbuild-kit/core-utils@3.3.2 > esbuild@0.18.20`; patched esbuild >=0.25.0                                             | Migration/config tooling and optional Studio. The advisory concerns development HTTP-server CORS; normal `db:generate` does not start esbuild serve. Keep trusted repository inputs only, no public Studio/serve and no customer credentials in tooling. These restrictions do not remove the vulnerable dependency.                                                         | Publisher metadata still lists stable Kit 0.31.11 and legacy loader ^2.5.5. Its direct esbuild ^0.25.4 does not replace the nested copy. No supported stable parent patch found. Prefer a future Kit/loader removal, verifying generation, populated migrations, grants/restore. A broad 1.0 RC migration or forced pre-1.0 transitive override is not a justified minimal fix. |
| [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249): root `typescript-eslint@8.61.0 > @typescript-eslint/parser` / `eslint-plugin` / `type-utils` / `utils` -> `typescript-estree@8.61.0 > minimatch@10.2.5`; affected >=7 <11.0.1, patched >=11.0.1 | Seven dependency paths, **one advisory**, not seven distinct vulnerabilities. ESLint's repository glob/project handling, not an HTTP parser. Advisory concerns crafted patterns with optimizationLevel >=2. Review config/project inputs; do not run arbitrary customer lint config. No invocation/exploit was demonstrated in the current trusted configuration; not a fix. | Latest publisher TypeScript ESLint/estree 8.72.2 still specifies minimatch ^10.2.2, excluding patched 11.0.1. PR24/current 8.x bump cannot resolve this finding. Prefer a parent version supporting the patched major. An override needs a separate compatibility candidate covering matching semantics, lint/typecheck and supported Node engines first.                       |

Reproduce metadata (read-only):

```powershell
pnpm audit --prod
pnpm audit
pnpm view drizzle-kit@latest version dependencies --json
pnpm view typescript-eslint@latest version dependencies --json
pnpm view @typescript-eslint/typescript-estree@latest version dependencies engines --json
```

**Owner decision requested, not accepted:** maintainer monitors both upstreams;
repository owner/security reviewer decides separately for each whether restricted
source-review/CI use may continue until **20 November 2026 or before first customer
installation, whichever is earlier**. No unattended renewal. Keep full audit
visible, trusted schemas/config only, no publicly served tooling, and verify
runtime image contents before installation. Rejecting the exception means retain
the tooling release blocker until a supported remedy passes the above checks.
Even approval would not approve CSRF/cookie alerts, customer deployment or the
application's security. Runtime npm audit does not cover container OS packages,
application logic, CodeQL findings or deployment configuration.

## Historical Recheck: 2026-11-08

PR #22 is reconciled with main `cfec6e71a51975e224a2cee9ddda2238183b8b31`.
Its lockfile is unchanged from that main revision. A fresh frozen installation
passed. `pnpm audit --prod` returned zero known vulnerabilities; the full audit
returned exit 1 with **two moderate advisories**, not a clean result:

- `GHSA-67mh-4wv8-2f99`: API dev dependency `drizzle-kit@0.31.11` ->
  `@esbuild-kit/esm-loader@2.6.5` -> `@esbuild-kit/core-utils@3.3.2` ->
  `esbuild@0.18.20`; patched esbuild >=0.25.0. Kit's legacy path remains.
- `GHSA-g3hv-75wg-m249`: root `typescript-eslint@8.61.0` -> parser/plugin/type-utils
  -> `@typescript-eslint/typescript-estree@8.61.0` -> `minimatch@10.2.5` (seven
  dependency paths, one advisory); patched >=11.0.1.

The main tsup 9/esbuild 0.28.2 fix is retained. No override, broad dependency
upgrade, suppression or risk acceptance was added. The Kit November 4 decision
deadline remains expired; proposed restrictions/deadlines in earlier documents
are not approval. Repository owner/security reviewer must resolve or explicitly
decide remaining tooling exposure before customer installation. Production npm
audit does not cover container OS packages, CodeQL, application logic or deployment.

## Historical Integration Review: 2026-11-06

The November 4 owner-decision deadline passed without acceptance. See
[release integration decisions](RELEASE_INTEGRATION.md) for the new bounded,
unapproved Kit proposal, registry evidence, new minimatch tooling advisory and
individual PR dispositions. The October results below remain historical.
Production audit is still clean, but neither full audit nor all product CodeQL
policy checks are clean. No alert or audit result is suppressed.

## Historical Release Review: 2026-10-28

PR #20 is being refreshed against main
`38b6ef17f2a2399c5d444da153081167e2b9feae`. Its October 21 results below remain
historical, not current audit evidence. The product-only changes in PR #22 are
not included. The security adaptation from `0f567fd4cf8b71dbd2e64d1c00b180884281dbcc`
tests the existing summary collections instead of importing notification schemas.
No migration, request limit, cookie policy, permission or audit gate changed.

| Finding                                                                                                                                                   | Previous maintenance lock                                                       | Refreshed maintenance lock / resolution                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| [Zod GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5)                                                                              | API > zod 3.25.76                                                               | 4.6.7, supported patch >=4.6.6; scoped Zod 4 migration, transformed boolean defaults and bounded collection regressions |
| [body-parser GHSA-27r3-jxmh-p828](https://github.com/advisories/GHSA-27r3-jxmh-p828)                                                                      | API > express 4.22.3 > body-parser 1.20.8                                       | 1.20.9 within the parent range; compressed malformed input regression, sanitized parser responses retained              |
| [ip-address GHSA-rxp7-6hxx-x8q5](https://github.com/advisories/GHSA-rxp7-6hxx-x8q5)                                                                       | API > express-rate-limit 8.7.0 > ip-address 10.7.2                              | express-rate-limit 8.7.1 > ip-address 10.7.5; original ^8.7.0 range retained, rate-limit/proxy tests retained           |
| [Vitest GHSA-qxg6-89mg-rqv8](https://github.com/advisories/GHSA-qxg6-89mg-rqv8), [GHSA-xp26-3454-mjgp](https://github.com/advisories/GHSA-xp26-3454-mjgp) | API development > vitest 4.1.11                                                 | 4.1.12 and matching internals, no Vite/Vitest major upgrade                                                             |
| [Selector parser GHSA-rj75-hqrm-r3gf](https://github.com/advisories/GHSA-rj75-hqrm-r3gf)                                                                  | web > tailwindcss 3.4.19 / postcss-nested 6.2.0 > postcss-selector-parser 6.1.4 | Supported 6.1.5 backport, no parser 7 override                                                                          |
| [Braces GHSA-vfj7-8cjw-p6xm](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm)                                                                           | Historical tooling finding                                                      | Publisher withdrew the advisory; not a package fix, owner acceptance or local suppression                               |
| esbuild (two advisories, three paths)                                                                                                                     | See exact paths below                                                           | Still present and unaccepted; full audit exits 1                                                                        |

Fresh `pnpm audit --prod` reports zero known production npm advisories. Full
`pnpm audit` reports one moderate and one low advisory. This does not establish
container OS, application logic, CodeQL or deployment security. The earlier
four-finding table below is preserved as the October 21 decision record; only its
two esbuild entries remain current. Both retain owner **proposed**, not approved,
dispositions and the **November 4 or first-installation** deadline.

The [controlled release plan](RELEASE_MERGE_PLAN.md) records PR disposition,
CodeQL coverage, merge boundaries and the revision-specific evidence handoff.

## Historical Recheck: 2026-10-28

The product candidate at `81012cb42a54a2bff8863cb5b11f07c893e8ee55` acquired
new advisory matches after its recorded checks. Those earlier checks remain
historical evidence, not a current clean-audit claim. The owner explicitly
authorized a scoped Zod 4 security migration and compatible patches; no merge,
deployment, alert dismissal or residual-risk acceptance was authorized.

| Advisory                                                                                                                                           | Exact candidate path before                                                                                                                | Patched version / selected version | Exposure and action                                                                                                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5)                                                                           | `apps/api > zod@3.25.76`                                                                                                                   | >=4.6.6 / 4.6.7                    | Runtime request/environment validation. Migrate to Zod 4, retain strict validation and request bounds, test bounded oversized collections and the API error envelope.                                                    |
| [GHSA-27r3-jxmh-p828](https://github.com/advisories/GHSA-27r3-jxmh-p828)                                                                           | `apps/api > express@4.22.3 > body-parser@1.20.8`                                                                                           | >=1.20.9 / 1.20.9                  | Runtime compressed JSON parsing. Resolve within Express's existing range and test a small compressed frame with trailing garbage plus subsequent availability. Peer copies are duplicate paths, not separate advisories. |
| [GHSA-rxp7-6hxx-x8q5](https://github.com/advisories/GHSA-rxp7-6hxx-x8q5)                                                                           | `apps/api > express-rate-limit@8.7.0 > ip-address@10.7.2`                                                                                  | >=10.7.4 / 10.7.5                  | Runtime address parsing used by rate limiting. Supported transitive patch; preserve proxy/IP handling and rate-limit regressions.                                                                                        |
| [GHSA-qxg6-89mg-rqv8](https://github.com/advisories/GHSA-qxg6-89mg-rqv8), [GHSA-xp26-3454-mjgp](https://github.com/advisories/GHSA-xp26-3454-mjgp) | `apps/api > vitest@4.1.11 > @vitest/mocker@4.1.11`                                                                                         | >=4.1.12 / 4.1.12                  | Two distinct development mock-server issues. Update the supported Vitest patch and matching internals; retain all tests, no public test server.                                                                          |
| [GHSA-rj75-hqrm-r3gf](https://github.com/advisories/GHSA-rj75-hqrm-r3gf)                                                                           | `apps/web > tailwindcss@3.4.19 > postcss-selector-parser@6.1.4`; also `tailwindcss > postcss-nested@6.2.0 > postcss-selector-parser@6.1.4` | Backport >=6.1.5 / 6.1.5           | Repository CSS compilation. Newly available same-major patch fits both parents; no forced parser 7 or Tailwind upgrade.                                                                                                  |

No new override or database migration. The existing Next/PostCSS override is
unchanged. Zod 4 defaults use parsed output values, so the two transformed boolean
defaults are now `false`, not `'false'`. Request middleware declares the schema's
output type for Express parameters/query. Field-associated error envelopes remain.
See the [Zod migration guide](https://zod.dev/v4/changelog). Other lockfile changes
are Vitest's matching internals and its supported chai/std-env/tinyrainbow resolutions.

Before: eight distinct full-audit advisories (three runtime). After: zero known
production npm findings; **two development advisories remain**, and the full audit
still exits 1. [GHSA-vfj7-8cjw-p6xm](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm)
was withdrawn by the advisory publisher on 2026-10-23; this is not a package fix,
maintainer risk acceptance or manual alert dismissal.

### Remaining Owner Decisions

Both decisions below are **proposed, not approved**, owned by the maintainer with
repository-owner approval required by **2026-11-04 or first customer installation,
whichever comes first**. No audit ignore or gate weakening is introduced.

| Advisory / exact path                                                                                                                                                                                  | Invocation, exposure and controls                                                                                                                                                                      | Supported next action                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99), moderate: `apps/api > drizzle-kit@0.31.11 > @esbuild-kit/esm-loader@2.6.5 > @esbuild-kit/core-utils@3.3.2 > esbuild@0.18.20` | Kit generation/Studio loads this chain; vulnerable esbuild serve mode is not invoked by the application. Reviewed source only, no public Studio/development server; tooling excluded from API runtime. | Prefer a supported Kit/loader migration to esbuild >=0.25.0. No compatible patch in this legacy chain; request bounded CLI-only acceptance or separately test the parent migration before installation. |
| [GHSA-g7r4-m6w7-qqqr](https://github.com/advisories/GHSA-g7r4-m6w7-qqqr), low: `apps/api > tsup@8.5.1 > esbuild@0.27.7`; also `tsup > bundle-require@5.1.0 > esbuild@0.27.7`                           | Windows development-server issue; the project invokes build, not serve. Trusted configuration/input and isolated builds; no tooling in API runtime.                                                    | Separately review tsup 9 with esbuild ^0.28.2 (patch >=0.28.1), checking all packaged entry points, or explicitly approve the bounded build-only disposition.                                           |

Passing the production npm audit does not cover OS packages, application logic,
CodeQL alerts or deployment configuration. Those checks and the historical
CodeQL classifications below remain separate and enabled. Current verification
is recorded in the PR head's CI; historical counts below must not be relabelled.

## Historical Follow-up Review Decisions (2026-10-21)

PR #19 is now merged into main at `70246650a1ef80096fe74b08213d62d19323e787`.
PR #20 was retargeted to main without merging it. The successful checks and
screenshots at `d9099b6febd6ac5f682649ae4d109909d9215d30` remain evidence for that
exact revision; subsequent parser changes require new checks.

These are **proposed temporary acceptances, not approved acceptances**. Owner for
each: repository maintainer; approval authority: repository owner. Proposed review
deadline for every decision: **2026-11-04 or before the first customer installation,
whichever is earlier**. Approval must name the advisory, controls, expiry and
reviewer in the PR. Silence and passing tests are not acceptance.

| Advisory and exact dependency path                                                                                                                                                                                                                                   | Affected invocation and actual exposure                                                                                                                                                                          | Controls and supported remediation                                                                                                                                                                                                                                                                               |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99): `apps/api > drizzle-kit@0.31.11 > @esbuild-kit/esm-loader@2.6.5 > @esbuild-kit/core-utils@3.3.2 > esbuild@0.18.20`                                                                         | `pnpm db:generate` / `pnpm db:studio` load the tooling chain. The advisory concerns esbuild development-server access; this application does not invoke its serve API. Kit is absent from the API runtime image. | Generate only from reviewed source; never expose Studio/development servers publicly. Prefer a supported Kit release replacing/upgrading the legacy loader when available. Its current range does not support patched esbuild >=0.25.0. Do not force that major. Proposed acceptance is limited to this CLI use. |
| [GHSA-g7r4-m6w7-qqqr](https://github.com/advisories/GHSA-g7r4-m6w7-qqqr): `apps/api > tsup@8.5.1 > esbuild@0.27.7`, also `tsup > bundle-require@5.1.0 > esbuild@0.27.7`                                                                                              | `pnpm --filter @clientops/api build` invokes the bundler. The affected invocation is the Windows esbuild development server, not the build invocation used here.                                                 | Keep inputs trusted and tooling out of runtime images. A separately reviewed tsup 9 migration selects esbuild ^0.28.2 (patch >=0.28.1); verify all CLI entry points/packaging rather than overriding tsup 8.                                                                                                     |
| [GHSA-rj75-hqrm-r3gf](https://github.com/advisories/GHSA-rj75-hqrm-r3gf): `apps/web > tailwindcss@3.4.19 > postcss-selector-parser@6.1.4`, also `tailwindcss > postcss-nested@6.2.0 > postcss-selector-parser@6.1.4`                                                 | `pnpm --filter @clientops/web build` and development CSS compilation parse repository CSS. There is no customer-supplied CSS endpoint; malicious selectors must enter trusted build inputs.                      | Review CSS/config changes, isolate builds, prohibit untrusted stylesheet compilation. Patched parser >=7.1.6 is outside the parent range and changes traversal behavior. Plan explicit parent/parser compatibility work, not a forced major.                                                                     |
| [GHSA-vfj7-8cjw-p6xm](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm): root `@next/eslint-plugin-next@15.5.28 > fast-glob@3.3.1 > micromatch@4.0.8 > braces@3.0.3`; web `tailwindcss@3.4.19 > chokidar@3.6.0 / fast-glob@3.3.3 / micromatch@4.0.8 > braces@3.0.3` | `pnpm lint`, web build and development watching expand configured patterns. No request parameter enters this glob chain. The installed version remains affected.                                                 | Review configuration/globs; never compile user-supplied patterns. No patch is listed; monitor the advisory and supported parent releases. Do not add an audit ignore or claim an unavailable fix.                                                                                                                |

The abbreviated alternative chains above expand to these exact additional paths
in the unchanged product lockfile:

- `apps/api > tsup@8.5.1 > bundle-require@5.1.0 > esbuild@0.27.7`
- `apps/web > tailwindcss@3.4.19 > postcss-nested@6.2.0 > postcss-selector-parser@6.1.4`
- `. > @next/eslint-plugin-next@15.5.28 > fast-glob@3.3.1 > micromatch@4.0.8 > braces@3.0.3`
- `apps/web > tailwindcss@3.4.19 > chokidar@3.6.0 > braces@3.0.3`
- `apps/web > tailwindcss@3.4.19 > fast-glob@3.3.3 > micromatch@4.0.8 > braces@3.0.3`
- `apps/web > tailwindcss@3.4.19 > micromatch@4.0.8 > braces@3.0.3`

These paths are duplicate occurrences of the four advisories, not six new issues.
Keep `pnpm audit --json` visible: it still exits nonzero for four findings.
`pnpm audit --prod` covers known advisories in production npm dependency paths,
**not container OS packages, application logic, deployment configuration, secrets
or operator controls**. Secret, CodeQL, application and operational checks remain
separate requirements. No alert was suppressed or dismissed.

## Historical Provenance (Original PR #20 Review)

Reviewed 2026-10-21. Base: PR #19 head
`7693de8131d9ea11dcff30dbd695219c64a4170d`, still draft/unmerged when checked.
Main at that check was `bc7eeaf131a606da39470ef9aec406a661eb7b08`.
This dependent review is not a release or deployment. PR #19's
[CI](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/39603815386)
and screenshots remain evidence only for that head.

Before: 37 advisory/range entries, **31 distinct GHSAs**. Six repeated entries
are different affected brace-expansion major ranges, not additional vulnerabilities.
Main's 32 open alerts also include duplicate Drizzle records (#1/#6) and fixes
already in PR #19: Next #61/#62, Nodemailer #49/#53/#54 and proxy-addr #63.
None was dismissed. PRs #14/#18 remain open pending an approved replacement merge.

After: **zero production audit findings; four distinct development findings remain**.
The full audit intentionally exits nonzero. This dated inventory is not a promise
that future audits stay clean. Owner review of residual build-tool risk is pending.

## Before/After Advisory Matrix

GHSA links are authoritative GitHub Advisory Database records. See the exact
path index below; peer duplicates do not represent separate issues.

| Advisory                                                                 | Package                  | Installed before | Affected range           | First patched range | Candidate                                       | Exposure / disposition                                                                        |
| ------------------------------------------------------------------------ | ------------------------ | ---------------- | ------------------------ | ------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------- |
| [GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99) | esbuild                  | 0.18.20, 0.19.12 | <=0.24.2                 | >=0.25.0            | 0.25.12 / 0.28.2 fixed; 0.18.20 / 0.27.7 remain | Build/CLI only; dev server not enabled. See remaining decisions.                              |
| [GHSA-gpj5-g38j-94v9](https://github.com/advisories/GHSA-gpj5-g38j-94v9) | drizzle-orm              | 0.38.4           | <0.45.2                  | >=0.45.2            | 0.45.4                                          | API queries/migrator; current identifiers fixed/allowlisted, dependency still required patch. |
| [GHSA-qx2v-qp2m-jg93](https://github.com/advisories/GHSA-qx2v-qp2m-jg93) | postcss                  | 8.4.31           | <8.5.10                  | >=8.5.10            | 8.5.28 / 8.5.31                                 | Next compilation, not a CSS upload endpoint; scoped same-major override.                      |
| [GHSA-g7r4-m6w7-qqqr](https://github.com/advisories/GHSA-g7r4-m6w7-qqqr) | esbuild                  | 0.27.7, 0.28.0   | >=0.27.3 <0.28.1         | >=0.28.1            | 0.25.12 / 0.28.2 fixed; 0.18.20 / 0.27.7 remain | Build/CLI only; dev server not enabled. See remaining decisions.                              |
| [GHSA-hmw2-7cc7-3qxx](https://github.com/advisories/GHSA-hmw2-7cc7-3qxx) | form-data                | 4.0.5            | >=4.0.0 <4.0.6           | >=4.0.6             | 4.0.6                                           | Supertest/Superagent/type dependencies; no app multipart handler.                             |
| [GHSA-3jxr-9vmj-r5cp](https://github.com/advisories/GHSA-3jxr-9vmj-r5cp) | brace-expansion          | 1.1.15, 5.0.6    | <1.1.16; >=3.0.0 <5.0.7  | >=1.1.16; >=5.0.7   | 1.1.21 / 5.0.12                                 | ESLint/minimatch repository globbing.                                                         |
| [GHSA-52cp-r559-cp3m](https://github.com/advisories/GHSA-52cp-r559-cp3m) | js-yaml                  | 4.2.0            | >=4.0.0 <4.3.0           | >=4.3.0             | 4.3.2                                           | ESLint configuration loader; no user YAML API.                                                |
| [GHSA-395f-4hp3-45gv](https://github.com/advisories/GHSA-395f-4hp3-45gv) | shell-quote              | 1.8.4            | <=1.8.4                  | >=1.9.0             | 1.12.0                                          | Gel optional tooling dependency; no app shell handler.                                        |
| [GHSA-v422-hmwv-36x6](https://github.com/advisories/GHSA-v422-hmwv-36x6) | body-parser              | 1.20.5           | <1.20.6                  | >=1.20.6            | 1.20.8                                          | Express JSON middleware; literal 1mb limit already valid.                                     |
| [GHSA-6g55-p6wh-862q](https://github.com/advisories/GHSA-6g55-p6wh-862q) | postcss                  | 8.4.31           | <=8.5.11                 | >=8.5.12            | 8.5.28 / 8.5.31                                 | Next compilation, not a CSS upload endpoint; scoped same-major override.                      |
| [GHSA-mh99-v99m-4gvg](https://github.com/advisories/GHSA-mh99-v99m-4gvg) | brace-expansion          | 1.1.15, 5.0.6    | <1.1.17; >=4.0.0 <5.0.8  | >=1.1.17; >=5.0.8   | 1.1.21 / 5.0.12                                 | ESLint/minimatch repository globbing.                                                         |
| [GHSA-fxqj-rqcc-2cmp](https://github.com/advisories/GHSA-fxqj-rqcc-2cmp) | postcss                  | 8.4.31           | <=8.5.22                 | >=8.5.23            | 8.5.28 / 8.5.31                                 | Next compilation, not a CSS upload endpoint; scoped same-major override.                      |
| [GHSA-rgw5-rvv9-x895](https://github.com/advisories/GHSA-rgw5-rvv9-x895) | brace-expansion          | 5.0.6, 1.1.15    | >=4.0.0 <5.0.9; <1.1.18  | >=5.0.9; >=1.1.18   | 1.1.21 / 5.0.12                                 | ESLint/minimatch repository globbing.                                                         |
| [GHSA-5p4m-2wfm-xmqj](https://github.com/advisories/GHSA-5p4m-2wfm-xmqj) | js-yaml                  | 4.2.0            | >=4.0.0 <4.3.1           | >=4.3.1             | 4.3.2                                           | ESLint configuration loader; no user YAML API.                                                |
| [GHSA-r28c-9q8g-f849](https://github.com/advisories/GHSA-r28c-9q8g-f849) | postcss                  | 8.4.31           | <=8.5.17                 | >=8.5.18            | 8.5.28 / 8.5.31                                 | Next compilation, not a CSS upload endpoint; scoped same-major override.                      |
| [GHSA-c83g-rgw3-j3cx](https://github.com/advisories/GHSA-c83g-rgw3-j3cx) | browserslist             | 4.28.2           | <=4.28.6                 | >=4.28.7            | 4.28.7                                          | Autoprefixer build configuration.                                                             |
| [GHSA-73wf-gq98-2v4g](https://github.com/advisories/GHSA-73wf-gq98-2v4g) | browserslist             | 4.28.2           | <=4.28.6                 | >=4.28.7            | 4.28.7                                          | Autoprefixer build configuration.                                                             |
| [GHSA-x5fp-wj9c-mxmx](https://github.com/advisories/GHSA-x5fp-wj9c-mxmx) | qs                       | 6.15.2           | >=6.14.2 <=6.15.3        | >=6.16.0            | 6.16.1                                          | Express query parser and test serialization; comma/stringify modes not used by API.           |
| [GHSA-4mjr-xmp4-gh2g](https://github.com/advisories/GHSA-4mjr-xmp4-gh2g) | qs                       | 6.15.2           | >=2.2.5 <6.16.0          | >=6.16.0            | 6.16.1                                          | Express query parser and test serialization; comma/stringify modes not used by API.           |
| [GHSA-w5vr-8v7q-w6rv](https://github.com/advisories/GHSA-w5vr-8v7q-w6rv) | baseline-browser-mapping | 2.10.38          | >=2.0.0 <2.11.0          | >=2.11.0            | 2.11.0                                          | Browserslist/Autoprefixer build configuration.                                                |
| [GHSA-2883-xcg3-v3hh](https://github.com/advisories/GHSA-2883-xcg3-v3hh) | js-yaml                  | 4.2.0            | >=4.0.0 <4.3.2           | >=4.3.2             | 4.3.2                                           | ESLint configuration loader; no user YAML API.                                                |
| [GHSA-q2hr-2g5m-vwhr](https://github.com/advisories/GHSA-q2hr-2g5m-vwhr) | brace-expansion          | 1.1.15, 5.0.6    | <1.1.21; >=4.0.0 <5.0.12 | >=1.1.21; >=5.0.12  | 1.1.21 / 5.0.12                                 | ESLint/minimatch repository globbing.                                                         |
| [GHSA-qhr7-859c-m2p7](https://github.com/advisories/GHSA-qhr7-859c-m2p7) | brace-expansion          | 1.1.15, 5.0.6    | <1.1.20; >=4.0.0 <5.0.11 | >=1.1.20; >=5.0.11  | 1.1.21 / 5.0.12                                 | ESLint/minimatch repository globbing.                                                         |
| [GHSA-6j4f-fj2g-mc7p](https://github.com/advisories/GHSA-6j4f-fj2g-mc7p) | brace-expansion          | 1.1.15, 5.0.6    | <1.1.19; >=4.0.0 <5.0.10 | >=1.1.19; >=5.0.10  | 1.1.21 / 5.0.12                                 | ESLint/minimatch repository globbing.                                                         |
| [GHSA-vfj7-8cjw-p6xm](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm) | braces                   | 3.0.3            | <=3.0.3                  | None                | 3.0.3 remains                                   | Next ESLint/Tailwind build globbing; unpatched.                                               |
| [GHSA-68fv-2mgg-jv7q](https://github.com/advisories/GHSA-68fv-2mgg-jv7q) | source-map-js            | 1.2.1            | >=1.0.0 <1.2.2           | >=1.2.2             | 1.2.2                                           | PostCSS source-map compilation; no user source-map endpoint.                                  |
| [GHSA-rj75-hqrm-r3gf](https://github.com/advisories/GHSA-rj75-hqrm-r3gf) | postcss-selector-parser  | 6.1.4            | <7.1.6                   | >=7.1.6             | 6.1.4 remains                                   | Tailwind/postcss-nested repository CSS compilation.                                           |
| [GHSA-pqg4-j6r4-53mv](https://github.com/advisories/GHSA-pqg4-j6r4-53mv) | shell-quote              | 1.8.4            | >=1.8.4 <1.11.0          | >=1.11.0            | 1.12.0                                          | Gel optional tooling dependency; no app shell handler.                                        |
| [GHSA-698v-4r3x-3vcv](https://github.com/advisories/GHSA-698v-4r3x-3vcv) | vite                     | 7.3.6            | >=7.0.0 <=7.3.6          | >=7.3.7             | 7.3.7                                           | Vitest dev runner, not Next production server.                                                |
| [GHSA-r825-w8mm-5pxw](https://github.com/advisories/GHSA-r825-w8mm-5pxw) | vite                     | 7.3.6            | >=7.0.0 <=7.3.6          | >=7.3.7             | 7.3.7                                           | Vitest dev runner, not Next production server.                                                |
| [GHSA-587h-7wmj-h5pm](https://github.com/advisories/GHSA-587h-7wmj-h5pm) | vite                     | 7.3.6            | >=7.0.0 <=7.3.6          | >=7.3.7             | 7.3.7                                           | Vitest dev runner, not Next production server.                                                |

## Affected Path Index (Before)

Exact PR #19 audit paths; only path separators normalized and repeated entries removed.

<details>
<summary>esbuild</summary>

- `apps/api > drizzle-kit@0.30.6 > @esbuild-kit/esm-loader@2.6.5 > @esbuild-kit/core-utils@3.3.2 > esbuild@0.18.20`
- `apps/api > drizzle-kit@0.30.6 > esbuild@0.19.12`
- `apps/api > drizzle-kit@0.30.6 > esbuild-register@3.6.0 > esbuild@0.19.12`
- `apps/api > tsup@8.5.1 > bundle-require@5.1.0 > esbuild@0.27.7`
- `apps/api > tsup@8.5.1 > esbuild@0.27.7`
- `apps/api > tsup@8.5.1 > postcss-load-config@6.0.1 > tsx@4.22.4 > esbuild@0.28.0`
- `apps/api > tsx@4.22.4 > esbuild@0.28.0`
- `apps/api > vite@7.3.6 > esbuild@0.28.0`
- `apps/api > vite@7.3.6 > tsx@4.22.4 > esbuild@0.28.0`
- `apps/api > vitest@4.1.11 > @vitest/mocker@4.1.11 > vite@7.3.6 > esbuild@0.28.0`
- `apps/api > vitest@4.1.11 > @vitest/mocker@4.1.11 > vite@7.3.6 > tsx@4.22.4 > esbuild@0.28.0`
- `apps/api > vitest@4.1.11 > vite@7.3.6 > esbuild@0.28.0`
- `apps/api > vitest@4.1.11 > vite@7.3.6 > tsx@4.22.4 > esbuild@0.28.0`
- `apps/web > tailwindcss@3.4.19 > postcss-load-config@6.0.1 > tsx@4.22.4 > esbuild@0.28.0`

</details>

<details>
<summary>drizzle-orm</summary>

- `apps/api > drizzle-orm@0.38.4`

</details>

<details>
<summary>postcss</summary>

- `apps/web > next@15.5.28 > postcss@8.4.31`

</details>

<details>
<summary>form-data</summary>

- `apps/api > @types/supertest@6.0.3 > @types/superagent@8.1.10 > form-data@4.0.5`
- `apps/api > supertest@7.2.2 > superagent@10.3.0 > form-data@4.0.5`

</details>

<details>
<summary>brace-expansion</summary>

- `. > eslint@9.39.4 > @eslint/config-array@0.21.2 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > eslint@9.39.4 > @eslint/eslintrc@3.3.5 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > eslint@9.39.4 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > eslint-config-prettier@9.1.2 > eslint@9.39.4 > @eslint/config-array@0.21.2 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > eslint-config-prettier@9.1.2 > eslint@9.39.4 > @eslint/eslintrc@3.3.5 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > eslint-config-prettier@9.1.2 > eslint@9.39.4 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > @typescript-eslint/parser@8.61.0 > eslint@9.39.4 > @eslint/config-array@0.21.2 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > @typescript-eslint/parser@8.61.0 > eslint@9.39.4 > @eslint/eslintrc@3.3.5 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > @typescript-eslint/parser@8.61.0 > eslint@9.39.4 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > @typescript-eslint/type-utils@8.61.0 > @typescript-eslint/utils@8.61.0 > eslint@9.39.4 > @eslint/config-array@0.21.2 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > @typescript-eslint/type-utils@8.61.0 > @typescript-eslint/utils@8.61.0 > eslint@9.39.4 > @eslint/eslintrc@3.3.5 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > @typescript-eslint/type-utils@8.61.0 > @typescript-eslint/utils@8.61.0 > eslint@9.39.4 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > @typescript-eslint/type-utils@8.61.0 > eslint@9.39.4 > @eslint/config-array@0.21.2 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > @typescript-eslint/type-utils@8.61.0 > eslint@9.39.4 > @eslint/eslintrc@3.3.5 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > @typescript-eslint/type-utils@8.61.0 > eslint@9.39.4 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > @typescript-eslint/utils@8.61.0 > eslint@9.39.4 > @eslint/config-array@0.21.2 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > @typescript-eslint/utils@8.61.0 > eslint@9.39.4 > @eslint/eslintrc@3.3.5 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > @typescript-eslint/utils@8.61.0 > eslint@9.39.4 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > eslint@9.39.4 > @eslint/config-array@0.21.2 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > eslint@9.39.4 > @eslint/eslintrc@3.3.5 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > eslint@9.39.4 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/parser@8.61.0 > eslint@9.39.4 > @eslint/config-array@0.21.2 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/parser@8.61.0 > eslint@9.39.4 > @eslint/eslintrc@3.3.5 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/parser@8.61.0 > eslint@9.39.4 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/utils@8.61.0 > eslint@9.39.4 > @eslint/config-array@0.21.2 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/utils@8.61.0 > eslint@9.39.4 > @eslint/eslintrc@3.3.5 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/utils@8.61.0 > eslint@9.39.4 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > eslint@9.39.4 > @eslint/config-array@0.21.2 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > eslint@9.39.4 > @eslint/eslintrc@3.3.5 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > eslint@9.39.4 > minimatch@3.1.5 > brace-expansion@1.1.15`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > @typescript-eslint/parser@8.61.0 > @typescript-eslint/typescript-estree@8.61.0 > minimatch@10.2.5 > brace-expansion@5.0.6`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > @typescript-eslint/type-utils@8.61.0 > @typescript-eslint/typescript-estree@8.61.0 > minimatch@10.2.5 > brace-expansion@5.0.6`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > @typescript-eslint/type-utils@8.61.0 > @typescript-eslint/utils@8.61.0 > @typescript-eslint/typescript-estree@8.61.0 > minimatch@10.2.5 > brace-expansion@5.0.6`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > @typescript-eslint/utils@8.61.0 > @typescript-eslint/typescript-estree@8.61.0 > minimatch@10.2.5 > brace-expansion@5.0.6`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/parser@8.61.0 > @typescript-eslint/typescript-estree@8.61.0 > minimatch@10.2.5 > brace-expansion@5.0.6`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/typescript-estree@8.61.0 > minimatch@10.2.5 > brace-expansion@5.0.6`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/utils@8.61.0 > @typescript-eslint/typescript-estree@8.61.0 > minimatch@10.2.5 > brace-expansion@5.0.6`

</details>

<details>
<summary>js-yaml</summary>

- `. > eslint@9.39.4 > @eslint/eslintrc@3.3.5 > js-yaml@4.2.0`
- `. > eslint-config-prettier@9.1.2 > eslint@9.39.4 > @eslint/eslintrc@3.3.5 > js-yaml@4.2.0`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > @typescript-eslint/parser@8.61.0 > eslint@9.39.4 > @eslint/eslintrc@3.3.5 > js-yaml@4.2.0`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > @typescript-eslint/type-utils@8.61.0 > @typescript-eslint/utils@8.61.0 > eslint@9.39.4 > @eslint/eslintrc@3.3.5 > js-yaml@4.2.0`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > @typescript-eslint/type-utils@8.61.0 > eslint@9.39.4 > @eslint/eslintrc@3.3.5 > js-yaml@4.2.0`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > @typescript-eslint/utils@8.61.0 > eslint@9.39.4 > @eslint/eslintrc@3.3.5 > js-yaml@4.2.0`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/eslint-plugin@8.61.0 > eslint@9.39.4 > @eslint/eslintrc@3.3.5 > js-yaml@4.2.0`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/parser@8.61.0 > eslint@9.39.4 > @eslint/eslintrc@3.3.5 > js-yaml@4.2.0`
- `. > typescript-eslint@8.61.0 > @typescript-eslint/utils@8.61.0 > eslint@9.39.4 > @eslint/eslintrc@3.3.5 > js-yaml@4.2.0`
- `. > typescript-eslint@8.61.0 > eslint@9.39.4 > @eslint/eslintrc@3.3.5 > js-yaml@4.2.0`

</details>

<details>
<summary>shell-quote</summary>

- `apps/api > drizzle-kit@0.30.6 > gel@2.2.0 > shell-quote@1.8.4`

</details>

<details>
<summary>body-parser</summary>

- `apps/api > express@4.22.2 > body-parser@1.20.5`
- `apps/api > express-rate-limit@8.7.0 > express@4.22.2 > body-parser@1.20.5`
- `apps/api > swagger-ui-express@5.0.1 > express@4.22.2 > body-parser@1.20.5`

</details>

<details>
<summary>browserslist</summary>

- `apps/web > autoprefixer@10.5.0 > browserslist@4.28.2 > update-browserslist-db@1.2.3 > browserslist@4.28.2`

</details>

<details>
<summary>qs</summary>

- `apps/api > express@4.22.2 > body-parser@1.20.5 > qs@6.15.2`
- `apps/api > express@4.22.2 > qs@6.15.2`
- `apps/api > express-rate-limit@8.7.0 > express@4.22.2 > body-parser@1.20.5 > qs@6.15.2`
- `apps/api > express-rate-limit@8.7.0 > express@4.22.2 > qs@6.15.2`
- `apps/api > swagger-ui-express@5.0.1 > express@4.22.2 > body-parser@1.20.5 > qs@6.15.2`
- `apps/api > swagger-ui-express@5.0.1 > express@4.22.2 > qs@6.15.2`
- `apps/api > supertest@7.2.2 > superagent@10.3.0 > qs@6.15.2`

</details>

<details>
<summary>baseline-browser-mapping</summary>

- `apps/web > autoprefixer@10.5.0 > browserslist@4.28.2 > baseline-browser-mapping@2.10.38`

</details>

<details>
<summary>braces</summary>

- `. > @next/eslint-plugin-next@15.5.28 > fast-glob@3.3.1 > micromatch@4.0.8 > braces@3.0.3`
- `apps/web > tailwindcss@3.4.19 > chokidar@3.6.0 > braces@3.0.3`
- `apps/web > tailwindcss@3.4.19 > fast-glob@3.3.3 > micromatch@4.0.8 > braces@3.0.3`
- `apps/web > tailwindcss@3.4.19 > micromatch@4.0.8 > braces@3.0.3`

</details>

<details>
<summary>source-map-js</summary>

- `apps/api > tsup@8.5.1 > postcss-load-config@6.0.1 > postcss@8.5.28 > source-map-js@1.2.1`
- `apps/api > tsup@8.5.1 > postcss@8.5.28 > source-map-js@1.2.1`
- `apps/api > vite@7.3.6 > postcss@8.5.28 > source-map-js@1.2.1`
- `apps/api > vitest@4.1.11 > @vitest/mocker@4.1.11 > vite@7.3.6 > postcss@8.5.28 > source-map-js@1.2.1`
- `apps/api > vitest@4.1.11 > vite@7.3.6 > postcss@8.5.28 > source-map-js@1.2.1`
- `apps/web > next@15.5.28 > postcss@8.4.31 > source-map-js@1.2.1`
- `apps/web > autoprefixer@10.5.0 > postcss@8.5.28 > source-map-js@1.2.1`
- `apps/web > postcss@8.5.28 > source-map-js@1.2.1`
- `apps/web > tailwindcss@3.4.19 > postcss@8.5.28 > source-map-js@1.2.1`
- `apps/web > tailwindcss@3.4.19 > postcss-import@15.1.0 > postcss@8.5.28 > source-map-js@1.2.1`
- `apps/web > tailwindcss@3.4.19 > postcss-js@4.1.0 > postcss@8.5.28 > source-map-js@1.2.1`
- `apps/web > tailwindcss@3.4.19 > postcss-load-config@6.0.1 > postcss@8.5.28 > source-map-js@1.2.1`
- `apps/web > tailwindcss@3.4.19 > postcss-nested@6.2.0 > postcss@8.5.28 > source-map-js@1.2.1`

</details>

<details>
<summary>postcss-selector-parser</summary>

- `apps/web > tailwindcss@3.4.19 > postcss-nested@6.2.0 > postcss-selector-parser@6.1.4`
- `apps/web > tailwindcss@3.4.19 > postcss-selector-parser@6.1.4`

</details>

<details>
<summary>vite</summary>

- `apps/api > vite@7.3.6`
- `apps/api > vitest@4.1.11 > @vitest/mocker@4.1.11 > vite@7.3.6`
- `apps/api > vitest@4.1.11 > vite@7.3.6`

</details>

## Selection and Compatibility

- [Express 4.22.3](https://github.com/expressjs/express/releases/tag/v4.22.3)
  explicitly updates qs to ~6.16.0; body-parser ~1.20.5 accepts 1.20.8, which
  also takes qs ~6.16.0. No parsing override or middleware change.
- [Drizzle ORM 0.45.4](https://github.com/drizzle-team/drizzle-orm/releases/tag/0.45.4)
  includes the identifier fix from 0.45.2; its latest change concerns postgres-js,
  whereas this application uses node-postgres.
  [Kit 0.31.11](https://github.com/drizzle-team/drizzle-orm/releases/tag/drizzle-kit%400.31.11)
  adds migration-skip warnings. Narrow minor ranges avoid beta/1.0 upgrades.
- [Vite 7.3.7](https://github.com/vitejs/vite/releases/tag/v7.3.7) resolves the
  newly observed Windows editor advisories within the existing Vite major.
- Other patched copies are lock-only resolutions within existing parent ranges.
  Temporary exact resolution constraints were removed after generating the
  lockfile; no blanket override remains for those packages.
- The sole retained override is `next@15.5.28>postcss: 8.5.31`. Next still pins
  8.4.31; updating the workspace's separate PostCSS copy does not repair it.
  PostCSS stays on major 8. Both builds pass; the complete browser/axe suite is
  the additional compatibility gate. Remove the override when a supported Next
  patch selects fixed PostCSS itself, then rerun frozen install, audit, builds
  and browser tests. Reassess at every Next upgrade; the selector deliberately
  covers only the reviewed Next version. Owner: repository maintainer.
- Platform esbuild packages and peer snapshot keys change with their host
  packages, not as unrelated upgrades. No schema, proxy setting, JSON limit,
  route, rate limit or CSRF behavior changes. Malformed/oversized JSON retains
  the existing sanitized generic 500 envelope; improving those HTTP status
  semantics is separate API contract work.

### Reproduced ORM Compatibility Fix

A final review found that Drizzle 0.45 wraps PostgreSQL errors in `cause`.
The previous top-level-only unique-violation handler therefore returned 500 for
a duplicate release version instead of the established 409 conflict envelope.
The new real-database regression failed before the correction and passed after
bounded cause inspection was added. A cyclic-cause test verifies bounded traversal
and generic errors remain sanitized. No SQL, parameters or constraint details
enter responses. This is an upgrade compatibility fix, not a changed API contract.
The full suite now contains 168 tests; final-head results are in PR #20.

## Remaining Decisions (Not Fixed)

Owner for all four: repository maintainer. **Customer launch remains gated on
owner review of residual build-tool risks**, not a misleading zero-total-audit
claim. No identified production dependency advisory remains in this candidate.
Never expose development/tooling servers on customer-facing interfaces.

| Finding / exact current path                                                                                                                                                                                    | Available remediation                     | Exposure and precise next action                                                                                                                                                                        |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GHSA-67mh-4wv8-2f99: api > drizzle-kit@0.31.11 > @esbuild-kit/esm-loader@2.6.5 > @esbuild-kit/core-utils@3.3.2 > esbuild@0.18.20                                                                                | >=0.25.0, outside the loader's 0.18 range | Deprecated loader retained by stable Kit; build/CLI only, no serve call. Review temporary acceptance or a supported loader-free Kit upgrade, not a blind transitive override.                           |
| GHSA-g7r4-m6w7-qqqr: api > tsup@8.5.1 > esbuild@0.27.7 (also bundle-require@5.1.0 peer)                                                                                                                         | >=0.28.1; tsup 9 selects ^0.28.2          | Windows esbuild development server; this application invokes build, not serve. Review acceptance or separately scoped tsup 9 migration. Vite/tsx copies are patched.                                    |
| GHSA-rj75-hqrm-r3gf: web > tailwindcss@3.4.19 > postcss-selector-parser@6.1.4; also postcss-nested@6.2.0                                                                                                        | >=7.1.6                                   | Tailwind 3 requires ^6.1.2. Parser 7 changes insertion-during-iteration behavior. Repository CSS only. Review acceptance or explicit Tailwind/parser compatibility work; do not silently force major 7. |
| GHSA-vfj7-8cjw-p6xm: root > @next/eslint-plugin-next@15.5.28 > fast-glob@3.3.1 > micromatch@4.0.8 > braces@3.0.3; web > tailwindcss@3.4.19 > chokidar@3.6.0 / fast-glob@3.3.3 / micromatch@4.0.8 > braces@3.0.3 | No patch in advisory                      | Trusted build glob patterns only. Review acceptance, monitor upstream and prohibit untrusted pattern compilation. No audit ignore or fabricated fix.                                                    |

ESLint 9.39.4 is marked end-of-support by upstream. This is a lifecycle item,
not an additional CVE silently fixed here. Plan a compatible ESLint 10
configuration/plugin review separately. Tests passing do not fix these findings.

## CodeQL Recheck

Alerts #1 (CSRF) and #3 (clear-text cookie) remain open. Re-read `app.ts`,
`routes/auth.ts`, `middleware/session.ts` and `config/env.ts`: session-bound
csrf-sync middleware precedes all /api business/auth routers; unsafe requests
also check Origin. Public health/docs precede it. No exemption or validation
override was added. Missing/invalid/cross-session/foreign-origin token regressions
remain. The existing query-model limitation classification is retained, not a
dismissal. Owner approval remains required for alert disposition.

Production sets HttpOnly, Secure, SameSite=Lax and the \_\_Host- cookie prefix,
rejects HTTP origins, and verifies attributes in HTTPS browser tests. HTTP
cookies are confined to non-production configuration. Trusted public HTTPS and
operator acceptance are still required. Tests alone do not close either alert.

## Verification and Reproduction

Run from `clientops-tracker/` using Node 24 and pnpm 9.15.4. Final revision-specific
results and artifact links belong in the remediation PR handoff. PR #19's results
are not substituted for the new revision. CI retains all browser/accessibility,
database/SMTP outage, restricted-grant, encrypted-backup, populated-restore and
deployment failure coverage. Added gates: runtime audit and unchanged generation.

```powershell
$env:TEST_PG_PORT='15435'
$env:TEST_SMTP_PORT='11027'
$env:TEST_MAIL_PORT='18027'
docker compose -p clientops-dependency-1b -f docker-compose.hardening-test.yml up -d --wait
$env:TEST_DATABASE_URL='postgresql://clientops_test:disposable_test_password@127.0.0.1:15435/clientops_hardening_test'
$env:DISPOSABLE_DATABASE_NAME='clientops_hardening_test'
$env:SMTP_PORT='11027'
$env:MAILPIT_URL='http://127.0.0.1:18027'
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm test
pnpm test:verification
pnpm build
pnpm format:check
node scripts/check-migration-generation.mjs
pnpm audit --prod
pnpm audit --json
```

Public disposable credentials above are never customer configuration. On this
workstation automatic Docker subnets were exhausted; a separate network
`clientops-dependency-1b_default` was allocated at 10.240.51.0/24 after checking
existing networks. No pruning or reuse of previous volumes occurred.

Before changing ORM, cloned the populated disposable test database:

```text
docker exec clientops-dependency-1b-postgres-1 createdb -U clientops_test -T clientops_hardening_test clientops_dependency_upgrade_test
```

Set DATABASE_URL (and MIGRATION_DATABASE_URL for migrations) to the separate
upgrade database on port 15435. Ran `pnpm --filter @clientops/api db:fingerprint`,
upgraded ORM, ran `pnpm --filter @clientops/api db:migrate`, then fingerprint again.
Both returned `5b777edfe18fa1a1548bbd3fadc5a49d470b24bd451e13ba15f0aeb28d83cbee`.
Preserved: 2 clients, 4 users, 3 projects, 8 tickets, 5 comments, 6 events,
2 releases, 3 suggestions. No reseed during upgrade. This fixture has no
delivery/scope/summary rows; populated workflow restore coverage is separately
exercised by the full hosted operational suite.

Migration generation checks a temporary copy, explicit success output and
unchanged files; Kit can otherwise exit zero after printing an error. All seven
historical migrations/snapshots remain unchanged. Identifier regression checks
delimiter escaping and value parameters. Existing race, decision, tenant and
workflow tests verify real queries. Locally: 166 API tests, 26 helpers, lint,
typecheck, both builds and frozen install passed before the review checkpoint.

Clean-checkout hosted results are tracked against the actual head of
[draft PR #20](https://github.com/EdenCirakoglu/Client-Tracker/pull/20).
Require every retained check to pass at the reviewed SHA; the PR handoff links
the exact run, report archive and screenshots after completion. Local full-suite
verification corresponds to code at `edbb2d8317eb22a7ee93d238150e6f6bcaa6f078`;
The later conflict-handler compatibility fix is additional work; the earlier
166-test result does not prove that fix. Require the final 168-test head's CI.

Additional local restore check at that revision: restricted runtime role checks
passed; ticket_events stayed append-only; a 59,871-byte in-memory pg_dump was
restored into new `clientops_dependency_restore_test` in the isolated cluster.
All application-table hashes matched before sanitization:
`d99d34face80ccd746c68e5b386c0ba406494058b2da2a16a1983dcdebcc9cce`.
The built restore-sanitize command then cleared sessions, account links and
queued mail; 8 tickets and 5 comments remained. No dump file was published.
The repeatable, broader equivalent is the existing hosted `verify-restore.mjs`
suite, which also verifies full workflow records and pinned rollback.

Managed CodeQL remains configured (weekly, JavaScript/TypeScript and Actions).
GitHub did not schedule a new managed analysis for the non-main stacked PR base.
Do not label PR #19's analysis as this head's result; require fresh CodeQL when
retargeting to main after the prerequisite PR is approved and merged.
No new image publication, customer/public deployment or real-recipient email.
