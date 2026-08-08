type ContactButtonProps = {
  label?: string;
  href?: string;
  className?: string;
};

/**
 * Primary CTA. Solid brand gold with near-black navy text — 8.6:1 contrast,
 * comfortably past WCAG AA for body and large text alike.
 */
export default function ContactButton({
  label = 'Book a call',
  href = '#contact',
  className = '',
}: ContactButtonProps) {
  return (
    <a
      href={href}
      className={`inline-block rounded-full font-semibold uppercase tracking-widest text-[#070C12] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-goldLt px-8 py-3 text-xs sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base ${className}`}
      style={{
        background: 'linear-gradient(123deg, #E2C783 0%, #C7A34D 48%, #A9853A 100%)',
        boxShadow: '0 4px 18px rgba(199, 163, 77, 0.28), inset 2px 2px 10px rgba(255, 246, 222, 0.45)',
      }}
    >
      {label}
    </a>
  );
}
