import { motion } from 'motion/react';
import { SectionShell } from '../layout/SectionShell';
import { useLocale } from '../../i18n';

export function StandardsSection() {
  const { messages } = useLocale();
  return (
    <SectionShell
      id="standards"
      index={messages.standards.index}
      eyebrow={messages.standards.eyebrow}
      title={messages.standards.title}
      intro={messages.standards.intro}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {messages.standards.items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            className="group rounded-lg border border-border bg-bg-elevated/40 p-6 sm:p-7 transition-colors duration-300 hover:border-border-strong hover:bg-bg-elevated/80 flex flex-col"
          >
            <div className="mb-6">
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-accent">0{i + 1}</span>
            </div>

            <h3 className="text-xl sm:text-2xl tracking-[-0.02em] mb-3 text-fg">{item.title}</h3>
            <p className="text-sm sm:text-base text-fg-muted leading-relaxed max-w-[36ch]">{item.body}</p>

            <div className="mt-6 pt-4 border-t border-border/60 flex items-start gap-3">
              <span className="mt-[0.55rem] h-px w-3 bg-accent/70 shrink-0" aria-hidden="true" />
              <p className="font-mono text-[10px] sm:text-[11px] leading-[1.7] tracking-[0.04em] text-fg-subtle">
                {item.instead}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
