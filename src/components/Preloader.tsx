import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface PreloaderProps {
  onComplete: () => void;
}

const STEPS = [
  'CODE & DESIGN',
  'PROJECTS',
  'CERTIFICATES',
  'MOTION',
  'OPEN',
];

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const finishedRef = useRef(false);
  const dialRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  const triggerExit = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setProgress(100);
    setStepIdx(STEPS.length - 1);
    window.setTimeout(() => {
      setExiting(true);
      window.setTimeout(onComplete, 820);
    }, 150);
  };

  // Interactive 3D tilt on the central AA seal + subtle spotlight across the ink curtain
  useEffect(() => {
    let rx = 0;
    let ry = 0;
    let tx = 0;
    let ty = 0;
    let sx = 50;
    let sy = 50;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      tx = ny * -18;
      ty = nx * 22;
      sx = (e.clientX / Math.max(window.innerWidth, 1)) * 100;
      sy = (e.clientY / Math.max(window.innerHeight, 1)) * 100;
    };

    const tick = () => {
      rx += (tx - rx) * 0.1;
      ry += (ty - ry) * 0.1;
      if (dialRef.current) {
        dialRef.current.style.transform = `perspective(700px) rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
      }
      if (spotRef.current) {
        spotRef.current.style.background = `radial-gradient(circle 340px at ${sx.toFixed(1)}% ${sy.toFixed(1)}%, rgba(255, 77, 0, 0.18), transparent 72%)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  // Keyboard skip
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        triggerExit();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Smooth progress counter (~1.5s) with hard fallback
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 1500;
    let raf = 0;

    const tick = (now: number) => {
      if (finishedRef.current) return;
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.min(100, Math.round(eased * 100)));
      setStepIdx(Math.min(STEPS.length - 1, Math.floor(t * STEPS.length)));

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        triggerExit();
      }
    };

    raf = requestAnimationFrame(tick);
    const safety = window.setTimeout(triggerExit, 3000);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(safety);
    };
  }, [onComplete]);

  // SVG circular gauge math
  const r = 104;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - progress / 100);

  return (
    <div
      className={`ink-loader${exiting ? ' is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      onClick={triggerExit}
    >
      {/* 4 alternating press-shutter vertical blinds for dramatic reveal */}
      <div className="ink-loader__shutters" aria-hidden="true">
        <span className="shutter shutter--1" />
        <span className="shutter shutter--2" />
        <span className="shutter shutter--3" />
        <span className="shutter shutter--4" />
      </div>

      <div ref={spotRef} className="ink-loader__spot" aria-hidden="true" />

      <div className="ink-loader__content">
        <div className="ink-loader__top">
          <span>(Issue 01 / Portfolio)</span>
          <span className="ink-loader__phase">{STEPS[stepIdx]}</span>
          <button
            type="button"
            className="ink-loader__skip"
            onClick={(e) => {
              e.stopPropagation();
              triggerExit();
            }}
          >
            Skip →
          </button>
        </div>

        {/* Interactive 3D circular AA press seal + radial progress gauge */}
        <div className="ink-loader__stage">
          <div ref={dialRef} className="ink-loader__dial">
            <svg className="ink-loader__svg" viewBox="0 0 240 240" aria-hidden="true">
              <circle
                cx="120"
                cy="120"
                r={r}
                fill="none"
                stroke="rgba(243, 242, 238, 0.14)"
                strokeWidth="1.5"
              />
              <circle
                cx="120"
                cy="120"
                r={r - 12}
                fill="none"
                stroke="rgba(255, 77, 0, 0.25)"
                strokeWidth="1"
                strokeDasharray="3 7"
              />
              <circle
                cx="120"
                cy="120"
                r={r}
                fill="none"
                stroke="#FF4D00"
                strokeWidth="3"
                strokeDasharray={circ}
                strokeDashoffset={dashOffset}
                strokeLinecap="square"
                transform="rotate(-90 120 120)"
              />
            </svg>
            <div className="ink-loader__monogram">
              <span>{PROFILE.initials}</span>
              <span className="ink-loader__dot" />
            </div>
          </div>
          <p className="ink-loader__counter">{String(progress).padStart(2, '0')}</p>
        </div>

        <div className="ink-loader__foot">
          <div className="ink-loader__ticks">
            {STEPS.map((label, idx) => (
              <span
                key={label}
                className={`ink-loader__tick${idx <= stepIdx ? ' is-lit' : ''}`}
              >
                {String(idx + 1).padStart(2, '0')}
              </span>
            ))}
          </div>
          <span className="ink-loader__hint">Move cursor to tilt · Click or Space to enter</span>
        </div>
      </div>
    </div>
  );
}
