import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { Container } from '../ui/Container';
import { LanguageToggle } from '../ui/LanguageToggle';
import { ThemeToggle } from '../ui/ThemeToggle';
import { useLocale } from '../../i18n';
import { NAV_ITEMS, SITE } from '../../data/site';
import { scrollToAnchor } from '../../lib/scroll';
import { cn } from '../../lib/cn';
import { useActiveSection } from '../../hooks/useActiveSection';

export function SiteHeader() {
  const { messages } = useLocale();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(NAV_ITEMS.map((item) => item.href.replace('#', '')));

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 24);
  });

  useEffect(() => {
    if (!mobileOpen) return;
    const onResize = () => { if (window.innerWidth >= 1280) setMobileOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [mobileOpen]);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    // Let menu close animation start before scroll on mobile
    window.setTimeout(() => scrollToAnchor(href), mobileOpen ? 120 : 0);
  };

  const overHero = !scrolled && !mobileOpen;

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300',
        overHero
          ? 'bg-gradient-to-b from-black/45 via-black/18 to-transparent border-b border-white/8'
          : 'bg-bg/88 backdrop-blur-xl border-b border-border/80 shadow-[0_1px_0_rgba(0,0,0,0.02)]',
      )}
    >
      <Container>
        <div className="flex h-[72px] items-center justify-between gap-4">
          <a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleNav('#hero'); }}
            className="relative z-10 inline-flex items-center group shrink-0"
            aria-label={SITE.name}
          >
            <span className={cn('font-semibold tracking-[-0.02em] text-[15px] sm:text-base leading-none transition-colors duration-300', overHero ? 'text-white' : 'text-fg')}>
              {SITE.name}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden xl:flex items-center gap-0.5 2xl:gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={(e) => { e.preventDefault(); handleNav(item.href); }}
                  className={cn(
                    'relative px-2.5 2xl:px-3 py-2 text-[13px] 2xl:text-sm whitespace-nowrap transition-colors duration-300 group',
                    overHero
                      ? isActive ? 'text-white' : 'text-white/72 hover:text-white'
                      : isActive ? 'text-fg' : 'text-fg-muted hover:text-fg',
                  )}
                >
                  <span>{messages.nav[item.labelKey]}</span>
                  <span
                    className={cn(
                      'absolute left-2.5 right-2.5 2xl:left-3 2xl:right-3 -bottom-0.5 h-px origin-left transition-transform duration-300',
                      overHero ? 'bg-white/75' : 'bg-accent',
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                    )}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <LanguageToggle tone={overHero ? 'hero' : 'default'} />
              <ThemeToggle tone={overHero ? 'hero' : 'default'} />
            </div>

            <button
              type="button"
              className={cn(
                'xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border backdrop-blur-md transition-colors duration-300',
                overHero
                  ? 'border-white/18 bg-black/18 text-white hover:bg-black/28 hover:border-white/30'
                  : 'border-border bg-bg-elevated/70 text-fg hover:border-border-strong',
              )}
              aria-label={mobileOpen ? messages.nav.close : messages.nav.menu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span className="relative w-4 h-3.5" aria-hidden="true">
                <motion.span
                  className="absolute left-0 top-0 h-px w-4 bg-current"
                  animate={{ y: mobileOpen ? 6 : 0, rotate: mobileOpen ? 45 : 0 }}
                  transition={{ duration: 0.25 }}
                />
                <motion.span
                  className="absolute left-0 top-[6px] h-px w-4 bg-current"
                  animate={{ opacity: mobileOpen ? 0 : 1, x: mobileOpen ? 4 : 0 }}
                  transition={{ duration: 0.2 }}
                />
                <motion.span
                  className="absolute left-0 top-[12px] h-px w-4 bg-current"
                  animate={{ y: mobileOpen ? -6 : 0, rotate: mobileOpen ? -45 : 0, width: mobileOpen ? 16 : 10 }}
                  transition={{ duration: 0.25 }}
                />
              </span>
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden overflow-hidden border-t border-border/70 bg-bg/96 backdrop-blur-xl"
          >
            <Container className="py-5">
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item, i) => {
                  const isActive = activeSection === item.href.replace('#', '');
                  return (
                    <motion.a
                      key={item.id}
                      href={item.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03, duration: 0.35 }}
                      onClick={(e) => { e.preventDefault(); handleNav(item.href); }}
                      className={cn(
                        'flex items-center justify-between py-3 text-[15px] border-b border-border/50 last:border-b-0 transition-colors duration-300',
                        isActive ? 'text-fg' : 'text-fg-muted hover:text-fg',
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span className={cn('h-px w-3 transition-all duration-300', isActive ? 'bg-accent w-4' : 'bg-transparent')} aria-hidden="true" />
                        <span>{messages.nav[item.labelKey]}</span>
                      </span>
                      <span className={cn('font-mono-label text-[10px]', isActive ? 'text-accent' : 'text-fg-subtle')}>0{i + 2}</span>
                    </motion.a>
                  );
                })}
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
