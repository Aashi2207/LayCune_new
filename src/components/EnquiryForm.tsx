import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Loader2, X } from 'lucide-react';
import { CONTACT, FORM_PROVIDER, SERVICE_OPTIONS, WEB3FORMS_ACCESS_KEY } from '../data/site';

type Status = 'idle' | 'sending' | 'sent' | 'error';

type EnquiryFormProps = {
  isOpen: boolean;
  onClose: () => void;
  presetService?: string;
};

// Only Web3Forms needs configuring; FormSubmit works straight out of the box.
const NEEDS_SETUP =
  FORM_PROVIDER === 'web3forms' &&
  (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY.startsWith('PASTE-'));

type Enquiry = {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
};

/** Both providers take a plain JSON POST; only the shape differs. */
function buildRequest(enquiry: Enquiry): { url: string; body: Record<string, unknown> } {
  const subject = `New enquiry from ${enquiry.name || 'the LayCune website'}`;

  if (FORM_PROVIDER === 'web3forms') {
    return {
      url: 'https://api.web3forms.com/submit',
      body: {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject,
        from_name: 'LayCune website',
        ...enquiry,
      },
    };
  }

  return {
    url: `https://formsubmit.co/ajax/${CONTACT.email}`,
    body: {
      _subject: subject,
      _template: 'table',
      _captcha: 'false',
      ...enquiry,
    },
  };
}

// 16px on phones: iOS Safari zooms the page when a smaller field is focused.
const fieldClass =
  'w-full rounded-xl border border-navyLt bg-navy/40 px-4 py-3 text-base text-mist md:text-sm placeholder:text-muted/70 ' +
  'outline-none transition-colors duration-200 focus:border-gold focus:ring-2 focus:ring-gold/40';

const labelClass = 'mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-muted';

