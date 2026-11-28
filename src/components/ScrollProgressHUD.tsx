import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';

/** Hairline reading-progress indicator tucked under the menu bar. */
export function ScrollProgressHUD() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!barRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: prefersReducedMotion() ? true : 0.2,
            refreshPriority: -10,
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-[var(--bar-h)] z-[116] h-px" aria-hidden="true">
      <div
        ref={barRef}
        className="h-full w-full origin-left"
        style={{
          transform: 'scaleX(0)',
          background: 'linear-gradient(90deg, rgb(var(--c-accent) / 0.1), rgb(var(--c-accent)) 70%, rgb(var(--c-accent-2)))',
        }}
      />
    </div>
  );
}
