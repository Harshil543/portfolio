import { useEffect, useRef, useCallback } from "react";
import { SectionNumber } from "@/components/SectionNumber";
import { StaggeredTextReveal } from "@/components/StaggeredTextReveal";
import { useIsMobile } from "@/hooks/useMediaQuery";

interface Project {
  number: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  reversed: boolean;
}

const PROJECTS: Project[] = [
  {
    number: "01",
    name: "Agentic Platform & Social Listening Suite",
    category: "Climaty.ai · Agentic Platform & MCP",
    description:
      "Built a Python & FastAPI multi-agent agentic platform featuring autonomous AI agent workflows, Pydantic-validated APIs, and Model Context Protocol (MCP) integrations for real-time social listening and brand intelligence. Orchestrated large-scale social and web extraction pipelines using Apify, stored structured analytics in MongoDB, and deployed serverless agent workloads on GCP Cloud Run — delivered at high speed using Claude-assisted engineering.",
    tags: ["Python", "FastAPI", "Agentic Platform", "AI Agents", "MCP", "GCP Cloud Run", "Apify", "MongoDB", "Claude"],
    image: "/images/proj-climaty-agents.jpg",
    reversed: false
  },
  {
    number: "02",
    name: "Real Estate Discovery Platform",
    category: "Property Marketplace",
    description:
      "A web platform for property discovery, interactive mapping, and real-estate insights. Built scalable backend APIs, property management workflows, and user-centric search experiences.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "AWS"],
    image: "/images/proj-1.png",
    reversed: true
  },
  {
    number: "03",
    name: "Property Auction & Valuation Platform",
    category: "PropTech Solution",
    description:
      "A bidding-focused real-estate platform featuring transparent deal tracking, auction workflows, and AI-powered property valuation. Developed business logic, notifications, and scalable backend services.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "Notifications"],
    image: "/images/proj-2.jpeg",
    reversed: false
  },
  {
    number: "04",
    name: "Commercial Real Estate SaaS",
    category: "Multi-Tenant Platform",
    description:
      "Built a multi-tenant SaaS platform with role-based access control, user management, and business workflow automation. Developed scalable APIs and database architecture for enterprise users.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "AWS"],
    image: "/images/proj-3.png",
    reversed: true
  },
  {
    number: "05",
    name: "AURIX AUTO",
    category:
      "Multi-Tenant Automotive Marketplace & Dealer Management Platform",
    description:
      "Built a SaaS-based automotive marketplace where dealerships receive dedicated subdomain portals to manage inventory, staff, and operations. Developed a centralized marketplace aggregating vehicle listings from multiple dealers, featuring role-based access control, vehicle management, dealer profiles, and lead generation workflows.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "Multi-Tenant SaaS"],
    image: "/images/proj-4.jpeg",
    reversed: false
  },
  {
    number: "06",
    name: "Bullit - Financial Services Platform",
    category: "FinTech Web & Mobile Ecosystem",
    description:
      "Developed a cross-platform fintech solution consisting of web and mobile applications. Built user onboarding workflows, financial dashboards, REST API integrations, account management features, and responsive user experiences across Android, iOS, and web platforms.",
    tags: ["React Native", "Next.js", "REST API", "FinTech"],
    image: "/images/proj-5.png",
    reversed: true
  },
  {
    number: "07",
    name: "Huntlocally",
    category: "Business Listings & Lead Generation Platform",
    description:
      "Developed a business discovery platform enabling companies to create detailed profiles, generate customer leads, and manage online visibility. Implemented advanced search, business listings, reviews, ratings, authentication, and responsive user experiences.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Lead Generation"],
    image: "/images/proj-6.jpeg",
    reversed: false
  },
  {
    number: "08",
    name: "Wearable Device Data Platform",
    category: "IoT & HealthTech Platform",
    description:
      "Engineered backend services for a wearable technology platform, enabling secure device integration, real-time biometric data processing, user management, and scalable APIs supporting connected mobile experiences.",
    tags: ["Node.js", "PostgreSQL", "IoT", "HealthTech"],
    image: "/images/proj-7.jpeg",
    reversed: true
  },
  {
    number: '09',
    name: 'Dance Performance Analytics',
    category: 'DanceTech Mobile Application',
    description:
      'Built a cross-platform mobile application for dance performance analytics. Implemented user insights, subscription-based premium features, Stripe payment integration, access control, and scalable backend connectivity.',
    tags: [
      'React Native',
      'Stripe',
      'REST API',
      'SportsTech'
    ],
    image: '/images/proj-8.jpeg',
    reversed: false,
  },
  {
    number: '10',
    name: 'Vishwa Furniture – Bespoke Interior & Furniture',
    category: 'Bespoke Interior & Furniture Showcase Website',
    description:
      'Developed a premium web platform for showcasing bespoke furniture collections and interior design services. Built engaging product experiences, project galleries, inquiry workflows, and responsive interfaces focused on craftsmanship, design aesthetics, and customer engagement.',
    tags: [
      'Next.js',
      'React',
      'Responsive Design',
      'UI/UX'
    ],
    image: '/images/proj-9.jpeg',
    reversed: true,
  },
  {
    number: '11',
    name: 'Automotive Parts Inventory Platform',
    category: 'Inventory & Warehouse Management System',
    description:
      'Developed an inventory management platform for automotive spare parts featuring barcode management, part number-based search, stock tracking, supplier workflows, and warehouse operations. Built scalable APIs and business workflows to improve inventory accuracy and operational efficiency.',
    tags: [
      'Next.js',
      'Node.js',
      'PostgreSQL',
      'Barcode Management'
    ],
    image: '/images/proj-10.jpeg',
    reversed: false,
  }
];

