import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';

type CharProps = {
  char: string;
  range: [number, number];
  progress: MotionValue<number>;
};

function Char({ char, range, progress }: CharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative inline-block">
      <span className="opacity-20">{char}</span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0">
        {char}
      </motion.span>
    </span>
  );
}

type AnimatedTextProps = {
  text: string;
  className?: string;
  style?: React.CSSProperties;
};

/** Scroll-driven, character-by-character reveal. */
export default function AnimatedText({ text, className, style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  // Keep the separators so character offsets still match the original text.
  const tokens = text.split(/(\s+)/);
  let offset = 0;

  return (
    <p ref={ref} className={className} style={style}>
      {tokens.map((token, t) => {
        const tokenStart = offset;
        offset += token.length;
        if (!token.trim()) return token;

        // Letters are inline-blocks, so without nowrap a line can break mid-word.
        return (
          <span key={t} className="whitespace-nowrap">
            {token.split('').map((char, i) => {
              const index = tokenStart + i;
              return (
                <Char
                  key={i}
                  char={char}
                  range={[index / text.length, (index + 1) / text.length]}
                  progress={scrollYProgress}
                />
              );
            })}
          </span>
        );
      })}
    </p>
  );
}
