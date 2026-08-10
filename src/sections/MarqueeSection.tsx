import { useEffect, useRef, useState } from 'react';
import { CAPABILITIES } from '../data/site';

// Alternate the two rows so each carries a mix of AI and web capabilities
// rather than one row of each.
const ROW_ONE = CAPABILITIES.filter((_, i) => i % 2 === 0);
const ROW_TWO = CAPABILITIES.filter((_, i) => i % 2 === 1);

type Tile = { label: string; src: string };

function Row({ tiles, offset, reverse }: { tiles: Tile[]; offset: number; reverse: boolean }) {
  const tripled = [...tiles, ...tiles, ...tiles];
  const shift = reverse ? -(offset - 200) : offset - 200;

  return (
    <div className="flex gap-3" style={{ transform: `translateX(${shift}px)`, willChange: 'transform' }}>
      {tripled.map((tile, i) => (
        <figure
          key={`${tile.label}-${i}`}
          className="relative h-[190px] w-[300px] shrink-0 overflow-hidden rounded-2xl border border-navy sm:h-[230px] sm:w-[360px] md:h-[270px] md:w-[420px]"
        >
          <img
            src={tile.src}
            alt=""
            aria-hidden
            loading="lazy"
            className="h-full w-full object-cover"
            width={420}
            height={270}
          />
          <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/95 to-transparent px-4 pb-3 pt-8 text-xs font-medium uppercase tracking-widest text-mist sm:text-sm">
            {tile.label}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Two tile rows that slide in opposite directions as the page scrolls. */
export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const node = sectionRef.current;
      if (!node) return;
      const sectionTop = node.offsetTop;
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-ink pb-10 pt-24 sm:pt-32 md:pt-40"
      style={{ overflowX: 'clip' }}
      aria-label="What we work on"
    >
      <div className="flex flex-col gap-3">
        <Row tiles={ROW_ONE} offset={offset} reverse={false} />
        <Row tiles={ROW_TWO} offset={offset} reverse />
      </div>
    </section>
  );
}
