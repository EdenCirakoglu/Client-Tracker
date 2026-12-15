# ClientOps Installation and Acceptance Guide

Start with the [fictional walkthrough](https://proud-credit-1b94.eden-cirakoglu.workers.dev/).
It is a simulation, not a hosted account. For the real portal, use the
[verified image pair](RELEASE_INTEGRATION.md#published-image-receipt) and the
[customer-owned private installation procedure](PRIVATE_STAGING.md#one-operator-checklist).
Local tests cannot establish acceptance on your host.

For teams evaluating self-hosting or assisted installation. The public code remains MIT
licensed; optional paid installation is a service, not exclusive access to the repository.
You pay your providers. [Ask about installation](https://www.clientopsjournal.com/#enquiry)
or read the [optional service terms](SERVICES.md). No credentials, payment details or
client records in enquiries or GitHub issues.

## Agree Before Installation

- Name an organisation owner, administrator, delivery owner and recovery operator.
- Define which client contacts may review outcomes and approve scope. These are explicit
  per-revision assignments, not permission for every client contact to approve everything.
- Record the work included: host configuration, domain, branding, account onboarding and
  agreed acceptance tests. Scope migrations/integrations and ongoing support separately.
- Choose private staging first. Public demo credentials are for disposable local data only.
- Confirm expected usage, maintenance responsibility, support window, recovery-time and
  data-loss targets. The repository does not supply a hosting/support SLA.

## Operator Inputs (Private)

Domain/DNS control, host access, independent production secrets, trusted TLS, authenticated
SMTP and a verified sender, encrypted off-host backup storage, key escrow, operator alert
destination, external monitoring and security-log retention policy. Store these outside Git.

The application does not create paid resources, establish a payment provider, issue trusted
certificates or configure real mail delivery automatically.

## Installation and Upgrade Path

1. Select a reviewed source revision and its **verified published** API/web image digests.
   A feature checkpoint or passing source-built fixture is not a published image. Do not assume a
   `latest` tag contains it or reuse earlier release evidence for a later revision.
2. Follow [OPERATOR_CONTROLS.md](OPERATOR_CONTROLS.md) for the executable prepare/apply
   sequence. Its `install`, `convert` and `update` modes have different prerequisites.
   Provision privileged database roles explicitly; runtime credentials are not migrator credentials.
3. For updates, quiesce writers, take and verify the encrypted backup, migrate, reconcile
   runtime grants, start and test readiness. Never seed an existing installation.
4. Bootstrap the first administrator only on a new installation, then invite named users.
   Review mail delivery status and confirm actual receipt with authorised test recipients.
5. Run the acceptance checks below and retain revision-specific evidence. Rehearse recovery
   with pinned compatible images; no arbitrary schema downgrade or automatic rollback.

For a new pilot, follow the numbered staging commands, not the development seed or
the production workflow. You need a dedicated Linux host, Git, Node 24, Docker with
Compose v2, OpenSSL, a trusted certificate, SMTP and private backup/alert configuration.
The runner builds the **operator utility only**. Keep the clean release checkout
and deployment state for recovery. For updates, drain every older worker before
migration 0007. Never run an older mail worker against workflow notices.
See [deployment](DEPLOYMENT.md) and the [security model](SECURITY.md).

## Customer Handoff Checklist

Record date, environment, release, evidence location, result and reviewer for each
item. Leave untested items open. Use fictional records until the agency accepts.

- Trusted HTTPS, renewal/reload, readiness and failure alerts accepted against real services.
- Invitations and recovery arrive; logout/reset revoke sessions; no demo shortcuts in production.
- Two separate client organisations cannot read each other's tickets, comments, plans or summaries.
- A real request progresses through criteria agreement, release delivery and client acceptance.
- A scope revision requires its named approver; edits require fresh approval.
- Staff preview a summary and publish it to the correct portal. Check an explicitly
  selected recipient gets the notification and returns to the record after sign-in.
  SMTP acceptance is not inbox receipt.
- Keyboard and screen-reader acceptance completed by named reviewers; mobile controls usable.
- Scheduled backup restored on a separate recovery host, with measured timing and a named recovery owner.
- Operator receives a deliberate failure alert and external monitoring detects a missing host/heartbeat.
- Deliver an inventory: source SHA, API/web digests, operator image revision, migration journal,
  private configuration locations, backup/restore evidence and support responsibilities. Exclude secrets.

**Human exercise (pending):** Using only the keyboard and a screen reader, ask a
new reviewer to open the invitation, find the assigned request from Start here,
compare two revisions, submit feedback and identify who acts next. In a second
case, accept a delivered revision. Check labels, focus order, errors, announcements
and mobile reflow. Record software versions, assistance and obstacles. Reopen the
accepted record after logout, restart and a separate restore. Compare the same
reference, revision, reviewer, release, feedback and decision time. Do not record
private access links. Agree maximum data loss and recovery time **before** testing.

**Sign-off:** Record exceptions, owner, due date and support end date. The named
operator must demonstrate recovery using independently held keys, take custody of
the runbook and revoke temporary installer access. Record operator and agency
approval separately from a client's ticket decision.

Local fixture results demonstrate engineering checks, not acceptance of a real SMTP provider,
off-host bucket, public certificate, commercial support agreement or production deployment.
