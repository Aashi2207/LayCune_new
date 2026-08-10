import { useEnquiry } from './EnquiryProvider';

type GhostButtonProps = {
  label?: string;
  /** Pre-selects the "What do you need?" dropdown when the form opens. */
  service?: string;
  className?: string;
};

/** Secondary outline CTA — gold border, mist label. Opens the enquiry form. */
export default function GhostButton({
  label = 'Talk to us',
  service,
  className = '',
}: GhostButtonProps) {
  const { open } = useEnquiry();

  return (
    <button
      type="button"
      onClick={() => open(service)}
      className={`inline-block whitespace-nowrap rounded-full border-2 border-gold/70 font-medium uppercase tracking-widest text-mist transition-colors duration-300 hover:border-gold hover:bg-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-goldLt px-6 py-2.5 text-xs sm:px-9 sm:py-3 sm:text-sm ${className}`}
    >
      {label}
    </button>
  );
}
