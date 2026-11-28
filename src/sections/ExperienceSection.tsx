import { useEffect, useRef, useState } from 'react';
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';
import { SectionHeader } from '@/components/SectionHeader';
import { formatExperienceDuration } from '@/lib/experience';
import { gsap } from '@/lib/gsap';
import { useReveal } from '@/hooks/useReveal';

interface ExperienceBlock {
  index: string;
  shortLabel: string;
  role: string;
  company?: string;
  logo?: string;
  logoAlt?: string;
  period: string;
  duration: string;
  description: string;
  achievements: string[];
  stack: string[];
  image: string;
  figLabel: string;
  isCurrent?: boolean;
  reversed: boolean;
}

const EXPERIENCES: ExperienceBlock[] = [
  {
    index: '01',
    shortLabel: 'Climaty.ai',
    role: 'Forward Deployed Engineer — AI Agents & Full Stack',
    company: 'Climaty.ai',
    logo: '/images/climaty-logo.svg',
    logoAlt: 'Climaty.ai',
    period: 'Sep 2026 — Present',
    duration: formatExperienceDuration(2026, 8),
    isCurrent: true,
    description:
      'Operating as a Forward Deployed Engineer building a production agentic platform, Python & FastAPI backend services, autonomous AI agents, MCP integrations, and AI-powered social listening products.',
    achievements: [
      'Architected a Python & FastAPI multi-agent agentic platform with Pydantic validation and MCP servers for tool orchestration',
      'Built AI-driven social listening products powered by Apify extraction pipelines, async Python, and MongoDB',
      'Deployed containerized FastAPI microservices and agent runtimes on GCP Cloud Run with low-latency scaling',
      'Accelerated end-to-end engineering velocity using Claude, Claude Code, and AI-native workflows to ship fast',
    ],
    stack: ['Python', 'FastAPI', 'AI Agents', 'MCP', 'GCP Cloud Run', 'Apify', 'MongoDB', 'Claude'],
    image: '/images/exp-climaty.jpg',
    figLabel: 'Climaty.ai — workspace',
    reversed: false,
  },
  {
    index: '02',
    shortLabel: 'GTCSYS',
    role: 'Full Stack Developer',
    company: 'GTCSYS',
    period: 'May 2024 — Aug 2026',
    duration: formatExperienceDuration(2024, 4, { year: 2026, monthIndex: 7 }),
    description:
      'Contributed to production-grade web platforms across real estate, healthcare, SaaS, and fintech domains — building scalable backend services, responsive frontends, and AWS infrastructure.',
    achievements: [
      'Developed scalable backend services and REST APIs using Node.js, NestJS, FastAPI, and PostgreSQL',
      'Built responsive, SEO-friendly web applications with React.js, Next.js, and TypeScript',
      'Implemented authentication systems, role-based access control, payment gateways, and workflow automation',
      'Deployed production workloads on AWS (EC2, S3, Lambda) with CI/CD pipelines',
    ],
    stack: ['Next.js', 'React.js', 'NestJS', 'Node.js', 'FastAPI', 'PostgreSQL', 'AWS'],
    image: '/images/exp-gtcsys.jpg',
    figLabel: 'GTCSYS — workspace',
    reversed: true,
  },
  {
    index: '03',
    shortLabel: 'Freelance',
    role: 'Freelance Full Stack Developer',
    period: 'Apr 2023 — Apr 2024',
    duration: '1 Year',
    description:
      'Delivered full-stack web and mobile applications end-to-end from requirement gathering to deployment, managing responsive frontends, backend APIs, and cloud hosting.',
    achievements: [
      'Delivered web and mobile applications end-to-end for diverse client domains',
      'Built responsive frontends with React.js, Next.js, TypeScript, and React Native (Android & iOS)',
      'Developed backend services with Node.js, Express.js, FastAPI, PostgreSQL, and MongoDB',
      'Managed cloud deployment, performance tuning, and production support',
    ],
    stack: ['React.js', 'Next.js', 'React Native', 'Node.js', 'FastAPI', 'MongoDB', 'PostgreSQL'],
    image: '/images/exp-freelance.jpg',
    figLabel: 'Freelance — studio',
    reversed: false,
  },
];

