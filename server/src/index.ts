import { insertInquiry, listInquiries, markInquiryDeliveryStatus } from './db';
import { sendInquiryEmail } from './email';
import { checkRateLimit, getClientKey } from './rateLimit';
import { hasErrors, LIMITS, normalizePayload, validateInquiry, type InquiryPayload } from './validation';

const PORT = Number(process.env.PORT ?? 8787);
const allowedOrigins = (process.env.CORS_ORIGIN ?? '')
  .split(',')
  .map((s) => s.trim().replace(/\/+$/, ''))
  .filter(Boolean);

function corsHeaders(origin: string | null): HeadersInit {
  const normalizedOrigin = origin?.replace(/\/+$/, '') ?? null;
  const allowAny = allowedOrigins.length === 0 || allowedOrigins.includes('*');
  const isAllowed = allowAny || (normalizedOrigin !== null && allowedOrigins.includes(normalizedOrigin));
  const allowOrigin = isAllowed ? (origin ?? '*') : 'null';

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function json(data: unknown, init?: ResponseInit, origin: string | null = null) {
  const headers = new Headers(init?.headers);
  headers.set('Content-Type', 'application/json; charset=utf-8');
  const cors = corsHeaders(origin);
  Object.entries(cors).forEach(([k, v]) => headers.set(k, v));
  return new Response(JSON.stringify(data), { ...init, headers });
}

async function readJsonBody(req: Request): Promise<{ ok: true; data: unknown } | { ok: false; response: Response }> {
  const origin = req.headers.get('origin');
  const contentLength = Number(req.headers.get('content-length') ?? 0);
  if (contentLength && contentLength > LIMITS.maxPayloadBytes) {
    return { ok: false, response: json({ error: 'payload_too_large' }, { status: 413 }, origin) };
  }

  const text = await req.text();
  if (new TextEncoder().encode(text).byteLength > LIMITS.maxPayloadBytes) {
    return { ok: false, response: json({ error: 'payload_too_large' }, { status: 413 }, origin) };
  }

  try {
    return { ok: true, data: text ? JSON.parse(text) : {} };
  } catch {
    return { ok: false, response: json({ error: 'invalid_json' }, { status: 400 }, origin) };
  }
}

function isAuthorized(req: Request) {
  const required = process.env.ADMIN_API_KEY;
  if (!required) return process.env.NODE_ENV !== 'production';
  const header = req.headers.get('authorization') ?? '';
  return header === `Bearer ${required}`;
}

const server = Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    const origin = req.headers.get('origin');

    if (req.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (req.method === 'GET' && url.pathname === '/api/health') {
      return json({ ok: true, service: 'plain-studio-inquiry-api' }, { status: 200 }, origin);
    }

    if (req.method === 'POST' && url.pathname === '/api/inquiries') {
      const rate = checkRateLimit(getClientKey(req));
      if (!rate.ok) {
        return json({ error: 'rate_limited', retryAfterSeconds: rate.retryAfterSeconds }, { status: 429 }, origin);
      }

      const parsed = await readJsonBody(req);
      if (!parsed.ok) return parsed.response;

      const payload = normalizePayload((parsed.data ?? {}) as InquiryPayload);

      // Honeypot: if filled, silently accept to avoid bot feedback loops.
      if (payload.website) {
        return json({ ok: true, id: null, deliveryStatus: 'pending_mail' }, { status: 202 }, origin);
      }

      const errors = validateInquiry(payload);
      if (hasErrors(errors)) {
        return json({ error: 'validation_failed', errors }, { status: 400 }, origin);
      }

      try {
        const row = await insertInquiry({
          fullName: payload.fullName,
          email: payload.email,
          inquiryTypes: payload.inquiryTypes,
          message: payload.message,
          locale: payload.locale,
        });

        // Email delivery is intentionally decoupled. Stub is a no-op until configured.
        try {
          const mail = await sendInquiryEmail(row);
          if (mail.status === 'sent') await markInquiryDeliveryStatus(row.id, 'sent');
        } catch (mailError) {
          console.error('[mail] send failed', mailError);
          await markInquiryDeliveryStatus(row.id, 'failed').catch(() => undefined);
        }

        return json({ ok: true, id: row.id, deliveryStatus: row.delivery_status }, { status: 201 }, origin);
      } catch (error) {
        console.error('[api] failed to store inquiry', error);
        return json({ error: 'storage_failed' }, { status: 500 }, origin);
      }
    }

    if (req.method === 'GET' && url.pathname === '/api/inquiries') {
      if (!isAuthorized(req)) {
        return json({ error: 'unauthorized' }, { status: 401 }, origin);
      }
      const limit = Number(url.searchParams.get('limit') ?? 50);
      try {
        const items = await listInquiries(Number.isFinite(limit) ? limit : 50);
        return json({ ok: true, items }, { status: 200 }, origin);
      } catch (error) {
        console.error('[api] failed to list inquiries', error);
        return json({ error: 'storage_failed' }, { status: 500 }, origin);
      }
    }

    return json({ error: 'not_found' }, { status: 404 }, origin);
  },
});

console.log(`[plain-studio-inquiry-api] listening on http://localhost:${server.port}`);
