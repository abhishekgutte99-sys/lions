import {
  Award,
  BookOpen,
  ClipboardCheck,
  Compass,
  Target,
  Users,
} from 'lucide-react';
import { INSTITUTE_CONFIG } from '../data/institute';
import { SectionTitle } from './SectionTitle';

const ICON_MAP = {
  book: BookOpen,
  target: Target,
  clipboard: ClipboardCheck,
  compass: Compass,
  users: Users,
  award: Award,
};

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-heading"
      className="py-16 sm:py-20 lg:py-24 bg-[#F5F7FA] border-y border-slate-200/80 scroll-mt-[72px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="why-choose-heading">
          <SectionTitle
            kicker="Why Choose Latha Institute"
            title="Disciplined Guidance for Entrance Preparation"
            description="Every element of our classroom programme is designed around structured syllabus clarity, consistent practice, and respectful student mentorship."
          />
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INSTITUTE_CONFIG.whyChooseUs.map((item) => {
            const Icon = ICON_MAP[item.iconKey];
            return (
              <article
                key={item.index}
                className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold tracking-[0.14em] text-[#B68B33] tabular-nums">
                      {item.index}
                    </span>
                    <div
                      className="w-10 h-10 rounded-md bg-[#F5F7FA] border border-slate-200 flex items-center justify-center text-[#10264A]"
                      aria-hidden="true"
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-[#10264A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475467]">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