/* Timeline positions (fraction of pinned scroll) where each card is fully in focus */
const CARD_STOPS = [0, 1 / 2.1, 1];

function ExperienceCard({ exp }: { exp: ExperienceBlock }) {
  const text = (
    <div className="flex flex-col">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="meta text-fg-4">{exp.index}</span>
        <span className="meta">{exp.period}</span>
        <span className="chip h-6 px-2.5 text-[11.5px]">{exp.duration}</span>
        {exp.isCurrent && (
          <span className="chip h-6 px-2.5 text-[11.5px] text-fg">
            <span className="status-dot !h-1.5 !w-1.5" aria-hidden="true" />
            Current
          </span>
        )}
      </div>

      <div className="mt-5 flex items-center gap-4">
        {exp.logo ? (
          <span className="flex h-12 items-center rounded-2xl bg-bg px-4 ring-1 ring-white/10">
            <img src={exp.logo} alt={exp.logoAlt} className="h-6 w-auto lg:h-7" />
          </span>
        ) : (
          <h3 className="text-[clamp(26px,2.6vw,36px)] font-semibold leading-none tracking-[-0.035em] text-fg">
            {exp.company ?? 'Independent'}
          </h3>
        )}
      </div>
      <p className="mt-3 text-[16px] font-medium tracking-[-0.01em] text-accent-2">{exp.role}</p>

      <p className="body mt-4 max-w-[60ch] lg:[@media(max-height:940px)]:hidden">{exp.description}</p>

      <ul className="mt-5 space-y-2.5">
        {exp.achievements.map((a) => (
          <li key={a} className="flex gap-3 text-[14.5px] leading-[1.55] text-fg-2">
            <span aria-hidden="true" className="mt-[11px] h-px w-3 shrink-0 bg-accent/70" />
            <span>{a}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  const stack = (
    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
      {exp.stack.map((t) => (
        <li key={t} className="chip h-7 text-[12px]">
          {t}
        </li>
      ))}
    </ul>
  );

  const media = (
    <figure className="group surface-raised overflow-hidden !rounded-[20px]">
      <figcaption className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3">
        <span className="window-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="text-[12px] font-medium text-fg-3">{exp.figLabel}</span>
      </figcaption>
      <div className="relative overflow-hidden bg-bg" style={{ aspectRatio: '16 / 10' }}>
        <img
          src={exp.image}
          alt={`${exp.shortLabel} workspace`}
          className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>
    </figure>
  );

  return (
    <article className="surface grid grid-cols-1 items-center gap-8 !bg-surface p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-9">
      <div className={`lg:col-span-7 ${exp.reversed ? 'lg:order-2' : ''}`}>{text}</div>
      <div className={`lg:col-span-5 ${exp.reversed ? 'lg:order-1' : ''}`}>
        {media}
        {stack}
      </div>
    </article>
  );
}

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTriggerType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useReveal(sectionRef);

  useEffect(() => {
    if (!sectionRef.current || !deckRef.current) return;
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 1024px) and (min-height: 700px)',
        isMobile: '(max-width: 1023px), (max-height: 699px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions || {};
        const cards = deckRef.current?.querySelectorAll<HTMLElement>('.exp-deck-card');
        if (!cards || cards.length === 0) return;

        if (isDesktop) {
          cards.forEach((card, i) => {
            gsap.set(card, i === 0
              ? { yPercent: 0, z: 0, scale: 1, rotateX: 0, autoAlpha: 1, zIndex: 10 }
              : { yPercent: 108, z: -120, scale: 0.92, rotateX: -6, autoAlpha: 0, zIndex: 10 + i });
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              pin: true,
              start: 'top top',
              end: '+=180%',
              scrub: reduceMotion ? true : 0.7,
              refreshPriority: 60,
              onUpdate: (self) => {
                const p = self.progress;
                setActiveIndex(p < 0.3 ? 0 : p < 0.74 ? 1 : 2);
              },
            },
          });
          stRef.current = tl.scrollTrigger ?? null;

          const recede = { y: -30, z: -110, scale: 0.93, rotateX: 4, autoAlpha: 0.22, ease: 'power2.inOut', duration: 1 };
          const focus = { yPercent: 0, z: 0, scale: 1, rotateX: 0, autoAlpha: 1, ease: 'power2.inOut', duration: 1 };
          tl.to(cards[0], recede, 0)
            .to(cards[1], focus, 0)
            .to(cards[0], { y: -56, z: -200, scale: 0.87, autoAlpha: 0, ease: 'power2.inOut', duration: 1 }, 1.1)
            .to(cards[1], recede, 1.1)
            .to(cards[2], focus, 1.1);
        } else {
          stRef.current = null;
          if (reduceMotion) return;
          cards.forEach((card, i) => {
            gsap.fromTo(
              card,
              { y: 40, opacity: 0.2 },
              {
                y: 0,
                opacity: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 92%',
                  end: 'top 60%',
                  scrub: 0.5,
                  refreshPriority: 60,
                  onEnter: () => setActiveIndex(i),
                  onEnterBack: () => setActiveIndex(i),
                },
              }
            );
          });
        }
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  const goTo = (i: number) => {
    const st = stRef.current;
    if (st) {
      window.scrollTo({ top: st.start + (st.end - st.start) * CARD_STOPS[i] + 2, behavior: 'smooth' });
    } else {
      deckRef.current?.querySelectorAll<HTMLElement>('.exp-deck-card')[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const segmented = (
    <div role="tablist" aria-label="Choose a role" className="glass-control relative inline-flex rounded-full p-1">
      <span
        aria-hidden="true"
        className="absolute bottom-1 top-1 rounded-full bg-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_2px_8px_rgba(0,0,0,0.35)]"
        style={{
          left: 4,
          width: `calc((100% - 8px) / ${EXPERIENCES.length})`,
          transform: `translateX(${activeIndex * 100}%)`,
          transition: 'transform 420ms cubic-bezier(0.22,1,0.36,1)',
        }}
      />
      {EXPERIENCES.map((e, i) => (
        <button
          key={e.index}
          type="button"
          role="tab"
          aria-selected={activeIndex === i}
          onClick={() => goTo(i)}
          className={`relative z-[1] min-w-[96px] rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-300 sm:min-w-[110px] ${
            activeIndex === i ? 'text-fg' : 'text-fg-3 hover:text-fg-2'
          }`}
        >
          {e.shortLabel}
        </button>
      ))}
    </div>
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-title"
      className="scrim relative z-[2] flex w-full flex-col justify-center py-[var(--section-y)] lg:min-h-svh lg:py-0 lg:pb-24 lg:pt-20"
    >
      <div className="container-x w-full">
        <SectionHeader
          id="experience-title"
          eyebrow="Experience"
          title={
            <>
              A career built on <span className="serif-accent">shipping</span>.
            </>
          }
          aside={<div className="hidden lg:block">{segmented}</div>}
          className="mb-10 lg:mb-8"
        />

        <div
          ref={deckRef}
          className="relative space-y-6 lg:h-[min(540px,calc(100svh-260px))] lg:space-y-0"
          style={{ perspective: '1600px' }}
        >
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.index}
              className="exp-deck-card flex items-center lg:absolute lg:inset-0"
              style={{ transformStyle: 'preserve-3d', willChange: 'transform, opacity' }}
            >
              <div className="w-full">
                <ExperienceCard exp={exp} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
