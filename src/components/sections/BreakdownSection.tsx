import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SectionShell } from '../layout/SectionShell';
import { BeforeAfterSlider } from '../ui/BeforeAfterSlider';
import { useLocale } from '../../i18n';
import { BREAKDOWN_CASES } from '../../data/breakdown';
import { staggerContainer, staggerItem } from '../../motion/variants';
import { cn } from '../../lib/cn';

export function BreakdownSection() {
  const { messages, locale } = useLocale();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCase = BREAKDOWN_CASES[activeIndex] ?? BREAKDOWN_CASES[0];
  const hasMultiple = BREAKDOWN_CASES.length > 1;

  return (
    <SectionShell
      id="breakdown"
      index={messages.breakdown.index}
      eyebrow={messages.breakdown.eyebrow}
      title={messages.breakdown.title}
      intro={messages.breakdown.intro}
      className="bg-bg-muted/35 border-y border-border/50"
    >
      <div className="space-y-6 md:space-y-8">
        {hasMultiple && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3"
            aria-label="Case selector"
          >
            <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-fg-subtle mr-1">Case</span>
            <div className="flex items-center gap-2">
              {BREAKDOWN_CASES.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    aria-label={`Case ${String(idx + 1).padStart(2, '0')}`}
                    className={cn(
                      'relative inline-flex h-9 min-w-[44px] items-center justify-center rounded-full border px-3 font-mono text-[10px] tracking-[0.12em] uppercase transition-all duration-300 focus-visible:outline-offset-4',
                      isActive
                        ? 'border-fg/20 bg-fg text-bg shadow-[0_0_0_1px_var(--color-fg)]'
                        : 'border-border bg-transparent text-fg-muted hover:text-fg hover:border-border-strong hover:bg-bg-elevated/60',
                    )}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </button>
                );
              })}
            </div>
            <span className="h-px flex-1 bg-border/70" aria-hidden="true" />
            <span className="hidden sm:inline font-mono text-[10px] tracking-[0.12em] uppercase text-fg-subtle">
              {String(activeIndex + 1).padStart(2, '0')} / {String(BREAKDOWN_CASES.length).padStart(2, '0')}
            </span>
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          <motion.article
            key={activeCase.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-6 lg:grid-cols-12 lg:gap-8 xl:gap-10 items-start"
          >
            <div className="lg:col-span-8">
              <BeforeAfterSlider
                beforeSrc={activeCase.before.src}
                beforeFallbackSrc={activeCase.before.fallbackSrc}
                afterSrc={activeCase.after.src}
                afterFallbackSrc={activeCase.after.fallbackSrc}
                beforeAlt={activeCase.before.alt[locale]}
                afterAlt={activeCase.after.alt[locale]}
                beforeLabel={messages.breakdown.before}
                afterLabel={messages.breakdown.after}
                aspectClassName="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[5/4]"
              />
            </div>

            <div className="lg:col-span-4 lg:pt-2">
              <div className="flex items-center gap-3 mb-5">
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-accent">
                  Case {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <span className="h-px flex-1 bg-border/80" aria-hidden="true" />
              </div>

              <h3 className="text-2xl sm:text-[2rem] leading-[1.08] tracking-[-0.03em] font-semibold text-fg max-w-[14ch] sm:max-w-[16ch]">
                {activeCase.title[locale]}
              </h3>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="mt-7 space-y-6"
              >
                <motion.div variants={staggerItem} className="border-t border-border/80 pt-4">
                  <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-fg-subtle mb-2.5">
                    {messages.breakdown.problem}
                  </p>
                  <p className="text-sm sm:text-[15px] text-fg-muted leading-[1.75] max-w-[34ch]">
                    {activeCase.problem[locale]}
                  </p>
                </motion.div>

                <motion.div variants={staggerItem} className="border-t border-border/80 pt-4">
                  <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-fg-subtle mb-3">
                    {messages.breakdown.adjustments}
                  </p>
                  <ul className="space-y-2.5">
                    {activeCase.adjustments[locale].map((adj) => (
                      <li key={adj} className="flex items-start gap-3 text-sm text-fg-muted leading-[1.65]">
                        <span className="mt-[0.6rem] h-px w-3.5 bg-accent/80 shrink-0" aria-hidden="true" />
                        <span>{adj}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  variants={staggerItem}
                  className="rounded-lg border border-accent/15 bg-accent/[0.05] p-4 sm:p-5"
                >
                  <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-accent mb-2.5">
                    {messages.breakdown.result}
                  </p>
                  <p className="text-sm sm:text-[15px] text-fg leading-[1.75] max-w-[34ch]">
                    {activeCase.result[locale]}
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </SectionShell>
  );
}
