'use client';

import { CALCULATOR_PATHS } from './admin-metrics';
import type { EventName } from './events';

function send(event: { n: EventName; p?: string; h?: string }): void {
  const body = JSON.stringify(event);
  if (navigator.sendBeacon) navigator.sendBeacon('/api/e', new Blob([body], { type: 'application/json' }));
  else void fetch('/api/e', { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'application/json' } });
}

/** Sends one anonymous event with navigator.sendBeacon. Nothing is stored in the browser. */
export function track(name: EventName, path: string = window.location.pathname): void {
  try {
    if (path === '/admin' || path.startsWith('/admin/')) return;
    send({ n: name, p: path });
  } catch {
    /* analytics must never break the page */
  }
}

/** Counts a widget load with the host of the site that frames it. Our own preview page is not counted. */
export function trackEmbedLoaded(): void {
  try {
    if (window.self === window.top) return;
    const host = document.referrer ? new URL(document.referrer).hostname : '';
    if (host === window.location.hostname) return;
    send({ n: 'embed_loaded', h: host });
  } catch {
    /* analytics must never break the page */
  }
}

/**
 * Site-wide listeners, installed once:
 * - calculator_used: the first time a visitor changes a calculator field on a page
 *   (every form field on the site belongs to a calculator);
 * - money_kit_click: links to the Money Kit page or its checkout;
 * - guide_cta_click: links from a guide to a calculator or table.
 */
export function installEventTracking(): () => void {
  let usedOn = '';
  const onInput = (e: Event) => {
    const t = e.target as HTMLElement | null;
    if (!t || !t.closest('input, select, textarea') || t.closest('[data-no-track]')) return;
    const path = window.location.pathname;
    if (usedOn === path) return;
    usedOn = path;
    track('calculator_used', path);
  };
  const onClick = (e: MouseEvent) => {
    const a = (e.target as HTMLElement | null)?.closest('a');
    if (!a) return;
    let url: URL;
    try {
      url = new URL(a.getAttribute('href') || '', window.location.href);
    } catch {
      return;
    }
    const here = window.location.pathname;
    if (url.pathname.startsWith('/leaving-australia-money-kit') || url.hostname.endsWith('lemonsqueezy.com')) {
      track('money_kit_click', here);
    } else if (here.startsWith('/guides/') && url.origin === window.location.origin && CALCULATOR_PATHS.has(url.pathname.replace(/\/$/, '') || '/')) {
      track('guide_cta_click', here);
    }
  };
  document.addEventListener('input', onInput, true);
  document.addEventListener('change', onInput, true);
  document.addEventListener('click', onClick, true);
  return () => {
    document.removeEventListener('input', onInput, true);
    document.removeEventListener('change', onInput, true);
    document.removeEventListener('click', onClick, true);
  };
}
