# Private Quote Worksheet Template

## Customer-hosted costing: 30 November 2026

GBP 750 is a starting quote, not a market-tested price. No personally funded host or bucket is required for discovery. The buyer approves and pays the providers directly. Only the local 28-second install and 77.73-second test timings below were measured; neither is billable installation effort. Measure active setup, recovery, handover and actual support on an agreed pilot, then revisit the fee before taking payment.

Initial total GBP 750 subject to verified tax treatment. Collect two GBP 375 payments, not a subscription. At GBP 30/hour, the planning range of 15-21 hours (including two support hours) costs GBP 450-630. As an illustration only, for a UK Stripe account with two standard domestic UK cards at [1.5% + 20p](https://stripe.com/gb/pricing), allow about GBP 11.66 total fees after per-charge rounding. That leaves about GBP 108-288 before tax and other direct costs. Do not infer a UK seller, a VAT exemption, or a particular card mix. If GBP 750 includes sales tax, subtract that liability before judging the margin. Customer infrastructure is separate; allocate the operator's staging and acquisition costs separately. Break-even total hours = (750 minus applicable tax, actual fees and allocated costs) / 30. Record actual hands-on work, elapsed time, restore time and two support hours once. If uneconomic, change scope or fee before accepting payment.

## Historical November 16 Measurement Status

**Full installation rehearsal: not performed. Fixed fee: not approved.** The
required accounts, host and real-recipient authorization have not been supplied.
This run measured local diagnostics only: frozen installation in the preparation
worktree took 28 seconds; the four focused security test files took 77.73 seconds.
Neither measures hands-on installation, DNS waiting, SMTP receipt, an off-host
restore, handover or support. Do not replace the planning range with these figures.

For the approved rehearsal, keep this log in a private copy:

| Phase                            | UTC start/end | Active minutes | Unattended minutes | Rework minutes (part of active) | Evidence / unresolved work           |
| -------------------------------- | ------------- | -------------- | ------------------ | ------------------------------- | ------------------------------------ |
| Scope, host, DNS and access      | Pending       | Pending        | Pending            | Pending                         | Provider/account approval            |
| Installation, TLS and secrets    | Pending       | Pending        | Pending            | Pending                         | Approved revision + image digests    |
| Email, backup/restore, alerts    | Pending       | Pending        | Pending            | Pending                         | Actual receipts/restore timings      |
| Accounts and workflow onboarding | Pending       | Pending        | Pending            | Pending                         | Persistent separate client decisions |
| Handover and revocation          | Pending       | Pending        | Pending            | Pending                         | Signed responsibilities              |
| Follow-up support                | Pending       | Pending        | Pending            | Pending                         | Actual time within agreed allowance  |

Start a stopwatch when actively working; pause for unattended waits. Record
overlapping waits once in wall-clock elapsed, not as labour. Rework belongs in
active time and is labelled, not charged twice. RTO separately measures detection
to accepted recovery; RPO measures newest recoverable record. End only after the
complete scope is accepted. List exclusions rather than describing a partial run
as a complete rehearsal.

Pricing remains a calculation for approval, not a public price. Example sensitivity
only: 15-21 hours at an **assumed**, unapproved USD 50/hour with 20% contingency
would be USD 900-1,260 before tax/fees/provider costs. This is neither measured
effort nor a recommendation to charge that amount. Replace hours, rate, margin,
support and tax assumptions after the full rehearsal and owner review.

Owner-review material, not a public offer or approved price. Fill a private copy,
never commit prospect identity, provider credentials, payment details or private
quotes. Scope: one agency, one agreed environment and initial project.

| Deliverable                                 | Planning hours | Measured rehearsal hours   | Acceptance                                                           |
| ------------------------------------------- | -------------- | -------------------------- | -------------------------------------------------------------------- |
| Discovery, scope and preflight              | 2-3            | Pending                    | Supported host, access and responsibilities agreed                   |
| Installation and environment setup          | 3-5            | Pending                    | Pinned images, TLS, independent secrets and restricted roles         |
| SMTP, backups, monitoring and restore check | 4-6            | Pending                    | Approved receipt, restored backup and actual alert acceptance        |
| Accounts, project and onboarding            | 2-3            | Pending                    | Named contacts complete request-to-feedback workflow                 |
| Documentation and handover                  | 2              | Pending                    | Recovery owner, runbook and ownership signed off                     |
| Limited support allowance                   | 2              | Pending                    | Proposed allowance; hours, window, timezone and expiry need approval |
| Total                                       | **15-21**      | Pending complete rehearsal | No unbounded support commitment                                      |

Record each rehearsal's start/end, active effort, unattended elapsed time, scope,
environment and blockers. Replace each planning range only with comparable
measured work. A local cached build is **not** a measured customer installation;
do not replace 15-21 hours with CI or fixture runtime. Keep local preparation
timing as a separate diagnostic until real-service rehearsal is authorised.

Private inputs: internal hourly cost C, measured/approved hours H, one-off
provider costs P, contingency R, target gross margin M and taxes/fees T.
Working hypothesis before tax: `(H*C + P)*(1+R)/(1-M)`, with `0 <= M < 1`.
Support allowance is already in H; do not charge it twice. Any example price is
a hypothesis until Eden approves scope, price, terms and capacity.

Customer pays hosting/domain/SMTP/storage separately unless explicitly itemised.
Custom work, data migration, branding beyond the agreed mark, integrations,
ongoing maintenance, emergency response and out-of-hours support are excluded.
Software remains free MIT, with notices retained and no charge for repository access.

Owner must approve payment milestones, cancellation/refund terms, limited support
hours/timezone, response (not guaranteed resolution), handover and ongoing
operator ownership. No customer, checkout, purchase or paid installation exists
as a result of preparing this worksheet.
