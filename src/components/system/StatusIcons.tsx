import type { SVGProps } from 'react';

/* System-style glyphs drawn for the menu bar / status bar (macOS & iOS proportions). */

export function BatteryIcon({ level = 1, charging = false, ...props }: SVGProps<SVGSVGElement> & { level?: number; charging?: boolean }) {
  const w = Math.max(2, Math.round(17 * Math.min(1, Math.max(0, level))));
  const low = level <= 0.2 && !charging;
  return (
    <svg viewBox="0 0 27 13" width="27" height="13" fill="none" aria-hidden {...props}>
      <rect x="0.5" y="0.5" width="22" height="12" rx="3.6" stroke="currentColor" strokeOpacity="0.45" />
      <path d="M24.5 4.4v4.2c.8-.3 1.4-1.1 1.4-2.1s-.6-1.8-1.4-2.1z" fill="currentColor" fillOpacity="0.45" />
      <rect x="2.5" y="2.5" width={w} height="8" rx="2" fill={low ? '#FF453A' : 'currentColor'} />
      {charging && <path d="M12.6 2.2 8.9 7.1h2.7l-1 3.7 3.8-4.9h-2.7z" fill="rgb(var(--c-bg))" />}
    </svg>
  );
}

export function WifiIcon({ off = false, ...props }: SVGProps<SVGSVGElement> & { off?: boolean }) {
  return (
    <svg viewBox="0 0 16 12" width="16" height="12" fill="currentColor" aria-hidden {...props}>
      <g opacity={off ? 0.3 : 1}>
        <path d="M8 2.3c2.3 0 4.4.9 6 2.4.2.2.5.2.7 0l.9-.9c.2-.2.2-.5 0-.7A11.4 11.4 0 0 0 8 0C5.1 0 2.4 1.1.4 3.1c-.2.2-.2.5 0 .7l.9.9c.2.2.5.2.7 0A8.7 8.7 0 0 1 8 2.3z" />
        <path d="M8 5.6c1.4 0 2.6.5 3.6 1.4.2.2.5.2.7 0l.9-.9c.2-.2.2-.5 0-.7A7.3 7.3 0 0 0 8 3.4c-1.9 0-3.7.7-5.1 2-.2.2-.2.5 0 .7l.9.9c.2.2.5.2.7 0 1-.9 2.2-1.4 3.5-1.4z" />
        <path d="M10.2 8.6c.2-.2.2-.5 0-.7A3.2 3.2 0 0 0 8 7c-.8 0-1.6.3-2.2.9-.2.2-.2.5 0 .7l1.8 1.8c.2.2.5.2.7 0z" />
      </g>
      {off && <path d="M2 11 14 1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />}
    </svg>
  );
}

export function ControlCenterIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 14" width="16" height="14" fill="none" aria-hidden {...props}>
      <rect x="0.75" y="0.75" width="14.5" height="5" rx="2.5" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="4.2" cy="3.25" r="1.6" fill="currentColor" />
      <rect x="0.75" y="8.25" width="14.5" height="5" rx="2.5" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="11.8" cy="10.75" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function SignalIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 18 12" width="18" height="12" fill="currentColor" aria-hidden {...props}>
      <rect x="0" y="8" width="3" height="4" rx="0.8" />
      <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
      <rect x="10" y="3" width="3" height="9" rx="0.8" />
      <rect x="15" y="0" width="3" height="12" rx="0.8" />
    </svg>
  );
}
