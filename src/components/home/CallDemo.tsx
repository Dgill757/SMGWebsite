import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Phone, Play, RotateCcw } from 'lucide-react';
import { COMPANY } from '@/data/company';

export interface CallLine {
  who: 'ava' | 'caller';
  text: string;
}

// Scripted example for illustration. It is not a recording.
export const SAMPLE_CALL: CallLine[] = [
  { who: 'ava', text: 'Thanks for calling. You have reached the office. This is Ava. How can I help?' },
  { who: 'caller', text: 'Hi. Water is coming through my ceiling after the storm.' },
  { who: 'ava', text: 'I am sorry. Let us get someone out. Is it dripping right now?' },
  { who: 'caller', text: 'Yes. In the hallway.' },
  { who: 'ava', text: 'Got it. I can book an inspection tomorrow at 8 AM or 1 PM. Which works?' },
  { who: 'caller', text: '8 AM.' },
  { who: 'ava', text: 'Booked. You will get a text to confirm. What is the best number for the crew to reach you?' },
];

const BAR_COUNT = 28;

export function VoiceBars({ active, className = '' }: { active: boolean; className?: string }) {
  return (
    <div
      className={`summit-bars flex h-12 items-center gap-[3px] ${className}`}
      data-active={active}
      data-idle="true"
      aria-hidden="true"
    >
      {Array.from({ length: BAR_COUNT }).map((_, i) => {
        // deterministic pseudo-random so server and client agree and bars look organic
        const d = ((i * 37) % 11) / 11;
        return (
          <span
            key={i}
            className="summit-bar"
            style={{
              animationDelay: `${-d * 1.1}s`,
              animationDuration: `${0.8 + d * 0.7}s`,
              opacity: 0.45 + ((i * 13) % 7) / 14,
            }}
          />
        );
      })}
    </div>
  );
}

/** Plays the scripted example line by line. Shows all lines at once when motion is reduced. */
export function useSampleCall(startFull = false) {
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [shown, setShown] = useState(reduced || startFull ? SAMPLE_CALL.length : 0);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const clear = () => window.clearTimeout(timer.current);

  const step = useCallback((n: number) => {
    setShown(n);
    if (n >= SAMPLE_CALL.length) {
      setPlaying(false);
      return;
    }
    const delay = 900 + SAMPLE_CALL[n].text.length * 22;
    timer.current = window.setTimeout(() => step(n + 1), delay);
  }, []);

  const play = useCallback(() => {
    clear();
    setPlaying(true);
    step(1);
  }, [step]);

  const reset = useCallback(() => {
    clear();
    setPlaying(false);
    setShown(0);
  }, []);

  useEffect(() => clear, []);

  return { shown, playing, play, reset, done: shown >= SAMPLE_CALL.length, reduced };
}

export function Transcript({ shown, className = '' }: { shown: number; className?: string }) {
  return (
    <div role="log" aria-live="polite" aria-label="Example call transcript" className={`space-y-2.5 ${className}`}>
      {SAMPLE_CALL.slice(0, shown).map((line, i) => (
        <div key={i} className={`flex ${line.who === 'ava' ? 'justify-start' : 'justify-end'}`}>
          <div
            className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-[13.5px] leading-snug ${
              line.who === 'ava'
                ? 'rounded-bl-sm bg-summit-blue text-white'
                : 'rounded-br-sm bg-white/10 text-white/90'
            }`}
          >
            <span className="mb-0.5 block text-[10px] font-semibold uppercase tracking-wider opacity-70">
              {line.who === 'ava' ? 'Ava' : 'Caller'}
            </span>
            {line.text}
          </div>
        </div>
      ))}
      {shown >= SAMPLE_CALL.length && (
        <div className="flex items-center gap-2 rounded-xl border border-summit-cyan/40 bg-summit-cyan/10 px-3 py-2 text-[13px] font-semibold text-summit-cyan">
          Booked: roof inspection, tomorrow 8:00 AM. Text sent. Added to your CRM.
        </div>
      )}
    </div>
  );
}

/** The featured "call and hear it answer" card used in the hero. */
export function CallCard() {
  const { shown, playing, play, reduced } = useSampleCall();

  return (
    <div className="w-full rounded-2xl border border-white/15 bg-summit-midnight-2/90 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur sm:p-6">
      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-summit-cyan">
        <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
          <span className="absolute inset-0 rounded-full bg-summit-cyan" />
          <span className="summit-ring" />
        </span>
        Live demo line, open 24/7
      </div>

      <p className="mt-3 font-display text-lg font-bold leading-snug text-white sm:text-xl">
        Call it. Hear it answer, ask about a roof, and book the job.
      </p>

      <a
        href={COMPANY.phoneHref}
        className="group relative mt-4 flex items-center justify-center gap-3 rounded-xl bg-summit-cyan px-5 py-4 font-display text-2xl font-extrabold tracking-tight text-summit-midnight transition-transform hover:scale-[1.015] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-[28px]"
        aria-label={`Call ${COMPANY.phone} to hear it answer`}
      >
        <Phone size={26} aria-hidden="true" />
        {COMPANY.phone}
      </a>

      <VoiceBars active={playing} className="mt-5 justify-center" />

      <div className="mt-4 min-h-[44px]">
        {shown === 0 ? (
          <p className="text-center text-sm text-white/70">
            Not near a phone? Play a short example of a storm call.
          </p>
        ) : (
          <Transcript shown={shown} className="max-h-[260px] overflow-y-auto pr-1" />
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-[11px] leading-snug text-white/55">Scripted example for illustration. Call the number for the real thing.</p>
        {!reduced && (
          <button
            type="button"
            onClick={play}
            disabled={playing}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/25 px-3 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-white/10 disabled:opacity-50"
          >
            {shown === 0 ? (
              <>
                <Play size={14} aria-hidden="true" /> Play example
              </>
            ) : (
              <>
                <RotateCcw size={14} aria-hidden="true" /> {playing ? 'Playing' : 'Replay'}
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
