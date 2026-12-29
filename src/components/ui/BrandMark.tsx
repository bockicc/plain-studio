import { cn } from '../../lib/cn';

type Props = {
  className?: string;
};

/**
 * Plain Studio PS monogram: interlocking P/S with a calibration accent.
 * Main strokes use currentColor for overHero/light/dark contrast.
 */
export function BrandMark({ className }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={cn('h-[22px] w-[22px] sm:h-[24px] sm:w-[24px] shrink-0', className)}
    >
      {/* P */}
      <path
        d="M6.75 18.5V5.5H12.1C14.35 5.5 15.9 6.95 15.9 8.95C15.9 10.95 14.35 12.4 12.1 12.4H6.75"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* S top arm (interlocks into P) */}
      <path
        d="M17.25 7.85C16.55 6.35 15.15 5.5 13.35 5.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* S body */}
      <path
        d="M10.1 12.4H13.35C15.55 12.4 17.25 13.75 17.25 15.85C17.25 17.95 15.55 19.2 13.25 19.2H9.7C8.55 19.2 7.55 18.85 6.75 18.2"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Calibration accent at the P/S intersection */}
      <circle cx="12.15" cy="12.4" r="1.05" fill="#5F8F98" />
    </svg>
  );
}
