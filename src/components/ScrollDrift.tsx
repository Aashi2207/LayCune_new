import { useRef } from 'react';
import type { ReactNode } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

/** Pixels of page scroll over which the movement plays out. */
const SCROLL_RANGE = 600;

/**
 * The touch counterpart of Magnet: children lean, sink and shrink a little as
 * the page scrolls away, and float gently while it is still.
 */
export default function ScrollDrift({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref);
  const reduceMotion = useReducedMotion();

  const { scrollY } = useScroll();
  const progress = useTransform(scrollY, [0, SCROLL_RANGE], [0, 1]);
  // Slightly bouncy, so he settles after the thumb stops instead of halting dead.
  const eased = useSpring(progress, { stiffness: 140, damping: 16, mass: 0.6 });

  // Shrinking from the top edge cancels the downward drift at the chin, which
  // keeps the portrait clear of the text underneath on small screens.
  const y = useTransform(eased, [0, 1], [0, 48]);
  const scale = useTransform(eased, [0, 1], [1, 0.84]);
  const rotate = useTransform(eased, [0, 1], [0, -14]);

  if (reduceMotion) return <div>{children}</div>;

  return (
    <motion.div ref={ref} style={{ y, scale, transformOrigin: '50% 0%' }}>
      <motion.div style={{ rotate }}>
        <motion.div
          animate={isInView ? { y: [0, -8, 0] } : { y: 0 }}
          transition={isInView ? { duration: 4.5, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
