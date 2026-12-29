import { useCallback, useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import type { ContactFormErrors, ContactFormValues, InquiryType, Locale, SubmitStatus } from '../types';
import { hasErrors, validateContact } from '../lib/validation';

const initialValues: ContactFormValues = {
  fullName: '',
  email: '',
  message: '',
  inquiryTypes: [],
};

type SubmitResult = { ok: true; id?: number | null };

function resolveInquiryApiUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  // Accept either the full endpoint (.../api/inquiries) or the API base URL.
  if (/\/api\/inquiries$/i.test(trimmed)) return trimmed;
  return `${trimmed}/api/inquiries`;
}

async function submitContactBrief(values: ContactFormValues, locale: Locale): Promise<SubmitResult> {
  const apiUrl = resolveInquiryApiUrl(import.meta.env.VITE_INQUIRY_API_URL ?? '');

  if (!apiUrl) {
    throw new Error('unconfigured');
  }

  let response: Response;
  try {
    response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fullName: values.fullName,
        email: values.email,
        message: values.message,
        inquiryTypes: values.inquiryTypes,
        locale,
        website: '', // honeypot field (kept empty by real users)
      }),
    });
  } catch {
    throw new Error('network');
  }

  const data = (await response.json().catch(() => null)) as { ok?: boolean; id?: number | null; error?: string } | null;

  if (!response.ok || !data?.ok) {
    const code = data?.error === 'validation_failed' ? 'validation' : data?.error === 'rate_limited' ? 'rate_limited' : 'generic';
    throw new Error(code);
  }

  return { ok: true, id: data.id ?? null };
}

export function useContactForm(locale: Locale = 'en') {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const setField = useCallback(<K extends keyof ContactFormValues>(field: K, value: ContactFormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (status !== 'idle') setStatus('idle');
  }, [status]);

  const handleChange = useCallback((e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setField(name as keyof ContactFormValues, value as never);
  }, [setField]);

  const toggleInquiry = useCallback((type: InquiryType) => {
    setValues((prev) => {
      const exists = prev.inquiryTypes.includes(type);
      return {
        ...prev,
        inquiryTypes: exists ? prev.inquiryTypes.filter((t) => t !== type) : [...prev.inquiryTypes, type],
      };
    });
    setErrors((prev) => {
      if (!prev.inquiryTypes) return prev;
      const next = { ...prev };
      delete next.inquiryTypes;
      return next;
    });
    if (status !== 'idle') setStatus('idle');
  }, [status]);

  const handleSubmit = useCallback(async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) {
      setStatus('error');
      return;
    }
    setStatus('submitting');
    try {
      await submitContactBrief(values, locale);
      setStatus('success');
      setValues(initialValues);
    } catch (err) {
      const code = err instanceof Error ? err.message : 'generic';
      const mapped = code === 'unconfigured' || code === 'network' || code === 'rate_limited' || code === 'validation' ? code : 'generic';
      setStatus('error');
      setErrors({ form: mapped });
    }
  }, [values, locale]);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setStatus('idle');
  }, []);

  const isSubmitting = status === 'submitting';
  const isSuccess = status === 'success';

  const summary = useMemo(() => ({ isSubmitting, isSuccess }), [isSubmitting, isSuccess]);
  return { values, errors, status, ...summary, handleChange, toggleInquiry, handleSubmit, reset, setField };
}
