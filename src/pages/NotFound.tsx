import { Link } from 'react-router-dom';
import { ArrowLeft, Phone } from 'lucide-react';
import { INSTITUTE_CONFIG } from '../data/institute';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFound() {
  useDocumentMeta({
    title: 'Page Not Found',
    description: `The page you requested could not be found on the official website of ${INSTITUTE_CONFIG.instituteName}.`,
  });

  return (
    <section className="py-24 sm:py-32 bg-[#F5F7FA]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#174A7E] tabular-nums">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-[#10264A]">
          Page Not Found
        </h1>
        <div className="mt-4 h-[2px] w-14 bg-[#D6AD55] mx-auto" aria-hidden="true" />
        <p className="mt-5 text-base text-[#475467] leading-relaxed">
          The page you are looking for may have moved or does not exist. Return to the homepage or contact {INSTITUTE_CONFIG.instituteName} directly.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 text-sm font-semibold text-white bg-[#10264A] hover:bg-[#174A7E] rounded-md transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return to Homepage</span>
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 text-sm font-semibold text-[#10264A] bg-white hover:bg-slate-100 border border-slate-300 rounded-md transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>Contact Institute</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
