import { useState } from 'react';
import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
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
      src="/hero-character.png"
      alt="A 3D illustrated character beaming with delight"
      className="w-full select-none"
      width={953}
      height={1018}
      onError={() => setFailed(true)}
    />
  );
}

export default function HeroSection() {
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
        className="relative z-20 flex items-center justify-between gap-6 px-6 pt-6 md:px-10 md:pt-8"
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

        <ul className="flex items-center gap-5 sm:gap-8 md:gap-10">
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
      </FadeIn>

      {/* Display heading */}
      <div className="relative z-20 overflow-hidden">
        <FadeIn as="h1" delay={0.15} y={40}>
          <span className="hero-heading block w-full whitespace-nowrap text-center font-black uppercase leading-none tracking-tight text-[7vw] sm:text-[7.2vw] md:text-[7.4vw] mt-6 sm:mt-5 md:mt-2">
            {HERO.headline}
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
          <Magnet padding={150} strength={7}>
            <HeroPortrait />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom bar */}
      <div className="relative z-20 mt-auto flex items-end justify-between gap-6 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="max-w-[210px] font-light uppercase leading-snug tracking-wide text-mist sm:max-w-[280px] md:max-w-[340px] lg:max-w-[380px]"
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
