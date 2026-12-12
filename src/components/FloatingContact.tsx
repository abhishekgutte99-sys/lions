import { useState, useEffect, useRef } from 'react';
import { Phone, X, MapPin, MessageSquare, Instagram } from 'lucide-react';
import { INSTITUTE_CONFIG } from '../data/institute';
import {
  buildTelUrl,
  buildWhatsAppUrl,
  formatIndianPhoneDisplay,
  getConfirmedWhatsAppLines,
} from '../utils/contact';

export function FloatingContact() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const confirmedWhatsApp = getConfirmedWhatsAppLines();

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleOutsideClick);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end"
    >
      {open && (
        <div
          role="dialog"
          aria-label="Quick Contact Numbers"
          className="mb-3 w-72 sm:w-80 bg-white border border-slate-200 rounded-lg shadow-xl overflow-hidden"
        >
          <div className="bg-[#10264A] px-4 py-3 text-white flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#D6AD55]">
                Official Contact Lines
              </p>
              <p className="text-xs text-white/80 mt-0.5">
                {INSTITUTE_CONFIG.shortName} ({INSTITUTE_CONFIG.acronym})
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close quick contact panel"
              className="w-8 h-8 rounded-md flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3 space-y-2">
            {INSTITUTE_CONFIG.contactLines.map((line) => (
              <div
                key={line.id}
                className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-md bg-[#F5F7FA] border border-slate-200/80"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#475467]">{line.label}</p>
                  <p className="text-sm font-semibold text-[#10264A] tabular-nums">
                    {formatIndianPhoneDisplay(line.number)}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={buildTelUrl(line.number)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#10264A] hover:bg-[#174A7E] rounded-md transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Call</span>
                  </a>
                  {line.whatsappConfirmed && (
                    <a
                      href={buildWhatsAppUrl(
                        line.number,
                        `Hello, I would like to enquire about admissions at ${INSTITUTE_CONFIG.instituteName}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp ${line.number}`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#174A7E] text-white hover:bg-[#10264A] transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            ))}

            {confirmedWhatsApp.length === 0 && (
              <p className="px-2 pt-1 text-[11px] text-[#475467] leading-snug">
                Tap any Call button for direct assistance. Official WhatsApp numbers will appear here once confirmed.
              </p>
            )}

            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href={INSTITUTE_CONFIG.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 min-h-[40px] px-2.5 py-2 text-xs font-semibold text-[#10264A] hover:bg-[#F5F7FA] border border-slate-200 rounded-md transition-colors whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5 text-[#174A7E] shrink-0" aria-hidden="true" />
                <span>Directions</span>
              </a>

              <a
                href={INSTITUTE_CONFIG.instagram.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 min-h-[40px] px-2.5 py-2 text-xs font-semibold text-[#10264A] hover:bg-[#F5F7FA] border border-slate-200 rounded-md transition-colors whitespace-nowrap"
              >
                <Instagram className="w-3.5 h-3.5 text-[#174A7E] shrink-0" aria-hidden="true" />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close contact options' : 'Open quick contact options'}
        className="inline-flex items-center gap-2.5 h-12 px-4 rounded-full bg-[#10264A] hover:bg-[#174A7E] text-white shadow-lg border border-[#D6AD55]/60 transition-colors duration-150 whitespace-nowrap"
      >
        {open ? (
          <X className="w-5 h-5 text-[#D6AD55]" aria-hidden="true" />
        ) : (
          <Phone className="w-4 h-4 text-[#D6AD55]" aria-hidden="true" />
        )}
        <span className="text-sm font-semibold">Contact</span>
      </button>
    </div>
  );
}
