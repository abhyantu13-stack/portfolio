import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, PROFILE, PROJECTS, type ProjectItem } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { PrintCursor } from './components/PrintCursor';
import { Hero } from './components/Hero';
import { AboutBlock, BehindWork, PressStrip } from './components/EditorialSections';
import { WorkShowcase } from './components/WorkShowcase';
import {
  CertificatesGallery,
  JourneyIndex,
  ProcessStrip,
  SkillsIndex,
} from './components/IndexSections';
import { Contact } from './components/Contact';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [theme, setTheme] = useState<'paper' | 'dark'>(() => {
    try {
      return localStorage.getItem('abhy-ed-theme') === 'dark' ? 'dark' : 'paper';
    } catch {
      return 'paper';
    }
  });
  const [motionOn, setMotionOn] = useState(true);
  const [selectedProject, setSelectedProject] = useState<{
    project: ProjectItem;
    screenshotIndex: number;
  } | null>(null);
  const [openCertId, setOpenCertId] = useState<string | null>(null);
  const [workModalOpen, setWorkModalOpen] = useState(false);
  const [certModalOpen, setCertModalOpen] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const scrollBarRef = useRef<HTMLDivElement>(null);

  const anyModalOpen = workModalOpen || certModalOpen || !preloaderDone;

  // Apply theme token attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('abhy-ed-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Apply motion class so CSS animations & marquees obey the FX toggle
  useEffect(() => {
    document.documentElement.classList.toggle('motion-paused', !motionOn);
  }, [motionOn]);

  // Smooth scrolling via Lenis — zero jank, single source of truth
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 0.95,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1.0,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger once all web fonts & lazy heights settle
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 450);

    return () => {
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Properly lock/unlock Lenis + native body scroll whenever any modal/drawer is open!
  useEffect(() => {
    if (anyModalOpen) {
      lenisRef.current?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      lenisRef.current?.start();
    }
  }, [anyModalOpen]);

  // Zero-re-render scroll progress bar via direct DOM ref + throttled back-to-top boolean
  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const y = window.scrollY;
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const pct = Math.min(Math.max(y / max, 0), 1);
      if (scrollBarRef.current) {
        scrollBarRef.current.style.transform = `scaleX(${pct})`;
      }
      setShowTopBtn(y > 420);
      rafId = 0;
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Active nav tracking
  useEffect(() => {
    const els = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const top = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (top[0]?.target.id) setActiveSection(top[0].target.id);
      },
      { rootMargin: '-24% 0px -54% 0px', threshold: [0.08, 0.25, 0.5] }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -58 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenProjectById = useCallback((projectId: string, screenshotIndex = 0) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) setSelectedProject({ project: found, screenshotIndex });
  }, []);

  const handleClearExternalCert = useCallback(() => setOpenCertId(null), []);
  const handlePreloaderDone = useCallback(() => {
    setPreloaderDone(true);
    window.setTimeout(() => ScrollTrigger.refresh(), 100);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="paper-grain" aria-hidden="true" />
      <div className="scroll-rail" aria-hidden="true">
        <div ref={scrollBarRef} className="scroll-rail__fill" />
      </div>
      {!preloaderDone && <Preloader onComplete={handlePreloaderDone} />}
      {motionOn && preloaderDone && <PrintCursor />}

      <Navbar
        activeSection={activeSection}
        theme={theme}
        motionOn={motionOn}
        onToggleTheme={() => setTheme((t) => (t === 'paper' ? 'dark' : 'paper'))}
        onToggleMotion={() => setMotionOn((m) => !m)}
        onNavigate={handleNavigate}
      />

      <main id="main-content">
        <Hero
          motionOn={motionOn}
          onNavigate={handleNavigate}
          onOpenProject={handleOpenProjectById}
        />
        <PressStrip />
        <AboutBlock motionOn={motionOn} onNavigate={handleNavigate} />
        <BehindWork motionOn={motionOn} onOpenProject={handleOpenProjectById} />
        <WorkShowcase
          motionOn={motionOn}
          selectedProject={selectedProject}
          onSelectProject={(project, screenshotIndex = 0) =>
            setSelectedProject({ project, screenshotIndex })
          }
          onCloseProject={() => setSelectedProject(null)}
          onModalChange={setWorkModalOpen}
        />
        <CertificatesGallery
          motionOn={motionOn}
          onModalChange={setCertModalOpen}
          externalOpenId={openCertId}
          onClearExternalOpen={handleClearExternalCert}
        />
        <SkillsIndex motionOn={motionOn} />
        <JourneyIndex motionOn={motionOn} onOpenCertificate={(id) => setOpenCertId(id)} />
        <ProcessStrip motionOn={motionOn} />
        <Contact />
      </main>

      <footer className="ed-footer">
        <div className="container ed-footer__inner">
          <span>
            <strong style={{ color: 'var(--ink)' }}>{PROFILE.wordmark}</strong> · Issue 01
          </span>
          <span>{PROFILE.tagline}</span>
          <span>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </span>
        </div>
      </footer>

      <button
        type="button"
        className={`ed-top-btn${showTopBtn ? ' is-visible' : ''}`}
        onClick={() =>
          lenisRef.current
            ? lenisRef.current.scrollTo(0)
            : window.scrollTo({ top: 0, behavior: 'smooth' })
        }
        aria-label="Back to top"
      >
        <ArrowUp size={16} />
      </button>
    </>
  );
}

export default App;
