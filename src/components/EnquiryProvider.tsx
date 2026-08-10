import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import EnquiryForm from './EnquiryForm';

type EnquiryContextValue = {
  open: (subject?: string) => void;
  close: () => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

/**
 * Holds the enquiry dialog so any button anywhere on the page can open it
 * without each section needing its own copy of the form.
 */
export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [subject, setSubject] = useState<string | undefined>(undefined);

  const open = useCallback((nextSubject?: string) => {
    setSubject(nextSubject);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ open, close }), [open, close]);

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      <EnquiryForm isOpen={isOpen} onClose={close} presetService={subject} />
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error('useEnquiry must be used inside an EnquiryProvider');
  return ctx;
}
