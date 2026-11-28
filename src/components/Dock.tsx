import { useCallback, useEffect, useRef, useState } from 'react';
import type { ComponentType, KeyboardEvent, SVGProps } from 'react';
import {
  BriefcaseBusiness,
  Github,
  GraduationCap,
  House,
  Layers,
  LayoutGrid,
  Linkedin,
  Mail,
  Send,
  UserRound,
} from 'lucide-react';
import { useLocomotive } from '@/context/LocomotiveContext';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { WhatsAppIcon } from '@/components/BrandIcons';
import { APP_COLORS, CONTACT, SECTIONS, type SectionId } from '@/lib/site';

type Icon = ComponentType<SVGProps<SVGSVGElement> & { strokeWidth?: number }>;

interface DockEntry {
  key: string;
  label: string;
  icon: Icon;
  section?: SectionId;
  href?: string;
  /** Kept on compact (phone) docks */
  compact?: boolean;
}

const SECTION_ICONS: Record<SectionId, Icon> = {
  hero: House,
  about: UserRound,
  skills: Layers,
  experience: BriefcaseBusiness,
  projects: LayoutGrid,
  education: GraduationCap,
  contact: Send,
};

/* iPhone dock: six core destinations, no separator / external links */
const COMPACT_SECTIONS: SectionId[] = ['hero', 'about', 'skills', 'experience', 'projects', 'contact'];

const SECTION_ENTRIES: DockEntry[] = SECTIONS.map((s) => ({
  key: s.id,
  label: s.label,
  icon: SECTION_ICONS[s.id],
  section: s.id,
  compact: COMPACT_SECTIONS.includes(s.id),
}));

const LINK_ENTRIES: DockEntry[] = [
  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin as Icon, href: CONTACT.linkedin },
  { key: 'github', label: 'GitHub', icon: Github as Icon, href: CONTACT.github },
  { key: 'mail', label: 'Email', icon: Mail as Icon, href: `mailto:${CONTACT.email}` },
  { key: 'whatsapp', label: 'WhatsApp', icon: WhatsAppIcon, href: CONTACT.whatsapp },
];

const MAX_SCALE = 1.5;
const RANGE = 150; // px of influence around the pointer

