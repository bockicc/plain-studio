import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SectionShell } from '../layout/SectionShell';
import { useLocale } from '../../i18n';
import { FAQ_ITEMS } from '../../data/faq';
import { cn } from '../../lib/cn';

export function FaqSection() {
  const { messages, locale } = useLocale();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <SectionShell
      id="faq"
      index={messages.faq.index}
      eyebrow={messages.faq.eyebrow}
      title={messages.faq.title}
      intro={messages.faq.intro}
      className="bg-bg-muted/35 border-y border-border/50"
    >
      <div className="max-w-[980px]">
        {FAQ_ITEMS.map((item, i) => {
          const open = openId === item.id;
          const contentId = `faq-panel-${item.id}`;
          const buttonId = `faq-button-${item.id}`;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-6% 0px' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}
              className="border-b border-border"
            >
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={open ? contentId : undefined}
                onClick={() => setOpenId(open ? null : item.id)}
                className="flex w-full items-start justify-between gap-6 py-6 sm:py-7 text-left group"
              >
                <div className="flex items-start gap-4 sm:gap-6">
                  <span className="font-mono-label text-[10px] text-fg-subtle pt-1.5 min-w-[2ch]">0{i + 1}</span>
                  <span className={cn('text-lg sm:text-xl tracking-[-0.01em] transition-colors duration-300', open ? 'text-fg' : 'text-fg-muted group-hover:text-fg')}>
                    {item.question[locale]}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className={cn(
                    'relative mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                    open ? 'border-accent/40 text-accent bg-accent/5' : 'border-border text-fg-muted group-hover:border-border-strong group-hover:text-fg',
                  )}
                >
                  <span className="absolute h-px w-3.5 bg-current" />
                  <motion.span
                    className="absolute h-3.5 w-px bg-current"
                    animate={{ scaleY: open ? 0 : 1, opacity: open ? 0 : 1 }}
                    transition={{ duration: 0.25 }}
                  />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    id={contentId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-7 pl-10 sm:pl-[3.5rem] pr-12 sm:pr-16">
                      <p className="text-sm sm:text-base text-fg-muted leading-relaxed max-w-[68ch]">
                        {item.answer[locale]}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </SectionShell>
  );
}
