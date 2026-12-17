import React, { useEffect, useId, useRef, useState } from 'react';
import { BOOKING_LINKS, COMPANY } from '@/data/company';
import SceneLayer from '@/components/three/SceneLayer';
import StaticSummit from '@/components/three/StaticSummit';
import type { SceneParams } from '@/components/three/SummitScene';
import { Section } from '@/components/layout/Section';
import { getJourney } from '@/lib/journey';

/**
 * Missed call revenue calculator, as a short customer journey.
 * Step 1: your calls. Step 2: your jobs. Step 3: your numbers. Step 4: what that means to you.
 * The inputs and the reality check come from the original ROI calculator.
 * Pricing is not part of the math. Results depend on call volume, offer and follow-up speed.
 */

function useInView(ref: React.RefObject<Element>, threshold = 0.1) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true);
        obs.disconnect();
      }
    }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return inView;
}

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
  onChange: (v: number) => void;
  hint?: string;
}

const Slider: React.FC<SliderProps> = ({ label, value, min, max, step, format, onChange, hint }) => {
  const id = useId();
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="mb-7">
      <div className="mb-2 flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[15px] font-semibold text-summit-ink">
          {label}
        </label>
        <output htmlFor={id} className="font-display text-xl font-extrabold tracking-tight text-summit-blue">
          {format(value)}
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
        aria-valuetext={format(value)}
        className="h-2 w-full cursor-pointer appearance-none rounded-full accent-summit-blue"
        style={{ background: `linear-gradient(90deg, #0066FF ${pct}%, #DCE3EE ${pct}%)` }}
      />
      <div className="mt-1.5 flex justify-between text-xs text-summit-slate">
        <span>{format(min)}</span>
        {hint && <span className="text-center">{hint}</span>}
        <span>{format(max)}</span>
      </div>
    </div>
  );
};

const fmt$ = (v: number) => `$${Math.round(v).toLocaleString('en-US')}`;
const fmtPct = (v: number) => `${v}%`;
const fmtNum = (v: number) => v.toLocaleString('en-US');
const fmtCalls = (v: number) => `${v} ${v === 1 ? 'call' : 'calls'}`;

const STEPS = ['Your phones', 'Your jobs', 'Your numbers', 'What it means'];

/** Maps recovered revenue per year to a summit height. Log scale, so $50K and $2M both read sensibly. */
const peakFor = (yearly: number) => {
  const l = Math.log10(Math.max(yearly, 1000));
  return 0.8 + 0.7 * Math.min(1, Math.max(0, (l - 4.3) / 2.2));
};

