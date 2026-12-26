import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, Github, Pause, Play, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface WorkShowcaseProps {
  motionOn: boolean;
  selectedProject: { project: ProjectItem; screenshotIndex: number } | null;
  onSelectProject: (project: ProjectItem, screenshotIndex?: number) => void;
  onCloseProject: () => void;
  onModalChange: (open: boolean) => void;
}

interface ReelCardEntry {
  key: string;
  project: ProjectItem;
  screenshotIndex: number;
  isSpread?: boolean;
  spreadTitle?: string;
  spreadDesc?: string;
  spreadTags?: string[];
  spreadCta?: string;
  badgeText?: string;
}

export function WorkShowcase({
  motionOn,
  selectedProject,
  onSelectProject,
  onCloseProject,
  onModalChange,
}: WorkShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const arcTextRef = useRef<SVGTextPathElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const [activeShot, setActiveShot] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);

  // Build base reel entries using project IDs so reordering PROJECTS never breaks spreads
  const ffProj = PROJECTS.find((p) => p.id === 'focusflow');
  const labProj = PROJECTS.find((p) => p.id === 'labsphere');
  const pcProj = PROJECTS.find((p) => p.id === 'pc-health-analyzer');
  const gt3Proj = PROJECTS.find((p) => p.id === 'porsche-911-gt3-showcase');

  const baseEntries: ReelCardEntry[] = [
    ...PROJECTS.map((project) => ({
      key: project.id,
      project,
      screenshotIndex: 0,
    })),
    ...(ffProj?.screenshots?.[1]
      ? [
          {
            key: 'focusflow-spread',
            project: ffProj,
            screenshotIndex: 1,
            isSpread: true,
            spreadTitle: 'Pomodoro & XP System',
            spreadDesc:
              'Gamified focus sessions with streak tracking, rank progression, and mastery badges inside FocusFlow.',
            spreadTags: ['Pomodoro', 'Gamification'],
            spreadCta: 'Inspect Focus Engine',
            badgeText: 'Focus Engine',
          },
        ]
      : []),
    ...(labProj?.screenshots?.[5]
      ? [
          {
            key: 'labsphere-bio-spread',
            project: labProj,
            screenshotIndex: 5,
            isSpread: true,
            spreadTitle: 'Microscope 10× Eyepiece',
            spreadDesc:
              'Stained chick epithelial cell slide mounted onto a 3D compound microscope with fine-focus eyepiece view.',
            spreadTags: ['Three.js', 'Biology 3D'],
            spreadCta: 'Inspect Biology Lab',
            badgeText: '3D Eyepiece',
          },
        ]
      : []),
    ...(gt3Proj?.screenshots?.[5]
      ? [
          {
            key: 'gt3-telemetry-spread',
            project: gt3Proj,
            screenshotIndex: 5,
            isSpread: true,
            spreadTitle: 'Track Precision UI',
            spreadDesc:
              'Dark-themed Nürburgring lap analysis view with interactive SVG telemetry graph and split deltas.',
            spreadTags: ['Three.js', 'SVG Chart'],
            spreadCta: 'Inspect Software View',
            badgeText: 'Telemetry UI',
          },
        ]
      : []),
    ...(pcProj?.screenshots?.[1]
      ? [
          {
            key: 'pchealth-spread',
            project: pcProj,
            screenshotIndex: 1,
            isSpread: true,
            spreadTitle: 'SQLite Telemetry Log',
            spreadDesc:
              'Historical CPU, RAM, GPU, and Disk I/O snapshots charted directly from local SQLite storage.',
            spreadTags: ['SQLite', 'Telemetry'],
            spreadCta: 'Inspect History',
            badgeText: 'History View',
          },
        ]
      : []),
  ];

  // Duplicate entries once for seamless infinite loop scrolling
  const loopEntries = [...baseEntries, ...baseEntries];

  useEffect(() => {
    if (selectedProject) {
      setActiveShot(selectedProject.screenshotIndex);
    }
    onModalChange(Boolean(selectedProject));
  }, [selectedProject, onModalChange]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseProject();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject, onCloseProject]);

  // Smooth infinite automatic horizontal scrolling
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 32; // calm, cinematic gallery glide

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const shouldRun = motionOn && autoPlay && !isPausedByHover && !selectedProject;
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
  }, [motionOn, autoPlay, isPausedByHover, selectedProject]);

  // Scroll-linked curved arc text glide
  useEffect(() => {
    const el = sectionRef.current;
    const arcText = arcTextRef.current;
    if (!el || !motionOn || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      if (arcText) {
        gsap.fromTo(
          arcText,
          { attr: { startOffset: '43%' } },
          {
            attr: { startOffset: '57%' },
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from('.work-reel-track', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 78%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [motionOn]);

  const scrollTrack = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const halfWidth = track.scrollWidth / 2;
    if (halfWidth > 0) {
      if (dir === -1 && track.scrollLeft <= 12) {
        track.scrollLeft = halfWidth;
      } else if (dir === 1 && track.scrollLeft >= halfWidth - 12) {
        track.scrollLeft = Math.max(0, track.scrollLeft - halfWidth);
      }
    }
    track.scrollBy({ left: dir * 395, behavior: 'smooth' });
  };

  const handleCardMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!motionOn || e.pointerType !== 'mouse' || window.innerWidth < 900) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty('--gx', `${((px + 0.5) * 100).toFixed(0)}%`);
    card.style.setProperty('--gy', `${((py + 0.5) * 100).toFixed(0)}%`);
    card.style.transform = `perspective(950px) rotateY(${(px * 9).toFixed(1)}deg) rotateX(${(py * -6).toFixed(1)}deg) translateY(-10px)`;
  };

  const handleCardLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = '';
  };

  const isFlowing = motionOn && autoPlay && !isPausedByHover && !selectedProject;
  const activeProject = selectedProject?.project;
  const activeShots = activeProject?.screenshots ?? [];

  return (
    <>
      <section id="work" ref={sectionRef} className="curved-showcase" aria-labelledby="work-heading">
        <svg
          className="curved-header-svg"
          viewBox="0 0 1600 185"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <path id="workArcPath" d="M 40,152 Q 800,12 1560,152" fill="none" />
          </defs>
          <text>
            <textPath ref={arcTextRef} href="#workArcPath" startOffset="50%" textAnchor="middle">
              SELECTED WORK  ·  ABHY ANTU  ·  CASE STUDIES
            </textPath>
          </text>
        </svg>

        <div className="container">
          <div className="reel-toolbar">
            <div>
              <h2 id="work-heading" className="reel-heading">
                Work Reel{' '}
                <span className="reel-count">({String(baseEntries.length).padStart(2, '0')})</span>
              </h2>
              <p className={`kicker reel-sub reel-status-line${isFlowing ? ' is-live' : ''}`}>
                <span className="reel-status-dot" aria-hidden="true" />
                <span>
                  {isFlowing
                    ? 'Hold or pause · Tap any card for details or Live Site ↗'
                    : isPausedByHover
                      ? 'Held steady — Tap Case Study or Live Site ↗'
                      : 'Reel paused — Browse manually or resume glide'}
                </span>
              </p>
            </div>

            <div className="reel-dock" role="group" aria-label="Work reel playback and navigation">
              <button
                type="button"
                className="reel-dock__step"
                onClick={() => scrollTrack(-1)}
                aria-label="Scroll showcase left"
                title="Previous project"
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
                onClick={() => scrollTrack(1)}
                aria-label="Scroll showcase right"
                title="Next project"
              >
                <ArrowRight size={15} className="reel-dock__arrow reel-dock__arrow--next" />
              </button>

              <div className="reel-dock__progress" aria-hidden="true">
                <div className="reel-dock__progress-fill" ref={progressFillRef} />
              </div>
            </div>
          </div>
        </div>

        <div
          className={`work-reel-track work-reel-track--auto${isPausedByHover ? ' is-held' : ''}`}
          ref={trackRef}
          onMouseEnter={() => setIsPausedByHover(true)}
          onMouseLeave={() => setIsPausedByHover(false)}
          onTouchStart={() => setIsPausedByHover(true)}
          onTouchEnd={() => setIsPausedByHover(false)}
          onFocusCapture={() => setIsPausedByHover(true)}
          onBlurCapture={() => setIsPausedByHover(false)}
        >
          {loopEntries.map((entry, idx) => {
            const { project, screenshotIndex, isSpread } = entry;
            const cover = project.screenshots?.[screenshotIndex]?.src;
            const isProgress = project.status === 'In Progress';
            const isClone = idx >= baseEntries.length;
            return (
              <article
                key={`${entry.key}-${idx}`}
                className="case-card card-glare"
                data-cursor="OPEN"
                role="button"
                aria-hidden={isClone ? true : undefined}
                tabIndex={isClone ? -1 : 0}
                onPointerMove={handleCardMove}
                onPointerLeave={handleCardLeave}
                onClick={() => onSelectProject(project, screenshotIndex)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project, screenshotIndex);
                  }
                }}
              >
                <div
                  className={`case-card__media${
                    cover
                      ? ''
                      : isProgress
                        ? ' case-card__media--blueprint'
                        : ' case-card__media--editorial'
                  }`}
                >
                  <span
                    className={`case-card__badge${
                      !isSpread && project.status === 'Completed' ? ' case-card__badge--live' : ''
                    }`}
                  >
                    {entry.badgeText || project.status}
                  </span>
                  <span className="case-card__inspect-chip" aria-hidden="true">
                    Inspect ↗
                  </span>
                  {cover ? (
                    <img src={cover} alt={`${project.title} preview`} loading="lazy" />
                  ) : isProgress ? (
                    <div className="poster-cover poster-cover--blueprint">
                      <span className="poster-cover__eyebrow">Desktop Utility · In Progress</span>
                      <span className="poster-cover__big">
                        PC
                        <br />
                        HEALTH
                      </span>
                      <span className="poster-cover__meta">C# · .NET 4.8 · PowerShell</span>
                    </div>
                  ) : (
                    <div className="poster-cover poster-cover--fallback">
                      <span className="poster-cover__eyebrow">{project.category}</span>
                      <span className="poster-cover__big">{project.title}</span>
                      <span className="poster-cover__meta">{project.status}</span>
                    </div>
                  )}
                </div>

                <div className="case-card__body">
                  <div className="case-card__top">
                    <span>
                      {isSpread
                        ? `Spread ${project.index}.B · UI Detail`
                        : `Case ${project.index} · ${project.category}`}
                    </span>
                    <span>{isSpread ? project.title : project.year}</span>
                  </div>

                  <h3 className="case-card__title">{entry.spreadTitle || project.title}</h3>
                  <p className="case-card__desc">{entry.spreadDesc || project.description}</p>

                  {(entry.spreadTags || project.technologies).length > 0 && (
                    <div className="case-card__tags">
                      {(entry.spreadTags || project.technologies).map((tech) => (
                        <span key={tech} className="case-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="case-card__actions">
                    <span className="case-card__cta">
                      <span>{entry.spreadCta || 'Open case study'}</span>
                      <ArrowUpRight size={14} className="cta-arrow" />
                    </span>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="case-card__live-btn"
                        tabIndex={isClone ? -1 : 0}
                        onClick={(e) => e.stopPropagation()}
                        title={`Visit ${project.title} live on GitHub Pages`}
                      >
                        <span className="live-dot" aria-hidden="true" />
                        <span>Live Site</span>
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {activeProject && (
        <div
          className="cs-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.title} case study`}
          onClick={onCloseProject}
        >
          <div className="cs-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cs-drawer__head">
              <div>
                <span className="kicker kicker--orange">
                  Case {activeProject.index} · {activeProject.status}
                </span>
                <h3 className="cs-drawer__title">{activeProject.title}</h3>
                <p className="kicker" style={{ marginTop: '0.25rem' }}>
                  {activeProject.subtitle}
                </p>
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cs-live-banner"
                  >
                    <span className="live-dot" aria-hidden="true" />
                    <span>Open Live Site on GitHub Pages</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>

              <button
                type="button"
                className="cs-close-btn"
                onClick={onCloseProject}
                aria-label="Close case study drawer"
              >
                <X size={20} />
              </button>
            </div>

            {activeShots.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div className="cs-drawer__stage">
                  <img
                    src={activeShots[activeShot]?.src}
                    alt={`${activeProject.title} — ${activeShots[activeShot]?.label}`}
                  />
                  <div className="cs-drawer__caption">
                    <span>
                      {activeShots[activeShot]?.label} — {activeShots[activeShot]?.caption}
                    </span>
                    <span style={{ whiteSpace: 'nowrap' }}>
                      {String(activeShot + 1).padStart(2, '0')} / {String(activeShots.length).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                <div className="cs-thumbs" role="tablist" aria-label="Project screenshots">
                  {activeShots.map((shot, i) => (
                    <button
                      key={shot.label}
                      type="button"
                      role="tab"
                      aria-selected={activeShot === i}
                      className={`cs-thumb${activeShot === i ? ' is-active' : ''}`}
                      onClick={() => setActiveShot(i)}
                    >
                      <img src={shot.src} alt="" />
                      <span>{shot.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div
                style={{
                  border: '1px dashed var(--hairline-strong)',
                  padding: '2.5rem 1.5rem',
                  textAlign: 'center',
                  background: 'var(--paper-alt)',
                }}
              >
                <span className="kicker">{activeProject.previewNote}</span>
              </div>
            )}

            <p style={{ fontSize: '0.98rem', lineHeight: 1.65, color: 'var(--ink)' }}>
              {activeProject.description}
            </p>

            {activeProject.features && activeProject.features.length > 0 && (
              <div>
                <span className="kicker">(Key features)</span>
                <ul className="cs-features" style={{ marginTop: '0.65rem' }}>
                  {activeProject.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </div>
            )}

            {activeProject.technologies.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {activeProject.technologies.map((tech) => (
                  <span key={tech} className="ed-pill">
                    {tech}
                  </span>
                ))}
              </div>
            )}

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.75rem',
                paddingTop: '1rem',
                borderTop: '1px solid var(--ink)',
                marginTop: 'auto',
              }}
            >
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ed-btn ed-btn--ink"
                >
                  <span>Visit Live Site</span>
                  <ArrowUpRight size={15} />
                </a>
              )}

              {activeProject.repoUrl ? (
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ed-btn ed-btn--outline"
                >
                  <Github size={15} />
                  <span>GitHub Repo</span>
                </a>
              ) : (
                <span className="ed-btn ed-btn--outline ed-btn--disabled" aria-disabled="true">
                  <Clock size={14} />
                  <span>{activeProject.repoNote || 'Link pending'}</span>
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
