import { useEffect, useRef, useState } from 'react';

interface InteractiveCubeProps {
  motionOn: boolean;
}

const FACES = [
  { key: 'front',  label: 'AA',   nx: 0,  ny: 0,  nz: 1,  cls: 'cube-face cube-front' },
  { key: 'back',   label: 'DEV',  nx: 0,  ny: 0,  nz: -1, cls: 'cube-face cube-back' },
  { key: 'right',  label: 'WEB',  nx: 1,  ny: 0,  nz: 0,  cls: 'cube-face cube-right' },
  { key: 'left',   label: "'28",  nx: -1, ny: 0,  nz: 0,  cls: 'cube-face cube-left' },
  { key: 'top',    label: 'CODE', nx: 0,  ny: -1, nz: 0,  cls: 'cube-face cube-top' },
  { key: 'bottom', label: 'KL',   nx: 0,  ny: 1,  nz: 0,  cls: 'cube-face cube-bottom' },
] as const;

const DEG = Math.PI / 180;

// Rotate normal vector by X -> Y -> Z Euler angles to compute real-time 3D shading & depth
function rotateNormal(
  nx: number,
  ny: number,
  nz: number,
  rxDeg: number,
  ryDeg: number,
  rzDeg: number
) {
  const cx = Math.cos(rxDeg * DEG);
  const sx = Math.sin(rxDeg * DEG);
  const cy = Math.cos(ryDeg * DEG);
  const sy = Math.sin(ryDeg * DEG);
  const cz = Math.cos(rzDeg * DEG);
  const sz = Math.sin(rzDeg * DEG);

  // Rotate around X
  const y1 = ny * cx - nz * sx;
  const z1 = ny * sx + nz * cx;
  const x1 = nx;

  // Rotate around Y
  const x2 = x1 * cy + z1 * sy;
  const z2 = -x1 * sy + z1 * cy;
  const y2 = y1;

  // Rotate around Z
  const x3 = x2 * cz - y2 * sz;
  const y3 = x2 * sz + y2 * cz;

  return { x: x3, y: y3, z: z2 };
}

export function InteractiveCube({ motionOn }: InteractiveCubeProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const cubeRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const faceRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [dragging, setDragging] = useState(false);

  const stateRef = useRef({
    rx: -24,
    ry: 32,
    rz: 8,
    vx: 0,
    vy: 0,
    vz: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    hoverOffsetX: 0,
    hoverOffsetY: 0,
    elapsed: 0,
  });

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let lastTime = performance.now();

    const applyVisuals = () => {
      const s = stateRef.current;
      const bobY = Math.sin(s.elapsed * 1.45) * 4.5;
      const bobX = Math.cos(s.elapsed * 0.85) * 1.5;

      if (floatRef.current) {
        floatRef.current.style.transform = `translate3d(${bobX.toFixed(2)}px, ${bobY.toFixed(2)}px, 0)`;
      }

      const finalRx = s.rx + s.hoverOffsetY;
      const finalRy = s.ry + s.hoverOffsetX;
      const finalRz = s.rz;

      if (cubeRef.current) {
        cubeRef.current.style.transform = `rotateX(${finalRx.toFixed(2)}deg) rotateY(${finalRy.toFixed(2)}deg) rotateZ(${finalRz.toFixed(2)}deg)`;
      }

      // Grounded shadow responds physically to vertical float height
      if (shadowRef.current) {
        const lift = (bobY + 4.5) / 9; // 0 (highest) -> 1 (lowest)
        const shadowScale = 0.78 + lift * 0.24;
        const shadowOpacity = 0.16 + lift * 0.18;
        shadowRef.current.style.transform = `translateX(${(bobX * 0.4).toFixed(2)}px) scale(${shadowScale.toFixed(3)})`;
        shadowRef.current.style.opacity = shadowOpacity.toFixed(2);
      }

      // Real-time directional light shading on each solid matte face
      const lx = -0.35;
      const ly = -0.58;
      const lz = 0.73;

      FACES.forEach((f, idx) => {
        const el = faceRefs.current[idx];
        if (!el) return;
        const n = rotateNormal(f.nx, f.ny, f.nz, finalRx, finalRy, finalRz);
        const dot = Math.max(-1, Math.min(1, n.x * lx + n.y * ly + n.z * lz));
        const lit = Math.max(0, dot); // 0..1 facing light

        el.style.setProperty('--face-lit', lit.toFixed(3));
        el.style.filter = `brightness(${(0.84 + lit * 0.24).toFixed(3)})`;
      });
    };

    // Paint initial static pose immediately
    applyVisuals();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const s = stateRef.current;

      if (!reduced && (motionOn || s.dragging || Math.abs(s.vx) > 0.2 || Math.abs(s.vy) > 0.2)) {
        if (!s.dragging) {
          s.elapsed += dt;
          // Apply momentum damping from user drags
          s.vx *= Math.pow(0.28, dt);
          s.vy *= Math.pow(0.28, dt);
          s.vz *= Math.pow(0.28, dt);

          // Blend back into smooth multi-axis diagonal tumble (X, Y, AND Z!)
          const idleVx = motionOn ? 18 : 0;
          const idleVy = motionOn ? 27 : 0;
          const idleVz = motionOn ? 7 : 0;

          s.rx += (idleVx + s.vx) * dt;
          s.ry += (idleVy + s.vy) * dt;
          s.rz += (idleVz + s.vz) * dt;
        }
        applyVisuals();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [motionOn]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    s.dragging = true;
    s.lastX = e.clientX;
    s.lastY = e.clientY;
    s.vx = 0;
    s.vy = 0;
    s.vz = 0;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (s.dragging) {
      const dx = e.clientX - s.lastX;
      const dy = e.clientY - s.lastY;
      s.lastX = e.clientX;
      s.lastY = e.clientY;

      s.ry += dx * 0.85;
      s.rx -= dy * 0.85;
      s.rz += (dx - dy) * 0.12;
      s.vy = dx * 32;
      s.vx = -dy * 32;
      s.vz = (dx - dy) * 5;
      return;
    }

    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    s.hoverOffsetX = px * 16;
    s.hoverOffsetY = -py * 16;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    stateRef.current.dragging = false;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handlePointerLeave = () => {
    stateRef.current.hoverOffsetX = 0;
    stateRef.current.hoverOffsetY = 0;
  };

  return (
    <div
      ref={wrapRef}
      className={`about-cube-wrap${dragging ? ' is-dragging' : ''}`}
      data-cursor="DRAG"
      role="img"
      aria-label="Interactive 3D tumbling cube — drag to spin in any direction"
      title="Drag to spin in 3D"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerLeave}
    >
      <div ref={floatRef} className="about-cube-float">
        <div ref={cubeRef} className="about-cube">
          {FACES.map((face, idx) => (
            <span
              key={face.key}
              ref={(el) => {
                faceRefs.current[idx] = el;
              }}
              className={face.cls}
            >
              <span className="cube-label">{face.label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Physical grounding shadow responding to cube vertical float */}
      <div ref={shadowRef} className="about-cube-shadow" aria-hidden="true" />
    </div>
  );
}
