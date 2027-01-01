import { useEffect } from 'react';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { SkipLink } from './components/layout/SkipLink';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { HeroSection } from './components/sections/HeroSection';
import { SelectedEditsSection } from './components/sections/SelectedEditsSection';
import { BreakdownSection } from './components/sections/BreakdownSection';
import { StandardsSection } from './components/sections/StandardsSection';
import { ScopeSection } from './components/sections/ScopeSection';
import { CatalogSection } from './components/sections/CatalogSection';
import { FaqSection } from './components/sections/FaqSection';
import { ContactSection } from './components/sections/ContactSection';
import { useLocale } from './i18n';

const SITE_URL = 'https://plainstudio.rs';
const DEFAULT_OG_IMAGE = `${SITE_URL}/images/brand/og-default.png`;

function setMetaByName(name: string, content: string) {
  const meta = document.querySelector(`meta[name="${name}"]`);
  if (meta) meta.setAttribute('content', content);
}

function setMetaByProperty(property: string, content: string) {
  const meta = document.querySelector(`meta[property="${property}"]`);
  if (meta) meta.setAttribute('content', content);
}

export default function App() {
  const { messages, locale } = useLocale();

  useEffect(() => {
    document.title = messages.meta.title;
    setMetaByName('description', messages.meta.description);
    setMetaByName('twitter:title', messages.meta.title);
    setMetaByName('twitter:description', messages.meta.description);
    setMetaByName('twitter:image', DEFAULT_OG_IMAGE);
    setMetaByProperty('og:title', messages.meta.title);
    setMetaByProperty('og:description', messages.meta.description);
    setMetaByProperty('og:url', `${SITE_URL}/`);
    setMetaByProperty('og:image', DEFAULT_OG_IMAGE);
    setMetaByProperty('og:locale', locale === 'sr' ? 'sr_RS' : 'en_US');
  }, [messages, locale]);

  return (
    <div className="min-h-screen bg-bg text-fg">
      <SkipLink />
      <ScrollProgress />
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <SelectedEditsSection />
        <BreakdownSection />
        <StandardsSection />
        <ScopeSection />
        <CatalogSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
