import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { BEHIND_THE_WORK, PROFILE, RECOGNITION_MARKS } from '../data/portfolio';
import { InteractiveCube } from './InteractiveCube';

gsap.registerPlugin(ScrollTrigger);

export function PressStrip() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.press-mark', {
        y: 10,
        duration: 0.45,
        stagger: 0.04,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: { trigger: el, start: 'top 96%', once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="press-strip" aria-label="Credentials and technologies">
      <div className="container press-strip__inner">
        <span className="kicker">(Built &amp; recognized with)</span>
        <div className="press-strip__marks">
          {RECOGNITION_MARKS.map((mark) => (
            <span key={mark} className="press-mark">
              {mark}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

interface AboutBlockProps {
  motionOn: boolean;
  onNavigate: (id: string) => void;
}

export function AboutBlock({ motionOn, onNavigate }: AboutBlockProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !motionOn || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.about-anim', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 78%', once: true },
      });

      gsap.from('.about-portrait-frame', {
        clipPath: 'inset(14% 0% 0% 0%)',
        opacity: 0,
        duration: 0.9,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.about-portrait-frame', start: 'top 84%', once: true },
      });

      gsap.from('.meta-bar__col', {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.meta-bar', start: 'top 88%', once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [motionOn]);

  return (
    <section id="about" ref={ref} className="ed-section" aria-labelledby="about-heading">
      <div className="container">
        <span className="kicker about-anim">(About)</span>

        <div className="about-layout">
          <div>
            <h2 id="about-heading" className="about-manifesto about-anim">
              I&apos;m <span className="accent">Abhy Antu</span>, an aspiring software developer{' '}
              <span className="muted">(pursuing an IMCA at DiST)</span> passionate about{' '}
              <span className="accent">creative problem-solving</span> and turning ideas into{' '}
              practical applications <span className="muted">that pair clear function with</span>{' '}
              thoughtful design.
            </h2>

            <p
              className="about-anim"
              style={{
                marginTop: '1.35rem',
                maxWidth: '58ch',
                color: 'var(--muted-body)',
                fontSize: '0.96rem',
                lineHeight: 1.65,
              }}
            >
              I enjoy experimenting with different technologies, exploring new ideas, and building solutions step by step. I believe in learning by building, improving through experimentation, and staying honest about what I know and what I&apos;m learning next.
            </p>
          </div>

          <div className="about-portrait-stage">
            <InteractiveCube motionOn={motionOn} />
            <figure className="about-portrait-frame" data-cursor="ABHY">
              <span className="about-portrait-tag">Kerala · IMCA &apos;28</span>
              <img src={PROFILE.profileImage} alt={PROFILE.profileAlt} loading="lazy" />
            </figure>
          </div>
        </div>

        <div className="meta-bar" aria-label="Current status summary">
          <div className="meta-bar__col">
            <span className="meta-bar__label">Currently</span>
            <span className="meta-bar__value">{PROFILE.meta.currently}</span>
            <span className="meta-bar__sub">{PROFILE.meta.currentlySub}</span>
          </div>
          <div className="meta-bar__col">
            <span className="meta-bar__label">Previously</span>
            <span className="meta-bar__value">{PROFILE.meta.previously}</span>
            <span className="meta-bar__sub">{PROFILE.meta.previouslySub}</span>
          </div>
          <div className="meta-bar__col">
            <span className="meta-bar__label">Based in</span>
            <span className="meta-bar__value">{PROFILE.meta.basedIn}</span>
            <span className="meta-bar__sub">{PROFILE.meta.basedInSub}</span>
          </div>
        </div>

        <div className="about-foot about-anim">
          <span className="kicker">2–3 yrs coding · Active hackathon participant · 14 certificates</span>
          <a
            href="#certificates"
            className="ed-link-arrow"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('certificates');
            }}
          >
            <span>Explore certificates</span>
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

interface BehindWorkProps {
  motionOn: boolean;
  onOpenProject: (projectId: string, screenshotIndex?: number) => void;
}

export function BehindWork({ motionOn, onOpenProject }: BehindWorkProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !motionOn || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.behind-head-anim', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power4.out',
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      });

      gsap.from('.behind-card__frame', {
        clipPath: 'inset(100% 0% 0% 0%)',
        duration: 0.85,
        stagger: 0.09,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.behind-grid', start: 'top 84%', once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [motionOn]);

  return (
    <section id="behind" ref={ref} className="ed-section ed-section--alt" aria-labelledby="behind-heading">
      <div className="container">
        <div className="section-head-print">
          <h2 id="behind-heading" className="behind-head-anim">
            BEHIND THE WORK
          </h2>
          <span className="kicker kicker--orange behind-head-anim">(Life &amp; work · real builds)</span>
        </div>

        <div className="behind-grid">
          {BEHIND_THE_WORK.map((item) => (
            <figure
              key={item.id}
              className="behind-card"
              data-cursor="ZOOM"
              onClick={() => onOpenProject(item.projectId, item.screenshotIndex)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onOpenProject(item.projectId, item.screenshotIndex)}
            >
              <div className="behind-card__frame">
                <img src={item.src} alt={item.caption} loading="lazy" />
              </div>
              <figcaption>
                <div className="behind-card__cap">
                  <span>{item.caption}</span>
                  <span className="idx">{item.index}</span>
                </div>
                <div className="behind-card__sub">{item.sublabel}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
