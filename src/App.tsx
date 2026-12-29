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

export default function App() {
  const { messages } = useLocale();

  useEffect(() => {
    document.title = messages.meta.title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', messages.meta.description);
  }, [messages]);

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
