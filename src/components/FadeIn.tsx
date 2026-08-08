import { motion } from 'framer-motion';
import type { ReactNode, ElementType } from 'react';

type FadeInProps = {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: ElementType;
  className?: string;
  style?: React.CSSProperties;
};

// Cache the generated motion components — calling motion.create() during
// render would produce a new component type each pass and remount the subtree.
const motionCache = new Map<ElementType, ElementType>();

function getMotionTag(as: ElementType): ElementType {
  const cached = motionCache.get(as);
  if (cached) return cached;
  const created = motion.create(as as never) as ElementType;
  motionCache.set(as, created);
  return created;
}

export default function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className,
  style,
}: FadeInProps) {
  const MotionTag = getMotionTag(as);

  return (
    <MotionTag
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </MotionTag>
  );
}
