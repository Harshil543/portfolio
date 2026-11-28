import { useEffect, useRef } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { StaggeredTextReveal } from '@/components/StaggeredTextReveal';
import { HeroFloatingNodes } from '@/components/HeroFloatingNodes';
import { useLocomotive } from '@/context/LocomotiveContext';
import { gsap } from '@/lib/gsap';
import { PROFILE } from '@/lib/site';

const FOCUS = ['Agentic platforms', 'MCP servers', 'Python · FastAPI', 'GCP Cloud Run', 'Claude'];

interface HeroSectionProps {
  onNodePulse?: () => void;
}

export function HeroSection({ onNodePulse }: HeroSectionProps) {
  const { scrollTo } = useLocomotive();
  const sectionRef = useRef<HTMLElement>(null);
  const firstNameRef = useRef<HTMLSpanElement>(null);
  const lastNameRef = useRef<HTMLSpanElement>(null);
  const metaTopRef = useRef<HTMLDivElement>(null);
  const metaBottomRef = useRef<HTMLDivElement>(null);
  const nodesWrapRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 1024px) and (min-height: 660px)',
        isMobile: '(max-width: 1023px), (max-height: 659px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions || {};
        if (reduceMotion) return;

        if (isDesktop) {
          // Short cinematic pin: the camera flies into the sculpture while the name parts.
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: '+=60%',
              pin: true,
              scrub: 0.6,
              refreshPriority: 100,
            },
          });
          tl.to(scrollCueRef.current, { opacity: 0, duration: 0.2 }, 0)
            .to(metaTopRef.current, { y: -24, opacity: 0, duration: 0.4 }, 0.05)
            .to(metaBottomRef.current, { y: 24, opacity: 0, duration: 0.45 }, 0.05)
            .to(nodesWrapRef.current, { scale: 1.15, opacity: 0, duration: 0.6 }, 0.05)
            .to(firstNameRef.current, { xPercent: -14, opacity: 0, ease: 'power1.in', duration: 0.85 }, 0.1)
            .to(lastNameRef.current, { xPercent: 14, opacity: 0, ease: 'power1.in', duration: 0.85 }, 0.1);
        } else {
          gsap
            .timeline({
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.5,
                refreshPriority: 100,
              },
            })
            .to([firstNameRef.current, lastNameRef.current], { y: -48, opacity: 0.1, duration: 1 }, 0)
            .to([metaTopRef.current, metaBottomRef.current, scrollCueRef.current], { opacity: 0, duration: 0.6 }, 0);
        }
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative z-[2] flex w-full items-end overflow-hidden lg:items-center"
      style={{ height: '100svh', minHeight: 640 }}
    >
      {/* Legibility wash: darker on the text side, open on the sculpture side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgb(var(--c-bg) / 0.72) 0%, rgb(var(--c-bg) / 0.35) 45%, rgb(var(--c-bg) / 0) 70%), linear-gradient(0deg, rgb(var(--c-bg) / 0.75) 0%, rgb(var(--c-bg) / 0.3) 45%, transparent 65%)',
        }}
      />

      <div ref={nodesWrapRef} className="pointer-events-none absolute inset-0 z-[3]" style={{ willChange: 'transform, opacity' }}>
        <HeroFloatingNodes onNodePulse={onNodePulse} />
      </div>

      <div className="container-x relative z-[4] pb-28 pt-11 lg:pb-0">
        <div ref={metaTopRef} className="fade-up" style={{ animationDelay: '0.15s' }}>
          <span className="eyebrow">{PROFILE.role}</span>
        </div>

        <h1
          className="h-display mt-6 flex flex-col"
          style={{ fontSize: 'clamp(60px, 11.2vw, 184px)' }}
          aria-label={PROFILE.name}
        >
          <span ref={firstNameRef} className="block" style={{ willChange: 'transform, opacity' }}>
            <StaggeredTextReveal mode="character" triggerOnLoad delay={0.25} staggerDelay={0.025}>
              {PROFILE.firstName}
            </StaggeredTextReveal>
          </span>
          <span
            ref={lastNameRef}
            className="block"
            style={{ willChange: 'transform, opacity', color: 'rgb(var(--c-fg-3))' }}
          >
            <StaggeredTextReveal mode="character" triggerOnLoad delay={0.4} staggerDelay={0.025}>
              {PROFILE.lastName}
            </StaggeredTextReveal>
          </span>
        </h1>

        <div ref={metaBottomRef} className="mt-8 max-w-[560px] lg:mt-10">
          <p className="lead fade-up" style={{ animationDelay: '0.9s' }}>
            I design and ship <span className="text-fg">agentic platforms</span>, MCP integrations and production web
            systems — from Python &amp; FastAPI services to refined React interfaces.
          </p>

          <div className="fade-up mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: '1.05s' }}>
            <button type="button" className="btn btn-primary" onClick={() => scrollTo('#projects')}>
              View selected work
              <ArrowRight className="btn-arrow h-4 w-4" strokeWidth={2} />
            </button>
            <button type="button" className="btn btn-secondary glass-control" onClick={() => scrollTo('#contact')}>
              Get in touch
            </button>
          </div>

          <div className="fade-up mt-10 hidden flex-wrap items-center gap-2 sm:flex" style={{ animationDelay: '1.2s' }}>
            {FOCUS.map((f) => (
              <span key={f} className="chip">
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Location + scroll cue */}
      <div
        ref={scrollCueRef}
        className="fade-up absolute bottom-28 right-[var(--gutter)] z-[4] hidden items-center gap-4 md:flex"
        style={{ animationDelay: '1.4s' }}
      >
        <span className="meta inline-flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} />
          {PROFILE.location}
        </span>
        <span className="relative block h-10 w-px overflow-hidden bg-white/10" aria-hidden="true">
          <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-fg-2" />
        </span>
      </div>
    </section>
  );
}
