import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import type { CourseProgram } from '../data/courses';
import { SafeImage } from './SafeImage';

interface CourseCardProps {
  course: CourseProgram;
  detailed?: boolean;
}

export function CourseCard({ course, detailed = false }: CourseCardProps) {
  return (
    <article
      id={detailed ? course.id : undefined}
      className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col h-full transition-shadow duration-150 hover:shadow-md"
    >
      {/* Illustrative Course Visual */}
      <div className="relative aspect-[16/10] bg-[#10264A] overflow-hidden">
        <SafeImage
          src={course.imageUrl}
          alt={course.imageAlt}
          fallbackTitle={course.shortTitle}
          className="w-full h-full object-cover"
        />
        {course.isSampleImage && (
          <p className="absolute bottom-0 inset-x-0 bg-[#10264A]/85 px-4 py-1.5 text-[11px] text-white/85">
            Illustrative sample image · Official institute photo pending
          </p>
        )}
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#174A7E]">
          {course.categoryLabel}
        </p>

        <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-[#10264A] leading-snug">
          {course.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#475467]">
          {detailed ? course.detailedOverview : course.description}
        </p>

        {/* Core Subjects List — Clean Unboxed Grid */}
        <div className="mt-6 pt-5 border-t border-slate-200">
          <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#10264A]">
            Core Focus Areas
          </h4>
          <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-x-4 gap-y-2">
            {course.subjects.map((subject) => (
              <li
                key={subject}
                className="flex items-center gap-2 text-sm text-[#1D2939]"
              >
                <Check className="w-4 h-4 text-[#B68B33] shrink-0" aria-hidden="true" />
                <span>{subject}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Detailed Preparation Pillars (Courses Page) */}
        {detailed && (
          <div className="mt-6 pt-5 border-t border-slate-200">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#10264A]">
              Structured Preparation Focus
            </h4>
            <ul className="mt-3 space-y-2.5">
              {course.preparationPillars.map((pillar) => (
                <li key={pillar} className="text-sm text-[#475467] leading-relaxed flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#174A7E] shrink-0" aria-hidden="true" />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Transparent Editable Class Level & Schedule Notice */}
        <div className="mt-6 pt-4 border-t border-slate-200 space-y-1.5 text-xs text-[#475467]">
          <p>
            <span className="font-semibold text-[#10264A]">Class Level:</span>{' '}
            {course.suitableClassLevel}
          </p>
          {detailed && (
            <p>
              <span className="font-semibold text-[#10264A]">Timings &amp; Fees:</span>{' '}
              {course.scheduleAndFeesNote}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="mt-7 pt-2 flex flex-wrap items-center gap-3 mt-auto">
          <Link
            to={`/admissions?course=${encodeURIComponent(course.shortTitle)}`}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#10264A] hover:bg-[#174A7E] rounded-md transition-colors duration-150 whitespace-nowrap"
          >
            <span>Enquire Now</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>

          {!detailed && (
            <Link
              to={`/courses#${course.id}`}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#10264A] bg-white hover:bg-[#F5F7FA] border border-slate-300 rounded-md transition-colors duration-150 whitespace-nowrap"
            >
              Learn More
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
