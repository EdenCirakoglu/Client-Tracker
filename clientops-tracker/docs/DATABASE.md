# Database

Migration `0006_hesitant_nitro.sql` adds optional UTC target dates and internal owner
identity/name snapshots to delivery revisions, preserving old rows without inventing
historical commitments. See [delivery planning](DELIVERY_PLANNING.md) for semantics.

## Product Workflow Migrations

Additive migrations `0003` through `0005` retain existing records and add immutable
original-request fields, `delivery_revisions`, append-only `delivery_events`,
`scope_proposals` and `progress_summaries`. Delivery and scope revisions belong to a
ticket; designated reviewers belong to its client organisation. Summaries belong
to a client and store a reviewed snapshot, not a live aggregation.

Ticket-row locks serialize revision creation and decisions. Unique ticket/revision
and revision/action constraints prevent duplicate versions and delivery events.
Client decisions do not change ticket resolution or release publication.

Run `pnpm db:migrate` before starting the updated application; do not reseed an
existing database. Restricted deployments must also apply the updated runtime
grant allowlist with migration privileges, following [OPERATOR_CONTROLS.md](OPERATOR_CONTROLS.md).
See [workflow design](PRODUCT_WORKFLOWS.md) and [local verification](PRODUCT_WORKFLOWS_VERIFICATION.md).

## Session and Account Migration

The additive `0001_tense_scarlet_witch.sql` migration retains all original business
tables and IDs. Users gain `account_status` (ACTIVE/INVITED/DISABLED), `auth_version`
and `is_demo`. Known legacy demo identities are marked, not deleted or overwritten.
`web_sessions` matches connect-pg-simple's JSON/expiry contract. `auth_sessions`
stores SHA-256 SID grants with idle/absolute expiry and revocation. `account_tokens`
stores only hashes of expiring single-use invitation/reset links. `bootstrap_state`
is a durable singleton protected by an advisory transaction lock. `auth_rate_limits`
stores shared rate-limiter-flexible buckets. Session grants and account tokens
reference users with cascade deletion; normal account disablement does not delete
users, so ticket/comment history remains intact.

The [hardening runbook](SESSION_HARDENING.md) verifies upgrading a populated
disposable database without reseeding. Its before/after hashes cover every original
business column; new user auth fields are intentionally excluded from that comparison.

ClientOps Tracker uses PostgreSQL with Drizzle ORM. The database is the source of truth for operational state and history.

## Entity Relationship Diagram

```mermaid
erDiagram
    CLIENTS ||--o{ USERS : has
    CLIENTS ||--o{ PROJECTS : owns
    PROJECTS ||--o{ TICKETS : contains
    PROJECTS ||--o{ RELEASES : ships
    USERS ||--o{ TICKETS : creates
    USERS ||--o{ TICKETS : assigned_to
    USERS ||--o{ TICKET_COMMENTS : authors
    USERS ||--o{ TICKET_EVENTS : acts
    TICKETS ||--o{ TICKET_COMMENTS : has
    TICKETS ||--o{ TICKET_EVENTS : records
    TICKETS ||--o{ TRIAGE_SUGGESTIONS : receives

    CLIENTS {
        uuid id PK
        varchar name
        varchar contact_email
        varchar phone
        timestamp created_at
        timestamp updated_at
    }
    USERS {
        uuid id PK
        varchar name
        varchar email UK
        varchar password_hash
        enum role
        uuid client_id FK
        timestamp created_at
        timestamp updated_at
    }
    PROJECTS {
        uuid id PK
        uuid client_id FK
        varchar name
        enum status
        timestamp created_at
        timestamp updated_at
    }
    TICKETS {
        uuid id PK
        uuid project_id FK
        uuid created_by_id FK
        uuid assigned_to_id FK
        varchar title
        enum category
        enum priority
        enum status
        timestamp resolved_at
    }
    TICKET_COMMENTS {
        uuid id PK
        uuid ticket_id FK
        uuid author_id FK
        boolean is_internal
        timestamp created_at
    }
    TICKET_EVENTS {
        uuid id PK
        uuid ticket_id FK
        uuid actor_id FK
        varchar event_type
        varchar from_value
        varchar to_value
        timestamp created_at
    }
    RELEASES {
        uuid id PK
        uuid project_id FK
        varchar version
        varchar title
        date release_date
    }
    TRIAGE_SUGGESTIONS {
        uuid id PK
        uuid ticket_id FK
        enum suggested_category
        enum suggested_priority
        integer confidence_score
        boolean accepted
        timestamp created_at
    }
```

