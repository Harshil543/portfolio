import { useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { useReveal } from "@/hooks/useReveal";
import { CONTACT, PROFILE } from "@/lib/site";

const CHANNELS = [
  { label: "LinkedIn", href: CONTACT.linkedin, icon: Linkedin },
  { label: "GitHub", href: CONTACT.github, icon: Github },
  { label: "WhatsApp", href: CONTACT.whatsapp, icon: WhatsAppIcon },
];

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  useReveal(sectionRef);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-title"
      className="scrim section-y relative z-[2] w-full"
    >
      <div className="container-x">
        <div className="mx-auto flex max-w-[920px] flex-col items-center text-center">
          <span className="eyebrow" data-reveal>
            Contact
          </span>
          <h2
            id="contact-title"
            className="mt-6 text-[clamp(44px,7.4vw,104px)] font-semibold leading-[0.98] tracking-[-0.045em] text-fg text-balance"
            data-reveal
            data-reveal-delay="80"
          >
            Let&rsquo;s build something{" "}
            <span className="serif-accent">remarkable</span>.
          </h2>
          <p className="lead mx-auto mt-7" data-reveal data-reveal-delay="160">
            Based in {PROFILE.location} — open to remote opportunities
            worldwide. I typically reply within 24 hours.
          </p>

          {/* Email — primary action with copy affordance */}
          <div
            data-reveal
            data-reveal-delay="220"
            className="mt-12 flex w-full flex-col items-center gap-4"
          >
            <div className="glass-control flex w-full max-w-[580px] flex-col gap-1.5 rounded-[24px] p-1.5 sm:flex-row sm:items-center sm:rounded-full">
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex min-w-0 flex-1 items-center justify-center gap-2.5 px-4 py-3 text-[15.5px] font-medium tracking-[-0.01em] text-fg sm:justify-start sm:py-0 sm:pl-5 sm:text-[17px]"
              >
                <Mail
                  className="h-4 w-4 shrink-0 text-fg-3"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span className="truncate">{CONTACT.email}</span>
              </a>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="flex h-10 flex-1 shrink-0 items-center justify-center gap-1.5 rounded-full bg-white/[0.04] px-4 text-[13px] font-medium text-fg-2 transition-colors hover:bg-white/[0.08] hover:text-fg sm:flex-none sm:bg-transparent"
                  aria-live="polite"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-success" strokeWidth={2} />
                  ) : (
                    <Copy className="h-4 w-4" strokeWidth={1.7} />
                  )}
                  {copied ? "Copied" : "Copy"}
                </button>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="btn btn-primary !h-10 flex-1 !px-5 sm:flex-none"
                >
                  Write
                  <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={2} />
                </a>
              </div>
            </div>

            <ul className="mt-2 flex flex-wrap items-center justify-center gap-2">
              {CHANNELS.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-control group inline-flex h-10 items-center gap-2 rounded-full px-4 text-[13.5px] font-medium text-fg-2 hover:text-fg"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.7} />
                    {label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
