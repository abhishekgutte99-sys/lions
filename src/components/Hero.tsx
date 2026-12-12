import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Instagram, MapPin, Phone } from 'lucide-react';
import { INSTITUTE_CONFIG } from '../data/institute';
import { buildTelUrl, formatIndianPhoneDisplay } from '../utils/contact';
import { SafeImage } from './SafeImage';
import { InstituteLogo } from './InstituteLogo';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Institute Introduction"
      className="relative bg-[#10264A] text-white overflow-hidden"
    >
      {/* Background Campus Photography with Measured Navy Scrim */}
      <div className="absolute inset-0">
        <SafeImage
          src={INSTITUTE_CONFIG.heroImageUrl}
          alt={INSTITUTE_CONFIG.heroImageAlt}
          loading="eager"
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B1B36]/95 via-[#10264A]/88 to-[#10264A]/72"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B1B36]/80 via-transparent to-[#0B1B36]/30"
          aria-hidden="true"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-24 sm:pb-24 lg:pt-28 lg:pb-28">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-4 sm:gap-5">
            <InstituteLogo size="lg" />
            <div>
              <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#D6AD55]">
                {INSTITUTE_CONFIG.instituteName}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-white/80 font-medium">
                {INSTITUTE_CONFIG.locationCity}, {INSTITUTE_CONFIG.locationState} · Since {INSTITUTE_CONFIG.establishedYear}
              </p>
            </div>
          </div>

          <div className="mt-5 h-[2px] w-16 bg-[#D6AD55]" aria-hidden="true" />

          <h1 className="mt-6 font-display text-[clamp(2.2rem,4.4vw,3.75rem)] font-bold tracking-tight leading-[1.12] text-white">
            {INSTITUTE_CONFIG.heroHeading}
          </h1>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-white/88 max-w-2xl">
            {INSTITUTE_CONFIG.heroDescription}
          </p>

          {/* Action Buttons — Clear Hierarchy: 1 Primary CTA + 2 Subordinate Actions */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <Link
              to="/admissions"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold text-[#10264A] bg-[#D6AD55] hover:bg-[#e1bc6d] rounded-md transition-colors duration-150 whitespace-nowrap"
            >
              <span>Admission Enquiry</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>

            <Link
              to="/courses"
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/30 rounded-md transition-colors duration-150 whitespace-nowrap"
            >
              Explore Our Courses
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 text-sm sm:text-base font-medium text-white/90 hover:text-[#D6AD55] underline underline-offset-4 decoration-[#D6AD55]/60 transition-colors duration-150 whitespace-nowrap"
            >
              Contact Institute
            </Link>
          </div>

          {INSTITUTE_CONFIG.heroImageIsSample && (
            <p className="mt-8 text-xs text-white/55">
              Background visual is an illustrative sample campus image; official institute photography will be updated upon management confirmation.
            </p>
          )}
        </motion.div>
      </div>

      {/* Full-Width Operational Contact Strip Below Hero */}
      <div className="relative bg-[#0B1B36]/95 border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 text-sm">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D6AD55]">
                Official Contact Lines
              </span>
              {INSTITUTE_CONFIG.contactLines.map((line) => (
                <a
                  key={line.id}
                  href={buildTelUrl(line.number)}
                  className="inline-flex items-center gap-2 text-white/90 hover:text-[#D6AD55] transition-colors font-medium tabular-nums whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D6AD55] shrink-0" aria-hidden="true" />
                  <span>{formatIndianPhoneDisplay(line.number)}</span>
                </a>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <a
                href={INSTITUTE_CONFIG.instagram.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/90 hover:text-[#D6AD55] transition-colors font-medium whitespace-nowrap"
              >
                <Instagram className="w-4 h-4 text-[#D6AD55] shrink-0" aria-hidden="true" />
                <span>{INSTITUTE_CONFIG.instagram.handle}</span>
              </a>

              <a
                href={INSTITUTE_CONFIG.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#D6AD55] hover:text-white transition-colors font-medium whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Google Maps ({INSTITUTE_CONFIG.locationCity})</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
