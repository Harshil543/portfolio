import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: 'left' | 'center';
  aside?: ReactNode;
  className?: string;
  id?: string;
}

/** Consistent section opener: mono eyebrow → editorial heading → optional lead + aside. */
export function SectionHeader({ eyebrow, title, lead, align = 'left', aside, className = '', id }: SectionHeaderProps) {
  const centered = align === 'center';
  return (
    <header
      className={`flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between ${centered ? 'items-center text-center' : ''} ${className}`}
    >
      <div className={`flex flex-col gap-5 ${centered ? 'items-center' : ''}`}>
        <span className="eyebrow" data-reveal>
          {eyebrow}
        </span>
        <h2 id={id} className="h-section max-w-[18ch]" data-reveal data-reveal-delay="80">
          {title}
        </h2>
        {lead && (
          <p className={`lead ${centered ? 'mx-auto' : ''}`} data-reveal data-reveal-delay="160">
            {lead}
          </p>
        )}
      </div>
      {aside && (
        <div className="shrink-0" data-reveal data-reveal-delay="200">
          {aside}
        </div>
      )}
    </header>
  );
}
