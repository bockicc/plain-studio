import { motion, useReducedMotion } from 'motion/react';
import { useScrollProgress } from '../../hooks/useScrollProgress';

export function ScrollProgress() {
  const { scaleX } = useScrollProgress();
  const reduced = useReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[70] h-[2px] origin-left bg-accent"
      style={{ scaleX: reduced ? 1 : scaleX, opacity: reduced ? 0.35 : 1 }}
    />
  );
}
