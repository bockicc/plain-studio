import type { en } from './locales/en';

export type Locale = 'en' | 'sr';
export type Messages = typeof en;
export type MessageKey = keyof Messages;
