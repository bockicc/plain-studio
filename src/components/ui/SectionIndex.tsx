import { cn } from '../../lib/cn';

export function SectionIndex({ index, label, className }: { index: string; label: string; className?: string }) {
  return (
    <div className={cn('flex items-center gap-4 text-fg-muted', className)}>
      <span className="font-mono-label text-accent">{index}</span>
      <span className="h-px w-10 bg-border-strong/70" aria-hidden="true" />
      <span className="font-mono-label">{label}</span>
    </div>
  );
}
