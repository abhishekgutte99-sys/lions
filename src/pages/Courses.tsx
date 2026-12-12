import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, ArrowRight } from 'lucide-react';
import { COURSES } from '../data/courses';
import { INSTITUTE_CONFIG } from '../data/institute';
import { buildTelUrl, formatIndianPhoneDisplay } from '../utils/contact';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageHeader } from '../components/PageHeader';
import { SectionTitle } from '../components/SectionTitle';
import { CourseCard } from '../components/CourseCard';

export function Courses() {
  const location = useLocation();

  useDocumentMeta({
    title: 'Courses & Academic Programs',
    description:
      'Explore Navodaya (JNVST), Sainik School (AISSEE), and Rashtriya Military Schools (RMS CET) entrance coaching programmes at Latha Institute of Navodaya & Sainik (LIONS), Mandamarri.',
  });

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        window.setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }
    }
  }, [location.hash]);

  return (
    <div>
      <PageHeader
        pageName="Courses"
        title="Courses & Academic Programs"
        description="Structured entrance coaching tracks designed for students preparing for Jawahar Navodaya Vidyalaya (JNVST), All India Sainik Schools Entrance Examination (AISSEE), and Rashtriya Military Schools (RMS CET)."
      />

      <section className="py-16 sm:py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            kicker="Curriculum Overview"
            title="Three Focused Entrance Coaching Tracks"
            description="All programme specifications are maintained centrally and kept editable so management can update class eligibility, schedules, and academic calendars directly."
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-7">
            {COURSES.map((course) => (
              <CourseCard key={course.id} course={course} detailed />
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Admission Counselling Note */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#10264A] text-white rounded-lg p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D6AD55]">
                Counselling &amp; Batch Information
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
                Need Details on Batch Timings, Eligibility, or Fees?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
                Because admission criteria, batch schedules, and programme durations are confirmed directly by institute administration for each academic cycle, we invite parents to contact our official desks or submit an enquiry.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                {INSTITUTE_CONFIG.contactLines.map((line) => (
                  <a
                    key={line.id}
                    href={buildTelUrl(line.number)}
                    className="inline-flex items-center gap-2 text-[#D6AD55] hover:text-white transition-colors font-medium tabular-nums"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{formatIndianPhoneDisplay(line.number)}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="shrink-0">
              <Link
                to="/admissions"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm font-semibold text-[#10264A] bg-[#D6AD55] hover:bg-[#e1bc6d] rounded-md transition-colors whitespace-nowrap"
              >
                <span>Submit Admission Enquiry</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
