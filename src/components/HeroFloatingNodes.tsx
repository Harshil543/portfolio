import { useEffect, useRef, useState } from 'react';
import { Boxes, Cloud, Code2, Layers3, Network } from 'lucide-react';
import type { ComponentType, SVGProps } from 'react';
import { getMousePos } from '@/hooks/useMousePosition';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { APP_COLORS } from '@/lib/site';

const POD_COLORS: Record<string, string> = {
  stack: APP_COLORS.hero,
  mcp: APP_COLORS.skills,
  agents: APP_COLORS.experience,
  python: APP_COLORS.about,
  cloud: APP_COLORS.mail,
};

interface HeroFloatingNodesProps {
  onNodePulse?: () => void;
}

interface FloatingNodeSpec {
  id: string;
  label: string;
  sublabel: string;
  /** Position within the hero — kept to the sculpture (right) side of the composition */
  style: React.CSSProperties;
  depth: number;
  floatDuration: number;
  thumb?: string;
  icon?: ComponentType<SVGProps<SVGSVGElement> & { strokeWidth?: number }>;
}

const FLOATING_NODES: FloatingNodeSpec[] = [
  { id: 'stack', label: 'Next.js · Node.js', sublabel: 'TypeScript · React', style: { top: '18%', left: '55%' }, depth: 30, floatDuration: 5.2, icon: Layers3 },
  { id: 'mcp', label: 'MCP servers', sublabel: 'Model Context Protocol', style: { top: '15%', right: '5%' }, depth: 24, floatDuration: 5.8, icon: Network },
  { id: 'agents', label: 'AI agents', sublabel: 'Agentic platform · Claude', style: { top: '50%', right: '2.5%' }, depth: 34, floatDuration: 6.2, icon: Boxes },
  { id: 'python', label: 'Python · FastAPI', sublabel: 'Async APIs & Pydantic', style: { bottom: '24%', left: '55%' }, depth: 38, floatDuration: 5.5, icon: Code2 },
  { id: 'cloud', label: 'GCP Cloud Run', sublabel: 'Apify · MongoDB', style: { bottom: '25%', right: '7%' }, depth: 26, floatDuration: 6.6, icon: Cloud },
  { id: 'preview', label: 'Social listening', sublabel: 'Live intelligence', style: { top: '33%', right: '22%' }, depth: 44, floatDuration: 5.9, thumb: '/images/proj-climaty-agents.jpg' },
];

/**
 * Floating glass "pods" that orbit the 3D sculpture. Pointer parallax at different depths,
 * click → spin + energy pulse in the 3D core. The rAF loop only runs while the hero is visible.
 */
export function HeroFloatingNodes({ onNodePulse }: HeroFloatingNodesProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const podRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !rootRef.current) return;

    let rafId = 0;
    let visible = true;
    const start = performance.now();
    const smooth = { x: 0, y: 0 };

    const loop = () => {
      const t = (performance.now() - start) / 1000;
      const m = getMousePos();
      const mx = (m.normX || 0.5) - 0.5;
      const my = (m.normY || 0.5) - 0.5;
      smooth.x += (mx - smooth.x) * 0.06;
      smooth.y += (my - smooth.y) * 0.06;

      podRefs.current.forEach((el, i) => {
        if (!el) return;
        const spec = FLOATING_NODES[i];
        const fy = Math.sin(t * ((Math.PI * 2) / spec.floatDuration) + i * 1.3) * 7;
        const fx = Math.cos(t * 0.5 + i) * 3;
        el.style.transform = `perspective(900px) translate3d(${smooth.x * spec.depth + fx}px, ${smooth.y * spec.depth * 0.7 + fy}px, 0) rotateX(${-smooth.y * 10}deg) rotateY(${smooth.x * 12}deg)`;
      });
      if (visible) rafId = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(rafId);
      if (visible) rafId = requestAnimationFrame(loop);
    });
    io.observe(rootRef.current);

    return () => {
      io.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePodClick = (idx: number, id: string) => {
    setActiveId(id);
    onNodePulse?.();
    const inner = podRefs.current[idx]?.querySelector('.pod-inner');
    if (inner && !prefersReducedMotion()) {
      gsap.fromTo(inner, { rotateY: 0, scale: 1.06 }, { rotateY: 360, scale: 1, duration: 0.8, ease: 'power3.out' });
    }
  };

  return (
    <div ref={rootRef} className="absolute inset-0 hidden lg:block">
      {FLOATING_NODES.map((node, idx) => {
        const isActive = activeId === node.id;
        const Icon = node.icon;
        return (
          <button
            key={node.id}
            ref={(el) => {
              podRefs.current[idx] = el;
            }}
            type="button"
            onClick={() => handlePodClick(idx, node.id)}
            aria-label={`${node.label} — pulse the 3D core`}
            className="group pointer-events-auto absolute rounded-[18px] text-left"
            style={{ ...node.style, willChange: 'transform' }}
          >
            <span
              className="pod-inner glass-panel flex items-center gap-3 rounded-[18px] py-2 pl-2 pr-4 transition-[border-color,box-shadow] duration-300 group-hover:border-white/20"
              style={{
                transformStyle: 'preserve-3d',
                borderColor: isActive ? 'rgb(var(--c-accent) / 0.45)' : undefined,
              }}
            >
              {node.thumb ? (
                <span className="block h-9 w-12 overflow-hidden rounded-[10px] ring-1 ring-white/10">
                  <img src={node.thumb} alt="" className="h-full w-full object-cover" loading="lazy" />
                </span>
              ) : (
                Icon && (
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-[10px] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_6px_12px_-6px_rgba(0,0,0,0.7)]"
                    style={{ background: POD_COLORS[node.id] }}
                  >
                    <Icon className="h-[18px] w-[18px] text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]" strokeWidth={1.9} />
                  </span>
                )
              )}
              <span className="flex flex-col">
                <span className="text-[13px] font-medium leading-tight tracking-[-0.01em] text-fg">{node.label}</span>
                <span className="mt-0.5 text-[11.5px] leading-tight text-fg-3">{node.sublabel}</span>
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
