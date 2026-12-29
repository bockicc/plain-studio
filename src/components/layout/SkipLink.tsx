import { useLocale } from '../../i18n';

export function SkipLink() {
  const { messages } = useLocale();
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-fg focus:px-4 focus:py-3 focus:text-bg focus:font-medium"
    >
      {messages.controls.skipToContent}
    </a>
  );
}
