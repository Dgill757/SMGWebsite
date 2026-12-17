import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Phone } from 'lucide-react';
import { Section, SectionHeader } from '@/components/layout/Section';
import SceneLayer from '@/components/three/SceneLayer';
import StaticSummit from '@/components/three/StaticSummit';
import type { SceneParams } from '@/components/three/SummitScene';
import { BOOKING_LINKS, COMPANY } from '@/data/company';
import { CASE_STUDIES } from '@/data/proof';
import {
  MAKE_WEBHOOK_URL,
  clearJourney,
  getJourney,
  journeySummary,
  saveJourney,
  track,
  type Headache,
  type JourneyAnswers,
  type Trade,
} from '@/lib/journey';
import { sound } from '@/lib/sound';
import '@/components/layout/motion.css';

/* ---------------------------------------------------------------- questions */

interface Option {
  value: string | number;
  label: string;
  hint?: string;
}
interface Question {
  key: 'trade' | 'team' | 'handling' | 'missed' | 'headache' | 'timing';
  title: string;
  sub: string;
  options: Option[];
}

const QUESTIONS: Question[] = [
  {
    key: 'trade',
    title: 'What kind of work do you do?',
    sub: 'So we show you the right examples.',
    options: [
      { value: 'roofing', label: 'Roofing' },
      { value: 'home-services', label: 'HVAC, plumbing or electrical' },
      { value: 'exterior', label: 'Remodeling or exterior' },
      { value: 'other', label: 'Something else' },
    ],
  },
  {
    key: 'team',
    title: 'How big is the crew?',
    sub: 'Everyone counts, including you.',
    options: [
      { value: 'Just me', label: 'Just me' },
      { value: '2 to 5 people', label: '2 to 5' },
      { value: '6 to 15 people', label: '6 to 15' },
      { value: 'More than 15', label: 'More than 15' },
    ],
  },
  {
    key: 'handling',
    title: 'Who answers the phone when you are on a roof?',
    sub: 'Be honest. Nobody is judging.',
    options: [
      { value: 'I answer it myself', label: 'I do, when I can' },
      { value: 'Office staff', label: 'Office staff' },
      { value: 'Answering service', label: 'An answering service' },
      { value: 'Voicemail', label: 'Voicemail' },
    ],
  },
  {
    key: 'missed',
    title: 'How many calls do you miss on an average day?',
    sub: 'A rough guess is fine.',
    options: [
      { value: 2, label: '1 to 2', hint: 'a couple' },
      { value: 4, label: '3 to 5', hint: 'a lot of owners say this' },
      { value: 8, label: '6 to 10', hint: 'most of the day' },
      { value: 12, label: 'More than 10', hint: 'most of them' },
    ],
  },
  {
    key: 'headache',
    title: 'What is the biggest headache right now?',
    sub: 'Pick the one that costs you the most.',
    options: [
      { value: 'missed-calls', label: 'Missed calls' },
      { value: 'follow-up', label: 'Follow-up on leads' },
      { value: 'estimates', label: 'Estimates that go quiet' },
      { value: 'reviews', label: 'Getting reviews' },
      { value: 'website', label: 'My website' },
    ],
  },
  {
    key: 'timing',
    title: 'How soon do you want this fixed?',
    sub: 'Setup is done remotely, so there is no site visit to wait on.',
    options: [
      { value: 'This month', label: 'This month' },
      { value: 'Next 90 days', label: 'In the next 90 days' },
      { value: 'Just looking', label: 'Just looking for now' },
    ],
  },
];

/* ---------------------------------------------------------------- result content */

