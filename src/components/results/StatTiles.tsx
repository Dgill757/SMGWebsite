import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CloudLightning, ThermometerSun, CalendarCheck, Users } from 'lucide-react';
import { CASE_STUDIES, COUNTER_STATS, type CaseStudy, type CounterStat } from '@/data/proof';

/* ------------------------------------------------------------------ helpers */

function useSeen<T extends Element>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Counts up once when it scrolls into view. The final number is the default, so no JS and reduced motion still read correctly. */
export const CountUp: React.FC<{ end: number; prefix?: string; suffix?: string; decimals?: number; className?: string; seen: boolean }> = ({
  end, prefix = '', suffix = '', decimals = 0, className = '', seen,
}) => {
  const [val, setVal] = useState(end);
  useEffect(() => {
    if (!seen || reduced()) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1500;
    setVal(0);
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      setVal(end * (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, end]);
  const shown = decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString('en-US');
  return <span className={`tabular-nums ${className}`}>{prefix}{shown}{suffix}</span>;
};

const Ring: React.FC<{ pct: number; seen: boolean; dark?: boolean; size?: number }> = ({ pct, seen, dark = true, size = 120 }) => {
  const r = 46;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 120 120" className="shrink-0 -rotate-90" style={{ width: size, height: size }} aria-hidden="true">
      <circle cx="60" cy="60" r={r} fill="none" stroke={dark ? 'rgba(255,255,255,0.1)' : '#E6ECF5'} strokeWidth="10" />
      <circle
        cx="60" cy="60" r={r} fill="none" stroke="url(#ring-g)" strokeWidth="10" strokeLinecap="round"
        strokeDasharray={c}
        style={{ strokeDashoffset: seen ? c * (1 - pct / 100) : c, transition: reduced() ? 'none' : 'stroke-dashoffset 1.4s cubic-bezier(0.32,0.72,0,1) 0.2s' }}
      />
      <defs>
        <linearGradient id="ring-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0066FF" />
          <stop offset="1" stopColor="#00D9F5" />
        </linearGradient>
      </defs>
    </svg>
  );
};

/**
 * One dot per appointment. 582 dots, lit in sequence.
 * Drawn on a single canvas. As 600 elements with a staggered transition each, the reveal blocked a mid-range phone for
 * over a second (measured 2026-12-19); the canvas draws the same grid, the same timing and the same colours in one node.
 * Geometry matches the old CSS grid exactly: 40 columns, 3px gaps, round cells.
 */
const DOT_COLS = 40;
const DOT_TOTAL = 600;
const DOT_GAP = 3;
const DOT_STAGGER = 2.2;   // ms between dots
const DOT_MAX_DELAY = 1300; // ms
const DOT_DUR = 400;        // ms per dot
const DotGrid: React.FC<{ count: number; seen: boolean }> = ({ count, seen }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const still = reduced();
    let raf = 0;
    let start = 0;
    let animating = false;

    /** elapsed < 0 draws the resting state before the reveal; Infinity draws the finished grid. */
    const draw = (elapsed: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const pw = Math.round(w * dpr);
      const ph = Math.round(h * dpr);
      if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const cell = (w - DOT_GAP * (DOT_COLS - 1)) / DOT_COLS;
      const pitch = cell + DOT_GAP;
      const r = cell / 2;
      const dot = (i: number, radius: number) => {
        const x = (i % DOT_COLS) * pitch + r;
        const y = Math.floor(i / DOT_COLS) * pitch + r;
        ctx.moveTo(x + radius, y);
        ctx.arc(x, y, radius, 0, Math.PI * 2);
      };

      // The spare cells after the last appointment.
      ctx.globalAlpha = 1;
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      ctx.beginPath();
      for (let i = count; i < DOT_TOTAL; i++) dot(i, r);
      ctx.fill();

      // Lit dots, grouped so a frame is two fills plus the few dots that are mid-transition.
      ctx.fillStyle = '#00D9F5';
      const done: number[] = [];
      const waiting: number[] = [];
      for (let i = 0; i < count; i++) {
        const t = (elapsed - Math.min(i * DOT_STAGGER, DOT_MAX_DELAY)) / DOT_DUR;
        if (t >= 1) done.push(i);
        else if (t <= 0) waiting.push(i);
        else {
          const e = t * t * (3 - 2 * t);
          ctx.globalAlpha = 0.12 + 0.88 * e;
          ctx.beginPath();
          dot(i, r * (0.4 + 0.6 * e));
          ctx.fill();
        }
      }
      if (waiting.length) {
        ctx.globalAlpha = 0.12;
        ctx.beginPath();
        for (const i of waiting) dot(i, r * 0.4);
        ctx.fill();
      }
      if (done.length) {
        ctx.globalAlpha = 1;
        ctx.beginPath();
        for (const i of done) dot(i, r);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      if (!start) start = now;
      const elapsed = now - start;
      draw(elapsed);
      if (elapsed < DOT_MAX_DELAY + DOT_DUR) raf = requestAnimationFrame(tick);
      else { animating = false; draw(Infinity); }
    };

    if (!seen) draw(-1);
    else if (still) draw(Infinity);
    else { animating = true; raf = requestAnimationFrame(tick); }

    // A resize or rotation redraws the current state. The running reveal redraws itself.
    const ro = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => { if (!animating) draw(seen ? Infinity : -1); })
      : null;
    ro?.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro?.disconnect(); };
  }, [seen, count]);

  return (
    <div className="dotgrid mt-5" role="img" aria-label={`${count} dots, one for each appointment booked`}>
      <canvas ref={ref} aria-hidden="true" />
    </div>
  );
};

