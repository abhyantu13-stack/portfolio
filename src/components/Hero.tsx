import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight, Cpu } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  motionOn: boolean;
  onNavigate: (id: string) => void;
  onOpenProject: (projectId: string, screenshotIndex?: number) => void;
}

const WORDMARK_CHARS = Array.from(PROFILE.wordmark);
const MARQUEE_TEXT = [
  'BEYOND THE LINES OF CODE',
  'STUDENT DEVELOPER',
  "IMCA '28 · DiST",
  'KERALA, INDIA',
  'OPEN TO OPPORTUNITIES',
  'LEARNING BY BUILDING',
];

export function Hero({ motionOn, onNavigate, onOpenProject }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const wmRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef<HTMLSpanElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  const focusFlow = PROJECTS.find((p) => p.id === 'focusflow');
  const focusThumb = focusFlow?.screenshots?.[0]?.src;
  const gt3 = PROJECTS.find((p) => p.id === 'porsche-911-gt3-showcase');
  const gt3Thumb = gt3?.screenshots?.[0]?.src;

  // True damped-spring symmetrical pointer tracking: -26px LEFT .. +26px RIGHT with long silky overshoot!
  useEffect(() => {
    const wm = wmRef.current;
    const offsetEl = offsetRef.current;
    const glowEl = glowRef.current;
    if (!wm || !offsetEl || !glowEl) return;

    if (!motionOn || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      offsetEl.style.transform = 'translate3d(6px, 5px, 0)';
      return;
    }

    let targetX = 6;
    let targetY = 5;
    let curX = 6;
    let curY = 5;
    let velX = 0;
    let velY = 0;
    let glowX = 50;
    let glowY = 50;
    let targetGx = 50;
    let targetGy = 50;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = wm.getBoundingClientRect();
      // Map inner 82% of wordmark width to full [-1 .. +1] so hovering "A" or "U." hits full travel easily!
      const normX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) / 0.41;
      const normY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      const nx = Math.max(-1, Math.min(1, normX));
      const ny = Math.max(-1, Math.min(1, normY));

      targetX = nx * 26;
      targetY = ny * 12;
      targetGx = ((nx + 1) / 2) * 100;
      targetGy = ((ny + 1) / 2) * 100;
    };

    const onLeave = () => {
      targetX = 6;
      targetY = 5;
      targetGx = 50;
      targetGy = 50;
    };

    const tick = () => {
      // Damped spring physics -> smooth, long-prolonging glide with subtle organic settle!
      const stiffness = 0.035;
      const damping = 0.86;
      velX = (velX + (targetX - curX) * stiffness) * damping;
      velY = (velY + (targetY - curY) * stiffness) * damping;
      curX += velX;
      curY += velY;

      glowX += (targetGx - glowX) * 0.08;
      glowY += (targetGy - glowY) * 0.08;

      offsetEl.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;
      glowEl.style.background = `radial-gradient(ellipse 30% 60% at ${glowX.toFixed(1)}% ${glowY.toFixed(1)}%, rgba(255, 77, 0, 0.14) 0%, transparent 72%)`;

      rafId = requestAnimationFrame(tick);
    };

    const host = heroRef.current || window;
    host.addEventListener('pointermove', onMove as EventListener, { passive: true });
    host.addEventListener('pointerleave', onLeave as EventListener);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      host.removeEventListener('pointermove', onMove as EventListener);
      host.removeEventListener('pointerleave', onLeave as EventListener);
    };
  }, [motionOn]);

  // Kinetic stamp entrance + smooth scroll-linked drift on the tilted strip
  useEffect(() => {
    const el = heroRef.current;
    const strip = stripRef.current;
    if (!el || !strip || !motionOn) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('.ed-hero__meta-row .kicker', {
        y: -14,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
      })
        .from(
          '.wm-char',
          {
            yPercent: 108,
            opacity: 0,
            duration: 0.8,
            stagger: 0.04,
          },
          '-=0.3'
        )
        .from(
          '.ed-hero__wordmark-offset',
          { opacity: 0, duration: 0.65 },
          '-=0.5'
        )
        .from(
          '.ed-hero__subline > *',
          { y: 20, opacity: 0, duration: 0.6, stagger: 0.09 },
          '-=0.4'
        )
        .from(
          '.hero-card',
          {
            y: 44,
            opacity: 0,
            scale: 0.94,
            duration: 0.78,
            stagger: 0.07,
            ease: 'power3.out',
          },
          '-=0.4'
        );

      if (window.innerWidth > 900) {
        gsap.to(strip, {
          xPercent: -4,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, [motionOn]);

  const handleCardMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!motionOn || e.pointerType !== 'mouse' || window.innerWidth < 900) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty('--gx', `${((px + 0.5) * 100).toFixed(0)}%`);
    card.style.setProperty('--gy', `${((py + 0.5) * 100).toFixed(0)}%`);
    card.style.transform = `perspective(950px) rotateY(${(px * 13).toFixed(1)}deg) rotateX(${(py * -10).toFixed(1)}deg) translateY(-14px) scale(1.04)`;
  };

  const handleCardLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <section id="home" ref={heroRef} className="ed-hero" aria-label="Introduction">
      <div className="container">
        <div className="ed-hero__meta-row">
          <span className="kicker">(Issue 01 · Portfolio)</span>
          <span className="kicker">{PROFILE.title} · IMCA &apos;28</span>
          <span className="kicker kicker--orange">{PROFILE.location}</span>
        </div>

        <div className="ed-hero__wordmark-wrap" ref={wmRef}>
          <div className="ed-hero__wordmark-glow" ref={glowRef} aria-hidden="true" />
          <span className="ed-hero__wordmark-layer ed-hero__wordmark-offset" ref={offsetRef} aria-hidden="true">
            {PROFILE.wordmark}
            <span className="wm-dot">.</span>
          </span>
          <h1 className="ed-hero__wordmark-layer ed-hero__wordmark-main" aria-label={`${PROFILE.wordmark}.`}>
            {WORDMARK_CHARS.map((ch, idx) => (
              <span key={idx} className="wm-char-clip">
                <span className="wm-char">{ch === ' ' ? '\u00A0' : ch}</span>
              </span>
            ))}
            <span className="wm-char-clip">
              <span className="wm-char wm-dot">.</span>
            </span>
          </h1>
        </div>

        <div className="ed-hero__subline">
          <p className="ed-hero__lead">
            Student developer &amp; aspiring software engineer —{' '}
            <em>beyond the lines of code.</em> Exploring technology, creative problem-solving, and practical web &amp; desktop software from Kerala, India.
          </p>

          <div className="ed-hero__ctas">
            <a
              href="#work"
              className="ed-btn ed-btn--ink"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('work');
              }}
            >
              <span>Selected Work</span>
              <ArrowDownRight size={15} />
            </a>
            <a
              href="./Abhy-Antu-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="ed-btn ed-btn--outline"
            >
              <span>Resume</span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href="#contact"
              className="ed-btn ed-btn--outline"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
            >
              <span>Contact</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>

      <div className="container tilted-strip-wrap">
        <span className="kicker mobile-swipe-hint" aria-hidden="true">
          (Swipe cards →)
        </span>
        <div className="tilted-strip" ref={stripRef}>
          <article
            className="hero-card hero-card--quote card-glare"
            data-cursor="ABOUT"
            onPointerMove={handleCardMove}
            onPointerLeave={handleCardLeave}
            onClick={() => onNavigate('about')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onNavigate('about')}
          >
            <div className="hero-card__foot">
              <span>(Manifesto)</span>
              <span>01</span>
            </div>
            <p className="quote-text">
              Learning by <span>building</span>, improving through experimentation.
            </p>
            <div className="hero-card__foot">
              <span>Abhy Antu</span>
              <span>→</span>
            </div>
          </article>

          <article
            className="hero-card hero-card--portrait card-glare"
            data-cursor="ABHY"
            onPointerMove={handleCardMove}
            onPointerLeave={handleCardLeave}
            onClick={() => onNavigate('about')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onNavigate('about')}
          >
            <div className="hero-card__pin">
              <span>(Portrait)</span>
              <span>02</span>
            </div>
            <img src={PROFILE.profileImage} alt={PROFILE.profileAlt} fetchPriority="high" />
          </article>

          <article
            className="hero-card hero-card--monograph card-glare"
            data-cursor="OPEN"
            onPointerMove={handleCardMove}
            onPointerLeave={handleCardLeave}
            onClick={() => onOpenProject('focusflow', 0)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onOpenProject('focusflow', 0)}
          >
            <div className="hero-card__foot">
              <span>(Case Study)</span>
              {focusFlow?.liveUrl ? (
                <a
                  href={focusFlow.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-live-pill"
                  onClick={(e) => e.stopPropagation()}
                  title="Open live FocusFlow site"
                >
                  Live <ArrowUpRight size={10} />
                </a>
              ) : (
                <span>Live</span>
              )}
            </div>
            {focusThumb && (
              <img src={focusThumb} alt="FocusFlow study planner preview" className="monograph-thumb" />
            )}
            <div>
              <h2 className="monograph-title">FocusFlow</h2>
              <p className="kicker" style={{ fontSize: '0.62rem', marginTop: '0.2rem' }}>
                HTML · CSS · JavaScript
              </p>
            </div>
          </article>

          <article
            className="hero-card hero-card--poster card-glare"
            data-cursor="JOURNEY"
            onPointerMove={handleCardMove}
            onPointerLeave={handleCardLeave}
            onClick={() => onNavigate('certificates')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onNavigate('certificates')}
          >
            <div className="hero-card__foot" style={{ opacity: 1 }}>
              <span>(Credentials)</span>
              <span>04</span>
            </div>
            <div>
              <div className="poster-big">
                14
                <br />
                CERTS.
              </div>
              <p className="poster-sub">
                NPTEL Elite 83% · AICTE × IBM · Gemini for Bharat
              </p>
            </div>
          </article>

          <article
            className="hero-card hero-card--system card-glare"
            data-cursor="OPEN"
            onPointerMove={handleCardMove}
            onPointerLeave={handleCardLeave}
            onClick={() => onOpenProject('porsche-911-gt3-showcase', 0)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onOpenProject('porsche-911-gt3-showcase', 0)}
          >
            <div className="hero-card__foot">
              <span>(3D Study)</span>
              {gt3?.liveUrl ? (
                <a
                  href={gt3.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-live-pill"
                  onClick={(e) => e.stopPropagation()}
                  title="Open live Porsche 911 GT3 Showcase site"
                >
                  Live <ArrowUpRight size={10} />
                </a>
              ) : (
                <span>Live</span>
              )}
            </div>
            {gt3Thumb ? (
              <img src={gt3Thumb} alt="Porsche 911 GT3 interactive 3D showcase preview" className="monograph-thumb" />
            ) : (
              <Cpu size={24} color="#FF4D00" />
            )}
            <div>
              <h2 className="system-title">
                911 GT3
                <br />
                Showcase
              </h2>
              <p className="kicker" style={{ fontSize: '0.62rem', marginTop: '0.2rem' }}>
                Three.js · WebGL · GSAP
              </p>
            </div>
          </article>
        </div>
      </div>

      <div className={`ed-marquee${motionOn ? '' : ' is-paused'}`} aria-hidden="true">
        <div className="ed-marquee__track">
          {[...MARQUEE_TEXT, ...MARQUEE_TEXT, ...MARQUEE_TEXT].map((item, i) => (
            <span key={i} className="ed-marquee__item">
              {item}
              <span className="ed-marquee__sep">■</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
