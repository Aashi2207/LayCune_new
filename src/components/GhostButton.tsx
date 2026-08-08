type GhostButtonProps = {
  label?: string;
  href?: string;
  className?: string;
};

/** Secondary outline CTA — gold border, mist label. */
export default function GhostButton({
  label = 'View case study',
  href = '#contact',
  className = '',
}: GhostButtonProps) {
  return (
    <a
      href={href}
      className={`inline-block whitespace-nowrap rounded-full border-2 border-gold/70 font-medium uppercase tracking-widest text-mist transition-colors duration-300 hover:border-gold hover:bg-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-goldLt px-6 py-2.5 text-xs sm:px-9 sm:py-3 sm:text-sm ${className}`}
    >
      {label}
    </a>
  );
}
