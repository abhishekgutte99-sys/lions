import { Link } from 'react-router-dom';
import { Award, ShieldCheck, ArrowRight } from 'lucide-react';
import { INSTITUTE_CONFIG } from '../data/institute';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { SectionTitle } from '../components/SectionTitle';

export function Results() {
  useDocumentMeta({
    title: 'Student Results & Achievements',
    description:
      'Verified student achievements and academic milestones at Latha Institute of Navodaya & Sainik (LIONS).',
  });

  return (
    <div>
      <PageHeader
        pageName="Results"
        title="Student Results & Achievements"
        description="Official records of Navodaya (JNVST), Sainik School (AISSEE), and Rashtriya Military Schools (RMS CET) achievements, academic milestones, and verified student success stories."
      />

      {/* Primary Verified Notice */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F5F7FA] border border-slate-200 rounded-lg p-8 sm:p-10 text-center max-w-4xl mx-auto">
            <div className="w-12 h-12 rounded-md bg-[#10264A] text-[#D6AD55] flex items-center justify-center mx-auto">
              <Award className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-display text-2xl sm:text-3xl font-semibold text-[#10264A]">
              {INSTITUTE_CONFIG.results.emptyNotice}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475467] max-w-2xl mx-auto leading-relaxed">
              This archive is structured so institute management can publish verified JNVST and AISSEE selections, academic milestones, and guardian-approved achievement photographs through the central configuration file.
            </p>
            <div className="mt-6 pt-5 border-t border-slate-200 inline-flex items-start sm:items-center gap-2.5 text-left sm:text-center text-xs text-[#475467] max-w-2xl">
              <ShieldCheck className="w-4 h-4 text-[#174A7E] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
              <span>{INSTITUTE_CONFIG.results.privacyNotice}</span>
            </div>
          </div>

          {/* Structured Category Sections Ready for Verified Updates */}
          <div className="mt-14">
            <SectionTitle
              kicker="Achievement Categories"
              title="Structured Publication Sections"
              description="Each section below is prepared to display verified records once supplied by institute management."
            />

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {INSTITUTE_CONFIG.results.categories.map((category, idx) => (
                <article
                  key={category.id}
                  className="bg-white border border-slate-200 rounded-lg p-7 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#174A7E]">
                      0{idx + 1} · {category.subtitle}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#10264A]">
                      {category.title}
                    </h3>
                    <div className="mt-3 h-[2px] w-10 bg-[#D6AD55]" aria-hidden="true" />

                    {category.entries.length === 0 ? (
                      <p className="mt-4 text-sm leading-relaxed text-[#475467]">
                        {category.statusMessage}
                      </p>
                    ) : (
                      <ul className="mt-4 space-y-3">
                        {category.entries.map((entry) => (
                          <li
                            key={entry.id}
                            className="border-t border-slate-100 pt-3 text-sm"
                          >
                            <p className="font-semibold text-[#10264A]">
                              {entry.title}{' '}
                              <span className="text-xs font-normal text-[#475467] tabular-nums">
                                ({entry.year})
                              </span>
                            </p>
                            <p className="mt-1 text-[#475467]">{entry.detail}</p>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#475467]">
              For official information about recent batches and preparation guidance, please contact the institute directly.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#10264A] hover:bg-[#174A7E] rounded-md transition-colors whitespace-nowrap"
            >
              <span>Contact Institute</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
