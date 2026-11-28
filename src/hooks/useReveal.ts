import { useEffect, type RefObject } from 'react';

/**
 * Lightweight scroll reveal: every `[data-reveal]` element inside `rootRef`
 * gets `.is-in` once it enters the viewport (CSS handles the motion; see index.css).
 * Optional `data-reveal-delay="120"` staggers items. Respects reduced motion via CSS.
 */
export function useReveal(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
    items.forEach((el) => {
      const d = el.dataset.revealDelay;
      if (d) el.style.setProperty('--reveal-delay', `${d}ms`);
    });

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [rootRef]);
}
