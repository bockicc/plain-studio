# Plain Studio

Bilingual (EN / SR) single-page portfolio for **Plain Studio** — editorial photo editing and natural color grading (Lightroom Classic post-production). No personal name is used in site copy/branding.

## Stack

- Bun
- Vite + React + TypeScript
- Tailwind CSS v4
- Motion (`motion/react`)
- Minimal backend (Bun + Neon/PostgreSQL) for contact inquiries

## Local development

### Frontend

```bash
bun install
bun run dev
```

Local URL: `http://localhost:5173/`

### Frontend build

```bash
bun run build
bun run preview
```

### Backend (inquiry API)

```bash
cd server
bun install
cp .env.example .env
# set DATABASE_URL, then run SQL migration in Neon:
# server/sql/001_create_contact_inquiries.sql
bun run dev
```

API health check: `http://localhost:8787/api/health`

## Environment variables

### Frontend (`.env`)

See `.env.example`.

- `VITE_BASE` — base path for static hosting (default `./`; GitHub Pages uses `/plain-studio/`)
- `VITE_INQUIRY_API_URL` — inquiry API base URL or full endpoint
  - local example: `http://localhost:8787/api/inquiries`
  - production example: `https://plain-studio-api.onrender.com` (or full `/api/inquiries` URL)

### Backend (`server/.env`)

See `server/.env.example`.

- `PORT` — API port (default `8787`)
- `CORS_ORIGIN` — comma-separated allowed frontend origins (include local + production Pages origin)
- `DATABASE_URL` — Neon/PostgreSQL connection string
- `ADMIN_API_KEY` — protects `GET /api/inquiries` in production
- `MAIL_TO` — destination inbox (production: `plainstudio.rs@gmail.com`)
- `MAIL_FROM` — verified sender address
- `MAIL_PROVIDER_API_KEY` — mail provider API key
- `MAIL_PROVIDER` — provider name (`resend` supported by current adapter seam)

## Contact / inquiry flow

- Frontend submit seam is isolated in `src/hooks/useContactForm.ts` (`submitContactBrief`).
- Frontend posts to `VITE_INQUIRY_API_URL` and shows real success/error states (no fake demo success).
- Backend stores inquiries in PostgreSQL first (`delivery_status='pending_mail'` initially).
- Email delivery is decoupled (`server/src/email.ts`): safe no-op when mail is not configured; Resend adapter seam is ready when env vars are set.

## SEO / deploy notes

- Static SEO/link-preview basics are in `index.html` (canonical/OG/Twitter) and `public/robots.txt` + `public/sitemap.xml`.
- Default site URL metadata is configured for `https://plainstudio.rs/`.
- GitHub Pages workflow: `.github/workflows/deploy-pages.yml` (Bun build, `VITE_BASE=/plain-studio/`, `VITE_INQUIRY_API_URL` repo variable).
- GitHub repo setting required for Pages: **Settings -> Pages -> Source = GitHub Actions**.

## Project notes

- Local-first media: active images live under `public/images/{hero,gallery,breakdown,brand}`.
- Staging/archive assets should stay outside `public/` (see `_archive/`, ignored).
- Do not commit secrets (`.env`, `server/.env` are ignored).
- Workflow guardrail: do not push/deploy unless explicitly requested.
