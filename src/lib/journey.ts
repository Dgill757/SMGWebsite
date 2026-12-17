/**
 * The visitor's answers to "Tell us about your business". Kept in sessionStorage only (cleared when the tab closes),
 * used to pre-fill the calculator and the contact form. Nothing here is sent anywhere unless the visitor presses
 * the explicit send button on the result card.
 */

export const MAKE_WEBHOOK_URL = 'https://hook.us1.make.com/z4gfd71t668ji99fhqbiwazr82986xb7';

export type Trade = 'roofing' | 'home-services' | 'exterior' | 'other';
export type Headache = 'missed-calls' | 'follow-up' | 'estimates' | 'reviews' | 'website';

export interface JourneyAnswers {
  trade?: Trade;
  team?: string;
  handling?: string;
  /** missed calls on an average day */
  missed?: number;
  headache?: Headache;
  timing?: string;
  /** set only when the visitor types them in */
  name?: string;
  phone?: string;
  email?: string;
  done?: boolean;
}

const KEY = 'svai.journey';

export function getJourney(): JourneyAnswers {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(window.sessionStorage.getItem(KEY) || '{}') as JourneyAnswers;
  } catch {
    return {};
  }
}

export function saveJourney(patch: Partial<JourneyAnswers>): JourneyAnswers {
  const next = { ...getJourney(), ...patch };
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage can be blocked, the experience still works */
  }
  return next;
}

export function clearJourney() {
  try {
    window.sessionStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}

/** Pushes to window.dataLayer only if the site already has one. No new trackers. */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;
  const dl = (window as Window & { dataLayer?: unknown[] }).dataLayer;
  if (Array.isArray(dl)) dl.push({ event, ...params });
}

export const TRADE_LABEL: Record<Trade, string> = {
  roofing: 'Roofing',
  'home-services': 'HVAC, plumbing or electrical',
  exterior: 'Remodeling or exterior',
  other: 'Something else',
};

export const HEADACHE_LABEL: Record<Headache, string> = {
  'missed-calls': 'Missed calls',
  'follow-up': 'Follow-up',
  estimates: 'Estimates',
  reviews: 'Reviews',
  website: 'My website',
};

/** Short plain summary used to pre-fill the contact form. */
export function journeySummary(a: JourneyAnswers): string {
  const parts: string[] = [];
  if (a.trade) parts.push(`Trade: ${TRADE_LABEL[a.trade]}`);
  if (a.team) parts.push(`Team: ${a.team}`);
  if (a.handling) parts.push(`Calls today: ${a.handling}`);
  if (typeof a.missed === 'number') parts.push(`Missed calls a day: about ${a.missed}`);
  if (a.headache) parts.push(`Biggest headache: ${HEADACHE_LABEL[a.headache]}`);
  if (a.timing) parts.push(`Timing: ${a.timing}`);
  return parts.join('. ');
}
