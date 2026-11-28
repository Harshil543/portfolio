import { useEffect, useRef } from 'react';
import { SmoothScrollProvider } from '@/context/LocomotiveContext';
import { World3DCanvas } from '@/components/World3DCanvas';
import { CustomCursor } from '@/components/CustomCursor';
import { MenuBar } from '@/components/MenuBar';
import { Dock } from '@/components/Dock';
import { ScrollProgressHUD } from '@/components/ScrollProgressHUD';
import { KineticMarquee } from '@/components/KineticMarquee';
import { HeroSection } from '@/sections/HeroSection';
import { AboutSection } from '@/sections/AboutSection';
import { SkillsSection } from '@/sections/SkillsSection';
import { ExperienceSection } from '@/sections/ExperienceSection';
import { ProjectsSection } from '@/sections/ProjectsSection';
import { EducationSection } from '@/sections/EducationSection';
import { ContactSection } from '@/sections/ContactSection';
import { Footer } from '@/components/Footer';
import { ScrollTrigger } from '@/lib/gsap';

function App() {
  const scrollProgressRef = useRef(0);
  const impulseRef = useRef(0);

  useEffect(() => {
    // Track full-page scroll progress for the 3D camera journey
    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
      },
      refreshPriority: -20, // must resolve AFTER all pinned sections
    });

    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
    });

    return () => st.kill();
  }, []);

  const handleNodePulse = () => {
    impulseRef.current = 1;
  };

  return (
    <SmoothScrollProvider>
      <World3DCanvas scrollProgressRef={scrollProgressRef} impulseRef={impulseRef} />
      <div className="world-atmosphere" aria-hidden="true" />
      <a
        href="#main"
        className="glass-control sr-only z-[200] rounded-full px-4 py-2 text-sm text-fg focus:not-sr-only focus:fixed focus:left-4 focus:top-14"
      >
        Skip to content
      </a>
      <CustomCursor />
      <ScrollProgressHUD />
      <MenuBar />
      <main id="main">
        <HeroSection onNodePulse={handleNodePulse} />
        <KineticMarquee />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
      <Dock />
    </SmoothScrollProvider>
  );
}

export default App;
