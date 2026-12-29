export type InquiryType = 'project' | 'single' | 'series';
export type Locale = 'sr' | 'en';

export type InquiryPayload = {
  fullName?: unknown;
  email?: unknown;
  message?: unknown;
  inquiryTypes?: unknown;
  locale?: unknown;
  website?: unknown; // honeypot
};

export type ValidationErrors = Partial<Record<'fullName' | 'email' | 'message' | 'inquiryTypes' | 'locale' | 'form', string>>;

export const LIMITS = {
  nameMax: 80,
  emailMax: 120,
  messageMax: 1200,
  messageMin: 20,
  maxPayloadBytes: 16_384,
} as const;

const ALLOWED_INQUIRY_TYPES = new Set<InquiryType>(['project', 'single', 'series']);

export function normalizePayload(body: InquiryPayload) {
  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const locale = body.locale === 'sr' || body.locale === 'en' ? body.locale : 'en';
  const inquiryTypes = Array.isArray(body.inquiryTypes)
    ? body.inquiryTypes.filter((v): v is InquiryType => typeof v === 'string' && ALLOWED_INQUIRY_TYPES.has(v as InquiryType))
    : [];
  const website = typeof body.website === 'string' ? body.website.trim() : '';
  return { fullName, email, message, inquiryTypes, locale, website };
}

export function validateInquiry(values: ReturnType<typeof normalizePayload>): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!values.fullName) errors.fullName = 'required';
  else if (values.fullName.length > LIMITS.nameMax) errors.fullName = 'tooLong';

  if (!values.email) errors.email = 'required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) || values.email.length > LIMITS.emailMax) {
    errors.email = 'invalid';
  }

  if (!values.message) errors.message = 'required';
  else if (values.message.length < LIMITS.messageMin) errors.message = 'tooShort';
  else if (values.message.length > LIMITS.messageMax) errors.message = 'tooLong';

  if (values.inquiryTypes.length === 0) errors.inquiryTypes = 'required';
  if (values.locale !== 'sr' && values.locale !== 'en') errors.locale = 'invalid';

  return errors;
}

export function hasErrors(errors: ValidationErrors) {
  return Object.keys(errors).length > 0;
}
