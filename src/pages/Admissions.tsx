import { useSearchParams } from 'react-router-dom';
import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { INSTITUTE_CONFIG } from '../data/institute';
import { buildTelUrl, formatIndianPhoneDisplay } from '../utils/contact';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { EnquiryForm } from '../components/EnquiryForm';

const ENQUIRY_STEPS = [
  {
    step: '01',
    title: 'Submit Your Enquiry Details',
    description:
      'Fill in the parent name, student name, mobile number, preferred coaching track, and current school class.',
  },
  {
    step: '02',
    title: 'Received Exclusively by Administration',
    description:
      'Your enquiry is recorded securely with an official reference ID and routed exclusively to our verified institute administrators.',
  },
  {
    step: '03',
    title: 'In-Person Academic Counselling',
    description:
      'Speak directly with institute management regarding verified batch timings, class suitability, study schedules, and campus admission procedures.',
  },
];

export function Admissions() {
  const [searchParams] = useSearchParams();
  const defaultCourse = searchParams.get('course') ?? '';

  useDocumentMeta({
    title: 'Admissions & Enquiry',
    description:
      'Submit an admission enquiry for Navodaya (JNVST), Sainik School (AISSEE), or Rashtriya Military Schools (RMS CET) coaching at Latha Institute of Navodaya & Sainik (LIONS), Mandamarri.',
  });

  return (
    <div>
      <PageHeader
        pageName="Admissions"
        title="Admissions & Enquiry"
        description="Begin your child’s structured preparation for Navodaya (JNVST), Sainik School (AISSEE), and Rashtriya Military Schools (RMS CET) entrance examinations."
      />

      {/* How the Enquiry Process Works */}
      <section className="py-14 bg-[#F5F7FA] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ENQUIRY_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-slate-200 rounded-lg p-6"
              >
                <span className="text-xs font-semibold tracking-[0.14em] text-[#B68B33] tabular-nums">
                  STEP {item.step}
                </span>
                <h2 className="mt-2 font-display text-xl font-semibold text-[#10264A]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-[#475467] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Enquiry Form + Official Contact Sidebar */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <EnquiryForm defaultCourse={defaultCourse} />
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-[#10264A] text-white rounded-lg p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D6AD55]">
                  Direct Telephone Desks
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">
                  Speak With Admissions
                </h3>
                <p className="mt-2 text-xs text-white/75 leading-relaxed">
                  Prefer a direct conversation? Call any of the official telephone numbers of {INSTITUTE_CONFIG.instituteName}.
                </p>

                <ul className="mt-5 space-y-3">
                  {INSTITUTE_CONFIG.contactLines.map((line) => (
                    <li key={line.id}>
                      <a
                        href={buildTelUrl(line.number)}
                        className="flex items-center justify-between gap-3 px-4 py-3 rounded-md bg-white/10 hover:bg-white/15 border border-white/15 transition-colors"
                      >
                        <div>
                          <span className="block text-[11px] text-white/70">
                            {line.label}
                          </span>
                          <span className="block text-base font-semibold text-white tabular-nums">
                            {formatIndianPhoneDisplay(line.number)}
                          </span>
                        </div>
                        <Phone className="w-4 h-4 text-[#D6AD55] shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-white/15">
                  <p className="text-xs text-white/75 leading-relaxed">
                    {INSTITUTE_CONFIG.address.displayText}
                  </p>
                  <a
                    href={INSTITUTE_CONFIG.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#D6AD55] hover:text-white transition-colors"
                  >
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Get Directions</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="bg-[#F5F7FA] border border-slate-200 rounded-lg p-6">
                <h3 className="font-display text-lg font-semibold text-[#10264A]">
                  Important Admission Note
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#475467]">
                  Batch schedules, suitable class eligibility, course duration, and fee structures are confirmed exclusively through direct institute counselling. This website does not collect online fee payments or sensitive personal identity documents.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
