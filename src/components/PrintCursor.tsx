import { useEffect, useRef, useState } from 'react';

export function PrintCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [tag, setTag] = useState('');
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine) and (hover: hover)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      const ok = fine.matches && !reduced.matches;
      setEnabled(ok);
      document.documentElement.classList.toggle('has-print-cursor', ok);
    };
    sync();
    fine.addEventListener('change', sync);
    reduced.addEventListener('change', sync);
    return () => {
      fine.removeEventListener('change', sync);
      reduced.removeEventListener('change', sync);
      document.documentElement.classList.remove('has-print-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;

    const inspect = (target: EventTarget | null) => {
      const el = target as HTMLElement | null;
      const tagged = el?.closest<HTMLElement>('[data-cursor]');
      if (tagged) {
        setTag(tagged.dataset.cursor || '');
        setActive(true);
        return;
      }
      setTag('');
      setActive(Boolean(el?.closest('a, button, input, textarea, [role="button"]')));
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      setHidden(false);
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      inspect(e.target);
    };

    const onScroll = () => {
      if (mx >= 0 && my >= 0) inspect(document.elementFromPoint(mx, my));
    };

    const onLeave = () => setHidden(true);
    const onPointerDown = () => {
      setTag('');
      setActive(false);
    };

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        className={`print-cursor-dot${hidden ? ' is-hidden' : ''}`}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className={`print-cursor-ring${hidden ? ' is-hidden' : ''}${active ? ' is-active' : ''}${tag ? ' has-tag' : ''}`}
        aria-hidden="true"
      >
        {tag}
      </div>
    </>
  );
}
