import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap';

const TOP_TRACK_ITEMS = [
  'Agentic platforms',
  'AI agents',
  'MCP servers',
  'Python & FastAPI',
  'GCP Cloud Run',
  'Apify pipelines',
  'MongoDB',
  'Claude Code',
];

const BOTTOM_TRACK_ITEMS = [
  'FORWARD DEPLOYED ENGINEERING',
  'SOCIAL LISTENING SYSTEMS',
  'NEXT.JS & TYPESCRIPT',
  'NODE.JS & NESTJS',
  'POSTGRESQL & AWS',
  'RAPID AI SHIPPING',
];

export function KineticMarquee() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const topTrackRef = useRef<HTMLDivElement>(null);
  const bottomTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !topTrackRef.current || !bottomTrackRef.current) return;

    const ctx = gsap.context(() => {
      const topTween = gsap.to(topTrackRef.current, {
        xPercent: -50,
        repeat: -1,
        duration: 48,
        ease: 'none',
      });

      const bottomTween = gsap.fromTo(
        bottomTrackRef.current,
        { xPercent: -50 },
        {
          xPercent: 0,
          repeat: -1,
          duration: 60,
          ease: 'none',
        }
      );

      let velocityResetTween: gsap.core.Tween | null = null;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const boost = Math.min(2.5, Math.abs(velocity) / 700);
          const dir = self.direction === 1 ? 1 : -1;
          const speed = (1 + boost) * dir;

          topTween.timeScale(speed);
          bottomTween.timeScale(speed);

          velocityResetTween?.kill();
          velocityResetTween = gsap.to([topTween, bottomTween], {
            timeScale: dir,
            duration: 0.7,
            ease: 'power2.out',
            overwrite: true,
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative z-[2] w-full overflow-hidden border-y border-white/[0.06] bg-bg/40 py-8 sm:py-10"
      style={{
        maskImage: 'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)',
      }}
      aria-hidden="true"
    >
      {/* Primary track — large, quiet editorial type */}
      <div className="flex w-max whitespace-nowrap" ref={topTrackRef} style={{ willChange: 'transform' }}>
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center">
            {TOP_TRACK_ITEMS.map((item, idx) => (
              <span key={`${dup}-${idx}`} className="inline-flex items-center">
                <span className="px-6 text-[clamp(26px,3.6vw,48px)] font-semibold tracking-[-0.035em] text-fg/90 sm:px-8">
                  {item}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* Secondary track — counter-scrolling meta line */}
      <div className="mt-5 flex w-max whitespace-nowrap" ref={bottomTrackRef} style={{ willChange: 'transform' }}>
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center">
            {BOTTOM_TRACK_ITEMS.map((item, idx) => (
              <span key={`${dup}-${idx}`} className="inline-flex items-center">
                <span className="meta px-6 uppercase tracking-[0.16em]">{item}</span>
                <span className="text-fg-4">/</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
