import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { INSTITUTE_CONFIG } from '../data/institute';

interface PageHeaderProps {
  pageName: string;
  title: string;
  description: string;
}

export function PageHeader({ pageName, title, description }: PageHeaderProps) {
  return (
    <section className="bg-[#10264A] text-white border-b border-[#D6AD55]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-white/70">
          <Link to="/" className="hover:text-[#D6AD55] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-white/40" aria-hidden="true" />
          <span className="text-[#D6AD55] font-medium" aria-current="page">
            {pageName}
          </span>
        </nav>

        <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
          {title}
        </h1>
        <div className="mt-4 h-[2px] w-14 bg-[#D6AD55]" aria-hidden="true" />
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-white/80 max-w-2xl">
          {description}
        </p>
        <p className="mt-5 text-xs tracking-[0.12em] uppercase text-white/55">
          {INSTITUTE_CONFIG.instituteName}
        </p>
      </div>
    </section>
  );
}
