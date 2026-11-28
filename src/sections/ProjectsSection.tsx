import { useCallback, useEffect, useRef, useState } from 'react';
import { SectionHeader } from '@/components/SectionHeader';
import { gsap } from '@/lib/gsap';
import { useReveal } from '@/hooks/useReveal';

interface Project {
  number: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
}

const PROJECTS: Project[] = [
  {
    number: "01",
    name: "Agentic Platform & Social Listening Suite",
    category: "Climaty.ai · Agentic Platform & MCP",
    description:
      "Built a Python & FastAPI multi-agent agentic platform featuring autonomous AI agent workflows, Pydantic-validated APIs, and MCP integrations for real-time social listening and brand intelligence. Orchestrated extraction pipelines via Apify, stored intelligence in MongoDB, and deployed on GCP Cloud Run using Claude-assisted engineering.",
    tags: ["Python", "FastAPI", "Agentic Platform", "AI Agents", "MCP", "GCP Cloud Run", "Apify", "MongoDB", "Claude"],
    image: "/images/proj-climaty-agents.jpg",
  },
  {
    number: "02",
    name: "Real Estate Discovery Platform",
    category: "Property Marketplace",
    description:
      "A web platform for property discovery, interactive mapping, and real-estate insights. Built scalable backend APIs, property management workflows, and user-centric search experiences.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "AWS"],
    image: "/images/proj-1.png",
  },
  {
    number: "03",
    name: "Property Auction & Valuation Platform",
    category: "PropTech Solution",
    description:
      "A bidding-focused real-estate platform featuring transparent deal tracking, auction workflows, and AI-powered property valuation. Developed business logic, notifications, and scalable backend services.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "Notifications"],
    image: "/images/proj-2.jpeg",
  },
  {
    number: "04",
    name: "Commercial Real Estate SaaS",
    category: "Multi-Tenant Platform",
    description:
      "Built a multi-tenant SaaS platform with role-based access control, user management, and business workflow automation. Developed scalable APIs and database architecture for enterprise users.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "AWS"],
    image: "/images/proj-3.png",
  },
  {
    number: "05",
    name: "AURIX AUTO",
    category: "Multi-Tenant Automotive Marketplace & Dealer Management",
    description:
      "Built a SaaS-based automotive marketplace where dealerships receive dedicated subdomain portals to manage inventory, staff, and operations with centralized listings and lead generation workflows.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "Multi-Tenant SaaS"],
    image: "/images/proj-4.jpeg",
  },
  {
    number: "06",
    name: "Bullit - Financial Services Platform",
    category: "FinTech Web & Mobile Ecosystem",
    description:
      "Developed a cross-platform fintech ecosystem across web, Android, and iOS featuring user onboarding workflows, financial dashboards, REST API integrations, and account management.",
    tags: ["React Native", "Next.js", "REST API", "FinTech"],
    image: "/images/proj-5.png",
  },
  {
    number: "07",
    name: "Huntlocally",
    category: "Business Listings & Lead Generation Platform",
    description:
      "Developed a business discovery platform enabling companies to create detailed profiles, generate customer leads, and manage online visibility with advanced search, reviews, and ratings.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Lead Generation"],
    image: "/images/proj-6.jpeg",
  },
  {
    number: "08",
    name: "Wearable Device Data Platform",
    category: "IoT & HealthTech Platform",
    description:
      "Engineered backend services for a wearable technology platform enabling secure device integration, real-time biometric data processing, user management, and scalable APIs.",
    tags: ["Node.js", "PostgreSQL", "IoT", "HealthTech"],
    image: "/images/proj-7.jpeg",
  },
  {
    number: "09",
    name: "Dance Performance Analytics",
    category: "DanceTech Mobile Application",
    description:
      "Built a cross-platform mobile application for dance performance analytics with user insights, subscription-based premium tiers, Stripe payment integration, and scalable backend APIs.",
    tags: ["React Native", "Stripe", "REST API", "SportsTech"],
    image: "/images/proj-8.jpeg",
  },
  {
    number: "10",
    name: "Vishwa Furniture – Bespoke Interior & Furniture",
    category: "Bespoke Interior & Furniture Showcase",
    description:
      "Developed a premium web platform for showcasing bespoke furniture collections and interior design services with product galleries, inquiry workflows, and responsive UI/UX.",
    tags: ["Next.js", "React", "Responsive Design", "UI/UX"],
    image: "/images/proj-9.jpeg",
  },
  {
    number: "11",
    name: "Automotive Parts Inventory Platform",
    category: "Inventory & Warehouse Management System",
    description:
      "Developed an inventory management platform for automotive spare parts featuring barcode management, part number search, stock tracking, supplier workflows, and warehouse operations.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Barcode Management"],
    image: "/images/proj-10.jpeg",
  },
];

const TOTAL = String(PROJECTS.length).padStart(2, '0');

/** Large framed preview with a restrained pointer tilt (fine pointers only). */
function ProjectPreview({ project }: { project: Project }) {
  const frameRef = useRef<HTMLDivElement>(null);

  const onMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !frameRef.current) return;
    const r = frameRef.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    frameRef.current.style.transform = `perspective(1400px) rotateX(${y * -5}deg) rotateY(${x * 6}deg)`;
  }, []);
  const onLeave = useCallback(() => {
    if (frameRef.current) frameRef.current.style.transform = '';
  }, []);

  return (
    <div
      ref={frameRef}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="surface-raised overflow-hidden !rounded-[20px]"
      style={{ transition: 'transform 600ms cubic-bezier(0.22,1,0.36,1)', boxShadow: 'var(--highlight-top), var(--shadow-2)' }}
    >
      <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3" aria-hidden="true">
        <span className="window-dots">
          <span />
          <span />
          <span />
        </span>
        <span className="truncate text-[12px] font-medium text-fg-3">{project.name}</span>
      </div>
      <div className="relative flex items-center justify-center overflow-hidden bg-bg">
        <img
          src={project.image}
          alt={`${project.name} — preview`}
          className="h-auto max-h-[340px] w-full object-contain transition-transform duration-700 ease-out-expo group-hover:scale-[1.02] lg:max-h-[min(420px,calc(100svh-400px))]"
          loading="lazy"
        />
      </div>
    </div>
  );
}

