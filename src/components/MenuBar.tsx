import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp, Copy, Github, Linkedin, Mail, Search, Send, UserRound } from 'lucide-react';
import { WhatsAppIcon } from '@/components/BrandIcons';
import { Spotlight } from '@/components/system/Spotlight';
import { BatteryIcon, ControlCenterIcon, SignalIcon, WifiIcon } from '@/components/system/StatusIcons';
import { useLocomotive } from '@/context/LocomotiveContext';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useBattery, useClock, useOnline } from '@/hooks/useDeviceStatus';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { CONTACT, PROFILE, SECTIONS } from '@/lib/site';

const MENU_LINKS = SECTIONS.filter((s) => s.id !== 'hero' && s.id !== 'education');

const ahmedabadTime = (d: Date) =>
  d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: PROFILE.timeZone });

const macClock = (d: Date) => {
  const date = d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }).replace(/,/g, '');
  const time = d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  return `${date}  ${time}`;
};

const iosClock = (d: Date) =>
  d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }).replace(/\s?[AP]M$/i, '');

/** Shared floating-menu material (macOS menus / Control Center). */
const menuSurface: React.CSSProperties = {
  background: 'rgba(38,40,46,0.74)',
  border: '1px solid rgba(255,255,255,0.12)',
  backdropFilter: 'blur(40px) saturate(180%)',
  WebkitBackdropFilter: 'blur(40px) saturate(180%)',
  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 24px 60px -12px rgba(0,0,0,0.7), 0 0 0 0.5px rgba(0,0,0,0.6)',
};

export function MenuBar() {
  const isPhone = useMediaQuery('(max-width: 767px)');
  const [spotlight, setSpotlight] = useState(false);

  // ⌘K / Ctrl+K toggles Spotlight anywhere
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSpotlight((s) => !s);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      {isPhone ? <IOSStatusBar /> : <MacMenuBar onSpotlight={() => setSpotlight(true)} />}
      <Spotlight open={spotlight} onClose={() => setSpotlight(false)} />
    </>
  );
}

/* ============================================================================ macOS */

type MenuId = 'signature' | 'control' | null;

