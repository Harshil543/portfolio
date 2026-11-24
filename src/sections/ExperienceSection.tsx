import { useEffect, useRef } from 'react';
import { SectionNumber } from '@/components/SectionNumber';
import { StaggeredTextReveal } from '@/components/StaggeredTextReveal';
import { formatExperienceDuration } from '@/lib/experience';

interface ExperienceBlock {
  role: string;
  company?: string;
  logo?: string;
  logoAlt?: string;
  period: string;
  duration: string;
  description: string;
  achievements: string[];
  image: string;
  figLabel: string;
  yearStamp: string;
  reversed: boolean;
}

const EXPERIENCES: ExperienceBlock[] = [
  {
    role: 'FORWARD DEPLOYED ENGINEER — AI AGENTS & FULL STACK',
    company: 'CLIMATY.AI',
    logo: '/images/climaty-logo.svg',
    logoAlt: 'Climaty.ai logo',
    period: 'Sep 2026 — Present',
    duration: formatExperienceDuration(2026, 8),
    description:
      'Operating as a Forward Deployed Engineer building a production agentic platform, Python & FastAPI backend services, autonomous AI agents, Model Context Protocol (MCP) integrations, and AI-powered social listening products. Bridging rapid AI-accelerated development with scalable cloud infrastructure.',
    achievements: [
      'Architected and shipped a Python & FastAPI multi-agent agentic platform with Pydantic validation, autonomous AI agents, and MCP servers for tool orchestration',
      'Built AI-driven social listening products powered by Apify extraction pipelines, async Python services, and MongoDB for real-time brand intelligence',
      'Deployed scalable containerized FastAPI microservices and agent runtimes on GCP Cloud Run with low-latency serverless execution',
      'Accelerated end-to-end engineering velocity using Claude, Claude Code, and AI-native development workflows to ship fast in production',
      'Collaborated directly in forward-deployed product cycles from rapid prototyping through scalable full-stack deployment',
    ],
    image: '/images/exp-climaty.jpg',
    figLabel: 'FIG. 1 — CLIMATY.AI WORKSPACE',
    yearStamp: '2026',
    reversed: false,
  },
  {
    role: 'FULL STACK DEVELOPER',
    company: 'GTCSYS',
    period: 'May 2024 — Aug 2026',
    duration: formatExperienceDuration(2024, 4, { year: 2026, monthIndex: 7 }),
    description:
      'Contributing to development of production-grade web apps across real estate, healthcare, SaaS, and fintech domains. Building scalable backend services, responsive frontends, and cloud infrastructure.',
    achievements: [
      'Developed scalable backend services and REST APIs using Node.js, NestJS, FastAPI, and PostgreSQL',
      'Built responsive, SEO-friendly web applications with React.js, Next.js, TypeScript',
      'Implemented authentication systems, role-based access control, workflow automation',
      'Integrated payment gateways, cloud storage, and third-party APIs',
      'Deployed on AWS (EC2, S3, Lambda) with CI/CD pipelines',
    ],
    image: '/images/exp-gtcsys.jpg',
    figLabel: 'FIG. 2 — GTCSYS WORKSPACE',
    yearStamp: '2024',
    reversed: true,
  },
  {
    role: 'FREELANCE FULL STACK DEVELOPER',
    period: 'Apr 2023 — Apr 2024',
    duration: '1 Year',
    description:
      'Delivered full-stack web and mobile applications from requirement gathering to deployment. Built responsive frontends, robust backends, and managed cloud infrastructure for diverse clients.',
    achievements: [
      'Delivered web and mobile applications end-to-end',
      'Built responsive frontends with React.js, Next.js, TypeScript',
      'Developed backend services with Node.js, Express.js, FastAPI, PostgreSQL, and MongoDB',
      'Built React Native apps for Android and iOS',
      'Managed cloud deployment, hosting, and production support',
    ],
    image: '/images/exp-freelance.jpg',
    figLabel: 'FIG. 3 — FREELANCE WORKSPACE',
    yearStamp: '2023',
    reversed: false,
  },
];

