import { useCallback, useEffect, useRef, useState, lazy, Suspense } from 'react';
import CustomCursor from '../components/portfolio/CustomCursor';
import PreLoader from '../components/portfolio/PreLoader';
import NavBar from '../components/portfolio/NavBar';
import HeroSection from '../components/portfolio/HeroSection';
import AboutSection from '../components/portfolio/AboutSection';
import SectionFallback from '../components/portfolio/SectionFallback';

// Lazy load non-critical sections for better performance
const StatsSection = lazy(() => import('../components/portfolio/StatsSection'));
const ExperienceSection = lazy(() => import('../components/portfolio/ExperienceSection'));
const ProjectsSection = lazy(() => import('../components/portfolio/ProjectsSection'));
const SkillsSection = lazy(() => import('../components/portfolio/SkillsSection'));
const TestimonialsSection = lazy(() => import('../components/portfolio/TestimonialsSection'));
const ContactSection = lazy(() => import('../components/portfolio/ContactSection'));
const FooterSection = lazy(() => import('../components/portfolio/FooterSection'));

function DeferredSection({ children, id, minHeight = 420 }) {
  const ref = useRef(null);
  const [shouldRender, setShouldRender] = useState(() => (
    typeof window !== 'undefined' && id ? window.location.hash === `#${id}` : false
  ));

  useEffect(() => {
    if (!id || shouldRender) return undefined;

    const renderHashTarget = () => {
      if (window.location.hash === `#${id}`) setShouldRender(true);
    };

    renderHashTarget();
    window.addEventListener('hashchange', renderHashTarget);

    return () => window.removeEventListener('hashchange', renderHashTarget);
  }, [id, shouldRender]);

  useEffect(() => {
    if (shouldRender) return undefined;
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: '900px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldRender]);

  return (
    <div id={id} ref={ref} style={!shouldRender ? { minHeight } : undefined}>
      {shouldRender && (
        <Suspense fallback={<SectionFallback />}>
          {children}
        </Suspense>
      )}
    </div>
  );
}

export default function Portfolio() {
  const [showIntro, setShowIntro] = useState(true);
  const onComplete = useCallback(() => setShowIntro(false), []);

  useEffect(() => {
    const timerId = window.setTimeout(() => setShowIntro(false), 420);
    return () => window.clearTimeout(timerId);
  }, []);

  useEffect(() => {
    if (showIntro || !window.location.hash) return undefined;

    const scrollToHash = () => {
      const target = document.getElementById(window.location.hash.slice(1));
      target?.scrollIntoView({ behavior: 'auto' });
    };

    const timerIds = [80, 420, 900, 1400].map((delay) => window.setTimeout(scrollToHash, delay));
    window.addEventListener('hashchange', scrollToHash);

    return () => {
      timerIds.forEach((timerId) => window.clearTimeout(timerId));
      window.removeEventListener('hashchange', scrollToHash);
    };
  }, [showIntro]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-silver">
      {!showIntro && <CustomCursor />}

      {showIntro && <PreLoader onComplete={onComplete} />}

      <NavBar />
      <main>
        <HeroSection />
        <AboutSection />
        <DeferredSection minHeight={260}>
          <StatsSection />
        </DeferredSection>
        <DeferredSection id="projects" minHeight={900}>
          <ProjectsSection />
        </DeferredSection>
        <DeferredSection id="experience" minHeight={760}>
          <ExperienceSection />
        </DeferredSection>
        <DeferredSection id="skills" minHeight={760}>
          <SkillsSection />
        </DeferredSection>
        <DeferredSection id="testimonials" minHeight={520}>
          <TestimonialsSection />
        </DeferredSection>
        <DeferredSection id="contact" minHeight={560}>
          <ContactSection />
        </DeferredSection>
        <DeferredSection minHeight={260}>
          <FooterSection />
        </DeferredSection>
      </main>
    </div>
  );
}
