import { useEffect, useRef } from 'react';
import { getDynamicExperienceYears } from '@/lib/experience';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { useReveal } from '@/hooks/useReveal';
import { PROFILE } from '@/lib/site';

function ScrubbedWords({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, idx) => (
        <span key={idx} className="about-word inline-block mr-[0.27em]">
          {word}
        </span>
      ))}
    </>
  );
}

export function AboutSection() {
  const experienceYears = getDynamicExperienceYears();
  const stats = [
    { target: parseFloat(experienceYears), decimals: 1, suffix: '+', label: 'Years of experience' },
    { target: 11, decimals: 0, suffix: '+', label: 'Projects delivered' },
    { target: 5, decimals: 0, suffix: '+', label: 'Industries served' },
  ];

  const bio1 = `I'm Harshil Sondagar, a Forward Deployed & Full Stack Engineer with ${experienceYears}+ years of experience building production-grade web applications, agentic platforms, and autonomous AI systems. Spanning Python, FastAPI, AI agents, MCP integrations, React, Node.js, MongoDB, and cloud architecture on GCP & AWS, I ship reliable software rapidly using Claude and modern AI-accelerated workflows.`;
  const bio2 =
    'Currently at Climaty.ai, I engineer an agentic platform with Python, FastAPI, AI-powered social listening products, Model Context Protocol (MCP) servers, Apify data pipelines, and containerized services on GCP Cloud Run — building on prior experience across real estate, healthcare, SaaS, and fintech domains.';

  const sectionRef = useRef<HTMLElement>(null);
  const portraitFrameRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDListElement>(null);

  useReveal(sectionRef);

  useEffect(() => {
    if (!sectionRef.current) return;
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (!reduce && portraitImgRef.current) {
        gsap.fromTo(
          portraitImgRef.current,
          { yPercent: -5, scale: 1.1 },
          {
            yPercent: 5,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: { trigger: portraitFrameRef.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
          }
        );
      }

      if (!reduce && bodyRef.current) {
        gsap.fromTo(
          bodyRef.current.querySelectorAll('.about-word'),
          { opacity: 0.2 },
          {
            opacity: 1,
            stagger: 0.04,
            ease: 'none',
            scrollTrigger: { trigger: bodyRef.current, start: 'top 80%', end: 'bottom 55%', scrub: 0.5 },
          }
        );
      }

      if (!reduce) {
        statsRef.current?.querySelectorAll<HTMLElement>('.stat-counter').forEach((el) => {
          const target = parseFloat(el.dataset.target || '0');
          const decimals = parseInt(el.dataset.decimals || '0', 10);
          const o = { v: 0 };
          gsap.to(o, {
            v: target,
            duration: 1.6,
            ease: 'power3.out',
            scrollTrigger: { trigger: statsRef.current, start: 'top 88%', once: true },
            onUpdate: () => {
              el.textContent = o.v.toFixed(decimals);
            },
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Gentle pointer tilt on the portrait (fine pointers only)
  const onPortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform = `perspective(1200px) rotateX(${-y * 4}deg) rotateY(${x * 5}deg)`;
  };
  const onPortraitLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <section id="about" ref={sectionRef} aria-labelledby="about-title" className="scrim section-y relative z-[2] w-full">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Portrait column */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-[460px] lg:sticky lg:top-28 lg:max-w-none">
              <div data-reveal>
                <div
                  ref={portraitFrameRef}
                  onPointerMove={onPortraitMove}
                  onPointerLeave={onPortraitLeave}
                  className="surface overflow-hidden p-2"
                  style={{ transition: 'transform 600ms cubic-bezier(0.22,1,0.36,1)' }}
                >
                  <div className="relative overflow-hidden rounded-[21px]" style={{ aspectRatio: '4 / 5' }}>
                    <img
                      ref={portraitImgRef}
                      src="/images/about-port.png"
                      alt="Portrait of Harshil Sondagar"
                      className="h-full w-full object-cover"
                      style={{ filter: 'saturate(0.92) contrast(1.04)', willChange: 'transform' }}
                      loading="lazy"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{ background: 'linear-gradient(180deg, transparent 62%, rgba(11,12,16,0.6) 100%)' }}
                    />
                    <span className="meta absolute bottom-4 left-4 text-fg-2">{PROFILE.location}</span>
                  </div>
                </div>
              </div>

              {/* Currently */}
              <div data-reveal data-reveal-delay="120" className="surface-raised mt-4 flex items-center gap-4 p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-bg px-1.5 ring-1 ring-white/10">
                  <img src="/images/climaty-logo.svg" alt="" className="h-auto w-full" />
                </span>
                <span className="flex flex-col">
                  <span className="meta">Currently</span>
                  <span className="text-[15px] font-medium tracking-[-0.01em] text-fg">
                    Forward Deployed Engineer at Climaty.ai
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Story column */}
          <div className="lg:col-span-7 lg:pt-4">
            <span className="eyebrow" data-reveal>
              About
            </span>
            <h2 id="about-title" className="h-section mt-5" data-reveal data-reveal-delay="80">
              Building digital experiences with <span className="serif-accent">precision</span> &amp; craft.
            </h2>

            <div ref={bodyRef} className="mt-10 max-w-[64ch] space-y-6 text-[clamp(17px,1.35vw,20px)] leading-[1.65] text-fg">
              <p>
                <ScrubbedWords text={bio1} />
              </p>
              <p>
                <ScrubbedWords text={bio2} />
              </p>
            </div>

            <dl ref={statsRef} className="mt-14 grid grid-cols-3 border-t border-white/[0.07]">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  data-reveal
                  data-reveal-delay={String(i * 90)}
                  className={`flex flex-col-reverse pt-7 ${i > 0 ? 'border-l border-white/[0.07] pl-5 sm:pl-8' : 'pr-5'}`}
                >
                  <dt className="mt-3 text-[13px] leading-snug text-fg-3">{s.label}</dt>
                  <dd className="flex items-baseline gap-0.5 text-[clamp(34px,4.4vw,56px)] font-semibold leading-none tracking-[-0.04em] text-fg">
                    <span className="stat-counter tabular" data-target={s.target} data-decimals={s.decimals}>
                      {s.target.toFixed(s.decimals)}
                    </span>
                    <span className="text-accent">{s.suffix}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
