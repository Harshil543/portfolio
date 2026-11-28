import { useRef } from 'react';
import { GraduationCap, MapPin } from 'lucide-react';
import { SectionHeader } from '@/components/SectionHeader';
import { useReveal } from '@/hooks/useReveal';

export function EducationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  return (
    <section id="education" ref={sectionRef} aria-labelledby="education-title" className="scrim section-y relative z-[2] w-full">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              id="education-title"
              eyebrow="Education"
              title={
                <>
                  Foundations in <span className="serif-accent">engineering</span>.
                </>
              }
            />
          </div>

          <article data-reveal data-reveal-delay="120" className="surface p-7 sm:p-9 lg:col-span-7 lg:p-10">
            <div className="flex items-start justify-between gap-6">
              <span className="surface-raised flex h-11 w-11 shrink-0 items-center justify-center !rounded-xl">
                <GraduationCap className="h-5 w-5 text-fg-2" strokeWidth={1.6} />
              </span>
              <span className="meta tabular">2020 — 2024</span>
            </div>

            <p className="meta mt-8 text-fg-2">Silver Oak College of Engineering &amp; Technology</p>
            <h3 className="mt-3 text-[clamp(24px,2.6vw,34px)] font-semibold leading-[1.12] tracking-[-0.03em] text-fg">
              Bachelor of Technology (B.Tech) in Information Technology
            </h3>
            <p className="mt-3 inline-flex items-center gap-1.5 text-[14.5px] text-fg-3">
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} />
              Ahmedabad, India
            </p>

            <div className="hairline my-7" />

            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="body max-w-[44ch] text-[15px]">
                Graduated with distinction. Strong foundation in software engineering, data structures, algorithms, and
                system design.
              </p>
              <div className="flex shrink-0 items-baseline gap-2 rounded-2xl border border-accent/25 bg-accent/[0.06] px-5 py-3">
                <span className="text-[28px] font-semibold leading-none tracking-[-0.03em] text-accent-2 tabular">9.20</span>
                <span className="text-[13px] text-fg-3">/ 10 CGPA</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
