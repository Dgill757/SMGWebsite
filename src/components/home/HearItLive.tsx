import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Phone, Play, RotateCcw } from 'lucide-react';
import RawHtmlBlock from '@/components/RawHtmlBlock';
import { BOOKING_LINKS, COMPANY } from '@/data/company';
import { Section, SectionHeader } from '@/components/layout/Section';
import { Transcript, VoiceBars, useSampleCall } from '@/components/home/CallDemo';

// Voice widget key for the in-browser demo call. The loader script lives in index.html.
const WIDGET_KEY = '8ba094ef-bcf2-4aec-bcef-ee65c95b0492';

type BrowserCallState = 'idle' | 'connecting' | 'active' | 'unavailable';

/** Starts and stops the in-browser demo call through the hidden voice widget. */
function useBrowserCall() {
  const [state, setState] = useState<BrowserCallState>('idle');
  const activeRef = useRef(false);
  const pollRef = useRef<number | undefined>(undefined);
  const mountedRef = useRef(true);

  const findButton = () => document.querySelector('.wcw-state-container') as HTMLElement | null;

  // The widget library loads async. Scan for the hidden widget until it is ready.
  useEffect(() => {
    mountedRef.current = true;
    let tries = 0;
    const id = window.setInterval(() => {
      tries += 1;
      if (window.widgetLib && typeof window.widgetLib.scanWidgets === 'function') {
        window.widgetLib.scanWidgets();
        window.clearInterval(id);
      } else if (tries > 20) {
        window.clearInterval(id);
      }
    }, 500);
    return () => {
      mountedRef.current = false;
      window.clearInterval(id);
      window.clearInterval(pollRef.current);
      // Hang up if the visitor navigates away mid call.
      if (activeRef.current) {
        activeRef.current = false;
        findButton()?.click();
      }
    };
  }, []);

  const toggle = useCallback(() => {
    if (state === 'connecting') return;
    const hangUp = activeRef.current;
    const press = (el: HTMLElement) => {
      el.click();
      activeRef.current = !hangUp;
      if (mountedRef.current) setState(hangUp ? 'idle' : 'active');
    };
    const el = findButton();
    if (el) {
      press(el);
      return;
    }
    // Not ready yet: wait up to 10 seconds, then say so instead of pretending.
    setState('connecting');
    const started = Date.now();
    window.clearInterval(pollRef.current);
    pollRef.current = window.setInterval(() => {
      const found = findButton();
      if (found) {
        window.clearInterval(pollRef.current);
        press(found);
      } else if (Date.now() - started > 10000) {
        window.clearInterval(pollRef.current);
        if (mountedRef.current) setState('unavailable');
      }
    }, 250);
  }, [state]);

  return { state, toggle };
}

const HearItLive: React.FC<{ tone?: 'platinum' | 'white'; showCta?: boolean }> = ({ tone = 'platinum', showCta = true }) => {
  const { shown, playing, play, reduced } = useSampleCall(true);
  const { state, toggle } = useBrowserCall();

  return (
    <Section id="hear-it-live" tone={tone} labelledBy="hear-heading">
      <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <SectionHeader
            eyebrow="Experience Ava first-hand"
            id="hear-heading"
            title="Hear it answer. Right now."
            lede="This is the same kind of receptionist your callers would reach. Ask about a roof leak. Ask to book an inspection. See how it handles a real conversation."
          />

          <a
            href={COMPANY.phoneHref}
            className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-summit-midnight px-6 py-4 font-display text-2xl font-extrabold tracking-tight text-white shadow-[0_14px_36px_rgba(11,20,38,0.28)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-summit-blue sm:text-[28px]"
            aria-label={`Call ${COMPANY.phone} to hear it answer`}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-summit-cyan text-summit-midnight">
              <Phone size={20} aria-hidden="true" />
            </span>
            {COMPANY.phone}
          </a>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={toggle}
              aria-pressed={state === 'active'}
              disabled={state === 'connecting'}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-summit-blue px-4 py-2.5 text-sm font-bold text-summit-blue transition-colors hover:bg-summit-blue hover:text-white disabled:opacity-60"
            >
              {state === 'active' ? <MicOff size={16} aria-hidden="true" /> : <Mic size={16} aria-hidden="true" />}
              {state === 'active' ? 'End browser call' : state === 'connecting' ? 'Connecting...' : 'Or talk to it from your browser'}
            </button>
            <span className="text-sm text-summit-slate" aria-live="polite">
              {state === 'unavailable'
                ? `Demo unavailable, call ${COMPANY.phone}`
                : 'Uses your microphone. Nothing to download.'}
            </span>
          </div>

          <dl className="mt-7 grid max-w-[520px] grid-cols-3 gap-3 border-t border-summit-line pt-5">
            {[
              ['100%', 'of calls answered'],
              ['<1 sec', 'answer time'],
              ['48 to 72 hrs', 'to go live'],
            ].map(([v, l]) => (
              <div key={l}>
                <dd className="font-display text-xl font-extrabold text-summit-ink sm:text-2xl">{v}</dd>
                <dt className="text-[12.5px] text-summit-slate">{l}</dt>
              </div>
            ))}
          </dl>
          {showCta && (
            <p className="mt-5 text-[15px] text-summit-slate">
              Rather talk to a person?{' '}
              <a href={BOOKING_LINKS.book} className="font-bold text-summit-blue underline-offset-4 hover:underline">
                Book a 30 minute call
              </a>
              .
            </p>
          )}

          {/* Hidden voice widget. It is driven by the button above. */}
          <div id="pure-widget-container" aria-hidden="true">
            <RawHtmlBlock html={`<div data-widget-key="${WIDGET_KEY}"></div>`} />
          </div>
          <style>{`
            [data-widget-key="${WIDGET_KEY}"] { position: fixed !important; bottom: -9999px !important; left: -9999px !important; opacity: 0 !important; pointer-events: none !important; z-index: -1 !important; }
            [data-widget-key="${WIDGET_KEY}"] * { pointer-events: auto !important; visibility: visible !important; }
          `}</style>
        </div>

        <div className="rounded-3xl bg-summit-midnight p-5 text-white shadow-[0_24px_60px_rgba(11,20,38,0.25)] sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <p className="font-display text-sm font-bold text-white">Example: a storm call at 9:40 PM</p>
            {!reduced && (
              <button
                type="button"
                onClick={play}
                disabled={playing}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-3 py-2 text-[13px] font-semibold text-white hover:bg-white/10 disabled:opacity-50"
              >
                {playing ? (
                  <>Playing</>
                ) : (
                  <>
                    <RotateCcw size={14} aria-hidden="true" /> Replay
                  </>
                )}
              </button>
            )}
          </div>
          <VoiceBars active={playing} className="mt-4 justify-center" />
          <Transcript shown={shown} className="mt-4" />
          <p className="mt-4 text-[11px] leading-snug text-white/55">
            Scripted example for illustration. It is not a recording of a customer call.
          </p>
        </div>
      </div>
    </Section>
  );
};

export default HearItLive;
