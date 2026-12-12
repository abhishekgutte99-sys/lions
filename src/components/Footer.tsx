import { Link } from 'react-router-dom';
import { ExternalLink, Instagram, MapPin, Phone } from 'lucide-react';
import { INSTITUTE_CONFIG } from '../data/institute';
import { COURSES } from '../data/courses';
import { buildTelUrl, formatIndianPhoneDisplay } from '../utils/contact';
import { InstituteLogo } from './InstituteLogo';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const activeSocials = INSTITUTE_CONFIG.socialLinks.filter((s) => Boolean(s.url));

  return (
    <footer className="bg-[#10264A] text-white border-t border-[#D6AD55]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Institutional Identity */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <InstituteLogo size="md" />
              <div>
                <p className="font-display text-base sm:text-lg font-semibold leading-snug text-white">
                  {INSTITUTE_CONFIG.instituteName}
                </p>
                <p className="text-xs text-[#D6AD55] mt-0.5">
                  {INSTITUTE_CONFIG.locationCity}, {INSTITUTE_CONFIG.locationState} · Since {INSTITUTE_CONFIG.establishedYear}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/75 max-w-sm">
              {INSTITUTE_CONFIG.heroDescription}
            </p>
            {activeSocials.length > 0 && (
              <div className="pt-2 flex flex-wrap items-center gap-4 text-sm text-white/90">
                {activeSocials.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url ?? '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#D6AD55] hover:text-white transition-colors font-medium"
                  >
                    {social.platform === 'Instagram' && (
                      <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {social.handle ? `${social.platform} (${social.handle})` : social.platform}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#D6AD55]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/results" className="hover:text-white transition-colors">
                  Results
                </Link>
              </li>
              <li>
                <Link to="/faculty" className="hover:text-white transition-colors">
                  Faculty
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/admissions" className="hover:text-white transition-colors">
                  Admissions
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Academic Courses */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#D6AD55]">
              Academic Programmes
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              {COURSES.map((course) => (
                <li key={course.id}>
                  <Link
                    to={`/courses#${course.id}`}
                    className="hover:text-white transition-colors block leading-snug"
                  >
                    {course.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/admissions"
                  className="text-[#D6AD55] hover:text-white transition-colors font-medium"
                >
                  Submit Admission Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Official Contact & Location */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#D6AD55]">
              Official Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {INSTITUTE_CONFIG.contactLines.map((line) => (
                <li key={line.id}>
                  <a
                    href={buildTelUrl(line.number)}
                    className="inline-flex items-center gap-2.5 text-white/90 hover:text-[#D6AD55] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#D6AD55] shrink-0" aria-hidden="true" />
                    <span>{formatIndianPhoneDisplay(line.number)}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-5 pt-4 border-t border-white/10">
              <p className="text-xs text-white/65 leading-relaxed">
                {INSTITUTE_CONFIG.address.displayText}
              </p>
              <a
                href={INSTITUTE_CONFIG.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#D6AD55] hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>View on Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/65">
          <p>
            &copy; {currentYear} {INSTITUTE_CONFIG.instituteName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <p>
              Official Entrance Coaching · Navodaya (JNVST), Sainik School (AISSEE) &amp; Rashtriya Military Schools (RMS CET)
            </p>
            <Link
              to="/admin"
              className="text-white/75 hover:text-[#D6AD55] underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
