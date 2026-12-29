import { motion } from 'motion/react';
import { useLocale } from '../../i18n';
import { useTheme } from '../../theme';
import { cn } from '../../lib/cn';

type Props = {
  className?: string;
  tone?: 'default' | 'hero';
};

function SunIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 2.5V5M12 19V21.5M4.22 4.22L5.99 5.99M18.01 18.01L19.78 19.78M2.5 12H5M19 12H21.5M4.22 19.78L5.99 18.01M18.01 5.99L19.78 4.22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.5 14.4A7.8 7.8 0 0 1 9.6 3.5a6.8 6.8 0 1 0 10.9 10.9Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export function ThemeToggle({ className, tone = 'default' }: Props) {
  const { theme, toggleTheme } = useTheme();
  const { messages } = useLocale();
  const isDark = theme === 'dark';
  const hero = tone === 'hero';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? messages.controls.switchToLight : messages.controls.switchToDark}
      aria-pressed={isDark}
      className={cn(
        'relative inline-flex h-9 w-[76px] items-center rounded-full border px-1 backdrop-blur-md transition-colors duration-300 focus-visible:outline-offset-4',
        hero
          ? 'border-white/14 bg-black/14 hover:border-white/28'
          : 'border-border/80 bg-bg-elevated/55 hover:border-border-strong',
        className,
      )}
    >
      <span className="sr-only">{messages.controls.theme}</span>
      <motion.span
        className={cn(
          'absolute left-1 top-1 h-7 w-7 rounded-full border shadow-sm transition-colors duration-300',
          hero
            ? 'bg-white/14 border-white/28'
            : 'bg-bg-elevated border-border-strong/70',
        )}
        animate={{ x: isDark ? 0 : 34 }}
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
      />
      <span className="relative z-10 grid w-full grid-cols-2 items-center">
        <span
          className={cn(
            'flex h-7 items-center justify-center transition-colors duration-300',
            hero ? (isDark ? 'text-white' : 'text-white/58') : isDark ? 'text-fg' : 'text-fg-subtle',
          )}
        >
          <MoonIcon />
        </span>
        <span
          className={cn(
            'flex h-7 items-center justify-center transition-colors duration-300',
            hero ? (!isDark ? 'text-white' : 'text-white/58') : !isDark ? 'text-fg' : 'text-fg-subtle',
          )}
        >
          <SunIcon />
        </span>
      </span>
    </button>
  );
}
