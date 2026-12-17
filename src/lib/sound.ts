/**
 * Opt-in sound. Off by default, never autoplays, off for reduced motion. Everything is generated with WebAudio,
 * no files. The AudioContext is only created inside the click that turns sound on.
 */
import { useSyncExternalStore } from 'react';

const KEY = 'svai.sound';
type Listener = () => void;

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let bed: { stop: () => void } | null = null;
let enabled = false;
const listeners = new Set<Listener>();

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const emit = () => listeners.forEach((l) => l());

function stored(): boolean {
  try {
    return window.localStorage.getItem(KEY) === 'on';
  } catch {
    return false;
  }
}

function ensureCtx(): AudioContext | null {
  if (ctx) return ctx;
  const AC = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);
  return ctx;
}

function startBed() {
  const c = ensureCtx();
  if (!c || !master || bed) return;
  const out = c.createGain();
  out.gain.value = 0.0;
  const lp = c.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 520;
  lp.Q.value = 0.6;
  lp.connect(out);
  out.connect(master);
  // A quiet open fifth that breathes. Low sines, slow detune, slow filter sweep.
  const notes = [55, 82.41, 110, 164.81];
  const oscs = notes.map((f, i) => {
    const o = c.createOscillator();
    o.type = i % 2 ? 'triangle' : 'sine';
    o.frequency.value = f;
    o.detune.value = (i - 1.5) * 4;
    const g = c.createGain();
    g.gain.value = 0.22 / (1 + i * 0.5);
    o.connect(g);
    g.connect(lp);
    o.start();
    return o;
  });
  const lfo = c.createOscillator();
  lfo.frequency.value = 0.07;
  const lfoGain = c.createGain();
  lfoGain.gain.value = 170;
  lfo.connect(lfoGain);
  lfoGain.connect(lp.frequency);
  lfo.start();
  out.gain.linearRampToValueAtTime(0.6, c.currentTime + 3);
  bed = {
    stop: () => {
      const t = c.currentTime;
      out.gain.cancelScheduledValues(t);
      out.gain.setValueAtTime(out.gain.value, t);
      out.gain.linearRampToValueAtTime(0, t + 0.8);
      window.setTimeout(() => {
        oscs.forEach((o) => o.stop());
        lfo.stop();
        out.disconnect();
      }, 900);
      bed = null;
    },
  };
}

function setMaster(v: number, t = 0.4) {
  if (!ctx || !master) return;
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
  master.gain.linearRampToValueAtTime(v, ctx.currentTime + t);
}

export const sound = {
  get enabled() {
    return enabled;
  },
  /** Call from a click handler only. */
  async set(on: boolean) {
    if (on && reducedMotion()) return;
    if (on) {
      const c = ensureCtx();
      if (!c) return;
      if (c.state === 'suspended') await c.resume();
      enabled = true;
      setMaster(0.5, 0.6);
      startBed();
    } else {
      enabled = false;
      setMaster(0, 0.3);
      bed?.stop();
    }
    try {
      window.localStorage.setItem(KEY, on ? 'on' : 'off');
    } catch {
      /* ignore */
    }
    emit();
  },
  /** The remembered preference. It only takes effect after the visitor clicks once this session (browsers need a gesture). */
  remembered: () => !reducedMotion() && stored(),
  /** Resume the remembered preference on the first user gesture. */
  resumeOnGesture() {
    if (!this.remembered() || enabled) return;
    const go = () => {
      window.removeEventListener('pointerdown', go);
      window.removeEventListener('keydown', go);
      void this.set(true);
    };
    window.addEventListener('pointerdown', go, { once: true });
    window.addEventListener('keydown', go, { once: true });
  },
  /** Short cues. They do nothing unless sound is on. */
  cue(kind: 'ring' | 'answer' | 'tick' | 'chime') {
    if (!enabled || !ctx || !master) return;
    const c = ctx;
    const t0 = c.currentTime;
    const tone = (freq: number, start: number, dur: number, vol: number, type: OscillatorType = 'sine') => {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.value = freq;
      g.gain.setValueAtTime(0, t0 + start);
      g.gain.linearRampToValueAtTime(vol, t0 + start + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + start + dur);
      o.connect(g);
      g.connect(master!);
      o.start(t0 + start);
      o.stop(t0 + start + dur + 0.05);
    };
    if (kind === 'ring') {
      // classic two-tone ring, two bursts
      [0, 0.55].forEach((s) => {
        tone(440, s, 0.4, 0.06);
        tone(480, s, 0.4, 0.06);
      });
    } else if (kind === 'answer') {
      tone(660, 0, 0.18, 0.07);
      tone(880, 0.12, 0.3, 0.07);
    } else if (kind === 'tick') {
      tone(1200, 0, 0.06, 0.035, 'triangle');
    } else {
      tone(523.25, 0, 0.5, 0.06);
      tone(659.25, 0.1, 0.5, 0.06);
      tone(783.99, 0.2, 0.7, 0.06);
    }
  },
  subscribe(l: Listener) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};

export function useSoundEnabled(): boolean {
  return useSyncExternalStore(sound.subscribe, () => sound.enabled, () => false);
}
