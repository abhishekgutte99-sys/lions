import { Link } from 'react-router-dom';
import { UserRound, ArrowRight } from 'lucide-react';
import { INSTITUTE_CONFIG } from '../data/institute';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { SectionTitle } from '../components/SectionTitle';
import { SafeImage } from '../components/SafeImage';

export function Faculty() {
  useDocumentMeta({
    title: 'Faculty',
    description:
      'Faculty profile structure for Latha Institute of Navodaya & Sainik (LIONS) across Mathematics, Mental Ability, Language, and General Knowledge.',
  });

  return (
    <div>
      <PageHeader
        pageName="Faculty"
        title="Academic Faculty"
        description="Dedicated educators guiding students across core subjects for Jawahar Navodaya Vidyalaya and Sainik School entrance examinations."
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            kicker="Subject Specialists"
            title="Faculty Profiles"
            description={INSTITUTE_CONFIG.faculty.updateNotice}
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {INSTITUTE_CONFIG.faculty.members.map((member) => (
              <article
                key={member.id}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col"
              >
                {/* Portrait Frame or Dignified Placeholder */}
                <div className="aspect-[4/3] bg-[#F5F7FA] border-b border-slate-200 flex flex-col items-center justify-center p-6 text-center">
                  {member.photoUrl ? (
                    <SafeImage
                      src={member.photoUrl}
                      alt={`${member.fullName} — ${member.designation}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <>
                      <div className="w-16 h-16 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#10264A]">
                        <UserRound className="w-7 h-7" aria-hidden="true" />
                      </div>
                      <p className="mt-3 text-xs text-[#475467]">
                        Official photograph pending
                      </p>
                    </>
                  )}
                </div>

                {/* Profile Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs font-semibold text-[#174A7E]">
                    {member.subject}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#10264A] leading-snug">
                    {member.fullName}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#475467]">
                    {member.designation}
                  </p>
                  <p className="mt-4 pt-4 border-t border-slate-100 text-xs leading-relaxed text-[#475467]">
                    {member.introduction}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 bg-[#F5F7FA] border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#10264A]">
                Would You Like to Meet Our Academic Team?
              </h3>
              <p className="mt-1 text-sm text-[#475467]">
                Parents are welcome to call our official desks to schedule an in-person counselling visit at the campus.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#10264A] hover:bg-[#174A7E] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>Schedule a Visit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
