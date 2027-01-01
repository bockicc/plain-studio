import { motion, useReducedMotion } from 'motion/react';
import { useScrollProgress } from '../../hooks/useScrollProgress';

export function ScrollProgress() {
  const { scaleX } = useScrollProgress();
  const reduced = useReducedMotion();

  // Reduced motion: hide animated progress indicator instead of showing a misleading static/full bar.
  if (reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[70] h-[2px] origin-left bg-accent"
      style={{ scaleX }}
    />
  );
}
