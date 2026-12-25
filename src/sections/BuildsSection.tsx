import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import GhostButton from '../components/GhostButton';
import { BUILDS } from '../data/site';
import type { Build } from '../data/site';

type CardProps = {
  build: Build;
  index: number;
  total: number;
  progress: MotionValue<number>;
};

function Card({ build, index, total, progress }: CardProps) {
  // Cards behind the top of the stack shrink slightly. The step is divided by
  // the stack depth so adding a card never squashes the first one.
  const targetScale = 1 - (total - 1 - index) * (0.06 / Math.max(total - 1, 1));
  const range: [number, number] = [index / total, 1];
  const scale = useTransform(progress, range, [1, targetScale]);

  const cardRef = useRef<HTMLElement>(null);
  const [cardHeight, setCardHeight] = useState(0);

  useLayoutEffect(() => {
    const node = cardRef.current;
    if (!node) return;
    const measure = () => setCardHeight(node.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // A card taller than the screen sticks by its bottom edge instead of its top,
  // so it is always read to the end before the next card slides over it.
  const stickyTop = `min(calc(var(--stack-top) + ${index * 26}px), calc(100svh - ${cardHeight + 24}px))`;

  return (
    <div
      className="sticky mb-7 flex items-start justify-center [--stack-top:96px] md:[--stack-top:112px]"
      style={{ top: stickyTop }}
    >
      <motion.article
        ref={cardRef}
        style={{ scale }}
        className="relative w-full max-w-6xl rounded-[28px] border-2 border-navyLt bg-surface p-5 sm:rounded-[40px] sm:p-7 md:rounded-[52px] md:p-9"
      >
        {/* Number + heading */}
        <div className="flex items-start gap-4 sm:gap-6 md:gap-8">
          <span
            className="shrink-0 font-black leading-none text-gold"
            style={{ fontSize: 'clamp(2rem, 5.5vw, 76px)' }}
          >
            {build.number}
          </span>

          <div className="pt-1">
            <p className="text-[0.62rem] font-medium uppercase tracking-[0.28em] text-gold sm:text-[0.7rem]">
              {build.kicker}
            </p>
            <h3
              className="mt-2 max-w-3xl font-semibold leading-snug tracking-tight text-mist"
              style={{ fontSize: 'clamp(1.05rem, 2.1vw, 1.85rem)' }}
            >
              {build.title}
            </h3>
          </div>
        </div>

        {/* Description + the everyday scenario it replaces */}
        <div className="mt-5 flex flex-col gap-5 md:mt-6 md:flex-row md:gap-10">
          <p className="max-w-2xl text-sm font-light leading-relaxed text-muted sm:text-[0.95rem]">
            {build.description}
          </p>

          <div className="rounded-2xl bg-navy/50 p-4 md:max-w-md md:p-5">
            <p className="text-[0.6rem] font-medium uppercase tracking-[0.24em] text-gold">
              What that looks like
            </p>
            <p className="mt-2 text-sm font-light leading-relaxed text-mist">{build.scenario}</p>
          </div>
        </div>

        {/* Flow diagram. Scrollable on narrow screens so the labels stay legible
            instead of shrinking into noise. */}
        <div className="mt-5 overflow-x-auto md:mt-7">
          <img
            src={build.image}
            alt=""
            aria-hidden
            loading="lazy"
            className="w-full min-w-[560px] rounded-[20px] sm:rounded-[28px] md:rounded-[36px]"
            width={980}
            height={250}
          />
        </div>

        {/* Capability chips + CTA */}
        <div className="mt-5 flex flex-col gap-4 md:mt-6 md:flex-row md:items-center md:justify-between md:gap-8">
          <ul className="flex flex-wrap gap-2">
            {build.features.map((feature) => (
              <li
                key={feature}
                className="rounded-full border border-navyLt px-3 py-1.5 text-[0.7rem] font-light tracking-wide text-muted sm:text-xs"
              >
                {feature}
              </li>
            ))}
          </ul>

          <div className="shrink-0">
            <GhostButton label="Talk to us" service={build.kicker} />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

/** Sticky card stack — each card scales down as the next one settles on top. */
export default function BuildsSection() {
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
          className="hero-heading block text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(2.6rem, 9.5vw, 132px)' }}
        >
          Things we build
        </span>
      </FadeIn>

      <FadeIn delay={0.15} y={20}>
        <p
          className="mx-auto mt-5 mb-10 max-w-2xl text-center font-light leading-relaxed text-muted sm:mb-14 md:mt-6"
          style={{ fontSize: 'clamp(0.9rem, 1.4vw, 1.1rem)' }}
        >
          Practical AI, automation and digital systems for the work your business actually does.
        </p>
      </FadeIn>

      <div ref={containerRef}>
        {BUILDS.map((build, i) => (
          <Card
            key={build.number}
            build={build}
            index={i}
            total={BUILDS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>

      <div className="pb-16" />
    </section>
  );
}
