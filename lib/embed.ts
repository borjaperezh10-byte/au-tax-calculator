/** Embeddable calculators: the pages under /embed and the HTML that other sites paste. */

const SITE_URL = 'https://www.auincometax.com';

export const EMBED_WIDGETS = [
  {
    path: '/embed/income-tax-calculator',
    height: 430,
    name: 'Income tax calculator',
    title: 'Australian Income Tax Calculator 2026-27',
    blurb: 'For Australian residents: a yearly, fortnightly or weekly salary, with or without a HECS-HELP debt.',
  },
  {
    path: '/embed/whm-calculator',
    height: 450,
    name: 'Working holiday tax calculator',
    title: 'Working Holiday Tax Calculator 2026-27',
    blurb: 'For visa 417 and 462 holders: an hourly rate and hours, or a weekly, fortnightly or yearly amount, and the weeks worked.',
  },
] as const;

export type EmbedWidget = (typeof EMBED_WIDGETS)[number];

export const isEmbedPath = (path: string | null): boolean => !!path && path.startsWith('/embed/');

/**
 * HTML for other sites. The credit link uses the site name and rel="nofollow" on purpose: Google's
 * spam policies list keyword-rich links in widgets distributed across sites as link spam.
 * https://developers.google.com/search/docs/essentials/spam-policies#link-spam
 */
export function embedCode(w: EmbedWidget): string {
  return `<iframe src="${SITE_URL}${w.path}" width="100%" height="${w.height}" style="border:1px solid #e2e8f0;border-radius:12px;max-width:480px;" loading="lazy" title="${w.title}"></iframe>
<p style="font-size:12px;margin-top:6px;">Calculator by <a href="${SITE_URL}/" target="_blank" rel="nofollow noopener">auincometax.com</a></p>`;
}
