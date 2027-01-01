import type { ContactInquiryRow } from './db';

export type SendInquiryEmailResult =
  | { status: 'skipped'; reason: 'mail_not_configured' }
  | { status: 'sent' };

type EmailConfig = {
  to: string;
  from: string;
  providerApiKey: string;
  provider: string;
};

function getEmailConfig(): EmailConfig | null {
  const to = process.env.MAIL_TO?.trim();
  const from = process.env.MAIL_FROM?.trim();
  const providerApiKey = process.env.MAIL_PROVIDER_API_KEY?.trim();
  const provider = (process.env.MAIL_PROVIDER?.trim() || 'resend').toLowerCase();

  if (!to || !from || !providerApiKey) return null;
  return { to, from, providerApiKey, provider };
}

function formatInquiryEmail(inquiry: ContactInquiryRow) {
  const subject = `[Plain Studio] New inquiry #${inquiry.id} (${inquiry.locale.toUpperCase()})`;
  const lines = [
    `New inquiry received (${inquiry.created_at})`,
    '',
    `ID: ${inquiry.id}`,
    `Name: ${inquiry.full_name}`,
    `Email: ${inquiry.email}`,
    `Locale: ${inquiry.locale}`,
    `Inquiry types: ${inquiry.inquiry_types.join(', ') || '-'}`,
    '',
    'Message:',
    inquiry.message,
  ];

  return {
    subject,
    text: lines.join('\n'),
  };
}

async function sendViaResend(config: EmailConfig, inquiry: ContactInquiryRow): Promise<void> {
  const { subject, text } = formatInquiryEmail(inquiry);
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.providerApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: config.from,
      to: [config.to],
      reply_to: inquiry.email,
      subject,
      text,
    }),
  });

  if (!response.ok) {
    // Do not log secrets or full provider response bodies.
    throw new Error(`mail_provider_error:${response.status}`);
  }
}

/**
 * Email delivery adapter seam.
 * - Stores inquiries independently of delivery.
 * - Safe no-op when mail env is not configured.
 * - Supports Resend when MAIL_TO/MAIL_FROM/MAIL_PROVIDER_API_KEY are set.
 *   (MAIL_TO for production: plainstudio.rs@gmail.com)
 */
export async function sendInquiryEmail(inquiry: ContactInquiryRow): Promise<SendInquiryEmailResult> {
  const config = getEmailConfig();

  if (!config) {
    console.info('[mail] Delivery skipped (mail not fully configured).', {
      inquiryId: inquiry.id,
    });
    return { status: 'skipped', reason: 'mail_not_configured' };
  }

  if (config.provider !== 'resend') {
    console.warn('[mail] Unsupported mail provider configured; skipping delivery.', {
      inquiryId: inquiry.id,
      provider: config.provider,
    });
    return { status: 'skipped', reason: 'mail_not_configured' };
  }

  await sendViaResend(config, inquiry);
  console.info('[mail] Inquiry email sent.', { inquiryId: inquiry.id });
  return { status: 'sent' };
}