## Tables and Relationships

- `clients` is the tenant-like ownership record for external organisations.
- `users` contains internal users and client users. `client_id` is nullable for internal staff.
- `projects` belong to clients and provide the scope for tickets and releases.
- `tickets` belong to projects and track creator, optional assignee, workflow status, category, priority, and resolution time.
- `ticket_comments` stores public and internal conversation entries.
- `ticket_events` is an append-only style history of ticket workflow changes and triage application.
- `releases` records versioned project delivery milestones.
- `triage_suggestions` stores advisory classification results separately from the ticket's final decision.

Foreign keys use restrictive or cascading behavior appropriate to ownership and history. Email is unique, project versions are unique within a project, and triage confidence is constrained to `0..100`.

## Why Drizzle ORM

Drizzle keeps schema definitions close to TypeScript types, provides composable SQL-like queries, and makes relationships and constraints visible in source control. Drizzle Kit generates reviewed SQL migrations. The Drizzle runtime migrator applies the same journal from source, CI or the API container without requiring development dependencies in production.

## Database Commands

```bash
pnpm db:generate
pnpm db:migrate
```

Studio is not part of the supported database workflow. Generate from reviewed local TypeScript schema only; applying committed SQL migrations does not require Kit.

## Disposable Data Only

Tests require `TEST_DATABASE_URL` and `DISPOSABLE_DATABASE_NAME` matching a dedicated
`clientops_*test` database. Missing or unsafe configuration fails before fixtures
run. `pnpm db:test:up` starts `docker-compose.hardening-test.yml`: a separate
PostgreSQL cluster with tmpfs storage on loopback port **55434**, plus local
Mailpit on SMTP **11025** and HTTP **18025**. Use `apps/api/.env.test.example`
as the configuration reference. The older `docker-compose.test.yml` on 55433
does not start the account-email fixture and is not the full-suite setup.
There is no development `.env` fallback.

The fictional demo contains two organisations, four demo users (one client for each
organisation), three projects, eight tickets, comments, events, two releases and
three pending suggestions. Creator ownership and resolution timestamps are coherent.
Names/content are repeatable; UUIDs regenerate and dates are relative to the seed day.

Seed resets require `NODE_ENV` other than production, `SEED_RESET=true`, and an exact
`DISPOSABLE_DATABASE_NAME` designation matching a `clientops_*demo` or `clientops_*test`
database. The original `clientops_tracker` database is not reset. See the explicit
commands in [the README](../README.md) and [deployment guide](DEPLOYMENT.md).

`pnpm --filter @clientops/api db:fingerprint` performs a read-only, repeatable-read
snapshot and prints only per-table row counts and a SHA-256 content fingerprint.
It can demonstrate that running tests leaves demo data unchanged without exposing rows.

## Mutation Authorization and Timestamps

Ticket creation, updates, comments, triage, delivery and scope writes revalidate
the acting user's active status, role and organisation inside their transaction.
A shared user-row lock prevents concurrent permission changes while the write
is being authorized. Existing-ticket mutations then lock the ticket for update
and its project for share; creation locks the project before insertion. Project
ownership and assignee eligibility are checked under row locks. Changes committed
before these locks are acquired are rechecked; changes waiting on these locks
take effect after the authorized transaction commits. Rejected writes leave
ticket, comment, suggestion and event records unchanged.

The shared Drizzle timestamp definition supplies `updatedAt` for ORM updates
to users, clients, projects, tickets, comments and releases when a caller omits it.
Explicit historical values remain supported for imports/fixtures. This is an
[ORM runtime hook](https://orm.drizzle.team/docs/latest-releases/drizzle-orm-v0305),
not a PostgreSQL trigger or schema migration: operator-written raw SQL must still
set `updated_at` explicitly. No history is backfilled, and an internal comment
does not touch its parent ticket's timestamp or create client-visible activity.
