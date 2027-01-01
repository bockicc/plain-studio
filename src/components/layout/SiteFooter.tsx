import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Container } from '../ui/Container';
import { SITE, NAV_ITEMS } from '../../data/site';
import { useLocale } from '../../i18n';
import { scrollToAnchor } from '../../lib/scroll';
import { cn } from '../../lib/cn';

type ModalKind = 'privacy' | 'terms' | 'cookies';
type CookiePrefs = { optional: boolean };

const COOKIE_KEY = 'plain-studio:cookie-consent';

function readCookiePrefs(): CookiePrefs | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookiePrefs>;
    if (typeof parsed.optional === 'boolean') return { optional: parsed.optional };
    return null;
  } catch {
    return null;
  }
}

function saveCookiePrefs(prefs: CookiePrefs) {
  try {
    window.localStorage.setItem(COOKIE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage write failures (restricted/quota/private mode) and keep in-memory state.
  }
}

export function SiteFooter() {
  const { messages } = useLocale();
  const reduced = useReducedMotion();
  const year = new Date().getFullYear();

  const [activeModal, setActiveModal] = useState<ModalKind | null>(null);
  const [initialCookiePrefs] = useState<CookiePrefs | null>(() => readCookiePrefs());
  const [cookiePrefs, setCookiePrefs] = useState<CookiePrefs | null>(initialCookiePrefs);
  const [bannerDismissed, setBannerDismissed] = useState<boolean>(initialCookiePrefs !== null);
  const [optionalCookies, setOptionalCookies] = useState<boolean>(initialCookiePrefs?.optional ?? false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeModal]);

  const openModal = (kind: ModalKind) => {
    if (kind === 'cookies') setOptionalCookies(cookiePrefs?.optional ?? false);
    setActiveModal(kind);
  };

  const closeModal = () => setActiveModal(null);

  const commitCookiePrefs = (prefs: CookiePrefs) => {
    saveCookiePrefs(prefs);
    setCookiePrefs(prefs);
    setOptionalCookies(prefs.optional);
    setBannerDismissed(true);
    setActiveModal(null);
  };

  const modalTitle =
    activeModal === 'privacy'
      ? messages.footer.privacyTitle
      : activeModal === 'terms'
        ? messages.footer.termsTitle
        : messages.footer.cookieTitle;

  const modalBody =
    activeModal === 'privacy'
      ? messages.footer.privacyBody
      : activeModal === 'terms'
        ? messages.footer.termsBody
        : messages.footer.cookieBody;

  const modalNote =
    activeModal === 'privacy'
      ? messages.footer.privacyNote
      : activeModal === 'terms'
        ? messages.footer.termsNote
        : null;

  return (
    <>
      <footer className="border-t border-border/70 bg-bg">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="py-10 md:py-12"
          >
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-4 space-y-4">
                <p className="font-semibold tracking-[-0.02em] text-fg">{SITE.name}</p>
                <div className="space-y-2 max-w-[36ch]">
                  <p className="text-sm sm:text-[15px] text-fg-muted leading-relaxed">
                    {messages.footer.crafted}
                  </p>
                  <p className="text-sm text-fg-subtle leading-relaxed">
                    {messages.footer.focusLine}
                  </p>
                </div>
                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); scrollToAnchor('#contact'); }}
                  className="inline-flex items-center gap-2 text-sm text-fg-muted hover:text-fg transition-colors duration-300 underline decoration-border underline-offset-4"
                >
                  <span>{messages.footer.inquiryLink}</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>

              <div className="lg:col-span-2">
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-fg-subtle mb-4">
                  {messages.footer.navigation}
                </p>
                <nav aria-label={messages.footer.navigation} className="flex flex-col items-start gap-2.5">
                  {NAV_ITEMS.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => { e.preventDefault(); scrollToAnchor(item.href); }}
                      className="text-sm text-fg-muted hover:text-fg transition-colors duration-300"
                    >
                      {messages.nav[item.labelKey]}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="lg:col-span-3">
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-fg-subtle mb-4">
                  {messages.footer.legal}
                </p>
                <div className="flex flex-col items-start gap-2.5">
                  <button type="button" onClick={() => openModal('privacy')} className="text-sm text-fg-muted hover:text-fg transition-colors duration-300 text-left">
                    {messages.footer.privacy}
                  </button>
                  <button type="button" onClick={() => openModal('terms')} className="text-sm text-fg-muted hover:text-fg transition-colors duration-300 text-left">
                    {messages.footer.terms}
                  </button>
                  <button type="button" onClick={() => openModal('cookies')} className="text-sm text-fg-muted hover:text-fg transition-colors duration-300 text-left">
                    {messages.footer.cookies}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-3">
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-fg-subtle mb-4">
                  {messages.contact.direct.emailLabel}
                </p>
                <div className="space-y-3">
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex text-sm sm:text-[15px] text-fg hover:text-accent transition-colors duration-300 underline decoration-border underline-offset-4 break-all"
                  >
                    {SITE.email}
                  </a>
                  <a
                    href={`mailto:${SITE.email}?subject=${encodeURIComponent(messages.contact.direct.mailtoSubject)}&body=${encodeURIComponent(messages.contact.direct.mailtoBody)}`}
                    className="inline-flex items-center gap-2 text-sm text-fg-muted hover:text-fg transition-colors duration-300 underline decoration-border underline-offset-4"
                  >
                    <span>{messages.contact.direct.mailtoLabel}</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                  <p className="text-sm text-fg-muted leading-relaxed">
                    {messages.contact.direct.responseValue}
                  </p>
                  <p className="text-sm text-fg-muted leading-relaxed">
                    {messages.footer.deliveryLine}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-5 border-t border-border/70">
              <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.08em] text-fg-subtle">
                © {year} {SITE.name}. {messages.footer.rights}
              </p>
            </div>
          </motion.div>
        </Container>
      </footer>

      <AnimatePresence>
        {showBackToTop && bannerDismissed && !activeModal && (
          <motion.button
            type="button"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 rounded-full border border-border/80 bg-bg-elevated/92 backdrop-blur-md px-3.5 py-2.5 text-fg-muted hover:text-fg hover:border-border-strong shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-colors duration-300 focus-visible:outline-offset-4"
            aria-label={messages.footer.backToTop}
          >
            <span aria-hidden="true" className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border/80 bg-bg/60">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <path d="M12 19V5M12 5L6 11M12 5L18 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="hidden sm:inline font-mono text-[10px] tracking-[0.12em] uppercase pr-1">{messages.footer.backToTop}</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!bannerDismissed && !activeModal && (
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-[420px] z-40 rounded-lg border border-border bg-bg-elevated/96 backdrop-blur-md p-4 sm:p-5 shadow-[0_12px_32px_rgba(0,0,0,0.16)]"
            role="dialog"
            aria-label={messages.footer.cookieBannerTitle}
          >
            <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-fg-subtle mb-2">{messages.footer.cookieBannerTitle}</p>
            <p className="text-sm text-fg-muted leading-relaxed">{messages.footer.cookieBannerBody}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button type="button" onClick={() => commitCookiePrefs({ optional: false })} className="inline-flex h-9 items-center rounded-md border border-border px-3 text-xs text-fg-muted hover:text-fg hover:border-border-strong transition-colors duration-300">
                {messages.footer.cookieDecline}
              </button>
              <button type="button" onClick={() => commitCookiePrefs({ optional: true })} className="inline-flex h-9 items-center rounded-md bg-fg px-3 text-xs text-bg hover:bg-accent-strong transition-colors duration-300">
                {messages.footer.cookieAccept}
              </button>
              <button type="button" onClick={() => openModal('cookies')} className="ml-auto text-xs text-fg-subtle hover:text-fg underline decoration-border underline-offset-4 transition-colors duration-300">
                {messages.footer.cookies}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeModal && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-0 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button type="button" aria-label={messages.footer.close} className="absolute inset-0 bg-black/55 backdrop-blur-sm" onClick={closeModal} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={modalTitle}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.985 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full sm:max-w-[640px] max-h-[88svh] overflow-auto rounded-t-2xl sm:rounded-2xl border border-border bg-bg-elevated shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-border bg-bg-elevated/95 backdrop-blur-md px-5 sm:px-6 py-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-fg-subtle mb-1">{SITE.name}</p>
                  <h2 className="text-xl sm:text-2xl tracking-[-0.02em] text-fg">{modalTitle}</h2>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  className="inline-flex h-10 items-center rounded-full border border-border px-4 font-mono text-[10px] tracking-[0.1em] uppercase text-fg-muted hover:text-fg hover:border-border-strong transition-colors duration-300"
                >
                  {messages.footer.close}
                </button>
              </div>

              <div className="px-5 sm:px-6 py-6 space-y-5">
                <p className="text-sm sm:text-base text-fg-muted leading-relaxed">{modalBody}</p>
                {modalNote && <p className="text-sm text-fg-muted leading-relaxed">{modalNote}</p>}

                {activeModal === 'cookies' && (
                  <div className="space-y-3 pt-2">
                    <div className="rounded-lg border border-border bg-bg-muted/35 p-4 flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium text-fg">{messages.footer.cookieEssential}</p>
                        <p className="mt-1 text-sm text-fg-muted leading-relaxed">{messages.footer.cookieEssentialNote}</p>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] tracking-[0.1em] uppercase text-accent border border-accent/25 bg-accent/6 px-2.5 py-1.5 rounded-full">On</span>
                    </div>

                    <div className="rounded-lg border border-border bg-bg-muted/20 p-4 flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-fg">{messages.footer.cookieOptional}</p>
                        <p className="mt-1 text-sm text-fg-muted leading-relaxed">{messages.footer.cookieOptionalNote}</p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={optionalCookies}
                        aria-label={messages.footer.cookieOptional}
                        onClick={() => setOptionalCookies((v) => !v)}
                        className={cn(
                          'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors duration-300 focus-visible:outline-offset-4',
                          optionalCookies ? 'bg-fg border-fg' : 'bg-bg border-border-strong'
                        )}
                      >
                        <span className={cn('inline-block h-5 w-5 rounded-full transition-transform duration-300', optionalCookies ? 'translate-x-6 bg-bg' : 'translate-x-0.5 bg-fg-muted')} />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => commitCookiePrefs({ optional: optionalCookies })}
                        className="inline-flex h-10 items-center rounded-md bg-fg px-4 text-sm font-medium text-bg hover:bg-accent-strong transition-colors duration-300"
                      >
                        {messages.footer.save}
                      </button>
                      {cookiePrefs && <p className="text-xs text-fg-subtle">{messages.footer.cookieSaved}</p>}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
