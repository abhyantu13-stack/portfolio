import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import {
  CERTIFICATES,
  PROCESS_STAGES,
  SKILL_CATEGORIES,
  TIMELINE,
  type CertificateItem,
  type TimelineEntry,
} from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

// Harmonized editorial poster-card palettes matching Newsprint × Ink × Vermilion theme
const POSTER_THEMES = [
  'poster-theme--vermilion',
  'poster-theme--ink',
  'poster-theme--bone',
  'poster-theme--stone',
  'poster-theme--charcoal',
  'poster-theme--vermilion-soft',
];

const POSTER_GLYPHS = ['JAVA', 'GEN AI', 'WEB', 'LLM', 'CODE', 'AI'];

export function CertificatesGallery({
  motionOn,
  onModalChange,
  externalOpenId,
  onClearExternalOpen,
}: {
  motionOn: boolean;
  onModalChange: (open: boolean) => void;
  externalOpenId?: string | null;
  onClearExternalOpen?: () => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<'all' | 'featured' | 'ibm'>('all');
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);

  const featuredCount = CERTIFICATES.filter((c) => c.featured).length;
  const ibmCount = CERTIFICATES.filter((c) => c.issuer.includes('IBM')).length;

  const visibleCerts =
    filter === 'featured'
      ? CERTIFICATES.filter((c) => c.featured)
      : filter === 'ibm'
        ? CERTIFICATES.filter((c) => c.issuer.includes('IBM'))
        : CERTIFICATES;

  const shouldLoop = visibleCerts.length >= 6;
  const renderedCerts = shouldLoop ? [...visibleCerts, ...visibleCerts] : visibleCerts;

  // Open from Journey "View Certificate" links
  useEffect(() => {
    if (!externalOpenId) return;
    const idx = CERTIFICATES.findIndex((c) => c.id === externalOpenId);
    if (idx >= 0) setActiveIdx(idx);
    onClearExternalOpen?.();
  }, [externalOpenId, onClearExternalOpen]);

  // Sync modal lock with Lenis
  useEffect(() => {
    onModalChange(activeIdx !== null);
  }, [activeIdx, onModalChange]);

  // Reset track position on filter change
  useEffect(() => {
    if (trackRef.current) trackRef.current.scrollLeft = 0;
  }, [filter]);

  // Smooth infinite auto-scroll in opposite rhythm (pauses on hover/focus/modal/FX off)
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !shouldLoop) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 28;

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const shouldRun = motionOn && autoPlay && !isPausedByHover && activeIdx === null;
      const halfWidth = track.scrollWidth / 2;
      if (shouldRun && track.scrollWidth > track.clientWidth) {
        track.scrollLeft += speedPxPerSec * dt;
        if (track.scrollLeft >= halfWidth) {
          track.scrollLeft -= halfWidth;
        }
      }
      if (progressFillRef.current && halfWidth > 0) {
        const pct = ((track.scrollLeft % halfWidth) / halfWidth) * 100;
        progressFillRef.current.style.width = `${Math.max(4, Math.min(100, pct)).toFixed(1)}%`;
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [motionOn, autoPlay, isPausedByHover, activeIdx, shouldLoop]);

  // Keyboard navigation
  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowRight') setActiveIdx((i) => (i === null ? null : (i + 1) % CERTIFICATES.length));
      if (e.key === 'ArrowLeft')
        setActiveIdx((i) => (i === null ? null : (i - 1 + CERTIFICATES.length) % CERTIFICATES.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx]);

  // Subtle watermark parallax & staggered poster entrance
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.recognition-watermark',
        { xPercent: -4 },
        {
          xPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );

      gsap.from('.award-poster', {
        y: 36,
        opacity: 0,
        duration: 0.72,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: { trigger: '.award-ribbon', start: 'top 86%', once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const scrollRibbon = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    if (shouldLoop) {
      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        if (dir === -1 && track.scrollLeft <= 12) {
          track.scrollLeft = halfWidth;
        } else if (dir === 1 && track.scrollLeft >= halfWidth - 12) {
          track.scrollLeft = Math.max(0, track.scrollLeft - halfWidth);
        }
      }
    }
    track.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  const isFlowing = shouldLoop && motionOn && autoPlay && !isPausedByHover && activeIdx === null;

  const handlePosterTilt = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse' || window.innerWidth < 900) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1100px) rotateY(${(px * 14).toFixed(1)}deg) rotateX(${(py * -10).toFixed(1)}deg) translateY(-18px) scale(1.04)`;
  };

  const handlePosterLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = '';
  };

  const activeCert: CertificateItem | null = activeIdx !== null ? CERTIFICATES[activeIdx] : null;

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="awards-stage"
      aria-labelledby="certificates-heading"
    >
      {/* Faint giant typographic watermark (like the Vool AWARDS / RECOGNITION reference) */}
      <div className="recognition-watermark" aria-hidden="true">
        <span>CERTIFICATES</span>
        <span>RECOGNITION</span>
      </div>

      <div className="container awards-stage__top">
        <div>
          <span className="kicker kicker--orange">(Verified credentials · {CERTIFICATES.length})</span>
          <h2 id="certificates-heading" className="awards-stage__title">
            CERTIFICATES
          </h2>
          {shouldLoop && (
            <p className={`kicker awards-status-line${isFlowing ? ' is-live' : ''}`}>
              <span className="reel-status-dot" aria-hidden="true" />
              <span>
                {isFlowing
                  ? 'Hold or pause · Tap any poster to view certificate'
                  : isPausedByHover
                    ? 'Held steady — Tap any poster to inspect'
                    : 'Gallery paused — Browse manually or resume glide'}
              </span>
            </p>
          )}
        </div>

        <div className="awards-stage__toolbar">
          <div className="awards-filter-pills" role="tablist" aria-label="Filter certificates">
            {(
              [
                ['all', `All (${CERTIFICATES.length})`],
                ['featured', `Featured (${String(featuredCount).padStart(2, '0')})`],
                ['ibm', `IBM AI (${String(ibmCount).padStart(2, '0')})`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={filter === id}
                className={`awards-pill${filter === id ? ' is-active' : ''}`}
                onClick={() => setFilter(id)}
              >
                {label}
              </button>
            ))}
          </div>

          {shouldLoop && (
            <div className="reel-dock awards-dock" role="group" aria-label="Certificates carousel playback and navigation">
              <button
                type="button"
                className="reel-dock__step"
                onClick={() => scrollRibbon(-1)}
                aria-label="Scroll certificates left"
                title="Previous certificate"
              >
                <ArrowLeft size={15} className="reel-dock__arrow reel-dock__arrow--prev" />
              </button>

              <button
                type="button"
                className={`reel-dock__toggle${autoPlay && motionOn ? ' is-playing' : ''}`}
                onClick={() => setAutoPlay((v) => !v)}
                aria-pressed={autoPlay}
                title={autoPlay ? 'Pause auto-scroll' : 'Resume auto-scroll'}
              >
                <span className="reel-eq" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                {autoPlay && motionOn ? <Pause size={12} /> : <Play size={12} />}
                <span>{autoPlay && motionOn ? (isPausedByHover ? 'Hold' : 'Flow') : 'Paused'}</span>
              </button>

              <button
                type="button"
                className="reel-dock__step"
                onClick={() => scrollRibbon(1)}
                aria-label="Scroll certificates right"
                title="Next certificate"
              >
                <ArrowRight size={15} className="reel-dock__arrow reel-dock__arrow--next" />
              </button>

              <div className="reel-dock__progress" aria-hidden="true">
                <div className="reel-dock__progress-fill" ref={progressFillRef} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Staggered vertical poster-card gallery inspired by the uploaded reference */}
      <div
        className={`award-ribbon${shouldLoop ? ' award-ribbon--auto' : ' award-ribbon--centered'}`}
        ref={trackRef}
        onMouseEnter={() => setIsPausedByHover(true)}
        onMouseLeave={() => setIsPausedByHover(false)}
        onTouchStart={() => setIsPausedByHover(true)}
        onTouchEnd={() => setIsPausedByHover(false)}
        onFocusCapture={() => setIsPausedByHover(true)}
        onBlurCapture={() => setIsPausedByHover(false)}
      >
        {renderedCerts.map((cert, i) => {
          const globalIdx = CERTIFICATES.findIndex((c) => c.id === cert.id);
          const isClone = shouldLoop && i >= visibleCerts.length;
          const themeClass = POSTER_THEMES[i % POSTER_THEMES.length];
          const staggerClass =
            i % 4 === 0
              ? 'offset-low'
              : i % 4 === 1
                ? 'offset-high'
                : i % 4 === 2
                  ? 'offset-mid'
                  : 'offset-peak';
          const shortWord =
            cert.id === 'nptel-java'
              ? 'JAVA'
              : cert.id === 'ibm-internship'
                ? 'AICTE'
                : cert.id === 'stack-wars'
                  ? 'WEB'
                  : cert.id === 'sattva-gemini-bharat'
                    ? 'GEMINI'
                    : cert.id === 'ibm-bob'
                      ? 'BOB'
                      : cert.id === 'ibm-llms'
                        ? 'LLM'
                        : POSTER_GLYPHS[i % POSTER_GLYPHS.length];

          return (
            <button
              key={`${cert.id}-${i}`}
              type="button"
              aria-hidden={isClone ? true : undefined}
              tabIndex={isClone ? -1 : 0}
              className={`award-poster card-glare ${themeClass} ${staggerClass}`}
              data-cursor="OPEN"
              onPointerMove={handlePosterTilt}
              onPointerLeave={handlePosterLeave}
              onClick={() => setActiveIdx(globalIdx)}
            >
              <div className="award-poster__head">
                <span className="award-poster__monogram">A.</span>
                <span className="award-poster__num">{String(globalIdx + 1).padStart(2, '0')}</span>
              </div>

              <div className="award-poster__center">
                {cert.featured ? (
                  <>
                    <span className="award-poster__kicker">{cert.highlight || cert.date}</span>
                    <span className="award-poster__big-word">{shortWord}</span>
                    <span className="award-poster__title">{cert.title}</span>
                  </>
                ) : (
                  <>
                    <span className="award-poster__kicker">{cert.date}</span>
                    <span className="award-poster__title award-poster__title--lg">
                      {cert.title}
                    </span>
                    <span className="award-poster__pill-tag">{cert.highlight}</span>
                  </>
                )}
              </div>

              <div className="award-poster__foot">
                <span>{cert.issuer}</span>
                <span className="award-poster__seal" aria-hidden="true">
                  ↗
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Real Certificate Preview Lightbox */}
      {activeCert && activeIdx !== null && (
        <div
          className="cert-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          onClick={() => setActiveIdx(null)}
        >
          <div className="cert-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cert-modal__head">
              <div>
                <span className="kicker kicker--orange">
                  {activeCert.issuer} · {activeCert.date}
                </span>
                <h3 className="cert-modal__title">{activeCert.title}</h3>
                {activeCert.credentialId && (
                  <p className="kicker" style={{ fontSize: '0.66rem', marginTop: '0.2rem' }}>
                    ID: {activeCert.credentialId}
                  </p>
                )}
              </div>
              <button
                type="button"
                className="cs-close-btn"
                aria-label="Close certificate viewer"
                onClick={() => setActiveIdx(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="cert-modal__img">
              <img src={activeCert.image} alt={activeCert.title} />
            </div>

            <div className="cert-modal__foot">
              <span className="kicker">
                {String(activeIdx + 1).padStart(2, '0')} / {String(CERTIFICATES.length).padStart(2, '0')}
              </span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="ed-btn ed-btn--outline"
                  style={{ padding: '0.45rem 0.85rem' }}
                  onClick={() => setActiveIdx((activeIdx - 1 + CERTIFICATES.length) % CERTIFICATES.length)}
                >
                  <ChevronLeft size={15} /> Prev
                </button>
                <button
                  type="button"
                  className="ed-btn ed-btn--ink"
                  style={{ padding: '0.45rem 0.85rem' }}
                  onClick={() => setActiveIdx((activeIdx + 1) % CERTIFICATES.length)}
                >
                  Next <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export function SkillsIndex({ motionOn }: { motionOn: boolean }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !motionOn || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.skill-row', {
        x: -24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: { trigger: '.skills-index', start: 'top 84%', once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [motionOn]);

  return (
    <section id="skills" ref={ref} className="ed-section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-head-print">
          <h2 id="skills-heading">SKILLS &amp; STACK</h2>
          <span className="kicker kicker--orange">(Core stack &amp; actively learning)</span>
        </div>

        <div className="skills-index">
          {SKILL_CATEGORIES.map((cat) => (
            <div key={cat.id} className={`skill-row${cat.isLearning ? ' skill-row--learning' : ''}`}>
              <span className="skill-row__idx">{cat.isLearning ? 'NEXT' : cat.index}</span>
              <h3 className="skill-row__title">{cat.title}</h3>
              <div className="skill-row__pills">
                {cat.skills.map((skill) => (
                  <span key={skill} className="ed-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

type FilterKind = 'all' | TimelineEntry['kind'];

const FILTERS: Array<{ id: FilterKind; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'education', label: 'Education' },
  { id: 'achievement', label: 'Achievements' },
  { id: 'certificate', label: 'Certificates' },
];

export function JourneyIndex({
  motionOn,
  onOpenCertificate,
}: {
  motionOn: boolean;
  onOpenCertificate: (certId: string) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<FilterKind>('all');
  const rows = filter === 'all' ? TIMELINE : TIMELINE.filter((item) => item.kind === filter);

  useEffect(() => {
    const el = ref.current;
    // Refresh ScrollTrigger whenever filtered row height changes to prevent scroll offsets!
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    if (!el || !motionOn || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return () => window.clearTimeout(t);
    }
    const ctx = gsap.context(() => {
      gsap.from('.journey-row', {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, el);
    return () => {
      window.clearTimeout(t);
      ctx.revert();
    };
  }, [filter, motionOn]);

  return (
    <section id="journey" ref={ref} className="ed-section ed-section--alt" aria-labelledby="journey-heading">
      <div className="container">
        <div className="section-head-print">
          <h2 id="journey-heading">JOURNEY</h2>
          <span className="kicker">(Education, hackathons &amp; milestones)</span>
        </div>

        <div className="journey-tabs" role="tablist" aria-label="Filter journey entries">
          {FILTERS.map((f) => {
            const count =
              f.id === 'all' ? TIMELINE.length : TIMELINE.filter((t) => t.kind === f.id).length;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                className={`journey-tab${filter === f.id ? ' is-active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label} <span className="cnt">({String(count).padStart(2, '0')})</span>
              </button>
            );
          })}
        </div>

        <div className="journey-list">
          {rows.map((entry) => (
            <article key={entry.id} className="journey-row">
              <span className="journey-row__period">{entry.period}</span>
              <div>
                <h3 className="journey-row__title">{entry.title}</h3>
                <p className="journey-row__org">{entry.organization}</p>
                <p className="journey-row__detail">{entry.detail}</p>
                {entry.certificateId ? (
                  <button
                    type="button"
                    className="ed-link-arrow"
                    style={{ marginTop: '0.65rem' }}
                    onClick={() => onOpenCertificate(entry.certificateId!)}
                  >
                    <FileCheck2 size={13} />
                    <span>View Certificate</span>
                  </button>
                ) : entry.statusNote ? (
                  <span className="kicker" style={{ display: 'inline-block', marginTop: '0.5rem' }}>
                    [{entry.statusNote}]
                  </span>
                ) : null}
              </div>
              <span className="journey-row__kind">{entry.kind}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessStrip({ motionOn }: { motionOn: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!motionOn || hovered || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % PROCESS_STAGES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [hovered, motionOn]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !motionOn || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.process-col', {
        y: 18,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: '.process-strip', start: 'top 95%', once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [motionOn]);

  return (
    <section id="process" ref={ref} className="ed-section" aria-labelledby="process-heading">
      <div className="container">
        <div className="section-head-print">
          <h2 id="process-heading">PROCESS</h2>
          <span className="kicker">(Five stages from idea to launch)</span>
        </div>

        <div
          className="process-strip"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {PROCESS_STAGES.map((stage, idx) => (
            <button
              key={stage.index}
              type="button"
              className={`process-col${active === idx ? ' is-active' : ''}`}
              onClick={() => setActive(idx)}
              onMouseEnter={() => setActive(idx)}
            >
              <span className="process-col__num">{stage.index}</span>
              <h3 className="process-col__title">{stage.title}</h3>
              <p className="process-col__desc">{stage.summary}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
