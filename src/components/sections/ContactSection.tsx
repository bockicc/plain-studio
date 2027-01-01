import { motion } from 'motion/react';
import { SectionShell } from '../layout/SectionShell';
import { useLocale } from '../../i18n';
import { useContactForm } from '../../hooks/useContactForm';
import { INQUIRY_OPTIONS, CONTACT_LIMITS } from '../../data/contact';
import { SITE } from '../../data/site';
import { cn } from '../../lib/cn';

function getErrorMessage(code: string | undefined, locale: 'en' | 'sr') {
  const messages: Record<string, { en: string; sr: string }> = {
    required: { en: 'This field is required.', sr: 'Ovo polje je obavezno.' },
    invalid: { en: 'Please enter a valid email address.', sr: 'Unesite ispravnu email adresu.' },
    tooShort: { en: `Please add a bit more detail (at least ${CONTACT_LIMITS.messageMin} characters).`, sr: `Dodajte još malo detalja (najmanje ${CONTACT_LIMITS.messageMin} karaktera).` },
    tooLong: { en: 'This value is too long.', sr: 'Unos je predugačak.' },
    unconfigured: { en: 'Inquiry service is not configured yet. Please use direct email for now.', sr: 'Servis za upite još nije podešen. Za sada koristite direktan email.' },
    network: { en: 'Could not reach the inquiry service. Please check your connection or use email.', sr: 'Nije moguće povezati se sa servisom za upite. Proverite vezu ili koristite email.' },
    rate_limited: { en: 'Too many attempts. Please try again in a few minutes.', sr: 'Previše pokušaja. Pokušajte ponovo za nekoliko minuta.' },
    validation: { en: 'Please review the form fields and try again.', sr: 'Proverite polja forme i pokušajte ponovo.' },
    generic: { en: 'Something went wrong. Please try again.', sr: 'Došlo je do greške. Pokušajte ponovo.' },
  };
  if (!code) return '';
  return messages[code]?.[locale] ?? messages.generic[locale];
}

