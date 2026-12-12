interface SectionTitleProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  inverted?: boolean;
}

export function SectionTitle({
  kicker,
  title,
  description,
  align = 'left',
  inverted = false,
}: SectionTitleProps) {
  const isCentered = align === 'center';

  return (
    <div className={isCentered ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'}>
      {kicker && (
        <p
          className={`text-xs font-semibold tracking-[0.16em] uppercase ${
            inverted ? 'text-[#D6AD55]' : 'text-[#174A7E]'
          }`}
        >
          {kicker}
        </p>
      )}
      <h2
        className={`mt-2.5 text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.2] ${
          inverted ? 'text-white' : 'text-[#10264A]'
        }`}
      >
        {title}
      </h2>
      <div
        className={`mt-4 h-[2px] w-14 bg-[#D6AD55] ${isCentered ? 'mx-auto' : ''}`}
        aria-hidden="true"
      />
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            inverted ? 'text-white/80' : 'text-[#475467]'
          } ${isCentered ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
