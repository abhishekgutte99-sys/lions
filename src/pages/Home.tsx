import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { INSTITUTE_CONFIG } from '../data/institute';
import { COURSES } from '../data/courses';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { Hero } from '../components/Hero';
import { SectionTitle } from '../components/SectionTitle';
import { CourseCard } from '../components/CourseCard';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { ContactCard } from '../components/ContactCard';
import { LocationCard } from '../components/LocationCard';
import { Gallery } from '../components/Gallery';
import { SafeImage } from '../components/SafeImage';
import { InstagramSection } from '../components/InstagramSection';

export function Home() {
  const location = useLocation();

  useDocumentMeta({
    title: 'LATHA INSTITUTE OF NAVODAYA & SAINIK (LIONS) | Navodaya, Sainik & RMS Coaching',
    description:
      'Official website of Latha Institute of Navodaya & Sainik (LIONS), Mandamarri (Since 2008). Dedicated preparation for Jawahar Navodaya Vidyalaya (JNVST), Sainik Schools (AISSEE), and Rashtriya Military Schools (RMS CET).',
  });

  useEffect(() => {
    if (location.hash === '#why-choose-us') {
      const target = document.getElementById('why-choose-us');
      if (target) {
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    }
  }, [location.hash]);

  return (
    <div>
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Institutional Overview (About Preview) */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <SectionTitle
                kicker="About the Institute"
                title="Focused Academic Foundations for Young Aspirants"
                description={INSTITUTE_CONFIG.about.overview}
              />

              <p className="mt-5 text-base leading-relaxed text-[#1D2939] max-w-2xl">
                {INSTITUTE_CONFIG.about.aimStatement}
              </p>

              <ul className="mt-6 space-y-3">
                {INSTITUTE_CONFIG.about.teachingApproach.slice(0, 3).map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-[#475467] leading-relaxed"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#174A7E] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#10264A] hover:text-[#174A7E] transition-colors underline underline-offset-4 decoration-[#D6AD55]"
                >
                  <span>Read About Our Vision, Mission &amp; Values</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <figure className="relative flex-1 min-h-[280px] rounded-lg overflow-hidden border border-slate-200 bg-[#10264A]">
                <SafeImage
                  src="/src/assets/images/campus_courtyard_architecture_1797061182595.jpg"
                  alt="Illustrative sample architectural view of a peaceful academic courtyard and walkway"
                  fallbackTitle={INSTITUTE_CONFIG.instituteName}
                  className="w-full h-full object-cover lg:h-full"
                />
                <figcaption className="absolute bottom-0 inset-x-0 bg-[#10264A]/85 px-4 py-2 text-[11px] text-white/85">
                  Illustrative sample architectural image · Official campus photo pending
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Courses and Academic Programs */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F5F7FA] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionTitle
              kicker="Academic Programmes"
              title="Navodaya, Sainik School & RMS Coaching"
              description="Three dedicated coaching tracks structured around core syllabus mastery, conceptual clarity, and regular examination practice for JNVST, AISSEE, and RMS CET."
            />
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#10264A] hover:text-[#174A7E] whitespace-nowrap shrink-0"
            >
              <span>View Full Programme Details</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-7">
            {COURSES.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Latha Institute */}
      <WhyChooseSection />

      {/* 5. Student Results & Achievements Preview (Strictly Verified Only) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <SectionTitle
                kicker="Student Results & Achievements"
                title="Verified Academic Milestones"
                description={INSTITUTE_CONFIG.results.emptyNotice}
              />
              <p className="mt-4 text-xs leading-relaxed text-[#475467]">
                {INSTITUTE_CONFIG.results.privacyNotice}
              </p>
              <div className="mt-6">
                <Link
                  to="/results"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#10264A] hover:text-[#174A7E] underline underline-offset-4 decoration-[#D6AD55]"
                >
                  <span>Visit Results &amp; Achievements Page</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {INSTITUTE_CONFIG.results.categories.map((cat) => (
                <div
                  key={cat.id}
                  className="bg-[#F5F7FA] border border-slate-200 rounded-lg p-6"
                >
                  <p className="text-xs font-medium text-[#174A7E]">{cat.subtitle}</p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#10264A]">
                    {cat.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#475467]">
                    {cat.statusMessage}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Campus & Learning Environment Gallery Preview */}
      <section className="py-16 sm:py-20 bg-[#F5F7FA] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionTitle
              kicker="Campus & Gallery"
              title="Learning Spaces & Academic Atmosphere"
              description="Illustrative sample imagery is displayed below while official campus photographs are being curated by management."
            />
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#10264A] hover:text-[#174A7E] whitespace-nowrap shrink-0"
            >
              <span>Explore Full Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <Gallery maxItems={3} showCategoryFilters={false} />
        </div>
      </section>

      {/* 7. Official Instagram Showcase */}
      <InstagramSection />

      {/* 8. Official Contact & Campus Location */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            kicker="Official Contact"
            title="Speak Directly With Latha Institute"
            description={`Connect with ${INSTITUTE_CONFIG.instituteName} on any of our three official telephone numbers or visit the campus using our verified Google Maps location.`}
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSTITUTE_CONFIG.contactLines.map((line, index) => (
              <ContactCard key={line.id} contact={line} index={index} />
            ))}
          </div>

          <div className="mt-10">
            <LocationCard />
          </div>
        </div>
      </section>
    </div>
  );
}
