import React, { useId } from 'react';

interface Props {
  /** 0..1 how deep the missed call notches are */
  leak?: number;
  /** 0..1 how much is recovered (lights the trail, fills the notches) */
  fill?: number;
  /** summit height multiplier, about 0.8 to 1.5 */
  peak?: number;
  labels?: boolean;
  className?: string;
}

const CP = ['Calls answered', 'Leads followed up', 'Estimates won', 'Reviews collected', 'Cash collected'];

/**
 * The poster for the 3D summit. Used on phones, low power devices, reduced motion and while the scene loads.
 * It is the same idea as the live scene: a ridge, a trail of checkpoints, amber leaks, a summit. It also reacts to
 * leak, fill and peak so the calculator still drives the mountain when WebGL is off.
 */
const StaticSummit: React.FC<Props> = ({ leak = 0.7, fill = 0.6, peak = 1, labels = true, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const gFill = `ss-fill-${uid}`, gLine = `ss-line-${uid}`, gGlow = `ss-glow-${uid}`;
  const sy = 215 - (peak - 1) * 140; // summit y
  const ridge = `M0 452 L90 372 L160 404 L250 292 L318 330 L372 ${sy + 56} L400 ${sy} L432 ${sy + 60} L498 262 L572 330 L640 276 L720 360 L800 420 L800 480 L0 480 Z`;
  const bez = (t: number): [number, number] => {
    const A: [number, number] = [96, 450], B: [number, number] = [330, 452], C: [number, number] = [250, 250], D: [number, number] = [400, sy + 12];
    const u = 1 - t;
    return [
      u * u * u * A[0] + 3 * u * u * t * B[0] + 3 * u * t * t * C[0] + t * t * t * D[0],
      u * u * u * A[1] + 3 * u * u * t * B[1] + 3 * u * t * t * C[1] + t * t * t * D[1],
    ];
  };
  const trail = Array.from({ length: 41 }, (_, i) => bez(i / 40));
  const trailD = 'M' + trail.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');
  const litD = 'M' + trail.filter((_, i) => i / 40 <= fill).map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');
  const cps = [0.16, 0.34, 0.52, 0.7, 0.86].map((t) => ({ t, p: bez(t) }));
  const pits = [0.25, 0.43, 0.61, 0.78].map((t) => bez(t));
  const beacon = fill > 0.86;

  return (
    <svg
      viewBox="0 100 800 380"
      role="img"
      aria-label="A mountain showing the path from missed calls to the summit of your business: calls answered, leads followed up, estimates won, reviews collected and cash collected."
      className={className}
      preserveAspectRatio="xMidYMax meet"
    >
      <defs>
        <linearGradient id={gFill} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#12306b" />
          <stop offset="1" stopColor="#0B1426" />
        </linearGradient>
        <linearGradient id={gLine} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#0066FF" />
          <stop offset="1" stopColor="#00D9F5" />
        </linearGradient>
        <filter id={gGlow} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <path d={ridge} fill={`url(#${gFill})`} />
      <g stroke="#0066FF" strokeOpacity="0.28" strokeWidth="1" fill="none">
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M0 ${470 - i * 14} L800 ${470 - i * 14}`} strokeOpacity={0.08 + i * 0.01} />
        ))}
        <path d={`M400 ${sy} L250 480 M400 ${sy} L330 480 M400 ${sy} L470 480 M400 ${sy} L560 480 M400 ${sy} L150 480 M400 ${sy} L650 480`} />
      </g>
      <path d={ridge} fill="none" stroke={`url(#${gLine})`} strokeWidth="2.2" filter={`url(#${gGlow})`} strokeLinejoin="round" />
      {pits.map((p, i) => {
        const o = leak * (1 - Math.min(1, Math.max(0, (fill - i * 0.18) / 0.46)));
        return o > 0.04 ? <ellipse key={i} cx={p[0] + 14} cy={p[1] + 4} rx={16} ry={6} fill="#FFA31A" opacity={0.85 * o} filter={`url(#${gGlow})`} /> : null;
      })}
      <path d={trailD} fill="none" stroke="#9fb4d6" strokeOpacity="0.45" strokeWidth="2.5" strokeDasharray="2 6" strokeLinecap="round" />
      {fill > 0.02 && <path d={litD} fill="none" stroke="#33F0FF" strokeWidth="3.5" strokeLinecap="round" filter={`url(#${gGlow})`} />}
      {cps.map((c, i) => {
        const on = fill >= c.t;
        const left = i >= 3;
        return (
          <g key={c.t}>
            <circle cx={c.p[0]} cy={c.p[1]} r={on ? 6.5 : 4.5} fill={on ? '#CCFBFF' : '#7f95bd'} filter={on ? `url(#${gGlow})` : undefined} />
            {labels && (
              <text
                x={c.p[0] + (left ? -14 : 14)}
                y={c.p[1] + 4}
                textAnchor={left ? 'end' : 'start'}
                fontSize="13"
                fontWeight="700"
                letterSpacing="0.06em"
                fill={on ? '#33F0FF' : '#9fb4d6'}
                style={{ textTransform: 'uppercase', fontFamily: 'Montserrat, Inter, sans-serif' }}
              >
                {CP[i]}
              </text>
            )}
          </g>
        );
      })}
      <circle cx={400} cy={sy} r={beacon ? 9 : 6} fill={beacon ? '#E6FEFF' : '#9fb4d6'} filter={`url(#${gGlow})`} />
      {beacon && <path d={`M400 ${sy} L400 ${sy - 70}`} stroke="#33F0FF" strokeWidth="3" strokeLinecap="round" opacity="0.85" filter={`url(#${gGlow})`} />}
      {labels && (
        <text x={414} y={sy - 8} fontSize="13" fontWeight="800" letterSpacing="0.08em" fill={beacon ? '#33F0FF' : '#9fb4d6'} style={{ textTransform: 'uppercase', fontFamily: 'Montserrat, Inter, sans-serif' }}>
          Summit
        </text>
      )}
    </svg>
  );
};

export default StaticSummit;
