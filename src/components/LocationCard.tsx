import { ExternalLink, MapPin, Clock, Mail } from 'lucide-react';
import { INSTITUTE_CONFIG } from '../data/institute';

export function LocationCard() {
  return (
    <div className="bg-[#10264A] text-white rounded-lg overflow-hidden border border-[#D6AD55]/30">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#D6AD55]">
              Campus Location &amp; Directions
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
              {INSTITUTE_CONFIG.instituteName}
            </h3>
            <div className="mt-4 h-[2px] w-12 bg-[#D6AD55]" aria-hidden="true" />

            <dl className="mt-6 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D6AD55] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-white">Official Campus Address</dt>
                  <dd className="mt-1 text-white/80 leading-relaxed">
                    {INSTITUTE_CONFIG.address.displayText}
                  </dd>
                  <dd className="mt-1 text-xs text-white/65">
                    {INSTITUTE_CONFIG.address.landmarkNote}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#D6AD55] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-white">Office &amp; Counselling Hours</dt>
                  <dd className="mt-1 text-white/80">
                    {INSTITUTE_CONFIG.officeHours.displayText}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#D6AD55] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-white">Official Email</dt>
                  <dd className="mt-1 text-white/80">
                    {INSTITUTE_CONFIG.email.isConfirmed && INSTITUTE_CONFIG.email.value ? (
                      <a
                        href={`mailto:${INSTITUTE_CONFIG.email.value}`}
                        className="hover:text-[#D6AD55] underline underline-offset-4 transition-colors"
                      >
                        {INSTITUTE_CONFIG.email.value}
                      </a>
                    ) : (
                      INSTITUTE_CONFIG.email.placeholderText
                    )}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="mt-8 pt-6 border-t border-white/15">
            <a
              href={INSTITUTE_CONFIG.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 text-sm font-bold tracking-wide uppercase text-[#10264A] bg-[#D6AD55] hover:bg-[#e1bc6d] rounded-md transition-colors duration-150"
            >
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>GET DIRECTIONS</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Visual Map Pin Panel */}
        <div className="lg:col-span-5 bg-[#0B1B36] p-6 sm:p-8 lg:p-10 flex flex-col items-center justify-center text-center border-t lg:border-t-0 lg:border-l border-white/10">
          <div className="w-16 h-16 rounded-full bg-[#10264A] border border-[#D6AD55]/60 flex items-center justify-center text-[#D6AD55]">
            <MapPin className="w-7 h-7" aria-hidden="true" />
          </div>
          <p className="mt-5 font-display text-xl font-semibold text-white">
            Verified Google Maps Location
          </p>
          <p className="mt-2 text-sm text-white/75 max-w-xs leading-relaxed">
            Open the official pinned location directly in Google Maps for accurate route navigation on mobile or desktop.
          </p>
          <p className="mt-4 text-xs text-white/55 break-all">
            {INSTITUTE_CONFIG.googleMaps}
          </p>
          <a
            href={INSTITUTE_CONFIG.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#D6AD55] hover:text-white underline underline-offset-4 transition-colors"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
