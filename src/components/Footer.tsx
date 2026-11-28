import { ArrowUp } from 'lucide-react';
import { useLocomotive } from '@/context/LocomotiveContext';
import { CONTACT, PROFILE } from '@/lib/site';

const LINKS = [
  { label: 'LinkedIn', href: CONTACT.linkedin },
  { label: 'GitHub', href: CONTACT.github },
  { label: 'Email', href: `mailto:${CONTACT.email}` },
  { label: CONTACT.phone, href: CONTACT.phoneHref },
];

export function Footer() {
  const { scrollTo } = useLocomotive();

  return (
    <footer className="relative z-[2] w-full border-t border-white/[0.06] bg-bg/70 pb-36 pt-14 lg:pb-40">
      <div className="container-x">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-[19px] font-semibold tracking-[-0.02em] text-fg">{PROFILE.name}</p>
            <p className="mt-1 text-[14px] text-fg-3">{PROFILE.role}</p>
          </div>

          <ul className="flex flex-wrap gap-x-7 gap-y-3">
            {LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="text-[14px] text-fg-3 transition-colors duration-200 hover:text-fg"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="hairline my-10" />

        <div className="flex items-center justify-between gap-6">
          <p className="text-[13px] text-fg-4">
            &copy; {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="glass-control flex h-10 w-10 items-center justify-center rounded-full text-fg-2 hover:text-fg"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </footer>
  );
}
