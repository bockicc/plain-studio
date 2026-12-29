import type { ReactNode } from 'react';
import { LocaleProvider } from './i18n';
import { ThemeProvider } from './theme';
import { MotionProvider } from './motion';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <MotionProvider>{children}</MotionProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}
