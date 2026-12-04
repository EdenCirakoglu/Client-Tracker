# CSRF and Production-Cookie Review

On 4 December, both [main CodeQL analyses](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/47323619087) passed on released `2f20fb75d4125ecbe7e440a13977570b379757f8`; GitHub reports startup-log alert [#4](https://github.com/EdenCirakoglu/Client-Tracker/security/code-scanning/4) fixed, not dismissed. The [digest-only fixture](https://github.com/EdenCirakoglu/Client-Tracker/pull/44#issuecomment-7410788726) passed its cookie, CSRF and revocation checks. This does not reopen the earlier owner dispositions or establish trusted ingress on a customer host.

## Released observations: 1 December 2026

The exact [main image rehearsal](RELEASE_INTEGRATION.md#released-meridian-portal-1-december-2026) exercised production cookie flags, session revocation, CSRF rejection and permitted writes in an isolated local HTTPS fixture. It did not test a customer certificate, actual ingress trust or an external identity provider. The earlier CSRF (#1) and cookie (#3) owner dispositions are unchanged. The two backported session/cookie test files are byte-identical to released main on this candidate.

Separately, [code-scanning alert #4](https://github.com/EdenCirakoglu/Client-Tracker/security/code-scanning/4) is open on released main: `js/clear-text-logging` at `apps/api/src/server.ts:19`. The interpolated value is the configured numeric port, not a demonstrated secret disclosure. Candidate #44 logs a fixed startup message with no environment-derived value. No suppression, dismissal or change to auth/proxy policy; require an actual analysis on the candidate and recheck the repository alert after any approved merge. This is distinct from Dependabot's esbuild alert, which also has number 4.

## November 20 source disposition

The owner selected an owner-led, AI-assisted review, not an independent human audit. Alerts #1 and #3 were dismissed as conditional false positives after comparing their affected instances. See the [exact reviewed code and conditions](https://github.com/EdenCirakoglu/Client-Tracker/blob/531ee3e8f3d6f818ad1c7a806f20de17dac591db/clientops-tracker/docs/CSRF_REVIEW.md) and [policy conclusion](https://github.com/EdenCirakoglu/Client-Tracker/runs/136483789638). Neither exception permits disabling controls. Verify trusted HTTPS, forwarding and actual browser cookie attributes on the intended host; reopen the source assessment if routing, middleware or session configuration changes.

## Historical November 16 Candidate Decisions

Fresh review used the actual #22 checkout, not just #43 screenshots. **AI-assisted
by Codex; no independent human audit or owner approval is claimed.** PR #22 now
includes #44's two configuration and six production-cookie regressions, without
changing runtime controls. [Exact review packet at tested head 535692ba](https://github.com/EdenCirakoglu/Client-Tracker/blob/535692ba67ef9648af22810be718c50992571658/clientops-tracker/docs/CSRF_REVIEW.md)
records the trace and per-alert conditions. Forty focused tests passed locally
against a new disposable PostgreSQL/Mailpit cluster. Existing databases were not used.

| Alert                             | Verdict from source/local fixtures                                                                                                                                                                                                      | Decision not yet made                                                                                                                                                     |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #1, `js/missing-token-validation` | Substantiated false-positive classification under explicit conditions: all unsafe `/api` routes pass the session-bound header-token guard; missing/forged/cross-session proofs fail, authorised writes persist. No demonstrated bypass. | Independent reviewer accepts/rejects the model-coverage explanation for the actual revision, including routes and installed library. Not approved or dismissed.           |
| #3, `js/clear-text-cookie`        | Substantiated false-positive classification **for production mode** under private-ingress/trusted-proxy conditions. HTTP development intentionally uses a separate cookie. Production positive/negative cookie controls pass.           | Separate source disposition plus later host evidence: trusted TLS, private API ports, overwritten forwarding headers and actual browser flags. Not approved or dismissed. |

[Fresh analysis execution](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/43881251528)
succeeded, but [the #22 CodeQL policy still fails](https://github.com/EdenCirakoglu/Client-Tracker/runs/133347637077).
This review does not turn that check green. The reviewer should reproduce the
four-file command in #22's packet and identify any missing path/control before a
disposition. Source review can occur before a host is purchased; host acceptance
must still prove its assumptions before installation is accepted. XSS, compromised
same-origin code/proxy and future routes are not ruled out by these fixtures.

#44 retains its original tests and history. When it is reconciled after parent
merges, retain one identical copy of each test; do not duplicate the backport or
drop the remaining release documentation. Test success is not risk acceptance.

## Fresh Review: 15 November 2026

Reviewed from isolated PR #43 source `46c2c8575a193e0ca08088f65647552acbcef8e6`.
PR #22 remains `9e25bc27d73ae1756c8fc185223704417de8642b`, main remains
`cfec6e71a51975e224a2cee9ddda2238183b8b31`. `app.ts`, `session.ts`, `config/env.ts`,
production Compose and Nginx configuration have **no diff** between #22 and #43.
The separate security-review increment adds tests, not a production/control change.

### Actual Scanner Conclusions

| Alert                                                                                                                               | Exact evidence                                                                                                                                                                                                                                                                                                              | Review status                                                                                             |
| ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [#1](https://github.com/EdenCirakoglu/Client-Tracker/security/code-scanning/1), `js/missing-token-validation`, high / 8.8, CWE-352  | CodeQL 2.27.4; `apps/api/src/middleware/session.ts:34-42`; open on main and `refs/pull/22/head` at 9e25bc27. [Policy fails: one new high alert](https://github.com/EdenCirakoglu/Client-Tracker/runs/128788230364) despite [successful analysis](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/42499216703). | No bypass reproduced. Proposed model mismatch for independent review, **not an approved false positive**. |
| [#3](https://github.com/EdenCirakoglu/Client-Tracker/security/code-scanning/3), `js/clear-text-cookie`, medium, CWE-311/312/319/614 | Same session construction; open on main cfec6e71. No #22 instance returned by alert-instance API. Not a second new #22 policy failure.                                                                                                                                                                                      | Production configuration/proxy assumptions require separate independent assessment. No disposition made.  |

### Request Path and Evidence

1. Nginx terminates TLS, overwrites forwarded protocol with `https` and forwarded
   IP with its remote address, then reaches private API port 8080.
2. Bounded JSON parsing/auth traffic limiting precede session access. `/api` runs
   session middleware, `Cache-Control: no-store`, then `csrfProtection` **before**
   auth/business routers. Health/docs before this chain do not mutate business data.
3. Unsafe methods reject a supplied foreign Origin. `csrf-sync` requires matching
   session proof in `X-CSRF-Token`, even without Origin. Query/body proof is ignored;
   only GET/HEAD/OPTIONS are exempt. Protected writes also reload current grants.

Affected families: login/logout/password/invitation/preferences; clients/projects/
releases; tickets/comments/triage; scope/delivery requests and decisions; user
access/invitations; summary creation/publication. The existing **26-path** matrix
checks rejection before validation. Real client creation, preferences and summary
publication prove valid matching proof persists changes; role denial remains.

The [pinned CodeQL 2.27.4 query](https://github.com/github/codeql/blob/codeql-cli/v2.27.4/javascript/ql/src/Security/CWE-352/MissingCsrfMiddleware.ql)
is `@kind problem`, not a taint-path trace. It models named middleware such as
csurf/tiny-csrf/lusca and an inline-token heuristic, not the installed `csrf-sync`
guard wrapped by `asyncHandler`. Library source requires both strings to match
`req.session.csrfToken`; no skip predicate is configured. This supports a model-
coverage explanation, not proof of whole-application safety or permission to dismiss.

### Production Cookies and Limits

Production uses `__Host-clientops.sid`, Secure, HttpOnly, SameSite=Lax, Path=/,
no Domain. Config rejects missing/example secrets and HTTP app **or API** origins.
Compose sets `NODE_ENV=production`, `TRUST_PROXY=1`, demo false, no API/database
host ports. Nginx HTTP redirects before session issuance. [Express session guidance](https://expressjs.com/en/resources/middleware/session/)
explains Secure cookies behind a trusted TLS proxy.

New `production-cookie.test.ts` uses the actual app/PG session store, production
mode, explicitly disposable database, random independent keys and capture mail:

- HTTP cannot issue a cookie; spoofed HTTPS cannot issue one when proxy trust is off.
- Trusted-proxy response has all required cookie attributes and no-store.
- Missing, forged, cross-session and foreign-Origin proofs return `403 CSRF_INVALID`.
- Matching proof succeeds, clears the cookie with the same flags and rejects replay.

Two config regressions reject an insecure API origin and missing production secret.
Existing lifecycle tests cover real authenticated writes, expiry and revocation.
**Limits:** Supertest simulates Nginx's forwarded header; it is not TLS/a browser.
Historical HTTPS assertions in `e2e/accounts.spec.ts` and [registry evidence](RELEASE_CFEC6E71.md)
retain their original revisions. They do not prove the future host configuration.
`TRUST_PROXY=1` assumes direct API ingress is impossible: public API exposure would
allow attacker-supplied forwarded headers to be trusted. XSS, compromised same-origin
code/proxy/TLS and future routes are outside these bounded controls. SameSite alone
is not the CSRF defense. Do not open API ingress or claim real-service acceptance.

### Reproduction and Independent Decision

From `clientops-tracker`, Node 24, pnpm 9.15.4, Docker Linux engine:

```powershell
pnpm install --frozen-lockfile
$env:TEST_PG_PORT='15473'
$env:TEST_SMTP_PORT='11073'
$env:TEST_MAIL_PORT='18073'
docker compose -p clientops-release-security-20261115 -f docker-compose.hardening-test.yml up -d --wait
$env:TEST_DATABASE_URL='postgresql://clientops_test:disposable_test_password@localhost:15473/clientops_hardening_test'
$env:DISPOSABLE_DATABASE_NAME='clientops_hardening_test'
$env:SMTP_MODE='capture'
$env:SMTP_HOST='localhost'
$env:SMTP_PORT='11073'
$env:MAILPIT_URL='http://localhost:18073'
pnpm --filter @clientops/api exec vitest run tests/csrf-boundaries.test.ts tests/security.test.ts tests/session-config.test.ts tests/production-cookie.test.ts
```

Actual focused run: **40 tests passed / 4 files, 87.12 seconds**. No assertions,
timeouts, retries or rate limits changed. The Windows sandbox initially denied
Vitest workspace resolution; rerunning with filesystem permission passed. Docker's
default subnet pool was full; an ignored override assigned only this new project
`10.240.74.0/24`. No prior network, database or volume was removed. Captured mail only.
Final-head/full/hosted results are recorded in the review handoff.

- **Alert #1 reviewer decision:** independently inspect unsafe registrations/order,
  library semantics, negative matrix and persisted-write/role-denial controls.
  Approve or reject the proposed false-positive classification for this exact
  revision, or identify a bypass requiring a focused fix. No dismissal performed.
- **Alert #3 reviewer decision:** confirm production mode, private ingress, trusted
  header overwrite and real browser flags on the intended host. Decide whether
  the development-only non-Secure branch supports classification under those
  enforced constraints, or require a specific additional control. This is not
  acceptance of insecure cookies.
- **Owner:** obtain independent review; leave alerts/policy unchanged until the
  authorized decision. Tests and scanner execution cannot approve this author's
  proposed classification. Staging and tooling risks need their separate decisions.

The historical invitation/restart failure remains unexplained; later passing runs
do not establish its root cause. No retries or skipped assertions hide that result.

## Owner-led dispositions: 20 November 2026

Under the maintainer's explicit conditional authority, Codex reviewed all active
GitHub instances and recorded false-positive dismissals for alerts 1 and 3.
This was owner-led and AI-assisted, not an independent audit. It does not
establish the security of other routes added later, a running host or the product generally.

- Alert 1: main cfec6e71, PR 22 535692ba, maintenance 4b2ad240 and historical
  PR 16 ecfd346f share the same Express application and session middleware blobs,
  and the same csrf-sync 4.2.1 implementation. All business routers are mounted
  after the global guard. Unsafe requests require a string header matching
  the session token; a supplied foreign Origin is also rejected. The additional
  summary/dashboard/auth routes use those guarded mounts. Negative and persisted
  authorised-write controls passed in [the reviewed CI](https://github.com/EdenCirakoglu/Client-Tracker/actions/runs/43881461471).
- Alert 3: main cfec6e71 and maintenance 4b2ad240 share the cookie, environment,
  production Compose and gateway definitions. The insecure local HTTP cookie is
  not the production cookie. The conclusion requires production mode, private
  API ingress, exactly one trusted forwarding hop and Nginx overwriting the
  protocol. Verify actual TLS, cookie attributes and port exposure on each host.

GitHub returned dismissed/false positive for each alert. Reassess on any change
to these conditions; fresh analysis and its separate policy conclusion remain
mandatory. No scanner settings, runtime controls or assertions were changed.

## Historical Release Decision Review: November 16

This is an **AI-assisted source and fixture review by Codex**, not an independent
human audit or an approved disposition. The reviewed application is PR #22 at
`9e25bc27d73ae1756c8fc185223704417de8642b`; this follow-up backports only PR #44's
production-cookie and configuration regressions from `aeae013d3c10fcc855e31672061cc0898160acaa`.
Runtime code, security policy, migrations and dependency versions are unchanged.
The final-head PR check links identify the exact resulting candidate; historical
results below remain attributed to their original revisions.

| Finding                                                                                                     | Source/fixture verdict                                                                                                                                                                                  | Conditions and owner decision still required                                                                                                                                                                                            |
| ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [#1: js/missing-token-validation](https://github.com/EdenCirakoglu/Client-Tracker/security/code-scanning/1) | Substantiated false-positive classification under explicit conditions; **proposed, not approved**. No bypass reproduced.                                                                                | Approve or reject the classification after reviewing the global `/api` guard, installed `csrf-sync` comparison and negative/positive controls. Reopen whenever unsafe routes, session/token handling or origin rules change.            |
| [#3: js/clear-text-cookie](https://github.com/EdenCirakoglu/Client-Tracker/security/code-scanning/3)        | Substantiated false-positive classification for the production configuration under explicit conditions; **proposed, not approved**. Local HTTP deliberately uses a differently named non-Secure cookie. | Production must use `NODE_ENV=production`, private API ingress, one trusted Nginx hop and HTTPS origins. Approve or reject this source-level classification separately; require actual host/browser evidence before staging acceptance. |

The review traced `app.ts` through `sessionMiddleware`, no-store headers and
`csrfProtection` before every business/auth router. Only GET/HEAD/OPTIONS are
exempt. Tokens come only from `X-CSRF-Token`, are compared to the current session's
random token, and rotate with login. A supplied foreign Origin is additionally
rejected; omission of Origin does not bypass the token check. Valid CSRF proof
does not replace current-user, organisation or designated-reviewer checks.
The installed library performs the comparison behind an application wrapper;
the [CodeQL 2.27.4 query](https://github.com/github/codeql/blob/codeql-cli/v2.27.4/javascript/ql/src/Security/CWE-352/MissingCsrfMiddleware.ql)
does not model that `csrf-sync` wrapper. It is a problem query, not a demonstrated
source-to-sink exploit trace. Scanner execution and policy approval are separate.

Production cookies are `__Host-clientops.sid`, Secure, HttpOnly, SameSite=Lax,
Path=/, with no Domain. The Compose API has no published host port; Nginx replaces
forwarded protocol/client headers rather than forwarding caller claims. Trusting
one proxy hop is valid only with that private ingress. Tests exercise trusted
HTTPS, plain HTTP, untrusted forwarded HTTPS, regeneration, logout clearing and
production configuration rejection. They do **not** inspect a future customer's
firewall, installed certificate or environment. No alert is dismissed or suppressed.

Run against a new disposable cluster with explicit `TEST_DATABASE_URL`,
`DISPOSABLE_DATABASE_NAME=clientops_hardening_test`, captured SMTP and `MAILPIT_URL`:

```powershell
pnpm --filter @clientops/api exec vitest run tests/csrf-boundaries.test.ts tests/security.test.ts tests/session-config.test.ts tests/production-cookie.test.ts
```

Negative controls include missing, forged, cross-session, body/query and
foreign-origin proof. Positive controls persist authorised writes and summary
publication/preferences; a generic validation error is not counted as protection.
Hosted CI also retains the real-browser HTTPS, logout, role and tenant tests.
Precise next decision: an owner-selected reviewer must independently accept or
reject **each** classification, list any missing check, and record conditions.
Approval to classify is not approval to dismiss an alert or deploy. No production
host is needed to review source correctness; host-dependent conditions are a
separate mandatory staging gate, not evidence already obtained.

## Reconciled Review: November 8

Main is now `cfec6e71a51975e224a2cee9ddda2238183b8b31`; PR #22 targets
main rather than the old maintenance branch. Both alerts #1 and #3 remain open
on that exact main revision. No middleware bypass was reproduced, no alert was
dismissed, and no query, production guard, permissions or timeout was weakened.
The final-head handoff distinguishes normal PR CI, analysis execution and the
code-scanning policy conclusion. Historical dispatch results below are not the
fresh integration result.

The CSRF suite now has **seven** tests: the existing 26-path rejection matrices,
unsafe-method/body/query rejection and authorised-write control, plus a real
publication/preferences control. The latter uses valid records and verifies
missing proof yields `403 CSRF_INVALID` **without** publishing the draft or
changing preferences; matching session proof then persists both actions.
Thus a forbidden response from record validation is not mistaken for CSRF protection.

Reproduction uses a new disposable database cluster and Mailpit:

```powershell
$env:TEST_PG_PORT='15440'
$env:TEST_SMTP_PORT='11032'
$env:TEST_MAIL_PORT='18032'
docker compose -p clientops-product-main-tests-20261108 -f docker-compose.hardening-test.yml up -d --wait
$env:TEST_DATABASE_URL='postgresql://clientops_test:disposable_test_password@localhost:15440/clientops_hardening_test'
$env:DISPOSABLE_DATABASE_NAME='clientops_hardening_test'
$env:SMTP_MODE='capture'
$env:SMTP_HOST='localhost'
$env:SMTP_PORT='11032'
$env:MAILPIT_URL='http://localhost:18032'
pnpm --filter @clientops/api exec vitest run tests/csrf-boundaries.test.ts tests/security.test.ts tests/validation-compatibility.test.ts
```

On this host the default subnet pool was exhausted; an ignored Compose override
assigned the new test cluster `10.240.65.0/24`. No prior network/database was removed.
The focused run passed 29 tests. Exact final-revision full/hosted results belong
to the handoff, not this intermediate run.

**Independent decision required:** a security reviewer must inspect the listed
request flow and all unsafe route registrations, reproduce negative and positive
controls, compare the installed library with CodeQL's recognizers, then explicitly
approve or reject the proposed false-positive classification for alert #1.
If rejected, identify an actual unguarded request or missing control for a focused
fix. Scanner success or test success alone is not approval. Alert #3 requires its
own production-cookie assessment. No disposition is made on the owner's behalf.

## Historical Assessment

## Actual Finding, Not Scanner Success

At `f2be50394906d355e51a81cf4cc186bf467c4185`, PR #22's
[code-scanning policy check failed](https://github.com/EdenCirakoglu/Client-Tracker/runs/122899382057):
one high-severity alert. The separate Actions and JavaScript analysis jobs
completed successfully; that was never sufficient to call the security result
clean. The October handoff's shorthand "CodeQL passed" meant execution, not the
policy conclusion, and must be read with this correction.

Alert [#1](https://github.com/EdenCirakoglu/Client-Tracker/security/code-scanning/1):
`js/missing-token-validation`, CWE-352, security severity 8.8, points to
`apps/api/src/middleware/session.ts:34-42`, the `express-session` construction.
It is the same existing alert recorded on main, not a new exploitable path
established by the product PR. Its PR instance aggregates cookie-dependent
mutation handlers, including summary publication and notification preferences.
Alert #3, `js/clear-text-cookie`, is separate and remains open; production uses
Secure/HttpOnly/SameSite=Lax \_\_Host cookies, while local HTTP uses a distinct
non-Secure cookie. Neither alert is dismissed by this review.

## Request and Token Flow

1. `app.ts` parses bounded JSON, sets CORS/Helmet and bounds auth traffic.
2. The `/api` middleware chain installs `sessionMiddleware`, no-store response
   headers, then `csrfProtection`, before mounting auth/business routers.
3. `/api/auth/csrf` generates a cryptographically random session-bound token and
   saves the PostgreSQL-backed session before returning it. CORS only permits
   configured origins. Health/docs routes registered earlier do not mutate
   authenticated business records.
4. Unsafe requests with a supplied foreign Origin are rejected. Regardless of
   whether Origin is supplied, `csrfSynchronisedProtection` checks the
   `X-CSRF-Token` header against the token in that session. Body/query values do
   not substitute for the header. Only GET/HEAD/OPTIONS are exempt.
5. Rejection calls the error handler and yields sanitized 403 `CSRF_INVALID`;
   business validation/authorization/mutation handlers do not run. Valid proof
   still requires the existing session, role, organisation and designated-reviewer
   checks. Login rotates the session and token; logout/recovery revoke access.

The query is a **problem query**, not a source-to-sink taint-path query. Its
[source](https://github.com/github/codeql/blob/main/javascript/ql/src/Security/CWE-352/MissingCsrfMiddleware.ql)
infers cookie middleware guarding unsafe handlers and looks for recognized CSRF
middleware or local session-token checks. Its package recognizers include csurf,
tiny-csrf, lusca and Express's legacy csrf member, but not csrf-sync. Our token
comparison is in that dependency behind the wrapper, not an inline application
comparison. Inspecting the installed `csrf-sync/lib/index.cjs` confirms token
storage in `req.session.csrfToken`, header extraction, exact comparison and
rejection. See the [maintained library documentation](https://github.com/Psifi-Solutions/csrf-sync)
and [query help](https://codeql.github.com/codeql-query-help/javascript/js-missing-token-validation/).
This supports a model-coverage explanation, not a request to replace the library
with a legacy implementation merely to obtain a green badge.

## Focused Evidence

`apps/api/tests/csrf-boundaries.test.ts` adds six tests. Four bounded matrices
exercise all 26 registered POST/PATCH mutation paths with missing, forged,
cross-session and foreign-origin proof. Another covers PUT/DELETE and refuses
query/body proof. A positive control persists a client with matching proof and
confirms a client role still cannot create organisations. Empty bodies and
unknown IDs in negative cases intentionally distinguish the global CSRF guard
from downstream validation/lookup failures: each must return `CSRF_INVALID`,
not just any 403. Existing rotation, logout replay, reset, HTTPS, tenancy and
concurrent-decision tests remain intact. No production code, query, suppression,
timeout, rate limit or workflow permission changed.

Run from `clientops-tracker` with explicit disposable test database and Mailpit
configuration (never a development/customer database):

```powershell
pnpm install --frozen-lockfile
pnpm --filter @clientops/api exec vitest run tests/csrf-boundaries.test.ts tests/security.test.ts
pnpm test
```

The final PR handoff records the actual tested revision, CI and policy-check
conclusions. A successful test run alone is not disposition approval.

### Independent Head Verification

The newer maintenance base conflicts with this product branch in validation
tests, dependency/roadmap evidence and local fixture naming. GitHub therefore
withholds normal `pull_request` CI. The existing CI job now also accepts a manual
`workflow_dispatch`, checking out `github.sha` and retaining every assertion,
audit, privacy, browser and operational step. This verifies the product head,
**not integration with maintenance**. It does not run privileged PR-target code.
Permissions remain contents-read; Docker publication still requires successful
main **push** CI and does not follow this branch dispatch. Reconciliation and
fresh PR CI remain required after separately approved #20 and #31 merges.

```sh
gh workflow run ci.yml --repo EdenCirakoglu/Client-Tracker --ref feature/agency-onboarding-notifications
gh run list --repo EdenCirakoglu/Client-Tracker --workflow ci.yml --branch feature/agency-onboarding-notifications
```

## Proposed Disposition, Pending Owner Review

Evidence supports **false positive due to unmodeled middleware**, with no bypass
reproduced in the reviewed routes. Owner/security reviewer: inspect this flow,
the query/library source and regressions, then explicitly approve or reject that
classification. Do not dismiss it automatically or weaken scanning. An upstream
model improvement is a separate option; no synthetic inline check or suppression
is added here. Until reviewed, PR #22 retains an unresolved security-review gate
even when its CI and analysis execution succeed. Reopen this assessment whenever
route registration, token extraction, session persistence or allowed origins change.

## Historical Invitation Failure

The October 28 failure at `5068312` remains unexplained: its catch block discarded
the error/status, and no original private request data should be reconstructed
or guessed. Later maintenance diagnostics distinguish invitation acceptance,
new-member login, numeric status, error type and CSRF fetch failures without
logging bodies, tokens or headers. Subsequent strict October runs passed; fresh
November CI repeats the same outage/restart/concurrent-worker scenario. Neither
passing repetitions nor this CSRF review proves the historical cause. No blanket
retry, skipped assertion or larger timeout is an acceptable resolution.
