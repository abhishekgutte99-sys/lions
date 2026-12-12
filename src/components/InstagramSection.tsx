import { ExternalLink, Instagram, Camera } from 'lucide-react';
import { INSTITUTE_CONFIG } from '../data/institute';
import { InstituteLogo } from './InstituteLogo';

interface InstagramSectionProps {
  compact?: boolean;
}

export function InstagramSection({ compact = false }: InstagramSectionProps) {
  const { instagram } = INSTITUTE_CONFIG;

  return (
    <section
      aria-labelledby="instagram-section-heading"
      className={compact ? 'py-12 bg-[#F5F7FA]' : 'py-16 sm:py-20 bg-[#F5F7FA] border-y border-slate-200/80'}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Official Profile Identity */}
            <div className="lg:col-span-7 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <InstituteLogo size="lg" />

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#174A7E]">
                  Official Social Media Profile
                </p>
                <h2
                  id="instagram-section-heading"
                  className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#10264A]"
                >
                  {instagram.handle}
                </h2>
                <p className="mt-2 text-sm text-[#475467] leading-relaxed max-w-xl">
                  Follow the official Instagram page of{' '}
                  <span className="font-semibold text-[#10264A]">
                    {INSTITUTE_CONFIG.instituteName}
                  </span>{' '}
                  ({INSTITUTE_CONFIG.locationCity} · Since {INSTITUTE_CONFIG.establishedYear}) for authentic campus photographs, classroom highlights, student activities, and announcements for RMS, Navodaya (JNVST), and Sainik School (AISSEE) coaching.
                </p>
                <p className="mt-2 text-xs text-[#475467]">
                  Mandamarri, Telangana · Navodaya (JNVST) · Sainik School (AISSEE) · Rashtriya Military Schools (RMS CET)
                </p>
              </div>
            </div>

            {/* Direct Action */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-center gap-3">
              <a
                href={instagram.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 text-sm font-semibold text-white bg-[#10264A] hover:bg-[#174A7E] rounded-md transition-colors duration-150 whitespace-nowrap"
              >
                <Instagram className="w-4 h-4 text-[#D6AD55] shrink-0" aria-hidden="true" />
                <span>View Official Instagram Posts</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <p className="text-[11px] text-[#475467] flex items-center gap-1.5 lg:text-right">
                <Camera className="w-3.5 h-3.5 text-[#174A7E] shrink-0" aria-hidden="true" />
                <span>Opens official Instagram profile in a new tab</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