const FIRST: Record<Headache, { title: string; body: string; to: string; cta: string }> = {
  'missed-calls': {
    title: 'Answer every call, day and night',
    body: 'A voice AI receptionist picks up in under a second, asks the right questions and books the job while you are on the roof.',
    to: '/services/voice-ai-receptionist',
    cta: 'See the voice AI receptionist',
  },
  'follow-up': {
    title: 'Follow up on every lead and wake up the old ones',
    body: 'Text and call follow-up that runs on its own, plus a reactivation campaign across the contacts already sitting in your CRM.',
    to: '/services/crm-follow-up-automation',
    cta: 'See CRM and follow-up',
  },
  estimates: {
    title: 'Stop estimates going quiet',
    body: 'Automatic follow-up on every open estimate, and faster quotes so the first good number wins.',
    to: '/services/estimating-software',
    cta: 'See estimating software',
  },
  reviews: {
    title: 'Ask every customer, every time',
    body: 'Review requests go out automatically after each job, so your reputation grows without you remembering to ask.',
    to: '/services/review-automation',
    cta: 'See review automation',
  },
  website: {
    title: 'Turn the website into a booking machine',
    body: 'A smart website that answers questions, captures the lead and books the appointment instead of just sitting there.',
    to: '/services/smart-websites',
    cta: 'See smart websites',
  },
};

const ARTICLE: Record<Headache, { slug: string; title: string }> = {
  'missed-calls': { slug: 'missed-call-revenue-roofers', title: 'What a Missed Call Really Costs a Roofing Company' },
  'follow-up': { slug: 'reactivate-old-leads-crm', title: 'How to Reactivate Old Leads Sitting in Your CRM' },
  estimates: { slug: 'estimate-follow-up-roofing', title: 'Estimate Follow-Up for Roofers: How to Stop Quotes Going Cold' },
  reviews: { slug: 'review-automation-contractors', title: 'Review Automation for Contractors: Ask Every Customer, Every Time' },
  website: { slug: 'smart-website-for-contractors', title: 'What a Smart Website Does That a Brochure Site Cannot' },
};

const CASE_FOR: Record<Headache, string> = {
  'missed-calls': 'teo-roofing',
  'follow-up': 'database-reactivation',
  estimates: 'close-rate',
  reviews: 'teo-roofing',
  website: 'teo-roofing',
};

const INDUSTRY_FOR: Record<Trade, { to: string; label: string }> = {
  roofing: { to: '/industries/home-services', label: 'Roofing and home services' },
  'home-services': { to: '/industries/home-services', label: 'Home services' },
  exterior: { to: '/industries/home-services', label: 'Home services' },
  other: { to: '/industries', label: 'All industries' },
};

/* Same defaults the calculator uses. */
const AVG_JOB = 9500;
const CLOSE = 0.4;
const RECOVER = 0.1;
const fmt$ = (v: number) => `$${Math.round(v).toLocaleString('en-US')}`;

/* ---------------------------------------------------------------- component */

interface JourneyProps {
  tone?: 'platinum' | 'white';
  id?: string;
  headingId?: string;
  h?: 'h1' | 'h2';
  eyebrow?: string;
  title?: React.ReactNode;
  lede?: React.ReactNode;
  /** adds a #calculator anchor so old links keep working on the home page */
  calculatorAlias?: boolean;
}