function PremiumProjectImage({ src, alt }: { src: string; alt: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const isMobile = useIsMobile();

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isMobile || !containerRef.current || !imageRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      const rotateX = y * -12;
      const rotateY = x * 12;

      containerRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      imageRef.current.style.filter = `brightness(1.1) grayscale(0%)`;
      imageRef.current.style.transform = `scale(1.05)`;
    },
    [isMobile]
  );

  const handleMouseLeave = useCallback(() => {
    if (!containerRef.current || !imageRef.current) return;
    containerRef.current.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    imageRef.current.style.filter = isMobile
      ? "brightness(1) grayscale(0%)"
      : "brightness(0.6) grayscale(80%)";
    imageRef.current.style.transform = "scale(1)";
  }, [isMobile]);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden cursor-pointer bg-lead"
      style={{
        transition: "transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
        transformStyle: "preserve-3d"
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Blueprint Corner Accents */}
      <div
        className="absolute inset-6 pointer-events-none transition-opacity duration-500"
        style={{ zIndex: 10, opacity: 0.6 }}
      >
        <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-highlight" />
        <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-highlight" />
        <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-highlight" />
        <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-highlight" />
      </div>

      <img
        ref={imageRef}
        src={src}
        alt={alt}
        className="w-full object-cover"
        style={{
          aspectRatio: "3/2",
          transition: "filter 0.5s ease, transform 0.5s ease",
          filter: isMobile
            ? "brightness(1) grayscale(0%)"
            : "brightness(0.6) grayscale(80%)",
          willChange: "transform, filter"
        }}
        loading="lazy"
      />
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  const textContent = (
    <div className="flex flex-col justify-center relative">
      {/* Decorative number */}
      <span
        className="absolute -top-4 right-0 font-mono font-bold"
        style={{
          fontSize: "48px",
          color: "rgba(212,175,55,0.08)"
        }}
        aria-hidden="true"
      >
        {project.number}
      </span>

      <h3
        className="font-display font-bold text-pure-white uppercase"
        style={{
          fontSize: "clamp(28px, 3.5vw, 42px)",
          lineHeight: 1.0,
          letterSpacing: "-0.02em"
        }}
      >
        {project.name}
      </h3>

      <span
        className="font-mono uppercase tracking-[0.06em] mt-2"
        style={{ fontSize: "12px", color: "#00B4D8" }}
      >
        {project.category}
      </span>

      <p
        className="font-display text-ash leading-relaxed mt-4"
        style={{ fontSize: "clamp(15px, 1.1vw, 18px)" }}
      >
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-5">
        {project.tags.map((tag, i) => (
          <span
            key={i}
            className="border border-lead px-2.5 py-1 font-mono text-ash"
            style={{ fontSize: "10px" }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <div
      ref={cardRef}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 transition-all duration-1000"
      style={{ opacity: 0, transform: "translateY(60px)" }}
    >
      {project.reversed ? (
        <>
          <div className="lg:col-span-5 order-2 lg:order-1">{textContent}</div>
          <div className="lg:col-span-7 order-1 lg:order-2">
            <PremiumProjectImage src={project.image} alt={project.name} />
          </div>
        </>
      ) : (
        <>
          <div className="lg:col-span-7">
            <PremiumProjectImage src={project.image} alt={project.name} />
          </div>
          <div className="lg:col-span-5">{textContent}</div>
        </>
      )}
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative w-full section-padding overflow-hidden"
      style={{ backgroundColor: "#0A0A0A", zIndex: 2 }}
    >
      {/* Subtle background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        style={{ opacity: 0.08, zIndex: 0 }}
      >
        <source src="/videos/projects-ambient.mp4" type="video/mp4" />
      </video>

      <div className="section-container relative" style={{ zIndex: 1 }}>
        <SectionNumber number="04" />

        <div className="text-center mb-16">
          <h2
            className="font-display font-medium text-pure-white uppercase"
            style={{
              fontSize: "clamp(36px, 5vw, 64px)",
              lineHeight: 0.9,
              letterSpacing: "-0.03em"
            }}
          >
            <StaggeredTextReveal mode="line">
              SELECTED WORKS
            </StaggeredTextReveal>
          </h2>
          <p
            className="font-display text-ash mt-4 leading-relaxed"
            style={{ fontSize: "clamp(18px, 1.5vw, 22px)" }}
          >
            Projects that define my craft.
          </p>
        </div>

        <div className="space-y-16 lg:space-y-32">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={i} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
