import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { INSTITUTE_CONFIG } from '../data/institute';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { SectionTitle } from '../components/SectionTitle';
import { ContactCard } from '../components/ContactCard';
import { LocationCard } from '../components/LocationCard';
import { InstagramSection } from '../components/InstagramSection';

export function Contact() {
  useDocumentMeta({
    title: 'Contact Us',
    description: `Official contact numbers (${INSTITUTE_CONFIG.phoneNumbers.join(', ')}) and verified Google Maps location for ${INSTITUTE_CONFIG.instituteName}.`,
  });

  return (
    <div>
      <PageHeader
        pageName="Contact"
        title="Official Contact Information"
        description={`Reach ${INSTITUTE_CONFIG.instituteName} directly using our three official phone numbers or navigate to our campus via Google Maps.`}
      />

      {/* Three Official Contact Cards */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            kicker="Official Telephone Numbers"
            title={INSTITUTE_CONFIG.instituteName}
            description="Tap any Call Now button on mobile or desktop to dial the institute directly."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSTITUTE_CONFIG.contactLines.map((line, index) => (
              <ContactCard key={line.id} contact={line} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Google Maps Location Card */}
      <section className="py-16 sm:py-20 bg-[#F5F7FA] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LocationCard />
        </div>
      </section>

      {/* Official Instagram Profile */}
      <InstagramSection compact />

      {/* Link to Structured Admission Enquiry */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#10264A]">
              Prefer Sending a Written Admission Enquiry?
            </h2>
            <p className="mt-1.5 text-sm text-[#475467]">
              Use our structured admission enquiry form to prepare and review all student details before sharing.
            </p>
          </div>
          <Link
            to="/admissions"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 text-sm font-semibold text-white bg-[#10264A] hover:bg-[#174A7E] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open Admission Enquiry Form</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
