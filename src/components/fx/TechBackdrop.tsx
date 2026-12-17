import React, { useEffect, useRef, useState } from 'react';
import './fx.css';

export type TechBackdropVariant = 'grid' | 'tracers' | 'orbits' | 'radar' | 'dots';

interface TechBackdropProps {
  variant: TechBackdropVariant;
  intensity?: 'low' | 'med';
  /** Flip horizontally (tracers) or move to the left edge (orbits, radar) so neighbouring bands differ. */
  mirror?: boolean;
}

/**
 * Decorative background for a `relative overflow-hidden` section. Content goes in a sibling with `relative z-10`.
 * Pure CSS and inline SVG. Animates only transform, opacity and stroke-dashoffset (at most 5 SVG paths).
 * Paused while off screen, static under 768px for the heavy parts, and still for reduced motion.
 */
const TechBackdrop: React.FC<TechBackdropProps> = ({ variant, intensity = 'med', mirror = false }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setActive(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: '80px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const anchor = mirror ? 'left' : 'right';

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`fx-root fx-${variant}`}
      data-intensity={intensity}
      data-active={active ? 'true' : 'false'}
      data-mirror={mirror ? 'true' : 'false'}
    >
      {variant === 'grid' && (
        <>
          <div className="fx-glow fx-glow-blue fx-glow-a" />
          <div className="fx-glow fx-glow-cyan fx-glow-b" />
          <div className="fx-floor-wrap">
            <div className="fx-floor" />
          </div>
          <div className="fx-horizon" />
        </>
      )}

      {variant === 'tracers' && (
        <div className="fx-layer fx-tracers" data-mirror={mirror ? 'true' : 'false'}>
          <div className="fx-glow fx-glow-blue fx-glow-a" />
          <div className="fx-glow fx-glow-cyan fx-glow-b" />
          <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" focusable="false">
            <g>
              <path className="fx-trace-base" d="M0 140 H220 L290 210 H560 L620 150 H1200" />
              <path className="fx-trace-base fx-sm-hide" d="M0 540 H180 L240 480 H470 L530 540 H820 L880 460 H1200" />
              <path className="fx-trace-base" d="M1200 350 H990 L930 410 H700 L640 350 H380 L320 290 H0" />
              <path className="fx-trace-base fx-sm-hide" d="M300 0 V110 L360 170 V420 L420 480 V700" />
              <path className="fx-trace-base fx-sm-hide" d="M900 700 V570 L840 510 V300 L900 240 V0" />
            </g>
            <g>
              <path className="fx-trace-run fx-trace-cyan" pathLength="1000" d="M0 140 H220 L290 210 H560 L620 150 H1200" />
              <path className="fx-trace-run fx-trace-blue fx-run-2 fx-sm-hide" pathLength="1000" d="M0 540 H180 L240 480 H470 L530 540 H820 L880 460 H1200" />
              <path className="fx-trace-run fx-trace-cyan fx-run-3" pathLength="1000" d="M1200 350 H990 L930 410 H700 L640 350 H380 L320 290 H0" />
              <path className="fx-trace-run fx-trace-blue fx-run-4 fx-sm-hide" pathLength="1000" d="M300 0 V110 L360 170 V420 L420 480 V700" />
              <path className="fx-trace-run fx-trace-cyan fx-run-5 fx-sm-hide" pathLength="1000" d="M900 700 V570 L840 510 V300 L900 240 V0" />
            </g>
            <g>
              <circle className="fx-node fx-node-pulse" cx="220" cy="140" r="3.5" />
              <circle className="fx-node-ring" cx="220" cy="140" r="9" />
              <circle className="fx-node fx-node-pulse d2" cx="620" cy="150" r="3.5" />
              <circle className="fx-node fx-node-pulse d3" cx="990" cy="350" r="3.5" />
              <circle className="fx-node-ring" cx="990" cy="350" r="9" />
              <circle className="fx-node fx-node-pulse d2 fx-sm-hide" cx="240" cy="480" r="3.5" />
              <circle className="fx-node fx-node-pulse fx-sm-hide" cx="880" cy="460" r="3.5" />
              <circle className="fx-node-ring fx-sm-hide" cx="880" cy="460" r="9" />
              <circle className="fx-node fx-node-pulse d3 fx-sm-hide" cx="360" cy="170" r="3.5" />
              <circle className="fx-node fx-node-pulse d2 fx-sm-hide" cx="840" cy="510" r="3.5" />
            </g>
          </svg>
        </div>
      )}

      {variant === 'orbits' && (
        <>
          <div className="fx-glow fx-glow-blue fx-glow-a" />
          <div className="fx-orbit-stage" data-anchor={anchor}>
            <svg viewBox="0 0 1000 1000" focusable="false">
              <circle className="fx-ring" cx="500" cy="500" r="130" />
              <circle className="fx-ring fx-ring-dash" cx="500" cy="500" r="230" />
              <circle className="fx-ring" cx="500" cy="500" r="340" />
              <circle className="fx-ring fx-ring-dash" cx="500" cy="500" r="450" />
              <g className="fx-spin">
                <circle className="fx-body" cx="630" cy="500" r="7" />
                <circle className="fx-body-blue" cx="370" cy="500" r="4" />
              </g>
              <g className="fx-spin rev">
                <circle className="fx-body-blue" cx="500" cy="270" r="6" />
              </g>
              <g className="fx-spin slow">
                <circle className="fx-body" cx="840" cy="500" r="8" />
                <circle className="fx-body-blue" cx="160" cy="500" r="5" />
              </g>
              <g className="fx-spin rev slow fx-sm-hide">
                <circle className="fx-body" cx="500" cy="50" r="5" />
              </g>
              <circle cx="500" cy="500" r="9" fill="#00d9f5" opacity="0.8" />
            </svg>
          </div>
        </>
      )}

      {variant === 'radar' && (
        <>
          <div className="fx-glow fx-glow-blue fx-glow-a" />
          <div className="fx-radar-stage" data-anchor={anchor}>
            <svg viewBox="0 0 1000 1000" focusable="false">
              <circle className="fx-ring" cx="500" cy="500" r="120" />
              <circle className="fx-ring" cx="500" cy="500" r="240" />
              <circle className="fx-ring" cx="500" cy="500" r="360" />
              <circle className="fx-ring" cx="500" cy="500" r="480" />
              <path className="fx-ring" d="M500 20 V980 M20 500 H980" strokeDasharray="2 10" />
            </svg>
            <div className="fx-sweep" />
            <div className="fx-ping" />
            <div className="fx-ping p2" />
            <span className="fx-blip" style={{ left: '62%', top: '34%' }} />
            <span className="fx-blip b2" style={{ left: '30%', top: '58%' }} />
            <span className="fx-blip b3" style={{ left: '71%', top: '66%' }} />
          </div>
        </>
      )}

      {variant === 'dots' && (
        <>
          <div className="fx-glow fx-glow-blue fx-glow-a" />
          <div className="fx-glow fx-glow-cyan fx-glow-b" />
          <div className="fx-dotmask">
            <div className="fx-dotfield" />
            <div className="fx-dotfield big" />
          </div>
        </>
      )}
    </div>
  );
};

export default TechBackdrop;
