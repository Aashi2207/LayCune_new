import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import ContactButton from '../components/ContactButton';
import { NAV_LINKS } from '../data/site';

export default function HeroSection() {
  return (
    <section
      className="relative flex h-screen min-h-[640px] flex-col bg-ink"
      style={{ overflowX: 'clip' }}
    >
      {/* Ambient gold wash behind the emblem */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70vw] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(199,163,77,0.16) 0%, rgba(28,46,63,0.10) 45%, rgba(7,12,18,0) 70%)',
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
            className="h-6 w-auto sm:h-7 md:h-9"
            width={1391}
            height={313}
          />
        </a>

        <ul className="flex items-center gap-5 sm:gap-8 md:gap-10">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm font-medium uppercase tracking-wider text-mist transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.3rem]"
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
          <span className="hero-heading block w-full whitespace-nowrap text-center font-black uppercase leading-none tracking-tight text-[8.2vw] sm:text-[8.5vw] md:text-[8.8vw] mt-6 sm:mt-4 md:-mt-3">
            we build ai agents
          </span>
        </FadeIn>
      </div>

      {/* Centre emblem */}
      <FadeIn
        delay={0.6}
        y={30}
        className="pointer-events-none absolute left-1/2 z-10 w-[240px] -translate-x-1/2 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-[8%] sm:w-[300px] md:w-[380px] lg:w-[440px]"
      >
        <Magnet padding={150} strength={3}>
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
        </Magnet>
      </FadeIn>

      {/* Bottom bar */}
      <div className="relative z-20 mt-auto flex items-end justify-between gap-6 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="max-w-[190px] font-light uppercase leading-snug tracking-wide text-mist sm:max-w-[250px] md:max-w-[300px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.4rem)' }}
          >
            an ai consulting studio building agents and automation that quietly run the work
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
