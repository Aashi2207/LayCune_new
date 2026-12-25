import { ArrowUpRight, Mail } from 'lucide-react';
import FadeIn from '../components/FadeIn';
import ContactButton from '../components/ContactButton';
import { CONTACT, NAV_LINKS } from '../data/site';

export default function ContactSection() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-ink px-5 pb-10 pt-24 sm:px-8 sm:pt-28 md:px-10 md:pt-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[60vw] w-[60vw] -translate-x-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(199,163,77,0.14) 0%, rgba(7,12,18,0) 70%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-8">
        <FadeIn as="h2" delay={0} y={40}>
          <span
            className="hero-heading block text-center font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.6rem, 9.5vw, 132px)' }}
          >
            Let&apos;s talk
          </span>
        </FadeIn>

        <FadeIn delay={0.15} y={24}>
          <p
            className="max-w-[560px] text-center font-light leading-relaxed text-mist"
            style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.25rem)' }}
          >
            Bring us the workflow that is costing your team the most hours. We will tell you
            honestly whether AI is the right answer — and if it is, what shipping it looks like.
          </p>
        </FadeIn>

        <FadeIn delay={0.3} y={20} className="flex flex-wrap items-center justify-center gap-4">
          <ContactButton label="Book a consultation" />
          <a
            href={`mailto:${CONTACT.email}`}
            className="inline-flex items-center gap-2 rounded-full border-2 border-navyLt px-6 py-3 text-sm font-medium tracking-wide text-mist transition-colors duration-300 hover:border-gold hover:text-goldLt focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-goldLt sm:px-8 sm:py-3.5"
          >
            <Mail size={18} aria-hidden />
            {CONTACT.email}
          </a>
        </FadeIn>
      </div>

      <div className="relative z-10 mt-24 flex flex-col items-center gap-6 border-t border-navy pt-8 sm:mt-32 md:flex-row md:justify-between">
        <a href="#top" className="shrink-0" aria-label="Back to top">
          <img
            src="/logo-light.png"
            alt="LayCune"
            className="h-6 w-auto md:h-7"
            width={1391}
            height={313}
          />
        </a>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center justify-center gap-5 sm:gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm font-light uppercase tracking-wider text-muted transition-colors duration-200 hover:text-mist"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={CONTACT.linkedin}
                className="inline-flex items-center gap-1 text-sm font-light uppercase tracking-wider text-muted transition-colors duration-200 hover:text-mist"
              >
                LinkedIn
                <ArrowUpRight size={14} aria-hidden />
              </a>
            </li>
          </ul>
        </nav>

        <p className="text-xs font-light tracking-wide text-muted">
          © {new Date().getFullYear()} LayCune. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