const tile =
  'group relative overflow-hidden rounded-3xl border p-6 transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 sm:p-7';
const tileDark = `${tile} border-white/10 bg-gradient-to-br from-summit-midnight-2 to-[#0c1730] hover:border-summit-cyan/40 hover:shadow-[0_24px_60px_rgba(0,217,245,0.12)]`;
/** Dark card for the Results page bands (Counter and the three other case studies). TeoBento keeps tileDark so the home page is unchanged. */
const tileCard = `${tile} border-white/[0.08] bg-[#101C33] hover:border-summit-cyan/35 hover:shadow-[0_24px_60px_rgba(0,0,0,0.45)]`;
const Glow: React.FC = () => (
  <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-summit-blue/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
);

/* ------------------------------------------------------------------ Teo Roofing bento */

export const TeoBento: React.FC = () => {
  const [ref, seen] = useSeen<HTMLDivElement>(0.25);
  return (
    <div ref={ref} className="grid gap-4 lg:grid-cols-6">
      {/* 582 appointments */}
      <div className={`${tileDark} lg:col-span-4`}>
        <Glow />
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-summit-cyan">Appointments booked in 12 months</p>
            <p className="mt-2 font-display text-[64px] font-extrabold leading-none tracking-tight text-white sm:text-[88px]">
              <CountUp end={582} seen={seen} />
            </p>
          </div>
          <p className="max-w-[210px] pb-2 text-sm leading-snug text-white/65">Every inbound call answered 24/7, qualified and booked on the spot, then synced into the CRM.</p>
        </div>
        <DotGrid count={582} seen={seen} />
        <p className="mt-3 text-[12px] text-white/50">One dot per appointment.</p>
      </div>

      {/* 55% */}
      <div className={`${tileDark} flex flex-col lg:col-span-2`}>
        <Glow />
        <p className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-summit-cyan">Close rate</p>
        <div className="flex flex-1 flex-col items-center justify-center gap-4 py-4">
          <div className="relative">
            <Ring pct={55} seen={seen} size={190} />
            <span className="absolute inset-0 flex items-center justify-center font-display text-5xl font-extrabold text-white">
              <CountUp end={55} suffix="%" seen={seen} />
            </span>
          </div>
          <p className="max-w-[220px] text-center text-sm leading-snug text-white/65">close rate at Teo Roofing. More than half of the appointments became jobs.</p>
        </div>
      </div>

      {/* $13,100 */}
      <div className={`${tileDark} lg:col-span-2`}>
        <Glow />
        <p className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-summit-cyan">Average job</p>
        <p className="mt-2 font-display text-5xl font-extrabold tracking-tight text-white">
          <CountUp end={13100} prefix="$" seen={seen} />
        </p>
        <div className="mt-5 space-y-2.5" aria-label="Teo Roofing average job compared with the $9,500 roofing average">
          <div>
            <div className="flex justify-between text-[12px] text-white/65"><span>Teo Roofing</span><span>$13,100</span></div>
            <div className="mt-1 h-2.5 rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-summit-blue to-summit-cyan" style={{ width: seen ? '100%' : '0%', transition: reduced() ? 'none' : 'width 1.2s cubic-bezier(0.32,0.72,0,1) 0.3s' }} />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[12px] text-white/65"><span>Roofing average</span><span>$9,500</span></div>
            <div className="mt-1 h-2.5 rounded-full bg-white/10">
              <div className="h-full rounded-full bg-white/40" style={{ width: seen ? `${(9500 / 13100) * 100}%` : '0%', transition: reduced() ? 'none' : 'width 1.2s cubic-bezier(0.32,0.72,0,1) 0.45s' }} />
            </div>
          </div>
        </div>
      </div>

      {/* $4.19M */}
      <div className={`${tileDark} lg:col-span-4`}>
        <Glow />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-summit-cyan">Revenue recovered</p>
            <p className="mt-2 font-display text-[52px] font-extrabold leading-none tracking-tight text-white sm:text-[72px]">
              <CountUp end={4.19} prefix="$" suffix="M+" decimals={2} seen={seen} />
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 pb-1 font-display text-[15px] font-bold text-white sm:text-base" aria-label="582 appointments times 55 percent close rate times $13,100 average job">
            <span className="rounded-lg bg-white/10 px-3 py-2">582 appts</span>
            <span className="text-summit-cyan" aria-hidden="true">×</span>
            <span className="rounded-lg bg-white/10 px-3 py-2">55%</span>
            <span className="text-summit-cyan" aria-hidden="true">×</span>
            <span className="rounded-lg bg-white/10 px-3 py-2">$13,100</span>
          </div>
        </div>
        <p className="mt-4 text-sm text-white/60">Teo Roofing, a roofing contractor. Twelve months with the Summit Voice AI receptionist answering the calls the team used to miss.</p>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ headline counters */

const Counter: React.FC<{ stat: CounterStat; i: number }> = ({ stat, i }) => {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`${tileCard} flex flex-col`}>
      <Glow />
      <p className="font-display text-[44px] font-medium leading-none tracking-tight text-white sm:text-5xl">
        <CountUp end={stat.end} prefix={stat.prefix} suffix={stat.suffix} seen={seen} />
      </p>
      <p className="mt-3 font-display text-[15px] font-medium leading-snug text-[#DDE4F0]">{stat.label}</p>
      <p className="mt-1 text-[13px] text-[color:var(--on-dark-muted)]">{stat.sub}</p>
      <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
        <div className="h-full rounded-full bg-gradient-to-r from-summit-blue to-summit-cyan" style={{ width: seen ? `${[88, 100, 74, 52][i % 4]}%` : '0%', transition: reduced() ? 'none' : `width 1.2s cubic-bezier(0.32,0.72,0,1) ${0.2 + i * 0.1}s` }} />
      </div>
    </div>
  );
};

