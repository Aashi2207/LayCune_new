import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import ScrollDrift from '../components/ScrollDrift';
import { useMediaQuery } from '../components/useMediaQuery';
import ContactButton from '../components/ContactButton';
import { HERO, NAV_LINKS } from '../data/site';

/**
 * The hero portrait. Falls back to the brand emblem if the character artwork
 * has not been dropped into public/ yet, so the page never renders a broken
 * image.
 */
function HeroPortrait() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="relative">
        <img
          src="/visuals/obj-orbit.svg"
          alt=""
          aria-hidden
          className="w-full opacity-70"
          width={400}
          height={400}
        />
        <img
          src="/mark-light.png"
          alt=""
          aria-hidden
          className="absolute left-1/2 top-1/2 w-[44%] -translate-x-1/2 -translate-y-1/2"
          width={512}
          height={512}
        />
      </div>
    );
  }

  return (
    <img
      src="/hero-character.webp"
      alt="A 3D illustrated character beaming with delight"
      className="w-full select-none"
      width={953}
      height={1018}
      onError={() => setFailed(true)}
    />
  );
}

/** Collapsed navigation for phones, where the four links do not fit in a row. */
function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const openedAt = window.scrollY;
    // A few pixels of slack, so an unsteady tap does not close it straight away.
    const onScroll = () => {
      if (Math.abs(window.scrollY - openedAt) > 8) setIsOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={menuRef} className="sm:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        className="-mr-2.5 flex h-11 w-11 items-center justify-center rounded-full text-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-goldLt"
      >
        {isOpen ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
      </button>

      {isOpen && (
        <ul
          id="mobile-menu"
          className="absolute left-4 right-4 top-full mt-2 rounded-3xl border border-navyLt bg-surface p-2 shadow-2xl"
        >
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block rounded-2xl px-4 py-3.5 text-sm font-medium uppercase tracking-[0.12em] text-mist active:bg-navy"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function HeroSection() {
  // Phones send a fake mousemove on every tap, which would yank the portrait
  // towards the finger and leave it there. They move with the scroll instead.
  const followsCursor = useMediaQuery('(min-width: 768px) and (hover: hover) and (pointer: fine)');

  return (
    <section
      id="top"
      className="relative flex h-screen min-h-[640px] flex-col bg-ink"
      style={{ overflowX: 'clip' }}
    >
      {/* Ambient gold wash, sat behind the character's head rather than the
          centre of the viewport */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[80vw] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-[62vw] sm:w-[62vw]"
        style={{
          background:
            'radial-gradient(circle, rgba(199,163,77,0.18) 0%, rgba(28,46,63,0.10) 45%, rgba(7,12,18,0) 70%)',
        }}
      />

      {/* Navbar */}
      <FadeIn
        as="nav"
        delay={0}
        y={-20}
        className="relative z-30 flex items-center justify-between gap-6 px-6 pt-4 sm:pt-6 md:px-10 md:pt-8"
      >
        <a href="#top" className="shrink-0" aria-label="LayCune home">
          <img
            src="/logo-light.png"
            alt="LayCune"
            className="h-7 w-auto sm:h-8 md:h-10 lg:h-11"
            width={1391}
            height={313}
          />
        </a>

        <ul className="hidden items-center sm:flex sm:gap-8 md:gap-10">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm font-medium uppercase tracking-[0.12em] text-mist transition-opacity duration-200 hover:opacity-70 md:text-base lg:text-[1.05rem]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <MobileMenu />
      </FadeIn>

      {/* Display heading.
          Do not clip this wrapper: on phones the heading is shorter than its 40px
          entrance offset, so it would start fully clipped, never count as in
          view, and stay invisible. */}
      <div className="relative z-20">
        <FadeIn as="h1" delay={0.15} y={40}>
          <span className="hero-heading block w-full whitespace-nowrap text-center font-black uppercase leading-none tracking-tight text-[7vw] lg:text-[4.9vw] mt-6 sm:mt-5 md:mt-2">
            {HERO.headline.map((line) => (
              <span key={line} className="block lg:inline">
                {line}{' '}
              </span>
            ))}
          </span>
        </FadeIn>
      </div>

      {/* Centre portrait.
          The centring lives on this plain wrapper, NOT on the FadeIn. Framer
          Motion writes its own inline `transform` for the entrance animation,
          which silently overwrites Tailwind's -translate-x-1/2 / -translate-y-1/2
          and leaves the element pinned by its top-left corner at the centre of
          the viewport. Keep positioning and animation on separate elements.
          The artwork itself is padded so the face — not the bounding box —
          sits on the horizontal centre line. */}
      <div className="pointer-events-none absolute left-1/2 top-[48%] z-10 w-[290px] -translate-x-1/2 -translate-y-1/2 sm:w-[400px] md:w-[510px] lg:w-[610px]">
        <FadeIn delay={0.6} y={30}>
          {followsCursor ? (
            <Magnet padding={150} strength={7}>
              <HeroPortrait />
            </Magnet>
          ) : (
            <ScrollDrift>
              <HeroPortrait />
            </ScrollDrift>
          )}
        </FadeIn>
      </div>

      {/* Bottom bar */}
      <div className="relative z-20 mt-auto flex flex-col items-center gap-5 px-6 pb-7 text-center sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:pb-8 sm:text-left md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="max-w-[340px] font-light uppercase leading-snug tracking-wide text-mist sm:max-w-[280px] md:max-w-[340px] lg:max-w-[380px]"
            style={{ fontSize: 'clamp(0.8rem, 1.05vw, 1.15rem)' }}
          >
            {HERO.subline}
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
