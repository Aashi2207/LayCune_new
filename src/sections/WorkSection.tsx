import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import GhostButton from '../components/GhostButton';
import { CASE_STUDIES } from '../data/site';
import type { CaseStudy } from '../data/site';

type CardProps = {
  study: CaseStudy;
  index: number;
  total: number;
  progress: MotionValue<number>;
};

function Card({ study, index, total, progress }: CardProps) {
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const range: [number, number] = [index / total, 1];
  const scale = useTransform(progress, range, [1, targetScale]);

  return (
    <div className="sticky top-24 flex h-[85vh] items-start justify-center md:top-32">
      <motion.article
        style={{ scale, top: `${index * 28}px` }}
        className="relative w-full max-w-6xl rounded-[32px] border-2 border-navyLt bg-surface p-4 sm:rounded-[44px] sm:p-6 md:rounded-[56px] md:p-8"
      >
        {/* Header row */}
        <div className="mb-5 flex flex-col gap-4 px-2 sm:mb-6 md:flex-row md:items-center md:justify-between md:gap-8">
          <div className="flex items-center gap-4 sm:gap-6">
            <span
              className="font-black leading-none text-gold"
              style={{ fontSize: 'clamp(2.2rem, 7vw, 92px)' }}
            >
              {study.number}
            </span>
            <div>
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.25em] text-gold sm:text-xs">
                {study.category}
              </p>
              <h3
                className="font-semibold uppercase leading-tight tracking-tight text-mist"
                style={{ fontSize: 'clamp(1.05rem, 2.4vw, 2rem)' }}
              >
                {study.name}
              </h3>
            </div>
          </div>

          <div className="flex shrink-0 items-center">
            <GhostButton label="View case study" />
          </div>
        </div>

        {/* Copy */}
        <div className="mb-5 flex flex-col gap-2 px-2 sm:mb-6 md:flex-row md:items-end md:justify-between md:gap-10">
          <p className="max-w-2xl text-sm font-light leading-relaxed text-muted sm:text-base">
            {study.summary}
          </p>
          <p className="shrink-0 text-sm font-medium text-goldLt sm:text-base">{study.result}</p>
        </div>

        {/* Image grid */}
        <div className="flex gap-3 sm:gap-4">
          <div className="flex w-[40%] flex-col gap-3 sm:gap-4">
            <img
              src={study.images[0]}
              alt=""
              aria-hidden
              loading="lazy"
              className="w-full rounded-[24px] object-cover sm:rounded-[34px] md:rounded-[44px]"
              style={{ height: 'clamp(90px, 14vw, 200px)' }}
            />
            <img
              src={study.images[1]}
              alt=""
              aria-hidden
              loading="lazy"
              className="w-full rounded-[24px] object-cover sm:rounded-[34px] md:rounded-[44px]"
              style={{ height: 'clamp(110px, 19vw, 290px)' }}
            />
          </div>
          <div className="w-[60%]">
            <img
              src={study.images[2]}
              alt=""
              aria-hidden
              loading="lazy"
              className="w-full rounded-[24px] object-cover sm:rounded-[34px] md:rounded-[44px]"
              style={{ height: 'clamp(212px, 34.5vw, 506px)' }}
            />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

/** Sticky card stack — each card scales down as the next one settles on top. */
export default function WorkSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="work"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-ink px-4 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-6 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-28"
    >
      <FadeIn as="h2" delay={0} y={40}>
        <span
          className="hero-heading mb-10 block text-center font-black uppercase leading-none tracking-tight sm:mb-14"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Work
        </span>
      </FadeIn>

      <div ref={containerRef}>
        {CASE_STUDIES.map((study, i) => (
          <Card
            key={study.number}
            study={study}
            index={i}
            total={CASE_STUDIES.length}
            progress={scrollYProgress}
          />
        ))}
      </div>

      <p className="pb-16 pt-6 text-center text-xs font-light uppercase tracking-widest text-muted">
        Illustrative engagements — replace with your own before launch
      </p>
    </section>
  );
}
