import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SectionShell } from '../layout/SectionShell';
import { GalleryCard } from '../ui/GalleryCard';
import { useLocale } from '../../i18n';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../../data/gallery';
import type { GalleryCategory, GalleryItem } from '../../types';
import { cn } from '../../lib/cn';

// Explicit editorial mosaic slots (decoupled from image aspect metadata).
// 12-col desktop rows: 7+5, 5+7, 7+5. Tall crops are softened on small screens to reduce
// aggressive cropping of landscape sources; final lone item spans full width on XL.
const layoutSlots = [
  { col: 'md:col-span-1 xl:col-span-7', mediaAspect: 'aspect-[4/3] xl:aspect-[4/3]' },
  { col: 'md:col-span-1 xl:col-span-5', mediaAspect: 'aspect-[4/3] xl:aspect-[4/5]' },
  { col: 'md:col-span-1 xl:col-span-5', mediaAspect: 'aspect-[4/3] xl:aspect-[4/5]' },
  { col: 'md:col-span-1 xl:col-span-7', mediaAspect: 'aspect-[4/3] xl:aspect-[4/3]' },
  { col: 'md:col-span-1 xl:col-span-7', mediaAspect: 'aspect-[4/3] xl:aspect-[4/3]' },
  { col: 'md:col-span-1 xl:col-span-5', mediaAspect: 'aspect-[4/3] xl:aspect-[4/5]' },
] as const;

const lastOddSlot = {
  col: 'md:col-span-2 xl:col-span-12',
  mediaAspect: 'aspect-[4/3] sm:aspect-[16/10] xl:aspect-[21/9]',
} as const;

export function SelectedEditsSection() {
  const { messages, locale } = useLocale();
  const [active, setActive] = useState<GalleryCategory>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(
    () => (active === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === active)),
    [active],
  );

  const selectedItem: GalleryItem | null = useMemo(
    () => (selectedId ? GALLERY_ITEMS.find((i) => i.id === selectedId) ?? null : null),
    [selectedId],
  );

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedId(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedItem]);

  return (
    <SectionShell
      id="selected-edits"
      index={messages.work.index}
      eyebrow={messages.work.eyebrow}
      title={messages.work.title}
      intro={messages.work.intro}
      className="bg-bg"
    >
      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label={messages.work.eyebrow}
        >
          {GALLERY_CATEGORIES.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="works-grid"
                onClick={() => setActive(cat)}
                className={cn(
                  'relative rounded-full px-4 py-2.5 font-mono text-[10px] sm:text-[11px] leading-none tracking-[0.12em] uppercase font-medium transition-all duration-300 border focus-visible:outline-offset-4',
                  isActive
                    ? 'text-bg border-fg shadow-[0_0_0_1px_var(--color-fg)]'
                    : 'text-fg-muted border-border hover:text-fg hover:border-border-strong hover:bg-bg-muted/60',
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="gallery-filter-pill"
                    className="absolute inset-0 rounded-full bg-fg"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{messages.work.filters[cat]}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Stable grid (mixed aspect ratios) to avoid masonry/column clip+jump during filter transitions */}
        <motion.div id="works-grid" layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-5 items-stretch">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => {
              const isLastOdd = filtered.length % 2 === 1 && i === filtered.length - 1;
              const slot = isLastOdd ? lastOddSlot : layoutSlots[i % layoutSlots.length];
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.985 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: Math.min(i * 0.035, 0.18) }}
                  className={cn('min-w-0', slot.col)}
                >
                  <GalleryCard
                    item={item}
                    locale={locale}
                    categoryLabel={messages.work.filters[item.category]}
                    viewLabel={messages.work.viewLabel}
                    compareLabel={messages.work.compareLabel}
                    beforeLabel={messages.breakdown.before}
                    afterLabel={messages.breakdown.after}
                    displayMode="static"
                    mediaAspectClassName={slot.mediaAspect}
                    onOpen={() => setSelectedId(item.id)}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="rounded-lg border border-dashed border-border bg-bg-elevated/40 px-6 py-10 text-center">
            <p className="font-mono-label text-[11px] text-fg-muted">{messages.work.empty}</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedItem && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-hidden={!selectedItem}
          >
            <button
              type="button"
              aria-label={messages.work.closeCase}
              className="absolute inset-0 bg-black/72 backdrop-blur-sm"
              onClick={() => setSelectedId(null)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedItem.title[locale]}
              initial={{ opacity: 0, y: 24, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.985 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full sm:max-w-6xl max-h-[92svh] overflow-auto rounded-t-2xl sm:rounded-2xl border border-white/10 bg-[#121416] shadow-2xl"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-white/10 bg-[#121416]/92 backdrop-blur-md px-4 sm:px-6 py-3">
                <div className="min-w-0">
                  <p className="font-mono-label text-[10px] text-white/55 truncate">
                    {messages.work.filters[selectedItem.category]} / {selectedItem.location[locale]}
                  </p>
                  <h3 className="text-base sm:text-lg text-white tracking-[-0.02em] truncate">{selectedItem.title[locale]}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 font-mono-label text-[10px] text-white/82 hover:bg-white/[0.1] hover:text-white transition-colors focus-visible:outline-offset-4"
                >
                  <span>{messages.nav.close}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              <div className="grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.8fr)]">
                <div className="bg-black/30 p-2 sm:p-4">
                  <div className="overflow-hidden rounded-lg border border-white/10 bg-black/20">
                    <img
                      src={selectedItem.image.src}
                      alt={selectedItem.image.alt[locale]}
                      loading="eager"
                      decoding="async"
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (img.dataset.fallbackApplied || !selectedItem.image.fallbackSrc) return;
                        img.dataset.fallbackApplied = 'true';
                        img.src = selectedItem.image.fallbackSrc;
                      }}
                      className="w-full h-auto max-h-[72svh] object-contain bg-black/20"
                      sizes="(min-width: 1024px) 70vw, 100vw"
                    />
                  </div>
                </div>

                <div className="p-5 sm:p-7 lg:p-8 flex flex-col justify-end gap-6 border-t lg:border-t-0 lg:border-l border-white/10">
                  <div>
                    <p className="font-mono-label text-[10px] text-white/50 mb-3">{messages.work.index} / {messages.work.eyebrow}</p>
                    <p className="font-mono-label text-[10px] text-white/58 mb-2">{selectedItem.location[locale]}</p>
                    <h4 className="text-2xl sm:text-3xl tracking-[-0.03em] text-white font-medium">{selectedItem.title[locale]}</h4>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/72 max-w-[38ch]">{selectedItem.note[locale]}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-5 border-t border-white/10">
                    <div>
                      <p className="font-mono-label text-[10px] text-white/45 mb-2">{messages.nav.work}</p>
                      <p className="text-sm text-white/78">{messages.work.filters[selectedItem.category]}</p>
                    </div>
                    <div>
                      <p className="font-mono-label text-[10px] text-white/45 mb-2">ID</p>
                      <p className="font-mono-label text-[11px] text-white/72">{selectedItem.id.toUpperCase()}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionShell>
  );
}