const GuidedJourney: React.FC<JourneyProps> = ({
  tone = 'platinum',
  id = 'journey',
  headingId = 'journey-heading',
  h = 'h2',
  eyebrow = 'Tell us about your business',
  title = 'Six questions. One honest answer.',
  lede = 'Tap an answer and watch your mountain change. At the end you see what we would fix first and what the missed calls are costing you.',
  calculatorAlias = false,
}) => {
  const [answers, setAnswers] = useState<JourneyAnswers>({});
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [ready, setReady] = useState(false);
  const started = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  // Restore from this tab's session, if any.
  useEffect(() => {
    const a = getJourney();
    if (a.done) {
      setAnswers(a);
      setStep(QUESTIONS.length);
    } else if (a.trade) {
      setAnswers(a);
      const idx = QUESTIONS.findIndex((q) => a[q.key] === undefined);
      setStep(idx === -1 ? QUESTIONS.length : idx);
    }
    setReady(true);
    return () => window.clearTimeout(timer.current);
  }, []);

  const total = QUESTIONS.length;
  const done = step >= total;

  /* the mountain reacts to every answer */
  const missedAnswered = typeof answers.missed === 'number';
  const missed = missedAnswered ? (answers.missed as number) : 4;
  const perYear = missed * 365 * CLOSE * AVG_JOB;
  const recovered = perYear * RECOVER;
  const leak = Math.min(1, Math.max(0.2, (missedAnswered ? missed : 3) / 10));
  const fill = done ? 0.78 : Math.min(0.4, (step / total) * 0.4);
  const peak = done ? 0.8 + 0.7 * Math.min(1, Math.max(0, (Math.log10(Math.max(recovered, 1000)) - 4.3) / 2.2)) : 0.85 + step * 0.03;
  const paramsRef = useRef<Partial<SceneParams>>({});
  paramsRef.current = { leak, fill, peak };

  const choose = useCallback(
    (q: Question, value: string | number) => {
      if (!started.current) {
        started.current = true;
        track('journey_start');
        sound.cue('ring');
      } else {
        sound.cue('answer');
      }
      const next = saveJourney({ [q.key]: value } as Partial<JourneyAnswers>);
      setAnswers(next);
      track('journey_answer', { question: q.key, value });
      setDir(1);
      const nextStep = step + 1;
      // a short beat so the tap registers before the next question slides in
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        setStep(nextStep);
        if (nextStep >= total) {
          saveJourney({ done: true });
          window.dispatchEvent(new Event('svai:journey-done'));
          track('journey_complete', { headache: next.headache, missed: next.missed, trade: next.trade });
          sound.cue('chime');
        }
        panelRef.current?.focus({ preventScroll: true });
      }, 220);
    },
    [step, total],
  );

  const back = () => {
    sound.cue('tick');
    setDir(-1);
    setStep((s) => Math.max(0, Math.min(s, total) - 1));
    if (done) saveJourney({ done: false });
  };

  const restart = () => {
    clearJourney();
    setAnswers({});
    setDir(-1);
    setStep(0);
    started.current = false;
    track('journey_restart');
  };

  const q = QUESTIONS[Math.min(step, total - 1)];
  const headache = answers.headache ?? 'missed-calls';
  const trade = answers.trade ?? 'roofing';
  const first = FIRST[headache];
  const caseStudy = CASE_STUDIES.find((c) => c.id === CASE_FOR[headache]);
  const article = ARTICLE[headache];
  const industry = INDUSTRY_FOR[trade];

  return (
    <Section tone={tone} id={id} labelledBy={headingId}>
      {calculatorAlias && <span id="calculator" className="absolute -top-20" aria-hidden="true" />}
      <SectionHeader eyebrow={eyebrow} id={headingId} as={h} title={title} lede={lede} />

      <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        {/* ------------------------------------------------ question / result */}
        <div className="relative flex min-h-[460px] flex-col overflow-hidden rounded-3xl border border-summit-line bg-white p-5 shadow-[0_18px_50px_rgba(11,20,38,0.08)] sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <ol className="flex flex-1 gap-1.5" aria-label={`Step ${Math.min(step + 1, total)} of ${total}`}>
              {QUESTIONS.map((qq, i) => (
                <li key={qq.key} className="h-1.5 flex-1 overflow-hidden rounded-full bg-summit-line" aria-hidden="true">
                  <span
                    className={`block h-full rounded-full bg-gradient-to-r from-summit-blue to-summit-cyan transition-[width] duration-500 ease-out ${
                      i < step || done ? 'w-full' : i === step ? 'w-1/3' : 'w-0'
                    }`}
                  />
                </li>
              ))}
            </ol>
            <span className="shrink-0 font-display text-[12px] font-bold tabular-nums text-summit-slate">{done ? 'Your result' : `${step + 1} / ${total}`}</span>
          </div>

          <div
            ref={panelRef}
            tabIndex={-1}
            key={done ? 'result' : q.key}
            className={`mt-6 flex flex-1 flex-col outline-none ${dir === 1 ? 'sv-journey-in-r' : 'sv-journey-in-l'}`}
            aria-live="polite"
          >
            {!ready ? null : !done ? (
              <>
                <h3 className="max-w-[560px] font-display text-[24px] font-extrabold leading-[1.15] tracking-tight text-summit-ink sm:text-[30px]">{q.title}</h3>
                <p className="mt-2 text-[15.5px] text-summit-slate">{q.sub}</p>
                <div role="radiogroup" aria-label={q.title} className="mt-6 grid gap-3 sm:grid-cols-2">
                  {q.options.map((o, oi) => {
                    const selected = answers[q.key] === o.value;
                    const wide = q.options.length % 2 === 1 && oi === q.options.length - 1;
                    return (
                      <button
                        key={String(o.value)}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => choose(q, o.value)}
                        className={`group relative flex min-h-[64px] items-center justify-between gap-3 rounded-2xl border-2 px-5 py-4 text-left transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-blue active:scale-[0.985] ${
                          selected ? 'border-summit-blue bg-summit-blue/[0.06]' : 'border-summit-line bg-white hover:-translate-y-0.5 hover:border-summit-blue/50 hover:shadow-[0_10px_28px_rgba(0,102,255,0.12)]'
                        } ${wide ? 'sm:col-span-2' : ''}`}
                      >
                        <span>
                          <span className="block font-display text-[17px] font-bold leading-tight text-summit-ink">{o.label}</span>
                          {o.hint && <span className="mt-0.5 block text-[13px] text-summit-slate">{o.hint}</span>}
                        </span>
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                            selected ? 'border-summit-blue bg-summit-blue text-white' : 'border-summit-line text-transparent group-hover:border-summit-blue/60'
                          }`}
                        >
                          <Check size={14} aria-hidden="true" />
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-auto flex items-center justify-between pt-6">
                  <button
                    type="button"
                    onClick={back}
                    disabled={step === 0}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2 text-[15px] font-semibold text-summit-slate transition-colors hover:text-summit-blue disabled:invisible"
                  >
                    <ArrowLeft size={16} aria-hidden="true" /> Back
                  </button>
                  <p className="text-[13px] text-summit-slate">Stays in this tab. Nothing is sent.</p>
                </div>
              </>
            ) : (
              <Result
                answers={answers}
                setAnswers={setAnswers}
                headline={first}
                perYear={perYear}
                recovered={recovered}
                missed={missed}
                caseStudy={caseStudy}
                article={article}
                industry={industry}
                onBack={back}
                onRestart={restart}
              />
            )}
          </div>
        </div>

        {/* ------------------------------------------------ the mountain reacts */}
        <div className="relative min-h-[280px] overflow-hidden rounded-3xl bg-summit-midnight text-white shadow-[0_24px_60px_rgba(11,20,38,0.25)] lg:min-h-0">
          <SceneLayer
            mode="tile"
            paramsRef={paramsRef}
            className="absolute inset-0"
            fallback={<StaticSummit leak={leak} fill={fill} peak={peak} labels={false} className="absolute inset-x-0 bottom-0 h-[78%] w-full" />}
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(11,20,38,0.5),rgba(11,20,38,0)_28%,rgba(11,20,38,0)_58%,rgba(11,20,38,0.88))]" />
          <div className="relative flex h-full min-h-[280px] flex-col justify-between p-5 sm:p-7">
            <div>
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-summit-cyan">Your summit</p>
              <p className="mt-1 max-w-[300px] text-[14px] leading-snug text-white/75">
                {done ? 'The leaks are filled and the peak has climbed.' : 'Amber pits are your missed calls. Each answer reshapes the mountain.'}
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 text-left">
              <div className="bg-summit-midnight/85 p-4 backdrop-blur">
                <dt className="text-[12px] text-white/60">Missed a year</dt>
                <dd className="mt-1 font-display text-2xl font-extrabold tabular-nums text-[#FFB347]">{(missed * 365).toLocaleString('en-US')}</dd>
              </div>
              <div className="bg-summit-midnight/85 p-4 backdrop-blur">
                <dt className="text-[12px] text-white/60">Walking out the door</dt>
                <dd className="mt-1 font-display text-2xl font-extrabold tabular-nums text-white">{fmt$(perYear)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </Section>
  );
};

/* ---------------------------------------------------------------- result card */

interface ResultProps {
  answers: JourneyAnswers;
  setAnswers: (a: JourneyAnswers) => void;
  headline: { title: string; body: string; to: string; cta: string };
  perYear: number;
  recovered: number;
  missed: number;
  caseStudy?: (typeof CASE_STUDIES)[number];
  article: { slug: string; title: string };
  industry: { to: string; label: string };
  onBack: () => void;
  onRestart: () => void;
}

const linkCard =
  'group flex h-full flex-col rounded-2xl border border-summit-line bg-summit-platinum p-4 transition-colors hover:border-summit-blue/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-blue';

const Result: React.FC<ResultProps> = ({ answers, setAnswers, headline, perYear, recovered, missed, caseStudy, article, industry, onBack, onRestart }) => {
  const [form, setForm] = useState({ name: answers.name ?? '', phone: answers.phone ?? '', email: answers.email ?? '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'sent' | 'error'>('idle');

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || (!form.phone.trim() && !form.email.trim())) return;
    setStatus('loading');
    const next = saveJourney({ name: form.name, phone: form.phone, email: form.email });
    setAnswers(next);
    try {
      const res = await fetch(MAKE_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          message: `Journey answers. ${journeySummary(answers)}. About ${missed} missed calls a day, roughly ${fmt$(perYear)} a year at a ${fmt$(AVG_JOB)} job and a 40 percent close rate.`,
          source: 'journey-result',
          timestamp: new Date().toISOString(),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('sent');
      track('journey_lead_submitted');
    } catch {
      setStatus('error');
    }
  };

  const input =
    'w-full rounded-xl border border-summit-line bg-white px-4 py-3 text-[16px] text-summit-ink placeholder:text-summit-slate/70 focus:border-summit-blue focus:outline-none focus:ring-2 focus:ring-summit-blue/30';

  return (
    <div className="flex flex-1 flex-col">
      <p className="font-display text-[12px] font-bold uppercase tracking-[0.16em] text-summit-blue">What we would fix first</p>
      <h3 className="mt-2 max-w-[560px] font-display text-[26px] font-extrabold leading-[1.12] tracking-tight text-summit-ink sm:text-[32px]">{headline.title}</h3>
      <p className="mt-3 max-w-[560px] text-[16px] leading-relaxed text-summit-slate">{headline.body}</p>

      <div className="mt-5 rounded-2xl border border-summit-blue/20 bg-summit-blue/[0.05] p-5">
        <p className="text-[15.5px] leading-relaxed text-summit-ink">
          You told us about <strong>{missed} missed calls on an average day</strong>. At a {fmt$(AVG_JOB)} average job and a 40% close rate, that is about{' '}
          <strong className="text-[#B45309]">{fmt$(perYear / 12)} a month</strong> walking out the door. If we only helped you win back 10% of it, that is about{' '}
          <strong className="text-[#15803D]">{fmt$(recovered / 12)} a month</strong>.
        </p>
        <p className="mt-2 text-[15px] font-semibold text-summit-ink">What would that do for you, your crew and your family?</p>
        <p className="mt-2 text-[12.5px] text-summit-slate">Arithmetic from your answers, not a promise.</p>
      </div>

      <ul className="mt-5 grid gap-3 sm:grid-cols-3">
        <li>
          <Link to={headline.to} className={linkCard}>
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-summit-blue">Start here</span>
            <span className="mt-1 font-display text-[15px] font-bold leading-snug text-summit-ink">{headline.cta}</span>
            <ArrowRight size={16} className="mt-auto pt-2 text-summit-blue transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </li>
        {caseStudy && (
          <li>
            <Link to="/results" className={linkCard}>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-summit-blue">Real result</span>
              <span className="mt-1 font-display text-[15px] font-bold leading-snug text-summit-ink">{caseStudy.headline}</span>
              <ArrowRight size={16} className="mt-auto pt-2 text-summit-blue transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </li>
        )}
        <li>
          <Link to={`/articles/${article.slug}`} className={linkCard}>
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-summit-blue">Read next</span>
            <span className="mt-1 font-display text-[15px] font-bold leading-snug text-summit-ink">{article.title}</span>
            <ArrowRight size={16} className="mt-auto pt-2 text-summit-blue transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </li>
      </ul>
      <p className="mt-3 text-[13.5px] text-summit-slate">
        More for your trade:{' '}
        <Link to={industry.to} className="font-semibold text-summit-blue underline-offset-4 hover:underline">
          {industry.label}
        </Link>{' '}
        or{' '}
        <Link to="/calculator" className="font-semibold text-summit-blue underline-offset-4 hover:underline">
          fine tune the numbers in the calculator
        </Link>
        .
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={BOOKING_LINKS.book}
          onClick={() => track('journey_book_click')}
          className="inline-flex flex-1 items-center justify-center rounded-xl bg-summit-blue px-6 py-4 font-display text-[16px] font-bold text-white shadow-[0_10px_28px_rgba(0,102,255,0.3)] transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-[#0058dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-blue"
        >
          Book a 30 minute call
        </a>
        <a
          href={COMPANY.phoneHref}
          onClick={() => track('journey_call_click')}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-summit-blue px-6 py-[14px] font-display text-[16px] font-bold text-summit-blue transition-colors hover:bg-summit-blue hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-blue"
        >
          <Phone size={17} aria-hidden="true" /> Call {COMPANY.phone}
        </a>
      </div>

      <details className="mt-5 rounded-2xl border border-summit-line bg-white p-4 open:shadow-sm">
        <summary className="cursor-pointer font-display text-[15px] font-bold text-summit-ink">Want us to reach out instead? Send these answers to a person</summary>
        {status === 'sent' ? (
          <p className="mt-3 text-[15px] text-summit-ink" role="status">
            Thanks. We got your answers and will reach out. You can also book a time above.
          </p>
        ) : (
          <form onSubmit={send} className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="sm:col-span-2">
              <span className="mb-1 block text-[13px] font-semibold text-summit-ink">Your name</span>
              <input className={input} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </label>
            <label>
              <span className="mb-1 block text-[13px] font-semibold text-summit-ink">Mobile phone</span>
              <input className={input} type="tel" autoComplete="tel" inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </label>
            <label>
              <span className="mb-1 block text-[13px] font-semibold text-summit-ink">Email</span>
              <input className={input} type="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </label>
            <p className="text-[12.5px] leading-snug text-summit-slate sm:col-span-2">
              Pressing the button sends your name, contact details and these answers to Summit Systems so someone can follow up. Nothing is sent until you press it. See our{' '}
              <Link to="/privacy-policy" className="underline">
                Privacy Policy
              </Link>
              .
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
              <button
                type="submit"
                disabled={status === 'loading'}
                className="rounded-xl bg-summit-midnight px-5 py-3 font-display text-[15px] font-bold text-white transition-colors hover:bg-summit-midnight-2 disabled:opacity-60"
              >
                {status === 'loading' ? 'Sending' : 'Send my answers'}
              </button>
              <span className="text-[13px] text-summit-slate">Add a phone or an email.</span>
              {status === 'error' && (
                <span className="text-[13px] font-semibold text-[#B91C1C]" role="alert">
                  That did not go through. Please call {COMPANY.phone} or book a call.
                </span>
              )}
            </div>
          </form>
        )}
      </details>

      <div className="mt-auto flex items-center justify-between pt-5">
        <button type="button" onClick={onBack} className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2 text-[15px] font-semibold text-summit-slate hover:text-summit-blue">
          <ArrowLeft size={16} aria-hidden="true" /> Change an answer
        </button>
        <button type="button" onClick={onRestart} className="min-h-[44px] rounded-lg px-2 text-[15px] font-semibold text-summit-slate hover:text-summit-blue">
          Start over
        </button>
      </div>
    </div>
  );
};

export default GuidedJourney;