const MissedCallCalculator: React.FC<{ id?: string; headingLevel?: 'h1' | 'h2'; compact?: boolean }> = ({ id = 'calculator', headingLevel = 'h2', compact = false }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef as React.RefObject<Element>);
  const [step, setStep] = useState(0);

  // Step 1: your phones (per day, because nobody knows their monthly call volume)
  // Pre-filled from "Tell us about your business" (this tab's session only) when the visitor already answered it.
  const [journeyMissed] = useState(() => getJourney().missed);
  const [callsPerDay, setCallsPerDay] = useState(() => Math.max(14, (getJourney().missed ?? 0) + 6));
  const [missedPerDay, setMissedPerDay] = useState(journeyMissed ?? 4);
  // Step 2: your jobs
  const [avgJobValue, setAvgJobValue] = useState(9500);
  const [closeRate, setCloseRate] = useState(40);
  const [staffCost, setStaffCost] = useState(0);
  // Step 4
  const [recoverPct, setRecoverPct] = useState(10);

  const missed = Math.min(missedPerDay, callsPerDay);
  // Calls come in every day of the year, nights and weekends included.
  const missedPerYear = missed * 365;
  const missedPerMonth = Math.round(missedPerYear / 12);
  const missedPerWeek = missed * 7;
  const perYear = missedPerYear * (closeRate / 100) * avgJobValue;
  const perMonth = perYear / 12;
  const perWeek = perYear / 52;
  const recoveredMonthly = perMonth * (recoverPct / 100);
  const recoveredYearly = perYear * (recoverPct / 100);
  const thirtyPct = Math.round(perMonth * 0.3);
  const missedShare = callsPerDay > 0 ? Math.round((missed / callsPerDay) * 100) : 0;

  // The mountain is driven by the numbers: pit depth by missed calls, climb by recovered revenue.
  const paramsRef = useRef<Partial<SceneParams>>({});
  const leak = Math.min(1, Math.max(0.12, missed / 10));
  const fill = step >= 3 ? Math.min(1, recoverPct / 40) : step === 2 ? 0.12 : 0;
  const peak = peakFor(recoveredYearly);
  useEffect(() => {
    paramsRef.current = { leak, fill, peak };
  }, [leak, fill, peak]);

  const last = STEPS.length - 1;
  const H = headingLevel;

  return (
    <div id={id} ref={sectionRef} className="scroll-mt-20">
      <div className={`max-w-[760px] transition-all duration-700 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
        <p className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-summit-blue">Free missed call calculator</p>
        <H id={`${id}-heading`} className="mt-3 font-display text-[30px] font-extrabold leading-[1.1] tracking-tight text-summit-ink sm:text-[38px] lg:text-[44px]">
          What are your missed calls costing you?
        </H>
        <p className="mt-4 text-[17px] leading-relaxed text-summit-slate sm:text-lg">
          Four quick steps, your own numbers. Watch the leaks open in the mountain, then see how high the summit climbs when you win some of it back.
        </p>
      </div>

      <ol className="mt-8 grid max-w-[760px] grid-cols-4 gap-2" aria-label="Calculator steps">
        {STEPS.map((s, i) => (
          <li key={s}>
            <button
              type="button"
              onClick={() => setStep(i)}
              aria-current={i === step ? 'step' : undefined}
              className={`w-full rounded-xl border px-1.5 py-2.5 text-center font-display text-[12.5px] font-bold transition-colors sm:text-sm ${
                i === step ? 'border-summit-blue bg-summit-blue text-white' : i < step ? 'border-summit-blue/30 bg-white text-summit-blue' : 'border-summit-line bg-white text-summit-slate'
              }`}
            >
              <span className="block text-[11px] font-semibold">Step {i + 1}</span>
              {s}
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-6 grid items-stretch gap-5 lg:grid-cols-[1fr_1fr]">
        {/* Left: the current step */}
        <div className="flex flex-col rounded-3xl border border-summit-line bg-white p-6 shadow-[0_16px_50px_rgba(11,20,38,0.07)] sm:p-8">
          {step === 0 && (
            <>
              <h3 className="font-display text-xl font-bold">Step 1. Tell us about your phones.</h3>
              <p className="mb-6 mt-1 text-[15px] text-summit-slate">On an average day, how many calls does your company get, and how many do you or your team miss?</p>
              <Slider label="Calls your company gets in a day" value={callsPerDay} min={1} max={60} step={1} format={fmtNum} onChange={(v) => { setCallsPerDay(v); if (missedPerDay > v) setMissedPerDay(v); }} />
              <Slider label="Calls you or your team miss in a day" value={missed} min={0} max={Math.max(1, callsPerDay)} step={1} format={fmtNum} onChange={setMissedPerDay} hint="Most roofers say 3 to 5" />
              <div className="mt-auto rounded-2xl border border-summit-blue/20 bg-summit-blue/5 p-5">
                <p className="text-sm text-summit-slate">You are missing about</p>
                <p className="font-display text-3xl font-extrabold text-summit-blue">{fmtNum(missedPerMonth)} calls a month</p>
                <p className="mt-1 text-sm text-summit-slate">
                  That is {fmtNum(missedPerYear)} missed chances a year{callsPerDay > 0 ? `, ${missedShare}% of your calls` : ''}.
                </p>
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <h3 className="font-display text-xl font-bold">Step 2. Tell us about your jobs.</h3>
              <p className="mb-6 mt-1 text-[15px] text-summit-slate">The roofing average is about $9,500 a job. Set your own.</p>
              <Slider label="Average job value" value={avgJobValue} min={500} max={30000} step={250} format={fmt$} onChange={setAvgJobValue} hint="Roofing average: $9,500" />
              <Slider label="Lead-to-client close rate" value={closeRate} min={5} max={80} step={5} format={fmtPct} onChange={setCloseRate} />
              <Slider label="Monthly receptionist or office staff cost" value={staffCost} min={0} max={15000} step={250} format={fmt$} onChange={setStaffCost} hint="Optional" />
            </>
          )}

          {step === 2 && (
            <>
              <h3 className="font-display text-xl font-bold">Step 3. Here are your numbers.</h3>
              <p className="mt-4 text-[17px] leading-[1.7] text-summit-ink">
                Based on your numbers, you are missing{' '}
                <strong className="text-summit-blue">{fmtNum(missedPerWeek)} calls a week</strong>,{' '}
                <strong className="text-summit-blue">{fmtNum(missedPerMonth)} a month</strong> and{' '}
                <strong className="text-summit-blue">{fmtNum(missedPerYear)} a year</strong>.
              </p>
              <p className="mt-4 text-[17px] leading-[1.7] text-summit-ink">
                At a <strong>{fmt$(avgJobValue)}</strong> average job and a <strong>{closeRate}%</strong> close rate, that is{' '}
                <strong className="text-[#B45309]">{fmt$(perWeek)} a week</strong>,{' '}
                <strong className="text-[#B45309]">{fmt$(perMonth)} a month</strong> and{' '}
                <strong className="text-[#B45309]">{fmt$(perYear)} a year</strong> walking out the door.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-summit-slate">
                And that is likely on the low end. It does not count the follow-up you did not get to, the estimates that went cold or the reviews you never asked for.
              </p>
            </>
          )}

          {step === 3 && (
            <>
              <h3 className="font-display text-xl font-bold">Step 4. What would getting some of it back mean?</h3>
              <div className="mt-5">
                <Slider label="Share of that revenue we help you win back" value={recoverPct} min={5} max={50} step={5} format={fmtPct} onChange={setRecoverPct} hint="Start small. 10% is the default" />
              </div>
              <p className="text-[17px] leading-[1.7] text-summit-ink">
                If we only helped you close <strong>{recoverPct}%</strong> of that, we would bring back about{' '}
                <strong className="text-[#15803D]">{fmt$(recoveredMonthly)} a month</strong>, or{' '}
                <strong className="text-[#15803D]">{fmt$(recoveredYearly)} a year</strong>.
              </p>
              <ul className="mt-4 space-y-1.5 text-[16.5px] leading-snug text-summit-ink">
                <li>What would another <strong>{fmt$(recoveredMonthly)}</strong> a month mean for you, every month?</li>
                <li>What would <strong>{fmt$(recoveredYearly)}</strong> a year mean?</li>
                <li>How would that help your business, your crew and your family?</li>
              </ul>
              <p className="mt-4 text-[14.5px] leading-relaxed text-summit-slate">
                Even at 30% of what you are missing, that would be about <strong className="text-[#15803D]">{fmt$(thirtyPct)}</strong> a month. Actual results depend on your call volume, your offer and how quickly your team follows up.
              </p>
            </>
          )}

          <div className="mt-6 flex items-center justify-between gap-3 border-t border-summit-line pt-5">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="rounded-xl border-2 border-summit-line px-5 py-3 font-display text-[15px] font-bold text-summit-ink transition-colors hover:border-summit-blue hover:text-summit-blue disabled:cursor-not-allowed disabled:opacity-40"
            >
              Back
            </button>
            {step < last ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(last, s + 1))}
                className="rounded-xl bg-summit-blue px-6 py-3 font-display text-[15px] font-bold text-white transition-colors hover:bg-[#0058dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-blue"
              >
                {step === 1 ? 'Show my numbers' : 'Next'}
              </button>
            ) : (
              <a
                href={BOOKING_LINKS.book}
                className="rounded-xl bg-summit-blue px-6 py-3 font-display text-[15px] font-bold text-white transition-colors hover:bg-[#0058dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-blue"
              >
                Book a 30 minute call
              </a>
            )}
          </div>
        </div>

        {/* Right: your mountain. It moves with your numbers. */}
        <div className="flex flex-col gap-4">
          <div className="relative overflow-hidden rounded-3xl bg-summit-midnight text-white shadow-[0_24px_60px_rgba(11,20,38,0.25)]" aria-live="polite">
            <div className="relative h-[290px] sm:h-[340px]">
              <SceneLayer
                mode="tile"
                paramsRef={paramsRef}
                offsetX={-0.08}
                className="absolute inset-0"
                fallback={<StaticSummit leak={leak} fill={fill} peak={peak} labels={false} className="absolute inset-0 h-full w-full" />}
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(11,20,38,0.35),rgba(11,20,38,0)_30%,rgba(11,20,38,0)_62%,rgba(11,20,38,0.85))]" />
              <div className="absolute left-5 top-4">
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-summit-cyan">Your summit</p>
                <p className="mt-1 text-[13px] leading-snug text-white/70">
                  Amber pits are missed calls. The peak climbs with what you win back.
                </p>
              </div>
            </div>
            <div className="grid gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
              <div className="bg-summit-midnight p-5">
                <p className="text-[12px] text-white/60">Walking out the door</p>
                <p className="mt-1 font-display text-[30px] font-extrabold leading-none tracking-tight text-[#FFB347]">{fmt$(perMonth)}</p>
                <p className="mt-1 text-[13px] text-white/60">a month, {fmt$(perYear)} a year</p>
              </div>
              <div className="bg-summit-midnight p-5">
                <p className="text-[12px] text-white/60">Recovered at {recoverPct}%</p>
                <p className="mt-1 font-display text-[30px] font-extrabold leading-none tracking-tight text-summit-cyan">{fmt$(recoveredYearly)}</p>
                <p className="mt-1 text-[13px] text-white/60">a year, {fmt$(recoveredMonthly)} a month</p>
              </div>
            </div>
            <p className="border-t border-white/10 px-5 py-3 text-[12px] leading-relaxed text-white/50">
              {fmtNum(missedPerYear)} missed calls × {closeRate}% close × {fmt$(avgJobValue)} per job{staffCost > 0 ? `. Staff cost you could redirect: ${fmt$(staffCost)} a month.` : '.'}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={BOOKING_LINKS.book}
              className="flex-1 rounded-xl bg-summit-blue px-6 py-4 text-center font-display text-base font-bold text-white transition-colors hover:bg-[#0058dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-blue"
            >
              Book a 30 minute call
            </a>
            <a
              href={COMPANY.phoneHref}
              className="flex-1 rounded-xl border-2 border-summit-blue px-6 py-[14px] text-center font-display text-base font-bold text-summit-blue transition-colors hover:bg-summit-blue hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-blue"
            >
              Call {COMPANY.phone}
            </a>
          </div>
        </div>
      </div>

      {!compact && (
        <p className="mt-6 max-w-[760px] text-xs leading-relaxed text-summit-slate">
          This is arithmetic from the numbers you enter, not a promise. The 67% figure and the $9,500 average job are industry averages. Results depend on your call volume, your offer and how quickly your team follows up.
        </p>
      )}
    </div>
  );
};

/** The calculator as its own home page band. */
export const CalculatorSection: React.FC<{ tone?: 'platinum' | 'white'; headingLevel?: 'h1' | 'h2' }> = ({ tone = 'platinum', headingLevel = 'h2' }) => (
  <Section tone={tone} labelledBy="calculator-heading" id="roi-calculator">
    <MissedCallCalculator id="calculator" headingLevel={headingLevel} />
  </Section>
);

export default MissedCallCalculator;
