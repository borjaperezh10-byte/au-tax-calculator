// First-party, cookieless product events (no cookies, no storage, no IP, no user id).
// Shared by the browser tracker, the /api/e endpoint and the /admin/product tab.

export const EVENTS = [
  'calculator_used',
  'guide_cta_click',
  'money_kit_click',
  'cookie_consent_accept',
  'cookie_consent_reject',
  'embed_loaded',
] as const;
export type EventName = (typeof EVENTS)[number];

export const EVENT_LABELS: Record<EventName, string> = {
  calculator_used: 'Calculator used',
  guide_cta_click: 'Guide → calculator clicks',
  money_kit_click: 'Money Kit clicks',
  cookie_consent_accept: 'Cookies accepted',
  cookie_consent_reject: 'Cookies rejected',
  embed_loaded: 'Embed loaded',
};

export function isEventName(v: unknown): v is EventName {
  return typeof v === 'string' && (EVENTS as readonly string[]).includes(v);
}

/** Keys: a daily total per event, and a monthly hash of counts per page (or per embedding site). */
export const dayKey = (e: EventName, date: string) => 'ev:' + e + ':' + date;
export const monthPathsKey = (e: EventName, month: string) => 'ev:' + e + ':paths:' + month;

/** Keeps a short, safe path: no query string, at most 120 characters. */
export function cleanPath(p: unknown): string {
  if (typeof p !== 'string') return '';
  const path = p.split(/[?#]/)[0].slice(0, 120);
  return /^\/[A-Za-z0-9\-_/.~%]*$/.test(path) ? path : '';
}

/** Keeps a plain host name, at most 100 characters. */
export function cleanHost(h: unknown): string {
  return typeof h === 'string' && h.length <= 100 && /^[a-z0-9.-]+$/i.test(h) ? h.toLowerCase() : '';
}

const BOT_UA = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|monitor|curl|wget|python|node-fetch|axios/i;
export function isBotUserAgent(ua: string | null): boolean {
  return !ua || BOT_UA.test(ua);
}
