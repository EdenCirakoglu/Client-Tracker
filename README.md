# ClientOps Tracker

<img src="clientops-tracker/apps/web/public/brand/journal-v3.png" width="48" height="48" alt="">

[Try the public fictional walkthrough](https://proud-credit-1b94.eden-cirakoglu.workers.dev/) |
[Product Hunt draft pack](clientops-tracker/docs/product-hunt/README.md).
The walkthrough is a read-only fictional example, not a hosted customer portal.

[![CI](https://github.com/EdenCirakoglu/Client-Tracker/actions/workflows/ci.yml/badge.svg)](https://github.com/EdenCirakoglu/Client-Tracker/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Open-source support and delivery operations platform for small software teams.

**Current launch work:** [first-customer checklist](clientops-tracker/docs/ROADMAP.md)
and [baseline/maintenance evidence](clientops-tracker/docs/LAUNCH_BASELINE.md).
Free MIT software; optional [assisted installation](clientops-tracker/docs/SERVICES.md)
starts with a draft GBP 750 quote for customer-owned hosting. Confirm scope,
feasibility, terms and tax before payment. There is no checkout on this site.

The released portal includes **Start here**, with
client-scoped administrator setup and role-specific help. See the
[user guide](clientops-tracker/docs/FIRST_CUSTOMER_GUIDE.md) and
[private staging checklist](clientops-tracker/docs/PRIVATE_STAGING.md).
See the [current release and verified image digests](https://github.com/EdenCirakoglu/Client-Tracker/pull/44#issuecomment-7410788726).

Manage client projects, support tickets, comments, releases, and advisory rule-based triage through a role-aware Next.js dashboard and an Express REST API backed by PostgreSQL and Drizzle.

Connect requests to agreed outcomes, named delivery owners, target dates, release-linked
delivery and explicit client acceptance. Scope approvals refer to a specific revision;
staff preview progress summaries before publishing them to the client portal.

The delivery journal preserves notification
destinations through sign-in. See the [revision-specific review and matched captures](clientops-tracker/docs/DELIVERY_JOURNAL.md).
The verified images include Meridian throughout the portal. The [public quote page](https://www.clientopsjournal.com/) and fictional walkthrough do not provide access to a hosted portal.

## Open Source and Paid Services

The code remains [MIT-licensed](LICENSE): commercial use, modification and redistribution are permitted with the required notices. You do not need to buy a service to use or self-host the public code.

Start with **assisted installation**: a scoped private deployment, configuration, branding and onboarding. Payment is for delivery expertise and an agreed service, not exclusive repository access.

[Request an installation quote](mailto:support@clientopsjournal.com?subject=ClientOps%20Tracker%20installation%20quote) | [Installation scope and support](clientops-tracker/docs/SERVICES.md#one-agency-installation-package)

An enquiry is not a booking or a payment. Hosting and provider accounts belong to the customer; the MIT-licensed software remains available without buying installation.

![ClientOps Tracker administrator dashboard using fictional demo data](clientops-tracker/docs/assets/screenshots/ui/after/ui-admin-dashboard.png)

- [Project guide and local setup](clientops-tracker/README.md)
- [Engineering summary](clientops-tracker/PROJECT_SUMMARY.md)
- [Architecture](clientops-tracker/docs/ARCHITECTURE.md)
- [API reference](clientops-tracker/docs/API.md)
- [Agency delivery workflows](clientops-tracker/docs/PRODUCT_WORKFLOWS.md) and [delivery planning](clientops-tracker/docs/DELIVERY_PLANNING.md)
- [Feature release verification and preview](clientops-tracker/docs/FEATURE_RELEASE_VERIFICATION.md)
- [Buyer-facing installation and acceptance guide](clientops-tracker/docs/INSTALLATION_GUIDE.md)
- [Secure sessions and account setup](clientops-tracker/docs/SESSION_HARDENING.md)
- [Role-based operations UI and verification](clientops-tracker/docs/UI_REFINEMENT.md)
- [Deployment guide](clientops-tracker/docs/DEPLOYMENT.md)
- [Release verification evidence](clientops-tracker/docs/RELEASE_READINESS.md)
- [Usability and operator-control review evidence](clientops-tracker/docs/FOLLOWUP_READINESS.md)
- [PR #5 release-candidate and staging handoff](clientops-tracker/docs/RELEASE_CANDIDATE.md)
- [Screenshots](clientops-tracker/docs/SCREENSHOTS.md)
- [Contributing](clientops-tracker/CONTRIBUTING.md) and [security policy](clientops-tracker/SECURITY.md)

## Repository Layout

```text
.github/workflows/       # GitHub-discoverable CI, image publication and manual deployment
clientops-tracker/       # pnpm workspace; run application commands here
  apps/web/             # Next.js App Router / TypeScript
  apps/api/             # Express / Drizzle / PostgreSQL / Vitest
  docs/                 # Architecture, operations and verification evidence
```

```powershell
git clone https://github.com/EdenCirakoglu/Client-Tracker.git
cd Client-Tracker/clientops-tracker
pnpm install --frozen-lockfile
```

Continue with the [local setup](clientops-tracker/README.md). Public hosting is a separate step: this repository does not claim a live deployment or a passing hosted workflow without an actual run.
