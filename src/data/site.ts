import type { NavItem } from '../types';

export const SITE = {
  name: 'Plain Studio',
  tagline: 'Photo editing & natural color',
  email: 'contact@plainstudio.studio',
  // No personal name is used anywhere on the site.
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'work', href: '#selected-edits', labelKey: 'work' },
  { id: 'breakdown', href: '#breakdown', labelKey: 'breakdown' },
  { id: 'standards', href: '#standards', labelKey: 'standards' },
  { id: 'scope', href: '#scope', labelKey: 'scope' },
  { id: 'catalog', href: '#catalog', labelKey: 'catalog' },
  { id: 'faq', href: '#faq', labelKey: 'faq' },
  { id: 'contact', href: '#contact', labelKey: 'contact' },
];

export const SECTION_IDS = {
  hero: 'hero',
  work: 'selected-edits',
  breakdown: 'breakdown',
  standards: 'standards',
  scope: 'scope',
  catalog: 'catalog',
  faq: 'faq',
  contact: 'contact',
} as const;
