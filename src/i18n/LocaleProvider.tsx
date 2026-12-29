import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { en } from './locales/en';
import { sr } from './locales/sr';
import type { Locale, Messages } from './types';

const STORAGE_KEY = 'plain-studio:locale';

const messagesByLocale: Record<Locale, Messages> = { en, sr };

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  messages: Messages;
};

export const LocaleContext = createContext<LocaleContextValue | null>(null);

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'en' || stored === 'sr') return stored;
  return 'en';
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale]);

  const setLocale = useCallback((next: Locale) => setLocaleState(next), []);
  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === 'en' ? 'sr' : 'en'));
  }, []);

  const value = useMemo(
    () => ({ locale, setLocale, toggleLocale, messages: messagesByLocale[locale] }),
    [locale, setLocale, toggleLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
