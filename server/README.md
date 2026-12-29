# Plain Studio Inquiry API (minimal skeleton)

Separate backend for contact inquiries. Keeps secrets out of the Vite static build.

## Setup

```bash
cd server
bun install
cp .env.example .env
```

Set `DATABASE_URL` (Neon/PostgreSQL), then run the SQL migration:

- `server/sql/001_create_contact_inquiries.sql`

## Run

```bash
bun run dev
```

## Endpoints

- `POST /api/inquiries` — validates payload, stores inquiry (`delivery_status='pending_mail'`), returns `201` + id.
- `GET /api/inquiries` — lists inquiries (dev/local by default; in production set `ADMIN_API_KEY` and send `Authorization: Bearer <key>`).
- `GET /api/health` — health check.

## Env variables

### Required for DB

- `DATABASE_URL` — Neon/PostgreSQL connection string.

### Server/CORS

- `PORT` — API port (default `8787`).
- `CORS_ORIGIN` — comma-separated allowed frontend origins (e.g. `http://localhost:5173,https://your-site.example`).
- `ADMIN_API_KEY` — required for `GET /api/inquiries` in production.

### Email forwarding (later; optional now)

Email delivery is decoupled. Inquiries are stored even when mail is not configured.

- `MAIL_TO` — real studio inbox that receives inquiries.
- `MAIL_FROM` — verified sender address (provider/domain dependent).
- `MAIL_PROVIDER_API_KEY` — provider API key (e.g. Resend).
- `MAIL_PROVIDER` — provider name (default `resend`, adapter stub only for now).

Until these are set, `sendInquiryEmail` is a no-op and rows remain `pending_mail`.
