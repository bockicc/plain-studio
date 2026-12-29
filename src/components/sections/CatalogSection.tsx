import { motion } from 'motion/react';
import { SectionShell } from '../layout/SectionShell';
import { useLocale } from '../../i18n';

export function CatalogSection() {
  const { messages } = useLocale();
  return (
    <SectionShell
      id="catalog"
      index={messages.catalog.index}
      eyebrow={messages.catalog.eyebrow}
      title={messages.catalog.title}
      intro={messages.catalog.intro}
    >
      <div className="grid gap-px bg-border/70 border border-border/70 rounded-lg overflow-hidden">
        {messages.catalog.items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-6% 0px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 }}
            className="grid md:grid-cols-12 gap-3 md:gap-6 bg-bg px-5 sm:px-7 py-6 sm:py-7 hover:bg-bg-elevated/50 transition-colors duration-300"
          >
            <div className="md:col-span-1">
              <span className="font-mono-label text-[10px] text-accent">0{i + 1}</span>
            </div>
            <div className="md:col-span-4">
              <h3 className="text-lg sm:text-xl tracking-[-0.02em]">{item.label}</h3>
            </div>
            <div className="md:col-span-7">
              <p className="text-sm sm:text-base text-fg-muted leading-relaxed max-w-[62ch]">{item.body}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
