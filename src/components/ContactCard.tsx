import { Phone } from 'lucide-react';
import { INSTITUTE_CONFIG, type PhoneLineConfig } from '../data/institute';
import { buildTelUrl, formatIndianPhoneDisplay } from '../utils/contact';
import { WhatsAppButton } from './WhatsAppButton';

interface ContactCardProps {
  contact: PhoneLineConfig;
  index: number;
}

export function ContactCard({ contact, index }: ContactCardProps) {
  const formattedNumber = formatIndianPhoneDisplay(contact.number);
  const telHref = buildTelUrl(contact.number);

  return (
    <article className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#174A7E]">
            0{index + 1} · {contact.label}
          </span>
          <div
            className="w-10 h-10 rounded-md bg-[#F5F7FA] border border-slate-200 flex items-center justify-center text-[#10264A]"
            aria-hidden="true"
          >
            <Phone className="w-4 h-4" />
          </div>
        </div>

        <p className="mt-5 font-display text-2xl sm:text-[1.7rem] font-bold text-[#10264A] tracking-tight tabular-nums">
          <a
            href={telHref}
            className="hover:text-[#174A7E] transition-colors"
            aria-label={`Call ${contact.number}`}
          >
            {formattedNumber}
          </a>
        </p>

        <p className="mt-2 text-xs text-[#475467]">
          Official telephone number · Direct voice enquiry
        </p>
      </div>

      <div className="mt-6 pt-5 border-t border-slate-200 space-y-2.5">
        <a
          href={telHref}
          className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white bg-[#10264A] hover:bg-[#174A7E] rounded-md transition-colors duration-150"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        {contact.whatsappConfirmed ? (
          <WhatsAppButton
            phone={contact.number}
            message={`Hello, I would like to enquire about admissions at ${INSTITUTE_CONFIG.instituteName}.`}
            label="WhatsApp Enquiry"
            variant="outline"
            className="w-full min-h-[44px]"
          />
        ) : (
          <p className="text-[11px] text-[#475467] text-center pt-1">
            Direct call active · WhatsApp option enabled once confirmed by management
          </p>
        )}
      </div>
    </article>
  );
}
