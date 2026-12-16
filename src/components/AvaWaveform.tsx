import React, { useEffect, useRef } from 'react';

interface Wave {
  frequency: number;
  amplitude: number;
  speed: number;
  phase: number;
  color: string;
  lineWidth: number;
  glow: boolean;
}

// Palette: Cyan #00D9F5, Blue #0066FF, Indigo #1539E8, Platinum.
const WAVES: Wave[] = [
  { frequency: 0.0025, amplitude: 70, speed: 0.5,  phase: 0,   color: 'rgba(0,102,255,0.20)',   lineWidth: 1.5, glow: false },
  { frequency: 0.0038, amplitude: 54, speed: 0.68, phase: 1.2, color: 'rgba(0,217,245,0.20)',   lineWidth: 1.5, glow: false },
  { frequency: 0.0052, amplitude: 40, speed: 0.86, phase: 2.5, color: 'rgba(0,217,245,0.60)',   lineWidth: 2,   glow: true  },
  { frequency: 0.0068, amplitude: 28, speed: 1.1,  phase: 0.8, color: 'rgba(21,57,232,0.50)',   lineWidth: 1.5, glow: false },
  { frequency: 0.0085, amplitude: 18, speed: 1.3,  phase: 3.8, color: 'rgba(245,247,250,0.14)', lineWidth: 1,   glow: false },
];

interface AvaWaveformProps {
  /** Vertical position of the centre line as a fraction of the height. */
  centerY?: number;
  className?: string;
}

/**
 * Voice waveform drawn on one canvas. No dependencies.
 * - Runs only while on screen and while the tab is visible.
 * - Respects prefers-reduced-motion (draws one still frame).
 * - Pointer follows the whole window, so overlaying copy never blocks it.
 * - A pulse every few seconds stands in for "a call just got answered".
 */
export function AvaWaveform({ centerY = 0.5, className }: AvaWaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    let w = 0;
    let h = 0;
    let raf = 0;
    let t = 0;
    let visible = false;
    let mouseX = -1;
    let smoothX = -1;
    let spike = 0;
    let nextSpike = performance.now() + 3500;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const cy = h * centerY;
      const breathe = 0.85 + 0.15 * Math.sin(t * 0.45);
      const pulse = 1 + spike * 1.6;
      for (const wave of WAVES) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 3) {
          const prox = smoothX >= 0 ? Math.max(0, 1 - Math.abs(x - smoothX) / (w * 0.45)) : 0;
          const amp = wave.amplitude * breathe * pulse * (1 + prox * 0.6);
          const y = cy + Math.sin(x * wave.frequency + t * wave.speed + wave.phase) * amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.shadowBlur = wave.glow ? 14 : 0;
        ctx.shadowColor = '#00D9F5';
        ctx.strokeStyle = wave.color;
        ctx.lineWidth = wave.lineWidth;
        ctx.stroke();
      }
      ctx.shadowBlur = 0;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = wrap.clientWidth;
      h = wrap.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const tick = (now: number) => {
      t += 0.016;
      if (mouseX >= 0) {
        if (smoothX < 0) smoothX = mouseX;
        smoothX += (mouseX - smoothX) * 0.06;
      }
      if (now > nextSpike) {
        spike = 1;
        nextSpike = now + 6000 + Math.random() * 3000;
      }
      if (spike > 0) spike = Math.max(0, spike - 0.02);
      draw();
      if (visible) raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!visible || reduced || document.hidden) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      mouseX = e.clientX >= r.left && e.clientX <= r.right ? e.clientX - r.left : -1;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else cancelAnimationFrame(raf);
      },
      { rootMargin: '100px' },
    );
    io.observe(wrap);

    const onVisibility = () => (document.hidden ? cancelAnimationFrame(raf) : start());
    document.addEventListener('visibilitychange', onVisibility);
    if (!reduced && finePointer) window.addEventListener('pointermove', onMove, { passive: true });

    resize();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onMove);
    };
  }, [centerY]);

  return (
    <div ref={wrapRef} aria-hidden="true" className={className} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <canvas ref={canvasRef} style={{ display: 'block' }} />
    </div>
  );
}

export default AvaWaveform;