export default function EnquiryForm({ isOpen, onClose, presetService }: EnquiryFormProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  // Survives closing the dialog, so a stray click outside never loses typing.
  const draftRef = useRef<Partial<Enquiry>>({});

  // Escape to close, Tab kept inside the dialog, background scroll frozen.
  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => firstFieldRef.current?.focus(), 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button, input, select, textarea, a[href]'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus();
    };
  }, [isOpen, onClose]);

  // Reset back to a blank form a moment after the dialog closes.
  useEffect(() => {
    if (isOpen) return;
    const timer = window.setTimeout(() => {
      setStatus('idle');
      setErrorMessage('');
    }, 300);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  function handleChange(event: React.FormEvent<HTMLFormElement>) {
    const field = event.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
    field.setCustomValidity('');
    if (field.name === 'botcheck') return;
    draftRef.current = { ...draftRef.current, [field.name]: field.value };
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot — real people never fill this in.
    if (data.get('botcheck')) return;

    // `required` accepts whitespace, so check the trimmed values too.
    for (const name of ['name', 'message']) {
      if (String(data.get(name) ?? '').trim()) continue;
      const field = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
      field.setCustomValidity('Please fill in this field.');
      field.reportValidity();
      return;
    }

    setStatus('sending');
    setErrorMessage('');

    try {
      const { url, body } = buildRequest({
        name: String(data.get('name') ?? '').trim(),
        email: String(data.get('email') ?? '').trim(),
        company: String(data.get('company') ?? '').trim() || '—',
        service: String(data.get('service') ?? ''),
        message: String(data.get('message') ?? '').trim(),
      });

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
      });

      // Web3Forms returns a boolean; FormSubmit returns the string "true".
      const result = (await response.json()) as {
        success?: boolean | string;
        message?: string;
      };
      const succeeded = result.success === true || result.success === 'true';

      if (response.ok && succeeded) {
        setStatus('sent');
        form.reset();
        draftRef.current = {};
      } else {
        setStatus('error');
        setErrorMessage(result.message || 'Something went wrong at our end.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('We could not reach the server. Check your connection and try again.');
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            className="fixed inset-0 bg-ink/80 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-title"
            className="relative my-auto w-full max-w-lg rounded-[28px] border-2 border-navyLt bg-surface p-6 shadow-2xl sm:rounded-[36px] sm:p-8"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-5 top-5 rounded-full p-1.5 text-muted transition-colors duration-200 hover:bg-navy hover:text-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-goldLt"
            >
              <X size={20} aria-hidden />
            </button>

            {status === 'sent' ? (
              <div className="py-6 text-center">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gold">
                  <Check size={28} className="text-ink" aria-hidden strokeWidth={3} />
                </div>
                <h2 id="enquiry-title" className="text-xl font-semibold text-mist">
                  Thanks — that reached us.
                </h2>
                <p className="mx-auto mt-3 max-w-sm text-sm font-light leading-relaxed text-muted">
                  We read everything ourselves and usually reply within one working day. If it is
                  urgent, email {CONTACT.email} directly.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-7 rounded-full border-2 border-gold/70 px-8 py-2.5 text-sm font-medium uppercase tracking-widest text-mist transition-colors duration-300 hover:bg-gold/10"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <h2 id="enquiry-title" className="pr-10 text-xl font-semibold text-mist sm:text-2xl">
                  Book a consultation
                </h2>
                <p className="mt-2 text-sm font-light leading-relaxed text-muted">
                  Tell us what you are trying to fix. We will come back with an honest view of
                  whether we can help.
                </p>

                {NEEDS_SETUP && (
                  <p className="mt-5 rounded-xl border border-gold/40 bg-gold/10 p-3 text-xs leading-relaxed text-goldLt">
                    Setup needed: add your Web3Forms access key in{' '}
                    <code className="font-mono">src/data/site.ts</code> before going live, or this
                    form cannot deliver. Visitors can still reach you at {CONTACT.email}.
                  </p>
                )}

                <form onSubmit={handleSubmit} onChange={handleChange} className="mt-6 flex flex-col gap-4">
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="hidden"
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div>
                    <label htmlFor="enq-name" className={labelClass}>
                      Your name
                    </label>
                    <input
                      ref={firstFieldRef}
                      id="enq-name"
                      name="name"
                      defaultValue={draftRef.current.name}
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Jane Mehta"
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="enq-email" className={labelClass}>
                      Email
                    </label>
                    <input
                      id="enq-email"
                      name="email"
                      defaultValue={draftRef.current.email}
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="jane@yourcompany.com"
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="enq-company" className={labelClass}>
                      Company <span className="normal-case tracking-normal">(optional)</span>
                    </label>
                    <input
                      id="enq-company"
                      name="company"
                      defaultValue={draftRef.current.company}
                      type="text"
                      autoComplete="organization"
                      placeholder="Your business"
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="enq-service" className={labelClass}>
                      What do you need?
                    </label>
                    <select
                      id="enq-service"
                      name="service"
                      defaultValue={presetService ?? draftRef.current.service ?? SERVICE_OPTIONS[0]}
                      className={fieldClass}
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-surface text-mist">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="enq-message" className={labelClass}>
                      What are you trying to solve?
                    </label>
                    <textarea
                      id="enq-message"
                      name="message"
                      defaultValue={draftRef.current.message}
                      required
                      rows={4}
                      placeholder="A couple of lines is plenty."
                      className={`${fieldClass} resize-y`}
                    />
                  </div>

                  {status === 'error' && (
                    <p role="alert" className="text-sm leading-relaxed text-goldLt">
                      {errorMessage} You can also email us at{' '}
                      <a href={`mailto:${CONTACT.email}`} className="underline">
                        {CONTACT.email}
                      </a>
                      .
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="mt-2 inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-[#070C12] transition-transform duration-300 hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-goldLt"
                    style={{
                      background:
                        'linear-gradient(123deg, #E2C783 0%, #C7A34D 48%, #A9853A 100%)',
                    }}
                  >
                    {status === 'sending' && (
                      <Loader2 size={16} className="animate-spin" aria-hidden />
                    )}
                    {status === 'sending' ? 'Sending' : 'Send enquiry'}
                  </button>

                  <p className="text-center text-xs font-light text-muted">
                    Goes straight to {CONTACT.email}. We never share your details.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
