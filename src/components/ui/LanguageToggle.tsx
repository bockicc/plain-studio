import { motion } from 'motion/react';
import { useLocale } from '../../i18n';
import { cn } from '../../lib/cn';

const options = [
  { value: 'en', label: 'EN' },
  { value: 'sr', label: 'SR' },
] as const;

type Props = {
  className?: string;
  tone?: 'default' | 'hero';
};

export function LanguageToggle({ className, tone = 'default' }: Props) {
  const { locale, setLocale, messages } = useLocale();
  const hero = tone === 'hero';

  return (
    <div
      role="radiogroup"
      aria-label={messages.controls.language}
      className={cn(
        'relative inline-flex h-9 items-center rounded-full border p-1 backdrop-blur-md transition-colors duration-300',
        hero ? 'border-white/14 bg-black/14' : 'border-border/80 bg-bg-elevated/55',
        className,
      )}
    >
      {options.map((opt) => {
        const active = locale === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setLocale(opt.value)}
            className={cn(
              'relative min-w-[42px] h-7 rounded-full px-2.5 font-mono text-[11px] tracking-[0.12em] transition-colors duration-300 focus-visible:outline-offset-4',
              hero
                ? active
                  ? 'text-white'
                  : 'text-white/62 hover:text-white'
                : active
                  ? 'text-fg'
                  : 'text-fg-muted hover:text-fg',
            )}
          >
            {active && (
              <motion.span
                layoutId={`lang-pill-${tone}`}
                className={cn(
                  'absolute inset-0 rounded-full border transition-colors duration-300',
                  hero ? 'bg-white/14 border-white/28' : 'bg-bg-elevated border-border-strong/70',
                )}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
