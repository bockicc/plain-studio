import { motion } from 'motion/react';
import { SectionShell } from '../layout/SectionShell';
import { useLocale } from '../../i18n';

export function ScopeSection() {
  const { messages } = useLocale();

  const blocks = [
    {
      kicker: messages.scope.activeKicker,
      title: messages.scope.activeTitle,
      badge: messages.scope.activeBadge,
      items: messages.scope.activeItems,
      active: true,
    },
    {
      kicker: messages.scope.futureKicker,
      title: messages.scope.futureTitle,
      badge: messages.scope.futureBadge,
      items: messages.scope.futureItems,
      active: false,
      note: messages.scope.futureNote,
    },
  ];

  return (
    <SectionShell
      id="scope"
      index={messages.scope.index}
      eyebrow={messages.scope.eyebrow}
      title={messages.scope.title}
      intro={messages.scope.intro}
      className="bg-bg-muted/35 border-y border-border/50"
    >
      <div className="grid gap-5 lg:grid-cols-2">
        {blocks.map((block, i) => (
          <motion.div
            key={block.title}
            initial={{ opacity: 0, y: 30, x: i === 0 ? -10 : 10 }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
            className={[
              'rounded-lg border p-6 sm:p-8',
              block.active ? 'bg-bg-elevated/60 border-border-strong/60' : 'bg-transparent border-border',
            ].join(' ')}
          >
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3 mb-8">
              <div className="min-w-0">
                <p className="font-mono-label text-[10px] text-fg-subtle mb-3">{block.kicker}</p>
                <h3 className="text-2xl sm:text-3xl tracking-[-0.02em]">{block.title}</h3>
              </div>
              <span
                className={[
                  'font-mono-label text-[10px] px-3 py-2 rounded-full border whitespace-nowrap shrink-0',
                  block.active
                    ? 'text-accent border-accent/35 bg-accent/5'
                    : 'text-fg-muted border-border bg-bg-muted/40',
                ].join(' ')}
              >
                {block.badge}
              </span>
            </div>

            <ul className="space-y-4">
              {block.items.map((item, idx) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.15 + idx * 0.06 }}
                  className="flex items-start gap-4 text-sm sm:text-base"
                >
                  <span className={['mt-2 h-1.5 w-1.5 rounded-full shrink-0', block.active ? 'bg-accent' : 'bg-fg-subtle/50'].join(' ')} aria-hidden="true" />
                  <span className={block.active ? 'text-fg' : 'text-fg-muted'}>{item}</span>
                </motion.li>
              ))}
            </ul>

            {block.note ? (
              <p className="mt-8 pt-5 border-t border-border text-sm text-fg-muted leading-relaxed">
                {block.note}
              </p>
            ) : null}
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
