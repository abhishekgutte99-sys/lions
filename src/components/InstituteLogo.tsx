import { INSTITUTE_CONFIG } from '../data/institute';

interface InstituteLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<InstituteLogoProps['size']>, string> = {
  sm: 'w-10 h-10',
  md: 'w-12 h-12',
  lg: 'w-20 h-20',
  xl: 'w-28 h-28 sm:w-32 sm:h-32',
};

export function InstituteLogo({ size = 'sm', className = '' }: InstituteLogoProps) {
  if (!INSTITUTE_CONFIG.officialLogoUrl) {
    return (
      <span
        className={`${SIZE_CLASSES[size]} rounded-full bg-[#10264A] border border-[#D6AD55]/70 flex items-center justify-center font-display text-sm font-bold text-white tracking-wider shrink-0 ${className}`}
        aria-hidden="true"
      >
        LI
      </span>
    );
  }

  return (
    <span
      className={`${SIZE_CLASSES[size]} rounded-full overflow-hidden bg-white ring-2 ring-[#D6AD55]/80 shadow-sm inline-flex items-center justify-center shrink-0 ${className}`}
    >
      <img
        src={INSTITUTE_CONFIG.officialLogoUrl}
        alt={`${INSTITUTE_CONFIG.instituteName} official circular emblem — Since ${INSTITUTE_CONFIG.establishedYear}, ${INSTITUTE_CONFIG.locationCity}`}
        className="w-full h-full object-cover scale-[1.16]"
      />
    </span>
  );
}
