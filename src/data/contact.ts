import type { InquiryType } from '../types';

export const INQUIRY_OPTIONS: { id: InquiryType; label: { en: string; sr: string } }[] = [
  { id: 'project', label: { en: 'Project inquiry', sr: 'Upit za projekat' } },
  { id: 'single', label: { en: 'Single-photo test', sr: 'Probna obrada jedne fotografije' } },
  { id: 'series', label: { en: 'Series editing', sr: 'Obrada serije' } },
];

export const CONTACT_LIMITS = {
  nameMax: 80,
  emailMax: 120,
  messageMax: 1200,
  messageMin: 20,
} as const;
