import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Container } from '../ui/Container';
import { useLocale } from '../../i18n';
import { scrollToAnchor } from '../../lib/scroll';

const HERO_IMAGE = {
  // Local-first: place a file at public/images/hero/hero-01.jpg to override the fallback.
  src: './images/hero/hero-01.jpg',
  fallbackSrc: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2000&q=80',
};

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const { messages } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '12%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.04]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.9], [1, reduced ? 1 : 0.55]);

  return (
    <section ref={ref} id="hero" className="relative min-h-[100svh] flex items-end overflow-hidden bg-[#101214]">
      {/* Background image with parallax */}
      <motion.div className="absolute inset-0" style={{ y, scale }}>
        <img
          src={HERO_IMAGE.src}
          alt={messages.hero.imageAlt}
          className="h-full w-full object-cover object-[center_40%]"
          fetchPriority="high"
          decoding="async"
          onError={(e) => {
            const img = e.currentTarget;
            if (img.dataset.fallbackApplied) return;
            img.dataset.fallbackApplied = 'true';
            img.src = HERO_IMAGE.fallbackSrc;
          }}
        />
      </motion.div>

      {/* 3-layer directional scrim stack (dark in both themes; center stays vibrant) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/56 via-black/14 to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/64 via-black/28 to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/76 via-black/30 to-transparent" aria-hidden="true" />

      <Container className="relative z-10 pb-10 sm:pb-14 lg:pb-16 pt-32">
        <motion.div style={{ opacity: contentOpacity }} className="max-w-[980px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.05 }}
            className="flex items-center gap-3 sm:gap-4 mb-7 sm:mb-8"
          >
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-white/68">{messages.hero.index}</span>
            <span className="h-px w-8 sm:w-10 bg-white/45" aria-hidden="true" />
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-white/68">{messages.hero.eyebrow}</span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 72 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, ease, delay: 0.14 }}
              className="text-[clamp(3.1rem,8.8vw,7.25rem)] leading-[0.9] tracking-[-0.04em] font-bold text-white max-w-[920px]"
            >
              {messages.hero.title}
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease, delay: 0.32 }}
            className="mt-7 max-w-[34rem] text-[15px] sm:text-lg leading-[1.75] text-white/84"
          >
            {messages.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease, delay: 0.46 }}
            className="mt-9 sm:mt-10 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#selected-edits"
              onClick={(e) => { e.preventDefault(); scrollToAnchor('#selected-edits'); }}
              whileHover={reduced ? undefined : { y: -2 }}
              whileTap={reduced ? undefined : { scale: 0.985 }}
              transition={{ duration: 0.2 }}
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-md)] bg-white px-6 text-sm font-medium text-[#141618] border border-transparent transition-colors duration-300 hover:bg-[#ece8e2] active:bg-[#e3ddd5] focus-visible:outline-2 focus-visible:outline-white/90 focus-visible:outline-offset-3 min-w-[188px]"
            >
              <span>{messages.hero.ctaPrimary}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </motion.a>

            <motion.a
              href="#contact"
              onClick={(e) => { e.preventDefault(); scrollToAnchor('#contact'); }}
              whileHover={reduced ? undefined : { y: -2 }}
              whileTap={reduced ? undefined : { scale: 0.985 }}
              transition={{ duration: 0.2 }}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-white/28 bg-white/[0.03] px-6 text-sm font-medium text-white/92 transition-colors duration-300 hover:bg-white/10 hover:border-white/55 focus-visible:outline-2 focus-visible:outline-white/90 focus-visible:outline-offset-3"
            >
              {messages.hero.ctaSecondary}
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.62 }}
            className="mt-14 sm:mt-16 border-t border-white/16 pt-5 sm:pt-6"
          >
            <dl className="grid gap-5 sm:grid-cols-2 sm:gap-x-10 lg:gap-x-16 max-w-[980px]">
              <div className="grid gap-2">
                <dt className="font-mono text-[10px] sm:text-[11px] tracking-[0.12em] uppercase text-white/58">
                  {messages.hero.specStatusLabel}
                </dt>
                <dd className="font-mono text-[11px] sm:text-[12px] leading-[1.75] tracking-[0.06em] uppercase text-white/84 max-w-[44ch]">
                  {messages.hero.specStatusValue}
                </dd>
              </div>
              <div className="grid gap-2">
                <dt className="font-mono text-[10px] sm:text-[11px] tracking-[0.12em] uppercase text-white/58">
                  {messages.hero.specDirectionLabel}
                </dt>
                <dd className="font-mono text-[11px] sm:text-[12px] leading-[1.75] tracking-[0.06em] uppercase text-white/78 max-w-[44ch]">
                  {messages.hero.specDirectionValue}
                </dd>
              </div>
            </dl>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
