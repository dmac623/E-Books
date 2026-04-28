# Property Bill / Invoice Intake + QuickBooks Bill Creation (MVP)

Secure web app to ingest invoice emails from Gmail, extract fields, match property/vendor, review manually, and create QuickBooks bills only after approval.

## Architecture

- **Frontend**: Next.js App Router pages for Dashboard, Settings, Review buckets, and Audit Log.
- **Backend**: Next.js route handlers (`/api/*`) for settings, scan scheduling, invoice review actions, audit API.
- **Database**: PostgreSQL + Prisma models for users/roles, settings, OAuth connections, email/source docs, extracted invoices, approvals, sync records, and audit log.
- **Jobs**: BullMQ queues:
  - `invoice-intake` scan + extraction + matching
  - `quickbooks-sync` create approved bill
- **Storage**: object storage path field included (`storagePath`), local mock path for MVP, MinIO service in docker-compose.
- **Adapters**:
  - Mock Gmail + Mock QuickBooks enabled by default
  - Real adapters are scaffolded behind feature flags (`FEATURE_REAL_GMAIL`, `FEATURE_REAL_QUICKBOOKS`)

## Security controls in MVP

- Secrets encryption helper for settings/OAuth token storage.
- Redacted structured logs with Pino.
- API rate limiting utility.
- No API returns encrypted secret values.
- QuickBooks bill sync requires explicit approval endpoint (`/api/invoices/:id/approve`).
- No payment API/workflow implemented.

## Data flow

1. Trigger scan via `POST /api/gmail/scan`.
2. Worker reads emails from adapter.
3. Email metadata + attachment document records persisted.
4. Extractor parses invoice fields + confidence.
5. Matcher suggests supplier/property and marks `NEEDS_MAPPING` if low confidence.
6. Reviewers edit/approve/reject invoices from queue.
7. Approval writes approval record and enqueues QuickBooks sync job.
8. Sync worker builds idempotent payload and creates bill in QuickBooks adapter.
9. Audit records exist for edit operations and can be extended for all actions.

## Local setup

1. Copy envs:
   ```bash
   cp .env.example .env
   ```
2. Start infra:
   ```bash
   docker compose up -d
   ```
3. Install deps:
   ```bash
   npm install
   ```
4. Prisma:
   ```bash
   npx prisma generate
   npx prisma migrate dev
   npm run prisma:seed
   ```
5. Run app + worker in separate terminals:
   ```bash
   npm run dev
   npm run worker
   ```

## Required settings to configure in UI (planned)

- Gmail OAuth client + scope + scan labels/sender rules/date windows/frequency.
- QuickBooks OAuth realm + token scopes + mapping dimension mode.
- OpenAI API key + model for extraction.
- Confidence thresholds, two-person approval threshold, duplicate override policy.

## API surface (MVP)

- `POST /api/settings` write encrypted or plain config values.
- `POST /api/gmail/scan` queue scan job.
- `GET /api/invoices` list invoices.
- `PATCH /api/invoices/:id` edit extracted invoice.
- `POST /api/invoices/:id/approve` mark approved + queue QuickBooks bill creation.
- `POST /api/invoices/:id/reject` reject invoice.
- `POST /api/quickbooks/sync` manual sync enqueue.
- `GET /api/audit` fetch audit logs.

## Testing

- Unit tests:
  - Matching score logic
  - Duplicate detection
  - QuickBooks payload generation
- Integration test stubs:
  - Gmail adapter
  - QuickBooks adapter

## Important constraints enforced

- AI suggestion only for mappings.
- No auto-approval.
- No auto-pay.
- Bill creation only after explicit approval.

## Future work

- Full OAuth flows + token refresh workers.
- True attachment storage + malware/file type checks.
- OCR + LLM extraction with confidence calibration.
- Full RBAC middleware and session auth.
- Two-approver threshold enforcement.
- Duplicate override workflow + complete audit trail coverage.
