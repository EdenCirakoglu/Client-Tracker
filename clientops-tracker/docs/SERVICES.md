# ClientOps Tracker Services

Open-source support and delivery operations for small software teams, with a scoped assisted-installation service for teams that need help getting started.

**Enquiries only:** [Request an installation quote](mailto:support@clientopsjournal.com?subject=ClientOps%20Tracker%20installation%20quote).
Send your agency name, workflow, existing hosting and timing; no passwords or customer data.
The [fictional walkthrough](https://proud-credit-1b94.eden-cirakoglu.workers.dev/) needs no login.
There is no live checkout or managed portal subscription.

Review materials: [first-customer interview, five-minute demo, usability task and
pricing worksheet](FIRST_CUSTOMER_PILOT.md). The initial fee is conditional on seller tax treatment and a measured installation; no live checkout is available.

## One-Agency Installation Package

**Draft quote: GBP 750, subject to scope, installation feasibility, terms and applicable tax.** Intended buyer: one small software
agency that wants a private request-to-agreement-to-delivery record for its first
client project. The customer retains its own hosting, domain and provider accounts.
ClientOps remains free MIT software; the fee purchases the agreed work below.

| Included deliverable              | Completion evidence                                                                                                               |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| One supported private environment | Approved digest-pinned API/web release, restricted runtime DB role, production-mode sessions and no demo shortcuts                |
| Agreed environment configuration  | Trusted HTTPS/renewal, independent secrets, approved SMTP sender and actual test receipt                                          |
| One agency/project onboarding     | Administrator, developer and named client reviewer complete one request, revised agreement and delivery decision                  |
| Restore and operations check      | Encrypted off-host backup restored separately with decision intact; actual operator alert and compatible recovery procedure       |
| Handover                          | Version/digests, private credential transfer, operator/user guides, update/backup responsibilities and signed acceptance record   |
| Limited follow-up support         | Two onboarding hours within 14 days; initial response within two UK working days. No 24/7 coverage or guaranteed resolution time. |

Prerequisites: a reviewed release, agreed written scope, provider eligibility,
approved budget and operator access through a private channel. Client data import,
custom development, extra environments/projects, integrations, rebranding beyond
the agreed logo, emergency/out-of-hours support and continuing maintenance are
excluded unless separately quoted. Hosting, domain, SMTP, backup storage and
monitoring bills are separate; see [current planning costs](PRIVATE_STAGING.md#provider-cost-check-16-november-2026).

Acceptance requires a working sign-in, request/agreement/delivery/decision journey,
tenant denial, restart/restore persistence, approved inbox receipt and operator
handover. Publishing a release or resolving a ticket is **not** client acceptance.
Until handover, Eden owns the agreed installation tasks; afterwards the named
customer operator owns hosting, backups, monitoring and upgrades unless a separate
maintenance agreement states otherwise. Record unresolved limitations explicitly.

Agree scope and a slot before requesting the GBP 375 deposit. Request the remaining GBP 375 after signed installation acceptance, not ticket resolution. Recheck the [cost worksheet](product-hunt/QUOTE_WORKSHEET.md) before opening orders.
Booking, payment and customer installation remain unavailable while these gates
are open. The existing public fictional walkthrough is an illustration, not a
writable demo, customer installation or evidence of commercial demand.

## Book a Demo

**Static page review:** run `node installation-site/build.mjs` from the workspace package and open
`installation-site/dist/index.html` in a browser. Both images are archived fictional captures
also present in [released main](https://github.com/EdenCirakoglu/Client-Tracker/tree/5a5bda189f362820a03cd4db6c4d7479b07f048c/clientops-tracker/docs):
the original 1440px Meridian review from #37 and the earlier branded changes-requested panel from #34.
Neither is a screenshot of a customer installation or the unmerged #43 dashboard.

After separate publication approval, use a **separate free static Pages project** and
[Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) of only the five files in `dist`.
Associate `www.clientopsjournal.com` in Pages _before_ adding its
[custom subdomain CNAME](https://developers.cloudflare.com/pages/configuration/custom-domains/) at the current DNS provider;
inspect any existing www record before replacing it. Preserve authoritative nameservers, MX and sender records.
Do not bind the domain to either existing Worker or modify Access. Verify trusted HTTPS, both images,
enquiry link, unchanged walkthrough and anonymous denial at the private preview before announcing the URL.
The landing page is not yet published there; the domain alone is not evidence of a working site.

The planned walkthrough covers client requests, staff work queues, scoped project access, release-linked delivery, acceptance and progress summaries using fictional data. Discuss the team's workflow and installation requirements before agreeing a service.

There is no booking calendar. Use the enquiry address above to discuss a private walkthrough; a request is not a booking. The [local demo guide](../README.md#local-development) is available for self-evaluation.

## Buy Installation

The initial paid offer is **assisted installation**, not a licence to access the public code.

Proposed deliverables, subject to a written scope:

- One private deployment in the customer's agreed hosting environment.
- Application, domain/HTTPS, email and non-demo account configuration within the agreed scope.
- Agreed branding and onboarding for the team's administrators and client contacts.
- A handover covering access ownership, backups, updates and recovery responsibilities.
- Acceptance checks for login, organisation boundaries and the agreed ticket/delivery workflows.

Hosting/provider charges, ongoing managed support beyond the included allowance, historical migration, integrations and new workflows are separate. The initial response expectation is not an uptime or resolution guarantee.

**Checkout is not open yet.** After verifying seller/tax details and rehearsing the service, agree the scope and an available slot privately. Send that customer a Stripe-hosted deposit request, never a public unrestricted deposit button. Confirm paid status in Stripe before fulfilment; a redirect or email screenshot is not proof. Request the balance only after installation acceptance.

## Other Options

- **Managed instance:** hosting, updates, backups, monitoring and defined support, offered only after real operational acceptance.
- **Custom implementation:** selectively scoped migrations, workflow changes and integrations.
- **Sponsor development:** optional support for open-source maintenance, separate from purchasing installation. No sponsorship destination is configured.

## Software Licence

### Cancellation and privacy: private terms review

Proposed for review only, not binding terms: no payment before both parties agree scope and a slot. Before work starts, offer a reschedule or return the deposit. If the installer cannot fulfil the agreed scope, offer a new slot or refund unperformed work. For cancellation after work starts, document completed work, its agreed value, outstanding issues and any refund in writing; do not automatically retain the deposit. Do not collect the balance until the agreed acceptance record exists. Explain how to raise a problem and which verified address to use before taking payment.

Before publishing terms, record the seller's actual legal identity, country, applicable tax treatment, customer type and any mandatory cancellation/withdrawal rights. Confirm the accounting and service-record retention period and an actual privacy contact. Limit enquiry and order records to contact, agreed scope, slot, provider payment reference, amount, acceptance and handover. Stripe handles card details; never collect card numbers, hosting credentials or client ticket data in the enquiry or payment form. These proposals neither establish jurisdiction nor override statutory rights.

The [MIT licence](../LICENSE) remains unchanged. A purchase is not required to use, modify, redistribute or self-host the public code under its terms. Service payment is for the agreed work, not exclusive repository access. Preserve the required notices and applicable third-party licences.

Maintainer setup: [commercial offers and sales activation](MONETISATION.md), including the [chosen repository-owned URLs](MONETISATION.md#repository-owned-information-urls). Those pages provide information only; a live booking service and provider-issued checkout still need configuration.