export function Dock() {
  const { scrollTo } = useLocomotive();
  const active = useActiveSection();
  const compact = useMediaQuery('(max-width: 767px), (pointer: coarse)');
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const magnify = !compact && !reduced;

  const base = compact ? 46 : 46;
  const gap = compact ? 10 : 8;

  const dockRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const rafRef = useRef(0);
  const [hovered, setHovered] = useState<string | null>(null);

  const entries: (DockEntry | null)[] = compact
    ? SECTION_ENTRIES.filter((e) => e.compact)
    : [...SECTION_ENTRIES, null, ...LINK_ENTRIES];

  /* ---------------------------------------------------------------- Magnification
     Icons scale from their bottom edge; neighbours translate sideways to make room.
     Only transforms + two CSS vars per item change → no layout shift, GPU friendly. */
  const applyMagnify = useCallback(
    (clientX: number | null) => {
      const list = listRef.current;
      const dock = dockRef.current;
      if (!list || !dock) return;
      const items = Array.from(list.querySelectorAll<HTMLElement>('[data-dock-item]'));
      const listLeft = list.getBoundingClientRect().left;

      const scales = items.map((el) => {
        if (clientX === null || el.dataset.separator) return 1;
        const center = listLeft + el.offsetLeft + el.offsetWidth / 2;
        const d = Math.abs(clientX - center);
        if (d >= RANGE) return 1;
        return 1 + (MAX_SCALE - 1) * Math.cos((d / RANGE) * (Math.PI / 2)) ** 2;
      });
      const extras = items.map((el, i) => (el.dataset.separator ? 0 : base * (scales[i] - 1)));
      const total = extras.reduce((a, b) => a + b, 0);

      let before = 0;
      items.forEach((el, i) => {
        const after = total - before - extras[i];
        const dx = (before - after) / 2;
        el.style.setProperty('--s', scales[i].toFixed(3));
        el.style.setProperty('--dx', `${dx.toFixed(2)}px`);
        before += extras[i];
      });
      dock.style.setProperty('--spread', `${total.toFixed(2)}px`);
    },
    [base]
  );

  const onPointerMove = (e: React.PointerEvent) => {
    if (!magnify || e.pointerType !== 'mouse') return;
    const x = e.clientX;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => applyMagnify(x));
  };
  const onPointerLeave = () => {
    cancelAnimationFrame(rafRef.current);
    applyMagnify(null);
    setHovered(null);
  };

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);
  useEffect(() => applyMagnify(null), [applyMagnify, compact]);

  /* ---------------------------------------------------------------- Keyboard: ←/→ between items */
  const onKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
    const focusables = Array.from(listRef.current?.querySelectorAll<HTMLElement>('a,button') ?? []);
    const idx = focusables.indexOf(document.activeElement as HTMLElement);
    if (idx === -1) return;
    e.preventDefault();
    let next = idx;
    if (e.key === 'ArrowRight') next = (idx + 1) % focusables.length;
    if (e.key === 'ArrowLeft') next = (idx - 1 + focusables.length) % focusables.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = focusables.length - 1;
    focusables[next].focus();
  };

  const handleSection = (id: SectionId) => {
    scrollTo(id === 'hero' ? 0 : `#${id}`);
  };

  return (
    <nav
      aria-label="Primary"
      className="dock-safe fixed left-1/2 z-[110]"
      style={{ transform: 'translateX(-50%)' }}
    >
      <div
        ref={dockRef}
        className="relative"
        style={{ ['--spread' as string]: '0px' }}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        {/* Container material expands with the magnified icons (absolute → no reflow of siblings) */}
        <div
          aria-hidden="true"
          className="glass-dock absolute inset-y-0"
          style={{
            left: 'calc(var(--spread) * -0.5)',
            right: 'calc(var(--spread) * -0.5)',
            borderRadius: compact ? 32 : 24,
            transition: 'left 180ms cubic-bezier(0.22,1,0.36,1), right 180ms cubic-bezier(0.22,1,0.36,1)',
          }}
        />

        <ul
          ref={listRef}
          className="relative flex items-end"
          style={{ gap, padding: compact ? '12px 12px 13px' : '8px 9px 10px' }}
          onKeyDown={onKeyDown}
        >
          {entries.map((entry, i) => {
            if (entry === null) {
              return (
                <li
                  key={`sep-${i}`}
                  data-dock-item
                  data-separator="true"
                  aria-hidden="true"
                  className="self-stretch flex items-center px-0.5"
                  style={{ transform: 'translateX(var(--dx, 0px))', transition: 'transform 180ms cubic-bezier(0.22,1,0.36,1)' }}
                >
                  <span className="block h-[70%] w-px bg-white/15" />
                </li>
              );
            }

            const Icon = entry.icon;
            const isActive = entry.section === active;
            const isHover = hovered === entry.key;
            const external = !!entry.href && entry.href.startsWith('http');

            const tile = (
              <span
                className="relative flex h-full w-full items-center justify-center overflow-hidden"
                style={{
                  borderRadius: '23%',
                  background: APP_COLORS[entry.key] ?? APP_COLORS.copy,
                  boxShadow:
                    'inset 0 1px 0 rgba(255,255,255,0.5), inset 0 -2px 4px rgba(0,0,0,0.22), inset 0 0 0 0.5px rgba(255,255,255,0.14), 0 10px 18px -8px rgba(0,0,0,0.8)',
                }}
              >
                {/* soft top reflection */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1/2"
                  style={{ background: 'radial-gradient(120% 70% at 30% 0%, rgba(255,255,255,0.32), rgba(255,255,255,0) 60%)' }}
                />
                <Icon
                  className="relative text-white drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.3)]"
                  strokeWidth={1.9}
                  style={{ width: '50%', height: '50%' }}
                />
              </span>
            );

            const common = {
              'aria-label': entry.label,
              className:
                'block outline-none rounded-[23%] focus-visible:ring-2 focus-visible:ring-accent/80 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent active:brightness-90',
              style: {
                width: base,
                height: base,
                transform: 'translateX(var(--dx, 0px)) scale(var(--s, 1))',
                transformOrigin: '50% 100%',
                transition: 'transform 180ms cubic-bezier(0.22,1,0.36,1)',
                willChange: magnify ? 'transform' : undefined,
              },
              onMouseEnter: () => setHovered(entry.key),
              onMouseLeave: () => setHovered((h) => (h === entry.key ? null : h)),
              onFocus: () => setHovered(entry.key),
              onBlur: () => setHovered((h) => (h === entry.key ? null : h)),
            };

            return (
              <li key={entry.key} data-dock-item className="relative" style={{ width: base, height: base }}>
                {/* Tooltip — rides above the magnified icon, never scaled itself */}
                {!compact && (
                  <span
                    role="tooltip"
                    className="glass-tooltip pointer-events-none absolute left-1/2 whitespace-nowrap px-2.5 py-1"
                    style={{
                      bottom: `calc(${base}px * var(--s, 1) + 12px)`,
                      transform: `translate(calc(-50% + var(--dx, 0px)), ${isHover ? '0' : '4px'})`,
                      opacity: isHover ? 1 : 0,
                      transition: 'opacity 160ms ease, transform 200ms cubic-bezier(0.22,1,0.36,1), bottom 180ms cubic-bezier(0.22,1,0.36,1)',
                    }}
                  >
                    {entry.label}
                  </span>
                )}

                {entry.href ? (
                  <a {...common} href={entry.href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    {tile}
                  </a>
                ) : (
                  <button
                    {...common}
                    type="button"
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => handleSection(entry.section!)}
                  >
                    {tile}
                  </button>
                )}

                {/* Active indicator */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 h-1 w-1 rounded-full bg-fg"
                  style={{
                    bottom: compact ? -6 : -7,
                    transform: 'translateX(calc(-50% + var(--dx, 0px)))',
                    opacity: isActive ? 0.85 : 0,
                    transition: 'opacity 280ms ease, transform 180ms cubic-bezier(0.22,1,0.36,1)',
                    boxShadow: '0 0 6px rgba(242,243,245,0.6)',
                  }}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
