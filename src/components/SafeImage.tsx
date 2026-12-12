import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Latha Institute of Navodaya & Sainik',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[200px] bg-gradient-to-br from-[#10264A] via-[#174A7E] to-[#0B1B36] flex flex-col items-center justify-center p-6 text-center text-white"
      >
        <div className="w-12 h-12 rounded-md border border-[#D6AD55]/50 flex items-center justify-center mb-3">
          <BookOpen className="w-5 h-5 text-[#D6AD55]" aria-hidden="true" />
        </div>
        <p className="font-display text-base font-semibold tracking-tight text-white/95">
          {fallbackTitle}
        </p>
        <p className="mt-1 text-xs text-white/70 max-w-xs">
          Illustrative institutional visual
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
