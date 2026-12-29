import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { Container } from '../ui/Container';
import { SectionIndex } from '../ui/SectionIndex';
import { fadeUp, staggerContainer } from '../../motion/variants';
import { cn } from '../../lib/cn';

type Props = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
  headerClassName?: string;
};

export function SectionShell({ id, index, eyebrow, title, intro, children, className, headerClassName }: Props) {
  return (
    <section id={id} className={cn('section-pad relative scroll-mt-24 sm:scroll-mt-28', className)}>
      <Container>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
          className="space-y-10 md:space-y-14"
        >
          <div className={cn('grid gap-6 md:grid-cols-12 md:gap-8 items-end', headerClassName)}>
            <motion.div variants={fadeUp} className="md:col-span-7 space-y-4">
              <SectionIndex index={index} label={eyebrow} />
              <h2 className="text-3xl sm:text-4xl lg:text-5xl leading-[1.02] tracking-[-0.03em] max-w-[12ch] sm:max-w-[14ch]">
                {title}
              </h2>
            </motion.div>
            {intro ? (
              <motion.p variants={fadeUp} className="md:col-span-5 text-base sm:text-lg text-fg-muted leading-relaxed max-w-[38ch] md:justify-self-end">
                {intro}
              </motion.p>
            ) : null}
          </div>
          {children}
        </motion.div>
      </Container>
    </section>
  );
}
