import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../../lib/cn';

type Props = {
  beforeSrc: string;
  beforeFallbackSrc?: string;
  afterSrc: string;
  afterFallbackSrc?: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
  className?: string;
  aspectClassName?: string;
};

export function BeforeAfterSlider({
  beforeSrc,
  beforeFallbackSrc,
  afterSrc,
  afterFallbackSrc,
  beforeAlt,
  afterAlt,
  beforeLabel,
  afterLabel,
  className,
  aspectClassName = 'aspect-[4/5] sm:aspect-[5/4]',
}: Props) {
  const [position, setPosition] = useState(52);
  const [width, setWidth] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setWidth(el.getBoundingClientRect().width);
    update();
    const ro = new ResizeObserver(() => update());
    ro.observe(el);
    window.addEventListener('resize', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(92, Math.max(8, next)));
  };

  const handleFallback = (fallbackSrc?: string) => (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.dataset.fallbackApplied || !fallbackSrc) return;
    img.dataset.fallbackApplied = 'true';
    img.src = fallbackSrc;
  };

  return (
    <div className={cn('group relative overflow-hidden rounded-lg border border-border bg-bg-muted shadow-[0_8px_30px_rgba(0,0,0,0.12)]', className)}>
      <div
        ref={containerRef}
        className={cn('relative w-full select-none touch-none cursor-ew-resize', aspectClassName)}
        onPointerMove={(e) => {
          if (e.buttons !== 1) return;
          updateFromClientX(e.clientX);
        }}
        onPointerDown={(e) => {
          (e.currentTarget as HTMLDivElement).setPointerCapture?.(e.pointerId);
          updateFromClientX(e.clientX);
        }}
      >
        <img src={afterSrc} alt={afterAlt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" onError={handleFallback(afterFallbackSrc)} />
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}>
          <img
            src={beforeSrc}
            alt={beforeAlt}
            className="absolute inset-0 h-full max-w-none object-cover"
            style={{ width: width || '100%' }}
            loading="lazy"
            onError={handleFallback(beforeFallbackSrc)}
          />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/28 to-transparent" />

        <div className="pointer-events-none absolute left-4 top-4 z-10">
          <span className="inline-flex items-center rounded-sm bg-black/60 backdrop-blur-sm border border-white/10 px-2.5 py-1 font-mono text-[10px] leading-none tracking-[0.12em] uppercase text-white/92 shadow-[0_1px_8px_rgba(0,0,0,0.2)]">
            {beforeLabel}
          </span>
        </div>
        <div className="pointer-events-none absolute right-4 top-4 z-10">
          <span className="inline-flex items-center rounded-sm bg-black/60 backdrop-blur-sm border border-white/10 px-2.5 py-1 font-mono text-[10px] leading-none tracking-[0.12em] uppercase text-white/92 shadow-[0_1px_8px_rgba(0,0,0,0.2)]">
            {afterLabel}
          </span>
        </div>

        <motion.div
          className="pointer-events-none absolute top-0 bottom-0 z-10"
          style={{ left: `${position}%` }}
          animate={reduced ? undefined : { opacity: [0.92, 1, 0.92] }}
          transition={reduced ? undefined : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="absolute inset-y-0 left-0 w-px -translate-x-1/2 bg-white/90 shadow-[0_0_0_1px_rgba(0,0,0,0.22),0_0_18px_rgba(0,0,0,0.18)]" />
          <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/85 bg-black/42 text-white backdrop-blur-md shadow-[0_6px_18px_rgba(0,0,0,0.28)] transition-transform duration-200 group-hover:scale-105 group-active:scale-[0.98]">
            <div className="absolute inset-[3px] rounded-full border border-white/10" aria-hidden="true" />
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="relative">
              <path d="M8 7L4 12L8 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M16 7L20 12L16 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </motion.div>

        {/* Keyboard-accessible control (visually hidden). Pointer/touch drag is handled by the container. */}
        <input
          type="range"
          min={8}
          max={92}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="sr-only"
          aria-label={`${beforeLabel} / ${afterLabel} comparison`}
        />
      </div>
    </div>
  );
}
