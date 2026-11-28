import { useRef } from 'react';
import type { ComponentType, SVGProps } from 'react';
import { BrainCircuit, Cloud, Code2, Database, Layers3, Settings2 } from 'lucide-react';
import { SectionHeader } from '@/components/SectionHeader';
import { useReveal } from '@/hooks/useReveal';
import { APP_COLORS } from '@/lib/site';

type Icon = ComponentType<SVGProps<SVGSVGElement> & { strokeWidth?: number }>;

interface SkillGroup {
  name: string;
  summary: string;
  icon: Icon;
  color: string;
  tags: string[];
  /** Grid placement on large screens */
  span: string;
  featured?: boolean;
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    name: 'AI Agents & Engineering',
    color: APP_COLORS.experience,
    summary:
      'Designing agent workflows, tool orchestration and MCP servers — and using AI-native tooling to ship production software faster.',
    icon: BrainCircuit,
    tags: ['Agentic Platforms', 'AI Agents', 'MCP Servers', 'Claude / Claude Code', 'Cursor', 'GitHub Copilot'],
    span: 'lg:col-span-7 lg:row-span-2',
    featured: true,
  },
  {
    name: 'Frameworks & Libraries',
    color: APP_COLORS.hero,
    summary: 'Typed, component-driven frontends and well-structured service layers.',
    icon: Layers3,
    tags: ['FastAPI', 'Pydantic', 'React.js', 'Next.js', 'Vue.js', 'Node.js', 'NestJS', 'Express.js', 'React Native', 'Tailwind CSS'],
    span: 'lg:col-span-5 lg:row-span-2',
  },
  {
    name: 'Languages',
    color: APP_COLORS.about,
    summary: 'The everyday foundation.',
    icon: Code2,
    tags: ['JavaScript', 'TypeScript', 'Python', 'HTML5', 'CSS3'],
    span: 'lg:col-span-4',
  },
  {
    name: 'Databases',
    color: APP_COLORS.skills,
    summary: 'Document, relational and query-layer data access.',
    icon: Database,
    tags: ['MongoDB', 'PostgreSQL', 'MySQL', 'GraphQL'],
    span: 'lg:col-span-4',
  },
  {
    name: 'Cloud, Data & DevOps',
    color: APP_COLORS.mail,
    summary: 'Containerised services, data pipelines and automated delivery.',
    icon: Cloud,
    tags: ['GCP Cloud Run', 'Apify', 'AWS EC2 & S3', 'AWS Lambda', 'Docker', 'CI/CD'],
    span: 'lg:col-span-4',
  },
  {
    name: 'Core Practice',
    color: APP_COLORS.projects,
    summary: 'The engineering habits behind dependable production systems.',
    icon: Settings2,
    tags: ['Forward Deployed Eng.', 'Social Listening', 'Async Python & APIs', 'REST & MCP APIs', 'WebSocket', 'Auth & AuthZ', 'Git'],
    span: 'lg:col-span-12',
  },
];

function trackPointer(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  return (
    <section id="skills" ref={sectionRef} aria-labelledby="skills-title" className="scrim section-y relative z-[2] w-full">
      <div className="container-x">
        <SectionHeader
          id="skills-title"
          eyebrow="Capabilities"
          title={
            <>
              A curated <span className="serif-accent">toolkit</span>, used daily.
            </>
          }
          lead="Grouped by how I actually work — from agent orchestration down to the languages and infrastructure underneath."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {SKILL_GROUPS.map((g, i) => {
            const Icon = g.icon;
            return (
              <article
                key={g.name}
                data-reveal
                data-reveal-delay={String(Math.min(i, 4) * 70)}
                onPointerMove={trackPointer}
                className={`surface spotlight group flex flex-col p-6 sm:p-7 ${g.span} ${g.featured ? 'md:col-span-2' : ''} ${
                  g.span.includes('col-span-12') ? 'md:col-span-2 lg:flex-row lg:items-center lg:gap-10' : ''
                }`}
              >
                {g.featured && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[inherit]"
                    style={{ background: 'radial-gradient(80% 70% at 100% 0%, rgb(var(--mac-purple) / 0.16), transparent 60%), radial-gradient(60% 60% at 0% 100%, rgb(var(--mac-orange) / 0.08), transparent 60%)' }}
                  />
                )}

                <div className={`relative z-[1] ${g.span.includes('col-span-12') ? 'lg:w-[34%] lg:shrink-0' : ''}`}>
                  <div className="flex items-center justify-between">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-[10px] shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_6px_14px_-6px_rgba(0,0,0,0.7)]"
                      style={{ background: g.color }}
                    >
                      <Icon className="h-[19px] w-[19px] text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]" strokeWidth={1.9} />
                    </span>
                    <span className="meta">{String(g.tags.length).padStart(2, '0')}</span>
                  </div>
                  <h3 className={`mt-6 font-semibold tracking-[-0.022em] text-fg ${g.featured ? 'text-[clamp(24px,2.4vw,32px)] leading-[1.1]' : 'text-[19px]'}`}>
                    {g.name}
                  </h3>
                  <p className={`body mt-2.5 ${g.featured ? 'max-w-[46ch] text-[16.5px]' : 'text-[14.5px]'}`}>{g.summary}</p>
                </div>

                <ul
                  className={`relative z-[1] flex flex-wrap gap-2 ${
                    g.featured ? 'mt-auto pt-10' : g.span.includes('col-span-12') ? 'mt-6 lg:mt-0' : 'mt-6'
                  }`}
                  aria-label={`${g.name} tools`}
                >
                  {g.tags.map((t) => (
                    <li key={t} className={`chip ${g.featured ? 'h-8 px-3.5 text-[13px] text-fg' : ''}`}>
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
