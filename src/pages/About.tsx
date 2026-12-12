import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { INSTITUTE_CONFIG } from '../data/institute';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { SectionTitle } from '../components/SectionTitle';
import { SafeImage } from '../components/SafeImage';
import { InstituteLogo } from '../components/InstituteLogo';

export function About() {
  useDocumentMeta({
    title: 'About Us',
    description:
      'Learn about Latha Institute of Navodaya & Sainik (LIONS), Mandamarri (Since 2008) — our vision, mission, teaching approach, and educational values for JNVST, AISSEE, and RMS CET aspirants.',
  });

  return (
    <div>
      <PageHeader
        pageName="About Us"
        title="About the Institute"
        description="Serving Mandamarri since 2008 with structured academic preparation, disciplined learning habits, and supportive student mentorship for Navodaya, Sainik School, and Rashtriya Military School entrance examinations."
      />

      {/* Institutional Introduction */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 space-y-5">
              <SectionTitle
                kicker="Institutional Identity"
                title={INSTITUTE_CONFIG.instituteName}
              />
              <p className="text-base leading-relaxed text-[#1D2939]">
                {INSTITUTE_CONFIG.about.overview}
              </p>
              <p className="text-base leading-relaxed text-[#475467]">
                {INSTITUTE_CONFIG.about.aimStatement}
              </p>

              <div className="flex items-center gap-4 pb-2">
                <InstituteLogo size="lg" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#174A7E]">
                    Official Emblem · Since {INSTITUTE_CONFIG.establishedYear}
                  </p>
                  <p className="text-sm font-semibold text-[#10264A] mt-0.5">
                    {INSTITUTE_CONFIG.locationCity}, {INSTITUTE_CONFIG.locationState}
                  </p>
                </div>
              </div>

              {/* Editable Institutional Facts Table */}
              <div className="pt-2">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#174A7E]">
                  Institutional Profile Details
                </h3>
                <dl className="mt-3 divide-y divide-slate-200 border-y border-slate-200">
                  {INSTITUTE_CONFIG.about.institutionalFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-sm"
                    >
                      <dt className="font-semibold text-[#10264A]">{fact.label}</dt>
                      <dd className="sm:col-span-2 text-[#475467]">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <figure className="relative flex-1 min-h-[280px] rounded-lg overflow-hidden border border-slate-200 bg-[#10264A]">
                <SafeImage
                  src="/src/assets/images/campus_courtyard_architecture_1797061182595.jpg"
                  alt="Illustrative sample campus courtyard architecture"
                  fallbackTitle={INSTITUTE_CONFIG.instituteName}
                  className="w-full h-full object-cover lg:h-full"
                />
                <figcaption className="absolute bottom-0 inset-x-0 bg-[#10264A]/85 px-4 py-2 text-[11px] text-white/85">
                  Illustrative sample image · Official campus photograph pending
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 sm:py-20 bg-[#F5F7FA] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <article className="bg-white border border-slate-200 rounded-lg p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#174A7E]">
                01 · Our Vision
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#10264A]">
                Nurturing Confident, Disciplined Learners
              </h2>
              <div className="mt-4 h-[2px] w-10 bg-[#D6AD55]" aria-hidden="true" />
              <p className="mt-4 text-base leading-relaxed text-[#475467]">
                {INSTITUTE_CONFIG.about.vision}
              </p>
            </article>

            <article className="bg-white border border-slate-200 rounded-lg p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#174A7E]">
                02 · Our Mission
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#10264A]">
                Structured Preparation With Consistent Practice
              </h2>
              <div className="mt-4 h-[2px] w-10 bg-[#D6AD55]" aria-hidden="true" />
              <p className="mt-4 text-base leading-relaxed text-[#475467]">
                {INSTITUTE_CONFIG.about.mission}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Teaching Approach & Educational Values */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <SectionTitle
                kicker="Methodology"
                title="Our Teaching Approach"
                description="Balanced classroom instruction paired with guided practice to support steady academic readiness."
              />
              <ul className="mt-6 space-y-4">
                {INSTITUTE_CONFIG.about.teachingApproach.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#1D2939]"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-[#174A7E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <SectionTitle
                kicker="Guiding Principles"
                title="Our Educational Values"
              />
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {INSTITUTE_CONFIG.about.educationalValues.map((value, idx) => (
                  <article
                    key={value.title}
                    className="bg-[#F5F7FA] border border-slate-200 rounded-lg p-6"
                  >
                    <span className="text-xs font-semibold text-[#B68B33] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-semibold text-[#10264A]">
                      {value.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475467]">
                      {value.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-14 pt-10 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#10264A]">
                Explore Our Coaching Programmes
              </h3>
              <p className="mt-1 text-sm text-[#475467]">
                Review our Navodaya (JNVST) and Sainik School (AISSEE) preparation tracks or speak with our office desk.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/courses"
                className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 text-sm font-semibold text-white bg-[#10264A] hover:bg-[#174A7E] rounded-md transition-colors"
              >
                <span>View Courses</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/admissions"
                className="inline-flex items-center justify-center min-h-[46px] px-5 py-2.5 text-sm font-semibold text-[#10264A] bg-white hover:bg-[#F5F7FA] border border-slate-300 rounded-md transition-colors"
              >
                Admission Enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