function ExperienceBlockComponent({ exp }: { exp: ExperienceBlock }) {
  const blockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';

            // Stagger bullets
            const bullets = el.querySelectorAll('.exp-bullet');
            bullets.forEach((b, i) => {
              const bullet = b as HTMLElement;
              bullet.style.transitionDelay = `${0.3 + i * 0.08}s`;
              bullet.style.opacity = '1';
              bullet.style.transform = 'translateX(0)';
            });

            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (blockRef.current) observer.observe(blockRef.current);
    return () => observer.disconnect();
  }, []);

  const textContent = (
    <div className="flex flex-col justify-center">
      <div className="flex items-center gap-2 mb-3">
        <span className="w-1 h-1 bg-highlight" />
        <span
          className="font-display font-medium text-highlight uppercase tracking-[0.06em]"
          style={{ fontSize: 'clamp(11px, 1vw, 13px)' }}
        >
          {exp.role}
        </span>
      </div>

      {exp.company && (
        <div className="flex flex-wrap items-center gap-4">
          <h3
            className="font-display font-bold text-pure-black uppercase"
            style={{
              fontSize: 'clamp(28px, 3.5vw, 42px)',
              lineHeight: 1.0,
              letterSpacing: '-0.02em',
            }}
          >
            {exp.company}
          </h3>
          {exp.logo && (
            <div className="inline-flex items-center bg-[#0A0A0A] border border-lead px-3.5 py-2">
              <img
                src={exp.logo}
                alt={exp.logoAlt || exp.company}
                className="h-5 w-auto object-contain"
              />
            </div>
          )}
        </div>
      )}

      {!exp.company && (
        <h3
          className="font-display font-bold text-pure-black uppercase"
          style={{
            fontSize: 'clamp(28px, 3.5vw, 42px)',
            lineHeight: 1.0,
            letterSpacing: '-0.02em',
          }}
        >
          {exp.role}
        </h3>
      )}

      <div className="flex items-center gap-4 mt-3">
        <span className="font-mono text-ash" style={{ fontSize: '12px' }}>
          {exp.period}
        </span>
        <span
          className="font-mono text-ash border border-light-border px-3 py-1"
          style={{ fontSize: '11px' }}
        >
          {exp.duration}
        </span>
      </div>

      <p
        className="font-display text-pure-black leading-relaxed mt-5"
        style={{ fontSize: 'clamp(15px, 1.1vw, 18px)' }}
      >
        {exp.description}
      </p>

      <ul className="mt-4 lg:mt-5 space-y-2 lg:space-y-3">
        {exp.achievements.map((ach, i) => (
          <li
            key={i}
            className="exp-bullet flex items-start gap-3 transition-all duration-700"
            style={{ opacity: 0, transform: 'translateX(-10px)' }}
          >
            <span className="w-1 h-1 bg-highlight mt-2 flex-shrink-0" />
            <span
              className="font-display text-pure-black leading-relaxed"
              style={{ fontSize: '15px' }}
            >
              {ach}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );

  const imageContent = (
    <div className="relative">
      <img
        src={exp.image}
        alt={exp.figLabel}
        className="w-full object-cover"
        style={{ aspectRatio: '16/9' }}
        loading="lazy"
      />
      <p
        className="font-mono mt-2"
        style={{ fontSize: '9px', color: 'rgba(138,138,138,0.4)' }}
        aria-hidden="true"
      >
        {exp.figLabel}
      </p>
      {/* Dimension annotation */}
      <div className="absolute top-0 right-0 pointer-events-none" aria-hidden="true">
        <div className="flex items-start">
          <div className="w-px h-8 bg-ash" style={{ opacity: 0.15 }} />
          <span className="font-mono text-[10px] text-ash ml-1" style={{ opacity: 0.15 }}>
            S: {exp.yearStamp}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div
      ref={blockRef}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 transition-all duration-1000"
      style={{ opacity: 0, transform: 'translateY(60px)' }}
    >
      {exp.reversed ? (
        <>
          <div className="lg:col-span-5">{imageContent}</div>
          <div className="lg:col-span-7">{textContent}</div>
        </>
      ) : (
        <>
          <div className="lg:col-span-7">{textContent}</div>
          <div className="lg:col-span-5">{imageContent}</div>
        </>
      )}
    </div>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative w-full section-padding"
      style={{ backgroundColor: '#F5F5F0', zIndex: 2 }}
    >
      <div className="section-container">
        <SectionNumber number="03" />

        <h2
          className="font-display font-medium text-pure-black uppercase"
          style={{
            fontSize: 'clamp(36px, 5vw, 64px)',
            lineHeight: 0.9,
            letterSpacing: '-0.03em',
          }}
        >
          <StaggeredTextReveal mode="line">EXPERIENCE</StaggeredTextReveal>
        </h2>
        <p
          className="font-display mt-4 leading-relaxed"
          style={{ fontSize: 'clamp(18px, 1.5vw, 22px)', color: '#6A6A6A' }}
        >
          Professional journey & contributions.
        </p>

        <div className="mt-12 lg:mt-16 space-y-12 lg:space-y-20">
          {EXPERIENCES.map((exp, i) => (
            <ExperienceBlockComponent key={i} exp={exp} />
          ))}
        </div>
      </div>
    </section>
  );
}
