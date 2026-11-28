import { useEffect, useRef } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';

/**
 * Subtle trailing ring that grows over interactive elements.
 * Single rAF loop (paused when idle), refs only — no React re-renders per frame.
 * Disabled for touch devices and reduced-motion users.
 */
export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const enabled = finePointer && !reduced;

  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current;
    if (!ring) return;

    let x = -100;
    let y = -100;
    let tx = -100;
    let ty = -100;
    let hover = false;
    let scale = 1;
    let raf = 0;

    const tick = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      const ts = hover ? 1.9 : 1;
      scale += (ts - scale) * 0.18;
      ring.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
      const moving = Math.abs(tx - x) + Math.abs(ty - y) > 0.1 || Math.abs(ts - scale) > 0.01;
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX;
      ty = e.clientY;
      ring.style.opacity = '1';
      kick();
    };
    const onOver = (e: Event) => {
      const t = e.target as HTMLElement;
      const next = !!t.closest('a, button, [role="button"], input, textarea, select');
      if (next !== hover) {
        hover = next;
        kick();
      }
    };
    const onLeave = () => (ring.style.opacity = '0');

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] h-6 w-6 rounded-full opacity-0"
      style={{
        border: '1px solid rgba(242,243,245,0.55)',
        mixBlendMode: 'difference',
        transition: 'opacity 300ms ease, width 300ms, height 300ms',
      }}
    />
  );
}
