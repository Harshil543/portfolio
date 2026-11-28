import { useSyncExternalStore } from 'react';
import { SECTIONS, type SectionId } from '@/lib/site';

/*
 * One shared scroll listener for every consumer (dock, menu bar).
 * A section is "active" once its top crosses 40% of the viewport height.
 */
let current: SectionId = 'hero';
const listeners = new Set<() => void>();
let raf = 0;
let attached = false;

function compute() {
  raf = 0;
  const probe = window.innerHeight * 0.4;
  let next: SectionId = 'hero';
  for (const s of SECTIONS) {
    const el = document.getElementById(s.id);
    if (el && el.getBoundingClientRect().top <= probe) next = s.id;
  }
  if (next !== current) {
    current = next;
    listeners.forEach((l) => l());
  }
}

function schedule() {
  if (!raf) raf = requestAnimationFrame(compute);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!attached) {
    attached = true;
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && attached) {
      attached = false;
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
}

export function useActiveSection(): SectionId {
  return useSyncExternalStore(subscribe, () => current, () => 'hero');
}
