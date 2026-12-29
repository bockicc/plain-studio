import type { ContactInquiryRow } from './db';

export type SendInquiryEmailResult =
  | { status: 'skipped'; reason: 'mail_not_configured' }
  | { status: 'sent' };

/**
 * Email adapter stub.
 * Intentionally no-op until MAIL_TO and provider credentials are configured.
 * This keeps DB storage decoupled from delivery.
 */
export async function sendInquiryEmail(inquiry: ContactInquiryRow): Promise<SendInquiryEmailResult> {
  const to = process.env.MAIL_TO;
  const from = process.env.MAIL_FROM;
  const apiKey = process.env.MAIL_PROVIDER_API_KEY;

  if (!to || !from || !apiKey) {
    console.info('[mail] Delivery skipped (MAIL_TO/MAIL_FROM/MAIL_PROVIDER_API_KEY not fully configured).', {
      inquiryId: inquiry.id,
    });
    return { status: 'skipped', reason: 'mail_not_configured' };
  }

  // TODO: wire real provider (e.g. Resend) here.
  // Keep this as a no-op skeleton so secrets/config are not guessed.
  console.info('[mail] Provider configured but adapter not wired yet; skipping send.', {
    inquiryId: inquiry.id,
    to,
    from,
    provider: process.env.MAIL_PROVIDER ?? 'unset',
  });
  return { status: 'skipped', reason: 'mail_not_configured' };
}