export function ContactSection() {
  const { messages, locale } = useLocale();
  const { values, errors, status, isSubmitting, handleChange, toggleInquiry, handleSubmit, reset } = useContactForm(locale);

  return (
    <SectionShell
      id="contact"
      index={messages.contact.index}
      eyebrow={messages.contact.eyebrow}
      title={messages.contact.title}
      intro={messages.contact.intro}
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8% 0px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-lg border border-border bg-bg-elevated/35 p-5 sm:p-7 md:p-8 space-y-6"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="fullName" className="font-mono-label text-[10px] text-fg-muted block">
                  {messages.contact.form.nameLabel}
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={values.fullName}
                  onChange={handleChange}
                  placeholder={messages.contact.form.namePlaceholder}
                  maxLength={CONTACT_LIMITS.nameMax}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                  className={cn(
                    'h-12 w-full rounded-md border bg-bg/60 px-4 text-sm outline-none transition-all duration-300 placeholder:text-fg-subtle/70 focus:border-accent/60 focus:bg-bg',
                    errors.fullName ? 'border-[#c86b5a]' : 'border-border hover:border-border-strong',
                  )}
                />
                {errors.fullName && <p id="fullName-error" className="text-xs text-[#c86b5a]">{getErrorMessage(errors.fullName, locale)}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="font-mono-label text-[10px] text-fg-muted block">
                  {messages.contact.form.emailLabel}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={handleChange}
                  placeholder={messages.contact.form.emailPlaceholder}
                  maxLength={CONTACT_LIMITS.emailMax}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={cn(
                    'h-12 w-full rounded-md border bg-bg/60 px-4 text-sm outline-none transition-all duration-300 placeholder:text-fg-subtle/70 focus:border-accent/60 focus:bg-bg',
                    errors.email ? 'border-[#c86b5a]' : 'border-border hover:border-border-strong',
                  )}
                />
                {errors.email && <p id="email-error" className="text-xs text-[#c86b5a]">{getErrorMessage(errors.email, locale)}</p>}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p id="inquiryType-label" className="font-mono-label text-[10px] text-fg-muted">{messages.contact.form.inquiryLabel}</p>
                <p className="text-xs text-fg-subtle">{messages.contact.form.inquiryHint}</p>
              </div>
              <div
                role="group"
                aria-labelledby="inquiryType-label"
                aria-describedby={errors.inquiryTypes ? 'inquiryTypes-error' : undefined}
                className="flex flex-wrap gap-3"
              >
                {INQUIRY_OPTIONS.map((opt) => {
                  const checked = values.inquiryTypes.includes(opt.id);
                  return (
                    <label
                      key={opt.id}
                      className={cn(
                        'inline-flex items-center gap-3 rounded-md border px-4 py-3 text-sm cursor-pointer transition-all duration-300 select-none max-w-full',
                        checked
                          ? 'border-accent/50 bg-accent/6 text-fg'
                          : 'border-border bg-bg/40 text-fg-muted hover:border-border-strong hover:text-fg',
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleInquiry(opt.id)}
                        className="sr-only"
                        aria-label={opt.label[locale]}
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          'flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition-all duration-200',
                          checked ? 'bg-fg border-fg text-bg' : 'border-border-strong bg-transparent',
                        )}
                      >
                        {checked && (
                          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                            <path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </span>
                      <span className="min-w-0">{opt.label[locale]}</span>
                    </label>
                  );
                })}
              </div>
              {errors.inquiryTypes && <p id="inquiryTypes-error" className="text-xs text-[#c86b5a]">{getErrorMessage(errors.inquiryTypes, locale)}</p>}
            </div>

            <div className="space-y-2">
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor="message" className="font-mono-label text-[10px] text-fg-muted block">
                  {messages.contact.form.messageLabel}
                </label>
                <span className="font-mono-label text-[10px] text-fg-subtle">{values.message.length}/{CONTACT_LIMITS.messageMax}</span>
              </div>
              <textarea
                id="message"
                name="message"
                rows={6}
                value={values.message}
                onChange={handleChange}
                placeholder={messages.contact.form.messagePlaceholder}
                maxLength={CONTACT_LIMITS.messageMax}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={cn(
                  'w-full rounded-md border bg-bg/60 px-4 py-3 text-sm leading-relaxed outline-none transition-all duration-300 placeholder:text-fg-subtle/70 focus:border-accent/60 focus:bg-bg resize-y min-h-[140px]',
                  errors.message ? 'border-[#c86b5a]' : 'border-border hover:border-border-strong',
                )}
              />
              {errors.message && <p id="message-error" className="text-xs text-[#c86b5a]">{getErrorMessage(errors.message, locale)}</p>}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-12 items-center justify-center gap-3 rounded-md bg-fg px-7 text-sm font-medium text-bg transition-all duration-300 hover:bg-accent-strong disabled:opacity-60 disabled:pointer-events-none min-w-[170px]"
              >
                {isSubmitting ? (
                  <>
                    <motion.span
                      aria-hidden="true"
                      className="inline-block h-4 w-4 rounded-full border-2 border-bg/30 border-t-bg"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    />
                    {messages.contact.form.submitting}
                  </>
                ) : (
                  <>
                    {messages.contact.form.submit}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </>
                )}
              </button>
              <p className="text-xs text-fg-subtle leading-relaxed max-w-[36ch]">
                {messages.contact.form.deliveryNote}
              </p>
            </div>

            <div aria-live="polite" className="min-h-[1.5rem]">
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-md border border-accent/30 bg-accent/6 px-4 py-3"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm font-medium text-fg">{messages.contact.form.successTitle}</p>
                      <p className="text-sm text-fg-muted mt-1">{messages.contact.form.successBody}</p>
                    </div>
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex shrink-0 items-center self-start rounded-md border border-border px-3 py-2 text-xs text-fg-muted hover:text-fg hover:border-border-strong transition-colors duration-300"
                    >
                      {messages.contact.form.sendAnother}
                    </button>
                  </div>
                </motion.div>
              )}
              {status === 'error' && Object.keys(errors).length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-md border border-[#c86b5a]/30 bg-[#c86b5a]/5 px-4 py-3"
                >
                  <p className="text-sm font-medium text-fg">{messages.contact.form.errorTitle}</p>
                  <p className="text-sm text-fg-muted mt-1">
                    {errors.form ? getErrorMessage(errors.form, locale) : messages.contact.form.errorBody}
                  </p>
                </motion.div>
              )}
            </div>
          </form>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8% 0px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="lg:col-span-5 space-y-5"
        >
          <div className="rounded-lg border border-border bg-bg-muted/35 p-6 sm:p-7">
            <p className="font-mono-label text-[10px] text-fg-subtle mb-4">{messages.contact.direct.title}</p>
            <p className="text-sm sm:text-base text-fg-muted leading-relaxed mb-6">{messages.contact.direct.body}</p>
            <div className="space-y-4">
              <div className="border-t border-border pt-4">
                <p className="font-mono-label text-[10px] text-fg-subtle mb-2">{messages.contact.direct.emailLabel}</p>
                <a href={`mailto:${SITE.email}`} className="text-base text-fg hover:text-accent transition-colors duration-300 underline decoration-border underline-offset-4">
                  {SITE.email}
                </a>
              </div>
              <div className="border-t border-border pt-4">
                <p className="font-mono-label text-[10px] text-fg-subtle mb-2">{messages.contact.direct.responseLabel}</p>
                <p className="text-base text-fg">{messages.contact.direct.responseValue}</p>
              </div>
              <div className="border-t border-border pt-4">
                <a
                  href={`mailto:${SITE.email}?subject=${encodeURIComponent(messages.contact.direct.mailtoSubject)}&body=${encodeURIComponent(messages.contact.direct.mailtoBody)}`}
                  className="inline-flex items-center gap-2 text-sm text-fg-muted hover:text-fg transition-colors duration-300 underline decoration-border underline-offset-4"
                >
                  <span>{messages.contact.direct.mailtoLabel}</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-border p-6 sm:p-7">
            <p className="font-mono-label text-[10px] text-fg-subtle mb-3">Plain Studio</p>
            <p className="text-sm text-fg-muted leading-relaxed">{messages.contact.direct.note}</p>
          </div>
        </motion.aside>
      </div>
    </SectionShell>
  );
}
