import React, { useEffect, useId, useRef, useState } from 'react';
import { BOOKING_LINKS, COMPANY } from '@/data/company';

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

const STEPS = ['Your calls', 'Your jobs', 'Your numbers', 'What it means'];

const MissedCallCalculator: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef as React.RefObject<Element>);
  const [step, setStep] = useState(0);

  // Step 1
  const [monthlyCallVolume, setMonthlyCallVolume] = useState(200);
  const [missedCallPct, setMissedCallPct] = useState(30);
  // Step 2
  const [avgJobValue, setAvgJobValue] = useState(9500);
  const [closeRate, setCloseRate] = useState(40);
  const [staffCost, setStaffCost] = useState(4500);
  // Step 4
  const [recoverPct, setRecoverPct] = useState(10);

  const missedPerMonth = Math.round(monthlyCallVolume * (missedCallPct / 100));
  const missedPerYear = missedPerMonth * 12;
  const missedPerWeek = Math.round((missedPerYear / 52) * 10) / 10;
  const perMonth = missedPerMonth * (closeRate / 100) * avgJobValue;
  const perWeek = (perMonth * 12) / 52;
  const perYear = perMonth * 12;
  const recoveredMonthly = perMonth * (recoverPct / 100);
  const recoveredYearly = recoveredMonthly * 12;
  const thirtyPct = Math.round(perMonth * 0.3);

  const last = STEPS.length - 1;

  return (
    <section
      ref={sectionRef}
      id="roi-calculator"
      aria-labelledby="calc-heading"
      className="scroll-mt-20 bg-summit-platinum py-20 text-summit-ink sm:py-28"
    >
      <div className="mx-auto max-w-[1160px] px-5">
        <div className={`mx-auto max-w-[760px] text-center transition-all duration-700 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
          <p className="font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-summit-blue">Missed call calculator</p>
          <h2 id="calc-heading" className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            What are your missed calls costing you?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-summit-slate">
            Four quick steps. Use your own numbers. Watch what walks out the door, then see what getting just a slice of it back would mean.
          </p>
        </div>

        {/* Journey progress */}
        <ol className="mx-auto mt-10 grid max-w-[820px] grid-cols-4 gap-2" aria-label="Calculator steps">
          {STEPS.map((s, i) => (
            <li key={s}>
              <button
                type="button"
                onClick={() => setStep(i)}
                aria-current={i === step ? 'step' : undefined}
                className={`w-full rounded-xl border px-2 py-3 text-center font-display text-[13px] font-bold transition-colors sm:text-sm ${
                  i === step
                    ? 'border-summit-blue bg-summit-blue text-white'
                    : i < step
                    ? 'border-summit-blue/30 bg-white text-summit-blue'
                    : 'border-summit-line bg-white text-summit-slate'
                }`}
              >
                <span className="block text-[11px] font-semibold opacity-80">Step {i + 1}</span>
                {s}
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left: the current step */}
          <div className="flex flex-col rounded-3xl border border-summit-line bg-white p-6 shadow-[0_16px_50px_rgba(11,20,38,0.07)] sm:p-9">
            {step === 0 && (
              <>
                <h3 className="font-display text-xl font-bold">Step 1. Tell us about your phones.</h3>
                <p className="mb-7 mt-1 text-[15px] text-summit-slate">Roughly how many calls do you get, and how many go unanswered or to voicemail?</p>
                <Slider label="Calls you get each month" value={monthlyCallVolume} min={50} max={2000} step={25} format={fmtNum} onChange={setMonthlyCallVolume} />
                <Slider label="Share of those calls missed or sent to voicemail" value={missedCallPct} min={5} max={70} step={5} format={fmtPct} onChange={setMissedCallPct} hint="67% is the small business average" />
                <div className="mt-auto rounded-2xl border border-summit-blue/20 bg-summit-blue/5 p-5">
                  <p className="text-sm text-summit-slate">You are currently missing about</p>
                  <p className="font-display text-3xl font-extrabold text-summit-blue">{fmtNum(missedPerMonth)} calls a month</p>
                  <p className="mt-1 text-sm text-summit-slate">That is {fmtNum(missedPerYear)} missed chances a year.</p>
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <h3 className="font-display text-xl font-bold">Step 2. Tell us about your jobs.</h3>
                <p className="mb-7 mt-1 text-[15px] text-summit-slate">The roofing average is about $9,500 a job. Set your own.</p>
                <Slider label="Average job value" value={avgJobValue} min={500} max={30000} step={250} format={fmt$} onChange={setAvgJobValue} hint="Roofing average: $9,500" />
                <Slider label="Lead-to-client close rate" value={closeRate} min={5} max={80} step={5} format={fmtPct} onChange={setCloseRate} />
                <Slider label="Monthly receptionist or office staff cost" value={staffCost} min={0} max={15000} step={250} format={fmt$} onChange={setStaffCost} hint="Optional" />
              </>
            )}

            {step === 2 && (
              <>
                <h3 className="font-display text-xl font-bold">Step 3. Here are your numbers.</h3>
                <p className="mt-4 text-[17px] leading-[1.75] text-summit-ink">
                  Based on your numbers, you are missing{' '}
                  <strong className="text-summit-blue">{fmtNum(Math.round(missedPerWeek))} calls a week</strong>,{' '}
                  <strong className="text-summit-blue">{fmtNum(missedPerMonth)} a month</strong> and{' '}
                  <strong className="text-summit-blue">{fmtNum(missedPerYear)} a year</strong>.
                </p>
                <p className="mt-4 text-[17px] leading-[1.75] text-summit-ink">
                  At a <strong>{fmt$(avgJobValue)}</strong> average job and a <strong>{closeRate}%</strong> close rate, that is{' '}
                  <strong className="text-[#DC2626]">{fmt$(perWeek)} a week</strong>,{' '}
                  <strong className="text-[#DC2626]">{fmt$(perMonth)} a month</strong> and{' '}
                  <strong className="text-[#DC2626]">{fmt$(perYear)} a year</strong> walking out the door.
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-summit-slate">
                  And that is likely on the low end. It does not count the follow-up you did not get to, the estimates that went cold or the reviews you never asked for.
                </p>
              </>
            )}

            {step === 3 && (
              <>
                <h3 className="font-display text-xl font-bold">Step 4. What would getting some of it back mean?</h3>
                <div className="mt-6">
                  <Slider label="Share of that revenue we help you win back" value={recoverPct} min={5} max={50} step={5} format={fmtPct} onChange={setRecoverPct} hint="Start small. 10% is the default" />
                </div>
                <p className="text-[17px] leading-[1.75] text-summit-ink">
                  If we only helped you close <strong>{recoverPct}%</strong> of that, we would bring back about{' '}
                  <strong className="text-[#15803D]">{fmt$(recoveredMonthly)} a month</strong>, or{' '}
                  <strong className="text-[#15803D]">{fmt$(recoveredYearly)} a year</strong>.
                </p>
                <ul className="mt-5 space-y-2 text-[17px] leading-snug text-summit-ink">
                  <li>What would another <strong>{fmt$(recoveredMonthly)}</strong> a month mean for you, every month?</li>
                  <li>What would <strong>{fmt$(recoveredYearly)}</strong> a year mean?</li>
                  <li>How would that help your business, your crew and your family?</li>
                </ul>
                <p className="mt-5 text-[15px] leading-relaxed text-summit-slate">
                  Even at 30% of what you are missing, that would be about <strong className="text-[#15803D]">{fmt$(thirtyPct)}</strong> a month. Actual results depend on your call volume, your offer and how quickly your team follows up.
                </p>
              </>
            )}

            <div className="mt-8 flex items-center justify-between gap-3 border-t border-summit-line pt-5">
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

          {/* Right: live result card, always visible */}
          <div className="flex flex-col gap-4">
            <div className="rounded-3xl bg-summit-midnight p-6 text-white shadow-[0_24px_60px_rgba(11,20,38,0.25)] sm:p-8" aria-live="polite">
              <p className="font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-summit-cyan">Revenue walking out the door</p>
              <p className="mt-3 font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl">{fmt$(perMonth)}</p>
              <p className="text-base text-white/75">a month, {fmt$(perYear)} a year</p>
              <p className="mt-3 text-[13px] leading-relaxed text-white/60">
                {fmtNum(missedPerMonth)} missed calls × {closeRate}% close × {fmt$(avgJobValue)} per job
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/10 p-4">
                  <dt className="text-[12px] text-white/65">Recovered at {recoverPct}%, monthly</dt>
                  <dd className="mt-1 font-display text-2xl font-extrabold text-summit-cyan">{fmt$(recoveredMonthly)}</dd>
                </div>
                <div className="rounded-xl bg-white/10 p-4">
                  <dt className="text-[12px] text-white/65">Recovered at {recoverPct}%, yearly</dt>
                  <dd className="mt-1 font-display text-2xl font-extrabold text-summit-cyan">{fmt$(recoveredYearly)}</dd>
                </div>
                <div className="rounded-xl bg-white/10 p-4">
                  <dt className="text-[12px] text-white/65">Staff cost you could redirect, monthly</dt>
                  <dd className="mt-1 font-display text-2xl font-extrabold text-white">{fmt$(staffCost)}</dd>
                </div>
                <div className="rounded-xl bg-white/10 p-4">
                  <dt className="text-[12px] text-white/65">Missed calls a week</dt>
                  <dd className="mt-1 font-display text-2xl font-extrabold text-white">{fmtNum(Math.round(missedPerWeek))}</dd>
                </div>
              </dl>
            </div>

            {/* Reality check, from the original calculator */}
            <div className="flex-1 rounded-3xl border border-[#DC2626]/25 bg-white p-6 sm:p-7">
              <div className="mb-3 flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]" aria-hidden="true" />
                <p className="font-display text-[12px] font-bold uppercase tracking-[0.12em] text-summit-slate">Reality check</p>
              </div>
              <p className="text-[15.5px] leading-[1.75] text-summit-ink">
                According to the information you provided, you are currently losing{' '}
                <strong className="text-[#DC2626]">{fmt$(perMonth)}</strong> per month, which translates into{' '}
                <strong className="text-[#DC2626]">{fmt$(perYear)}</strong> annually, and this is likely on the low end.
              </p>
              <p className="mt-3 text-[15.5px] leading-[1.75] text-summit-ink">
                Even if we help you recover just 30% of that, we could add{' '}
                <strong className="text-[#15803D]">{fmt$(thirtyPct)}</strong> per month back to your bottom line.
              </p>
              <p className="mt-3 text-[15.5px] italic text-summit-slate">What would that do for your business?</p>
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

        <p className="mx-auto mt-8 max-w-[760px] text-center text-xs leading-relaxed text-summit-slate">
          This is arithmetic from the numbers you enter, not a promise. The 67% figure and the $9,500 average job are industry averages. Results depend on your call volume, your offer and how quickly your team follows up.
        </p>
      </div>
    </section>
  );
};

export default MissedCallCalculator;