export const CounterTiles: React.FC = () => (
  <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {COUNTER_STATS.map((s, i) => (
      <li key={s.label}>
        <Counter stat={s} i={i} />
      </li>
    ))}
  </ul>
);

/* ------------------------------------------------------------------ the other case studies */

const Reactivation: React.FC<{ c: CaseStudy }> = ({ c }) => {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const widths = [100, 72, 46];
  return (
    <div ref={ref} className={`${tileCard} lg:col-span-2`}>
      <Glow />
      <Head c={c} />
      <ol className="mt-5 space-y-2.5">
        {c.metrics.map((m, i) => (
          <li key={m.label}>
            <div
              className="flex items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-summit-blue to-[#1b86ff] px-4 py-3 text-white"
              style={{ width: seen ? `${widths[i]}%` : '30%', minWidth: 230, transition: reduced() ? 'none' : `width 1s cubic-bezier(0.32,0.72,0,1) ${0.15 + i * 0.15}s` }}
            >
              <span className="font-display text-xl font-medium">{m.value}</span>
              <span className="text-right text-[12.5px] leading-tight text-white/85">{m.label}</span>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-[13.5px] leading-relaxed text-[color:var(--on-dark-body)]">{c.summary}</p>
    </div>
  );
};

const Head: React.FC<{ c: CaseStudy }> = ({ c }) => (
  <>
    <p className="t-eyebrow text-summit-cyan">{c.company}</p>
    <h3 className="t-h3 mt-3 text-white">{c.headline}</h3>
  </>
);

const Surge: React.FC<{ c: CaseStudy }> = ({ c }) => {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const icons = [CloudLightning, ThermometerSun, CalendarCheck];
  return (
    <div ref={ref} className={`${tileCard} lg:col-span-2`}>
      <Glow />
      <Head c={c} />
      <ul className="mt-5 grid grid-cols-3 gap-3">
        {c.metrics.map((m, i) => {
          const Icon = icons[i] ?? Users;
          return (
            <li key={m.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-center">
              <Icon size={20} className="mx-auto text-summit-cyan" aria-hidden="true" />
              <p className="mt-2 font-display text-[34px] font-medium leading-none text-white">
                <CountUp end={Number(m.value)} seen={seen} />
              </p>
              <p className="mt-2 text-[11.5px] leading-tight text-[color:var(--on-dark-muted)]">{m.label}</p>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-[13.5px] leading-relaxed text-[color:var(--on-dark-body)]">{c.summary}</p>
    </div>
  );
};

const CloseRate: React.FC<{ c: CaseStudy }> = ({ c }) => {
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`${tileCard} lg:col-span-2`}>
      <Glow />
      <Head c={c} />
      <div className="mt-5 flex items-end gap-5">
        {[{ v: 22, l: 'Before', c: 'bg-white/25' }, { v: 41, l: 'After', c: 'bg-gradient-to-t from-summit-blue to-summit-cyan' }].map((b, i) => (
          <div key={b.l} className="flex flex-1 flex-col items-center">
            <span className="font-display text-2xl font-medium text-white">{b.v}%</span>
            <div className="mt-2 flex h-[110px] w-full items-end rounded-xl border border-white/10 bg-white/[0.04] p-1.5">
              <div className={`w-full rounded-lg ${b.c}`} style={{ height: seen ? `${b.v * 2.4}%` : '6%', transition: reduced() ? 'none' : `height 1.1s cubic-bezier(0.32,0.72,0,1) ${0.2 + i * 0.25}s` }} />
            </div>
            <span className="mt-1.5 text-[12px] font-medium text-[color:var(--on-dark-muted)]">{b.l}</span>
          </div>
        ))}
        <ArrowRight className="mb-10 hidden text-summit-cyan sm:block" aria-hidden="true" />
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-2">
        {c.metrics.slice(1).map((m) => (
          <div key={m.label} className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
            <dd className="font-display text-lg font-medium text-white">{m.value}</dd>
            <dt className="text-[12px] text-[color:var(--on-dark-muted)]">{m.label}</dt>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-[13.5px] leading-relaxed text-[color:var(--on-dark-body)]">{c.summary}</p>
    </div>
  );
};

export const OtherCaseTiles: React.FC = () => {
  const by = (id: string) => CASE_STUDIES.find((c) => c.id === id)!;
  return (
    <div className="grid gap-4 lg:grid-cols-6">
      <Reactivation c={by('database-reactivation')} />
      <Surge c={by('storm-surge')} />
      <CloseRate c={by('close-rate')} />
    </div>
  );
};
