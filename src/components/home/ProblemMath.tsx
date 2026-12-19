import React, { useId, useState } from 'react';
import { PROOF } from '@/data/company';

const money = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (v: number) => void;
}

function Slider({ label, value, min, max, step, display, onChange }: SliderProps) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-summit-ink">
          {label}
        </label>
        <output htmlFor={id} className="font-display text-base font-bold text-summit-blue">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-summit-line accent-summit-blue"
      />
    </div>
  );
}

const ProblemMath: React.FC = () => {
  const [missed, setMissed] = useState(10);
  const [job, setJob] = useState(9500);
  const [close, setClose] = useState(20);

  const yearly = missed * 52 * (close / 100) * job;

  return (
    <section id="problem" aria-labelledby="problem-heading" className="scroll-mt-20 bg-summit-platinum py-20 text-summit-ink sm:py-24">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <p className="font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-summit-blue">The problem</p>
          <h2 id="problem-heading" className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            Missed calls are missed jobs.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-summit-slate">
            You are on a roof. Your crew is mid-job. The phone rings and nobody picks up. The homeowner calls the next
            roofer on the list.
          </p>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-summit-line bg-white p-5">
              <dt className="text-sm font-semibold text-summit-slate">Calls to home service businesses not answered by a person</dt>
              <dd className="mt-1 font-display text-4xl font-extrabold text-summit-ink">{PROOF.unanswered}</dd>
            </div>
            <div className="rounded-xl border border-summit-line bg-white p-5">
              <dt className="text-sm font-semibold text-summit-slate">Average roofing job</dt>
              <dd className="mt-1 font-display text-4xl font-extrabold text-summit-ink">{PROOF.averageJob}</dd>
            </div>
          </dl>

          <p className="mt-6 text-base leading-relaxed text-summit-ink">
            Leaks are not only calls. Leads go cold with no follow-up. Estimates sit unanswered. Old CRM contacts never
            get a second touch. We find each one, fix it, and keep it fixed.
          </p>
        </div>

        <div className="rounded-2xl border border-summit-line bg-white p-6 shadow-[0_12px_40px_rgba(11,20,38,0.08)] sm:p-8">
          <h3 className="font-display text-lg font-bold text-summit-ink">Do the math on your own phones</h3>
          <p className="mt-1 text-sm text-summit-slate">Move the sliders to your numbers. This is arithmetic, not a promise.</p>

          <div className="mt-6 space-y-6">
            <Slider label="Calls you miss per week" value={missed} min={1} max={40} step={1} display={`${missed}`} onChange={setMissed} />
            <Slider label="Average job value" value={job} min={2000} max={30000} step={500} display={money(job)} onChange={setJob} />
            <Slider label="Share of those calls that would book" value={close} min={5} max={60} step={5} display={`${close}%`} onChange={setClose} />
          </div>

          <div className="mt-8 rounded-xl bg-summit-midnight p-5 text-white" aria-live="polite">
            <p className="text-sm text-white/70">Revenue walking out the door each year</p>
            <p className="mt-1 font-display text-4xl font-extrabold tracking-tight text-summit-cyan sm:text-[44px]">{money(yearly)}</p>
            <p className="mt-2 text-xs text-white/60">
              {missed} calls a week × 52 weeks × {close}% booked × {money(job)} per job
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemMath;
