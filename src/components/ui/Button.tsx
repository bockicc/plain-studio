import { motion, type HTMLMotionProps } from 'motion/react';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'sm';

type Props = HTMLMotionProps<'button'> & {
  variant?: Variant;
  size?: Size;
};

const base = 'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-300 focus-visible:outline-offset-4 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap';
const variants: Record<Variant, string> = {
  primary: 'bg-fg text-bg hover:bg-accent-strong border border-transparent',
  secondary: 'bg-transparent text-fg border border-border hover:border-border-strong hover:bg-bg-muted/70',
  ghost: 'bg-transparent text-fg-muted hover:text-fg hover:bg-bg-muted/60 border border-transparent',
};
const sizes: Record<Size, string> = {
  md: 'h-12 px-6 text-sm',
  sm: 'h-10 px-4 text-sm',
};

export function Button({ variant = 'primary', size = 'md', className, ...props }: Props) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.2 }}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

type AnchorProps = HTMLMotionProps<'a'> & { variant?: Variant; size?: Size };
export function ButtonLink({ variant = 'primary', size = 'md', className, ...props }: AnchorProps) {
  return (
    <motion.a
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.2 }}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}
