import { motion } from 'motion/react';
import type { GalleryItem, Locale } from '../../types';
import { cn } from '../../lib/cn';
import { BeforeAfterSlider } from './BeforeAfterSlider';

type GalleryDisplayMode = 'static' | 'compare-inline' | 'lightbox';

type Props = {
  item: GalleryItem;
  locale: Locale;
  categoryLabel: string;
  viewLabel: string;
  compareLabel: string;
  beforeLabel: string;
  afterLabel: string;
  /** Future-ready switch: static now, compare-inline for compare items, lightbox later. */
  displayMode?: GalleryDisplayMode;
  onOpen?: () => void;
  /** Optional override for layout-driven mosaic slots (decoupled from image aspect metadata). */
  mediaAspectClassName?: string;
  className?: string;
};

const aspectClass: Record<string, string> = {
  portrait: 'aspect-[4/5]',
  landscape: 'aspect-[5/4] xl:aspect-[4/3]',
  square: 'aspect-square',
};

export function GalleryCard({
  item,
  locale,
  categoryLabel,
  viewLabel,
  compareLabel,
  beforeLabel,
  afterLabel,
  displayMode = 'static',
  onOpen,
  mediaAspectClassName,
  className,
}: Props) {
  const showInlineCompare = displayMode === 'compare-inline' && item.compare;
  const mediaAspect = mediaAspectClassName ?? aspectClass[item.aspect] ?? aspectClass.landscape;

  return (
    <motion.article layout className={cn('group h-full', className)}>
      <div className={cn('relative h-full overflow-hidden rounded-lg border border-border bg-bg-muted transition-shadow duration-300', onOpen && 'focus-within:ring-2 focus-within:ring-ring/60 focus-within:ring-offset-2 focus-within:ring-offset-bg')}>
        {showInlineCompare && item.compare ? (
          <div className="p-2 sm:p-3">
            <BeforeAfterSlider
              beforeSrc={item.compare.before.src}
              beforeFallbackSrc={item.compare.before.fallbackSrc}
              afterSrc={item.compare.after.src}
              afterFallbackSrc={item.compare.after.fallbackSrc}
              beforeAlt={item.compare.before.alt[locale]}
              afterAlt={item.compare.after.alt[locale]}
              beforeLabel={beforeLabel}
              afterLabel={afterLabel}
              aspectClassName={mediaAspect}
            />
          </div>
        ) : (
          <div className={cn('relative overflow-hidden', mediaAspect)}>
            <img
              src={item.image.src}
              alt={item.image.alt[locale]}
              loading="lazy"
              decoding="async"
              onError={(e) => {
                const img = e.currentTarget;
                if (img.dataset.fallbackApplied || !item.image.fallbackSrc) return;
                img.dataset.fallbackApplied = 'true';
                img.src = item.image.fallbackSrc;
              }}
              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035] group-focus-within:scale-[1.035]"
              sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
            {/* Bottom scrim behind kicker/title for legibility over bright photos */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-black/34 to-black/0 opacity-92 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/42 via-black/10 to-transparent opacity-80" />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/0 group-hover:ring-white/10 group-focus-within:ring-white/10 transition-all duration-500" />
          </div>
        )}

        <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2">
          <span className="font-mono text-[10px] leading-none tracking-[0.1em] uppercase font-medium rounded-sm bg-black/58 text-white/92 px-2.5 py-1.5 backdrop-blur-md border border-white/12 shadow-[0_1px_8px_rgba(0,0,0,0.18)]">
            {categoryLabel}
          </span>
          {item.compare && displayMode !== 'compare-inline' && (
            <span className="font-mono text-[10px] leading-none tracking-[0.1em] uppercase font-medium rounded-sm bg-black/42 text-white/90 px-2.5 py-1.5 backdrop-blur-md border border-white/12">
              {compareLabel}
            </span>
          )}
        </div>

        <div className={cn(
          'absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4',
          showInlineCompare && 'relative inset-auto bg-bg-muted'
        )}>
          <div className={cn('min-w-0 transition-transform duration-500', !showInlineCompare && 'translate-y-1.5 group-hover:translate-y-0 group-focus-within:translate-y-0')}>
            <p className={cn('font-mono-label text-[10px] mb-2', showInlineCompare ? 'text-fg-subtle' : 'text-white/72')}>{item.location[locale]}</p>
            <h3 className={cn('text-lg sm:text-xl tracking-[-0.02em] font-medium', showInlineCompare ? 'text-fg' : 'text-white drop-shadow-[0_1px_10px_rgba(0,0,0,0.35)]')}>{item.title[locale]}</h3>
            <p className={cn(
              'mt-2 text-sm max-w-[30ch] transition-opacity duration-500 delay-75',
              showInlineCompare ? 'text-fg-muted opacity-100' : 'text-white/76 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'
            )}>
              {item.note[locale]}
            </p>
          </div>
          {!showInlineCompare && (
            <div className="shrink-0 mb-1">
              <span className={cn(
                'inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/28 bg-black/24 text-white backdrop-blur-sm transition-all duration-300',
                'group-hover:bg-white group-hover:text-black group-hover:border-white group-focus-within:bg-white group-focus-within:text-black group-focus-within:border-white'
              )}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          )}
        </div>

        {onOpen && !showInlineCompare && (
          <button
            type="button"
            aria-label={`${viewLabel}: ${item.title[locale]}`}
            onClick={onOpen}
            className="absolute inset-0 z-20 cursor-pointer focus-visible:outline-none"
          >
            <span className="sr-only">{viewLabel}</span>
          </button>
        )}
      </div>
    </motion.article>
  );
}