function ProjectSlide({ project }: { project: Project }) {
  const onPointer = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <article
      onPointerMove={onPointer}
      className="project-slide surface spotlight group w-full shrink-0 p-4 sm:p-6 lg:w-[80vw] lg:max-w-[1120px] lg:p-8"
      style={{ transformStyle: 'preserve-3d', willChange: 'transform, opacity' }}
    >
      <div className="relative z-[1] grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <ProjectPreview project={project} />
        </div>

        <div className="flex flex-col lg:col-span-5">
          <div className="flex items-center gap-3">
            <span className="meta tabular shrink-0 whitespace-nowrap text-fg-2">
              {project.number}
              <span className="text-fg-4"> / {TOTAL}</span>
            </span>
            <span className="h-px w-6 bg-white/15" aria-hidden="true" />
            <span className="meta truncate">{project.category}</span>
          </div>

          <h3 className="mt-5 text-[clamp(24px,2.4vw,34px)] font-semibold leading-[1.08] tracking-[-0.03em] text-fg">
            {project.name}
          </h3>

          <p className="body mt-4 text-[15px]">{project.description}</p>

          <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-5" aria-label="Technologies">
            {project.tags.map((t) => (
              <li key={t} className="chip h-7 text-[12px]">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState(0);

  useReveal(sectionRef);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 1024px) and (min-height: 700px)',
        isMobile: '(max-width: 1023px), (max-height: 699px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions || {};
        const track = trackRef.current;
        if (!track) return;
        const slides = track.querySelectorAll<HTMLElement>('.project-slide');
        if (slides.length === 0) return;

        if (isDesktop) {
          const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
          const scrollTween = gsap.to(track, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              pin: true,
              start: 'top top',
              end: () => `+=${distance()}`,
              scrub: reduceMotion ? true : 0.8,
              invalidateOnRefresh: true,
              refreshPriority: 50,
              onUpdate: (self) => {
                if (progressRef.current) progressRef.current.style.transform = `scaleX(${self.progress})`;
                setActiveProject(Math.round(self.progress * (PROJECTS.length - 1)));
              },
            },
          });

          if (reduceMotion) return;

          // Depth arc: each slide eases into focus at center and recedes as it leaves
          slides.forEach((slide, idx) => {
            const tl = gsap.timeline({
              scrollTrigger: {
                containerAnimation: scrollTween,
                trigger: slide,
                start: idx === 0 ? 'center center' : 'left right',
                end: 'right left',
                scrub: true,
              },
            });
            if (idx > 0) {
              tl.fromTo(
                slide,
                { rotateY: 10, scale: 0.9, opacity: 0.4 },
                { rotateY: 0, scale: 1, opacity: 1, ease: 'none', duration: 0.5 }
              );
            }
            tl.to(slide, { rotateY: -10, scale: 0.9, opacity: 0.4, ease: 'none', duration: 0.5 });
          });
        } else {
          if (progressRef.current) progressRef.current.style.transform = 'scaleX(1)';
          if (reduceMotion) return;
          slides.forEach((slide) => {
            gsap.fromTo(
              slide,
              { y: 40, opacity: 0.2 },
              {
                y: 0,
                opacity: 1,
                ease: 'none',
                scrollTrigger: { trigger: slide, start: 'top 92%', end: 'top 62%', scrub: 0.5, refreshPriority: 50 },
              }
            );
          });
        }
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  const counter = (
    <div className="hidden w-[300px] flex-col gap-3 lg:flex" aria-live="polite">
      <div className="flex items-baseline justify-between gap-4">
        <span className="tabular shrink-0 whitespace-nowrap text-[13px] font-medium text-fg">
          {String(activeProject + 1).padStart(2, '0')}
          <span className="text-fg-4"> / {TOTAL}</span>
        </span>
        <span className="meta truncate">{PROJECTS[activeProject]?.category}</span>
      </div>
      <div className="h-px w-full overflow-hidden bg-white/10">
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-accent"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </div>
  );

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-title"
      className="scrim relative z-[2] flex w-full flex-col justify-center overflow-hidden py-[var(--section-y)] lg:min-h-svh lg:py-0 lg:pb-24 lg:pt-20"
    >
      <div className="container-x mb-10 lg:mb-8">
        <SectionHeader
          id="projects-title"
          eyebrow="Selected work"
          title={
            <>
              Products I&rsquo;ve <span className="serif-accent">shipped</span>.
            </>
          }
          aside={counter}
        />
      </div>

      <div
        ref={trackRef}
        className="flex w-full flex-col items-stretch gap-6 px-[var(--gutter)] lg:w-max lg:flex-row lg:items-center lg:gap-10 lg:px-[max(var(--gutter),calc(50vw-560px))]"
        style={{ perspective: '1600px', willChange: 'transform' }}
      >
        {PROJECTS.map((p) => (
          <ProjectSlide key={p.number} project={p} />
        ))}
      </div>
    </section>
  );
}
