import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Phone, Play, RotateCcw } from 'lucide-react';
import RawHtmlBlock from '@/components/RawHtmlBlock';
import { COMPANY } from '@/data/company';
import { Transcript, VoiceBars, useSampleCall } from '@/components/home/CallDemo';

// Voice widget key for the in-browser demo call. The loader script lives in index.html.
const WIDGET_KEY = '8ba094ef-bcf2-4aec-bcef-ee65c95b0492';

type BrowserCallState = 'idle' | 'active' | 'unavailable';

/** Starts and stops the in-browser demo call through the hidden voice widget. */
function useBrowserCall() {
  const [state, setState] = useState<BrowserCallState>('idle');
  const activeRef = useRef(false);

  // The widget library loads async. Scan for the hidden widget until it is ready.
  useEffect(() => {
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
    return () => window.clearInterval(id);
  }, []);

  const toggle = useCallback(() => {
    const el = document.querySelector('.wcw-state-container') as HTMLElement | null;
    if (!el) {
      setState('unavailable');
      return;
    }
    el.click();
    activeRef.current = !activeRef.current;
    setState(activeRef.current ? 'active' : 'idle');
  }, []);

  return { state, toggle };
}

const HearItLive: React.FC = () => {
  const { shown, playing, play, reduced } = useSampleCall(true);
  const { state, toggle } = useBrowserCall();

  return (
    <section id="hear-it-live" aria-labelledby="hear-heading" className="scroll-mt-20 relative overflow-hidden bg-summit-midnight py-20 text-white sm:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_20%_30%,rgba(0,102,255,0.22),transparent_70%)]" />
      <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-summit-cyan">Hear it live</p>
          <h2 id="hear-heading" className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            Do not take our word for it. Call it.
          </h2>
          <p className="mt-4 max-w-[520px] text-lg leading-relaxed text-white/75">
            This is the same kind of receptionist your callers would reach. Ask about a roof leak. Ask to book an
            inspection. See how it handles a real conversation.
          </p>

          <a
            href={COMPANY.phoneHref}
            className="mt-7 inline-flex items-center gap-3 rounded-xl bg-summit-cyan px-6 py-4 font-display text-2xl font-extrabold tracking-tight text-summit-midnight transition-transform hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-[28px]"
            aria-label={`Call ${COMPANY.phone} to hear it answer`}
          >
            <Phone size={26} aria-hidden="true" />
            {COMPANY.phone}
          </a>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={toggle}
              aria-pressed={state === 'active'}
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              {state === 'active' ? <MicOff size={16} aria-hidden="true" /> : <Mic size={16} aria-hidden="true" />}
              {state === 'active' ? 'End browser call' : 'Or talk to it from your browser'}
            </button>
            <span className="text-sm text-white/65" aria-live="polite">
              {state === 'unavailable'
                ? `Browser calling is not available right now. Please call ${COMPANY.phone}.`
                : 'Uses your microphone. Nothing to download.'}
            </span>
          </div>

          {/* Hidden voice widget. It is driven by the button above. */}
          <div id="pure-widget-container" aria-hidden="true">
            <RawHtmlBlock html={`<div data-widget-key="${WIDGET_KEY}"></div>`} />
          </div>
          <style>{`
            [data-widget-key="${WIDGET_KEY}"] { position: fixed !important; bottom: -9999px !important; left: -9999px !important; opacity: 0 !important; pointer-events: none !important; z-index: -1 !important; }
            [data-widget-key="${WIDGET_KEY}"] * { pointer-events: auto !important; visibility: visible !important; }
          `}</style>
        </div>

        <div className="rounded-2xl border border-white/15 bg-summit-midnight-2/90 p-5 sm:p-7">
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
    </section>
  );
};

export default HearItLive;