function MacMenuBar({ onSpotlight }: { onSpotlight: () => void }) {
  const { scrollTo } = useLocomotive();
  const active = useActiveSection();
  const now = useClock();
  const online = useOnline();
  const battery = useBattery();
  const [menu, setMenu] = useState<MenuId>(null);
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLElement>(null);

  const close = useCallback(() => setMenu(null), []);

  useEffect(() => {
    if (!menu) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [menu, close]);

  const toggle = (id: MenuId) => setMenu((m) => (m === id ? null : id));
  // macOS behaviour: while one menu is open, hovering another title switches to it
  const hoverSwitch = (id: MenuId) => menu && menu !== id && setMenu(id);

  const activeLabel = SECTIONS.find((s) => s.id === active)?.label ?? 'Home';
  const go = (target: string | number) => {
    close();
    scrollTo(target);
  };
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  const itemCls = (open = false) =>
    `relative flex h-[22px] items-center rounded-[5px] px-2.5 transition-colors duration-100 ${
      open ? 'bg-white/[0.16]' : 'hover:bg-white/[0.12]'
    }`;

  return (
    <header
      ref={rootRef}
      className="fixed inset-x-0 top-0 z-[115] flex h-[30px] items-center justify-between px-2.5 text-[13px] text-fg"
      style={{
        background: 'rgba(18,19,24,0.5)',
        backdropFilter: 'blur(40px) saturate(180%)',
        WebkitBackdropFilter: 'blur(40px) saturate(180%)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* ------------------------------------------------ Left: signature (in place of the Apple menu) + menus */}
      <nav className="flex items-center gap-0.5" aria-label="Menu bar">
        <div className="relative">
          <button
            type="button"
            className={`${itemCls(menu === 'signature')} !h-[24px] !px-2`}
            onClick={() => toggle('signature')}
            onMouseEnter={() => hoverSwitch('signature')}
            aria-haspopup="menu"
            aria-expanded={menu === 'signature'}
            aria-label={`${PROFILE.name} menu`}
          >
            <span aria-hidden="true" className="signature signature-write translate-y-[1px] text-[23px] leading-none">
              {PROFILE.firstName}
            </span>
          </button>

          {menu === 'signature' && (
            <div role="menu" className="menu-in absolute left-0 top-[calc(100%+5px)] w-[260px] rounded-[10px] p-[5px]" style={menuSurface}>
              <MenuRow icon={UserRound} label="About Harshil" onClick={() => go('#about')} />
              <MenuRow icon={Send} label="Contact…" onClick={() => go('#contact')} />
              <MenuSep />
              <MenuRow icon={Linkedin} label="LinkedIn" href={CONTACT.linkedin} onDone={close} />
              <MenuRow icon={Github} label="GitHub" href={CONTACT.github} onDone={close} />
              <MenuRow icon={WhatsAppIcon} label="WhatsApp" href={CONTACT.whatsapp} onDone={close} />
              <MenuRow icon={Mail} label="Email" href={`mailto:${CONTACT.email}`} onDone={close} />
              <MenuSep />
              <MenuRow icon={Copy} label={copied ? 'Copied ✓' : 'Copy Email Address'} onClick={copyEmail} />
              <MenuRow icon={ArrowUp} label="Back to Top" onClick={() => go(0)} />
              <MenuSep />
              <p className="px-2.5 pb-1 pt-1 text-[11.5px] leading-snug text-fg-3">
                {ahmedabadTime(now)} in Ahmedabad · Usually replies within 24h
              </p>
            </div>
          )}
        </div>

        {/* Frontmost "app" = the section you're in */}
        <span className="mr-1 px-2.5 font-semibold" aria-live="polite">
          {activeLabel}
        </span>

        {MENU_LINKS.map((l) => (
          <button
            key={l.id}
            type="button"
            onClick={() => go(`#${l.id}`)}
            onMouseEnter={() => menu && close()}
            className={`${itemCls()} ${active === l.id ? 'text-fg' : 'text-fg/80'}`}
            aria-current={active === l.id ? 'location' : undefined}
          >
            {l.label}
          </button>
        ))}
      </nav>

      {/* ------------------------------------------------ Right: status items */}
      <div className="flex items-center gap-0.5">
        <span className={`${itemCls()} hidden gap-1.5 text-fg/85 lg:flex`} title="Open to new opportunities">
          <span className="status-dot !h-1.5 !w-1.5" aria-hidden="true" />
          Available
        </span>
        <span className={`${itemCls()} gap-1.5 text-fg/85`} title={`Battery ${Math.round(battery.level * 100)}%`}>
          <span className="hidden text-[12px] tabular xl:inline">{Math.round(battery.level * 100)}%</span>
          <BatteryIcon level={battery.level} charging={battery.charging} />
        </span>
        <span className={itemCls()} title={online ? 'Connected' : 'Offline'}>
          <WifiIcon off={!online} />
        </span>
        <button type="button" className={itemCls()} onClick={onSpotlight} aria-label="Spotlight search (⌘K)" title="Spotlight (⌘K)">
          <Search className="h-[14px] w-[14px]" strokeWidth={2.2} />
        </button>

        <div className="relative">
          <button
            type="button"
            className={itemCls(menu === 'control')}
            onClick={() => toggle('control')}
            onMouseEnter={() => hoverSwitch('control')}
            aria-haspopup="dialog"
            aria-expanded={menu === 'control'}
            aria-label="Control Center"
          >
            <ControlCenterIcon />
          </button>
          {menu === 'control' && <ControlCenter now={now} onNavigate={go} />}
        </div>

        <span className={`${itemCls()} tabular whitespace-pre`}>{macClock(now)}</span>
      </div>
    </header>
  );
}

function MenuSep() {
  return <div className="mx-2.5 my-[5px] h-px bg-white/[0.1]" role="separator" />;
}

function MenuRow({
  icon: Icon,
  label,
  shortcut,
  onClick,
  href,
  onDone,
}: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement> & { strokeWidth?: number }>;
  label: string;
  shortcut?: string;
  onClick?: () => void;
  href?: string;
  onDone?: () => void;
}) {
  const cls =
    'group flex h-[26px] w-full items-center gap-2.5 rounded-[5px] px-2.5 text-left text-[13px] text-fg outline-none hover:bg-accent hover:text-white focus-visible:bg-accent focus-visible:text-white';
  const inner = (
    <>
      <Icon className="h-[15px] w-[15px] text-fg-2 group-hover:text-white group-focus-visible:text-white" strokeWidth={1.7} />
      <span className="flex-1">{label}</span>
      {shortcut && <span className="text-[12px] text-fg-3">{shortcut}</span>}
    </>
  );
  if (href) {
    const ext = href.startsWith('http');
    return (
      <a role="menuitem" href={href} className={cls} onClick={onDone} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <button role="menuitem" type="button" className={cls} onClick={() => onClick?.()}>
      {inner}
    </button>
  );
}

function ControlCenter({ now, onNavigate }: { now: Date; onNavigate: (t: string) => void }) {
  const toggles = [
    { label: 'Email', icon: Mail, href: `mailto:${CONTACT.email}` },
    { label: 'LinkedIn', icon: Linkedin, href: CONTACT.linkedin },
    { label: 'GitHub', icon: Github, href: CONTACT.github },
    { label: 'WhatsApp', icon: WhatsAppIcon, href: CONTACT.whatsapp },
  ];
  const tile = 'rounded-[14px] border border-white/[0.06] bg-white/[0.07] p-3';

  return (
    <div role="dialog" aria-label="Control Center" className="menu-in absolute right-0 top-[calc(100%+5px)] w-[330px] rounded-[18px] p-2.5" style={menuSurface}>
      <div className="grid grid-cols-2 gap-2.5">
        {/* Connectivity-style module */}
        <div className={`${tile} row-span-2 flex flex-col justify-between gap-3`}>
          {toggles.map(({ label, icon: Icon, href }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex items-center gap-2.5"
            >
              <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-accent text-white transition-transform duration-150 group-active:scale-90">
                <Icon className="h-[15px] w-[15px]" strokeWidth={1.9} />
              </span>
              <span className="text-[12.5px] font-medium leading-tight text-fg">{label}</span>
            </a>
          ))}
        </div>

        {/* Availability */}
        <button type="button" onClick={() => onNavigate('#contact')} className={`${tile} text-left transition-colors hover:bg-white/[0.1]`}>
          <span className="flex items-center gap-2">
            <span className="status-dot" aria-hidden="true" />
            <span className="text-[12.5px] font-semibold text-fg">Available</span>
          </span>
          <span className="mt-1 block text-[11.5px] leading-snug text-fg-3">Open to remote roles worldwide</span>
        </button>

        {/* Local time */}
        <div className={tile}>
          <span className="block text-[11.5px] text-fg-3">Ahmedabad · IST</span>
          <span className="mt-0.5 block text-[20px] font-semibold leading-none tracking-[-0.02em] text-fg tabular">
            {ahmedabadTime(now)}
          </span>
        </div>

        {/* "Now playing"-style: current role */}
        <button
          type="button"
          onClick={() => onNavigate('#experience')}
          className={`${tile} col-span-2 flex items-center gap-3 text-left transition-colors hover:bg-white/[0.1]`}
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-bg px-1 ring-1 ring-white/10">
            <img src="/images/climaty-logo.svg" alt="" className="w-full" />
          </span>
          <span className="min-w-0">
            <span className="block text-[11.5px] text-fg-3">Currently working on</span>
            <span className="block truncate text-[13px] font-semibold text-fg">Agentic platform · Climaty.ai</span>
          </span>
        </button>
      </div>
    </div>
  );
}

/* ============================================================================ iOS */

function IOSStatusBar() {
  const { scrollTo } = useLocomotive();
  const now = useClock();
  const online = useOnline();
  const battery = useBattery();
  const [expanded, setExpanded] = useState(false);
  const islandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!expanded) return;
    const onDown = (e: PointerEvent) => {
      if (!islandRef.current?.contains(e.target as Node)) setExpanded(false);
    };
    const onScroll = () => setExpanded(false);
    document.addEventListener('pointerdown', onDown);
    window.addEventListener('scroll', onScroll, { passive: true, once: true });
    return () => {
      document.removeEventListener('pointerdown', onDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, [expanded]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-[115] h-11"
      style={{
        background: 'linear-gradient(180deg, rgb(var(--c-bg) / 0.92) 0%, rgb(var(--c-bg) / 0.6) 70%, rgb(var(--c-bg) / 0) 100%)',
      }}
    >
      <div className="flex h-full items-center justify-between px-6 text-fg">
        <span className="w-[72px] text-[15px] font-semibold tracking-[-0.01em] tabular">{iosClock(now)}</span>
        <span className="flex w-[72px] items-center justify-end gap-1.5">
          <SignalIcon className="h-[11px] w-auto" />
          <WifiIcon off={!online} className="h-[11px] w-auto" />
          <BatteryIcon level={battery.level} charging={battery.charging} className="h-[12px] w-auto" />
        </span>
      </div>

      {/* Dynamic Island — the signature lives here; tap for a "Live Activity" */}
      <div
        ref={islandRef}
        className="absolute left-1/2 top-[6px] -translate-x-1/2 overflow-hidden bg-black"
        style={{
          width: expanded ? 'min(360px, calc(100vw - 16px))' : 124,
          height: expanded ? 86 : 33,
          borderRadius: expanded ? 30 : 20,
          boxShadow: expanded ? '0 18px 40px -10px rgba(0,0,0,0.8), inset 0 0 0 1px rgba(255,255,255,0.06)' : 'none',
          transition: 'width 520ms cubic-bezier(0.32,0.72,0,1), height 520ms cubic-bezier(0.32,0.72,0,1), border-radius 520ms cubic-bezier(0.32,0.72,0,1)',
        }}
      >
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-label={`${PROFILE.name} — ${expanded ? 'collapse' : 'show status'}`}
          className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: expanded ? 0 : 1, transition: 'opacity 200ms ease', pointerEvents: expanded ? 'none' : 'auto' }}
        >
          <span aria-hidden="true" className="signature signature-write -mt-0.5 text-[24px] text-white">
            {PROFILE.firstName}
          </span>
        </button>

        <div
          className="absolute inset-0 flex items-center gap-3 px-4"
          style={{
            opacity: expanded ? 1 : 0,
            transform: expanded ? 'none' : 'scale(0.92)',
            transition: expanded ? 'opacity 260ms ease 180ms, transform 400ms cubic-bezier(0.32,0.72,0,1) 120ms' : 'opacity 120ms ease',
            pointerEvents: expanded ? 'auto' : 'none',
          }}
          aria-hidden={!expanded}
        >
          <img src="/images/about-port.png" alt="" className="h-12 w-12 shrink-0 rounded-full object-cover" />
          <div className="min-w-0 flex-1" onClick={() => setExpanded(false)}>
            <p className="signature !p-0 text-[26px] leading-[0.9] text-white">{PROFILE.firstName}</p>
            <p className="mt-1 flex items-center gap-1.5 truncate text-[12px] text-white/60">
              <span className="status-dot !h-1.5 !w-1.5" aria-hidden="true" />
              Available · {ahmedabadTime(now)} IST
            </p>
          </div>
          <button
            type="button"
            tabIndex={expanded ? 0 : -1}
            onClick={() => {
              setExpanded(false);
              scrollTo('#contact');
            }}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-white active:scale-90"
            aria-label="Contact Harshil"
          >
            <Send className="h-[17px] w-[17px]" strokeWidth={2} />
          </button>
        </div>
      </div>
    </header>
  );
}
