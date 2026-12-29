export type Locale = 'en' | 'sr';

export type NavItem = {
  id: string;
  href: `#${string}`;
  labelKey: 'work' | 'breakdown' | 'standards' | 'scope' | 'catalog' | 'faq' | 'contact';
};

export type SectionMeta = {
  id: string;
  index: string;
};
