import { useEffect, useMemo, useRef, useState } from 'react';
import type { ComponentType, SVGProps } from 'react';
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Copy,
  CornerDownLeft,
  Github,
  GraduationCap,
  House,
  Layers,
  LayoutGrid,
  Linkedin,
  Mail,
  Phone,
  Search,
  Send,
  UserRound,
} from 'lucide-react';
import { WhatsAppIcon } from '@/components/BrandIcons';
import { useLocomotive } from '@/context/LocomotiveContext';
import { APP_COLORS, CONTACT, type SectionId } from '@/lib/site';

type Icon = ComponentType<SVGProps<SVGSVGElement> & { strokeWidth?: number }>;

interface Item {
  id: string;
  group: 'Sections' | 'Actions';
  label: string;
  hint: string;
  icon: Icon;
  color: string;
  keywords: string;
  run: () => void;
}

interface SpotlightProps {
  open: boolean;
  onClose: () => void;
}

/** macOS Spotlight–style quick search for jumping around the portfolio (⌘K / Ctrl+K). */
export function Spotlight({ open, onClose }: SpotlightProps) {
  const { scrollTo } = useLocomotive();
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  const items = useMemo<Item[]>(() => {
    const go = (id: SectionId) => () => scrollTo(id === 'hero' ? 0 : `#${id}`);
    const open = (url: string) => () => window.open(url, '_blank', 'noopener,noreferrer');
    return [
      { id: 's-hero', color: APP_COLORS.hero, group: 'Sections', label: 'Home', hint: 'Top of page', icon: House, keywords: 'start intro hero top', run: go('hero') },
      { id: 's-about', color: APP_COLORS.about, group: 'Sections', label: 'About', hint: 'Story & stats', icon: UserRound, keywords: 'bio story climaty years experience', run: go('about') },
      { id: 's-skills', color: APP_COLORS.skills, group: 'Sections', label: 'Skills', hint: 'Capabilities', icon: Layers, keywords: 'python fastapi pydantic react next node nestjs typescript mongodb postgresql aws gcp docker mcp ai agents claude toolkit stack', run: go('skills') },
      { id: 's-exp', color: APP_COLORS.experience, group: 'Sections', label: 'Experience', hint: 'Climaty.ai · GTCSYS · Freelance', icon: BriefcaseBusiness, keywords: 'work career job climaty gtcsys freelance forward deployed full stack', run: go('experience') },
      { id: 's-proj', color: APP_COLORS.projects, group: 'Sections', label: 'Projects', hint: 'Selected work', icon: LayoutGrid, keywords: 'work portfolio case study agentic social listening real estate saas fintech iot automotive furniture inventory', run: go('projects') },
      { id: 's-edu', color: APP_COLORS.education, group: 'Sections', label: 'Education', hint: 'B.Tech, IT', icon: GraduationCap, keywords: 'college degree university silver oak cgpa', run: go('education') },
      { id: 's-contact', color: APP_COLORS.contact, group: 'Sections', label: 'Contact', hint: 'Get in touch', icon: Send, keywords: 'hire email reach message', run: go('contact') },
      { id: 'a-mail', color: APP_COLORS.mail, group: 'Actions', label: 'Email Harshil', hint: CONTACT.email, icon: Mail, keywords: 'mail write message contact', run: () => (window.location.href = `mailto:${CONTACT.email}`) },
      { id: 'a-copy', color: APP_COLORS.copy, group: 'Actions', label: 'Copy email address', hint: 'To clipboard', icon: Copy, keywords: 'copy clipboard email', run: () => void navigator.clipboard?.writeText(CONTACT.email) },
      { id: 'a-li', color: APP_COLORS.linkedin, group: 'Actions', label: 'Open LinkedIn', hint: 'linkedin.com', icon: Linkedin as Icon, keywords: 'linkedin profile social', run: open(CONTACT.linkedin) },
      { id: 'a-gh', color: APP_COLORS.github, group: 'Actions', label: 'Open GitHub', hint: 'github.com', icon: Github as Icon, keywords: 'github code repos', run: open(CONTACT.github) },
      { id: 'a-wa', color: APP_COLORS.whatsapp, group: 'Actions', label: 'Chat on WhatsApp', hint: CONTACT.phone, icon: WhatsAppIcon, keywords: 'whatsapp chat message', run: open(CONTACT.whatsapp) },
      { id: 'a-call', color: APP_COLORS.phone, group: 'Actions', label: 'Call', hint: CONTACT.phone, icon: Phone, keywords: 'phone call', run: () => (window.location.href = CONTACT.phoneHref) },
    ];
  }, [scrollTo]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => `${i.label} ${i.hint} ${i.keywords}`.toLowerCase().includes(q));
  }, [items, query]);

  // Reset & focus on open; restore focus on close
  useEffect(() => {
    if (open) {
      restoreRef.current = document.activeElement as HTMLElement;
      queueMicrotask(() => {
        setQuery('');
        setIndex(0);
        inputRef.current?.focus();
      });
    } else {
      restoreRef.current?.focus?.();
    }
  }, [open]);

  if (!open) return null;

  const run = (item?: Item) => {
    if (!item) return;
    onClose();
    item.run();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(results[index]);
    }
  };

  let lastGroup = '';

  return (
    <div className="fixed inset-0 z-[300] bg-black/25" onMouseDown={onClose} role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Spotlight search"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
        className="spotlight-in absolute left-1/2 top-[18vh] w-[min(640px,92vw)] -translate-x-1/2 overflow-hidden rounded-2xl"
        style={{
          background: 'rgba(36,38,44,0.78)',
          border: '1px solid rgba(255,255,255,0.12)',
          backdropFilter: 'blur(40px) saturate(180%)',
          WebkitBackdropFilter: 'blur(40px) saturate(180%)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1), 0 40px 100px -20px rgba(0,0,0,0.8)',
        }}
      >
        <div className="flex items-center gap-3 px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-fg-3" strokeWidth={1.8} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            placeholder="Spotlight Search"
            aria-label="Search the portfolio"
            aria-controls="spotlight-results"
            aria-activedescendant={results[index] ? `sp-${results[index].id}` : undefined}
            className="w-full bg-transparent text-[22px] font-normal tracking-[-0.01em] text-fg outline-none placeholder:text-fg-4"
          />
        </div>

        <div className="h-px bg-white/[0.08]" />

        <ul id="spotlight-results" role="listbox" className="max-h-[min(380px,50vh)] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-6 text-center text-[14px] text-fg-3">No results for “{query}”</li>}
          {results.map((item, i) => {
            const Icon = item.icon;
            const showGroup = item.group !== lastGroup;
            lastGroup = item.group;
            const selected = i === index;
            return (
              <li key={item.id} role="presentation">
                {showGroup && <p className="px-3 pb-1 pt-2 text-[11px] font-semibold text-fg-3">{item.group}</p>}
                <div
                  id={`sp-${item.id}`}
                  role="option"
                  aria-selected={selected}
                  onMouseMove={() => setIndex(i)}
                  onClick={() => run(item)}
                  className={`flex cursor-default items-center gap-3 rounded-lg px-3 py-2 ${selected ? 'bg-accent' : ''}`}
                >
                  <span
                    className="flex h-7 w-7 items-center justify-center rounded-[7px] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
                    style={{ background: item.color }}
                  >
                    <Icon className="h-4 w-4 text-white" strokeWidth={1.9} />
                  </span>
                  <span className="text-[14px] text-fg">{item.label}</span>
                  <span className={`ml-auto truncate pl-4 text-[12.5px] ${selected ? 'text-white/75' : 'text-fg-3'}`}>{item.hint}</span>
                  {selected &&
                    (item.group === 'Actions' && item.id !== 'a-copy' ? (
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/75" />
                    ) : (
                      <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-white/75" />
                    ))}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
