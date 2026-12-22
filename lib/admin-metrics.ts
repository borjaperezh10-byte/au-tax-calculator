// Pure helpers for the /admin dashboard (no network, no Next.js imports), so they can
// be unit-tested with `node --test`.

export type Metric = { clicks: number; impressions: number; position: number };
export type DatedMetric = Metric & { date: string };
export type KeyedMetric = Metric & { key: string };

const DAY_MS = 86_400_000;

export function addDays(date: string, n: number): string {
  return new Date(Date.parse(date + 'T00:00:00Z') + n * DAY_MS).toISOString().slice(0, 10);
}

/** Sums clicks and impressions and averages position weighted by impressions. */
export function sumMetrics(rows: Metric[]): Metric {
  let clicks = 0;
  let impressions = 0;
  let weighted = 0;
  for (const r of rows) {
    clicks += r.clicks;
    impressions += r.impressions;
    weighted += r.position * r.impressions;
  }
  return { clicks, impressions, position: impressions > 0 ? weighted / impressions : 0 };
}

/**
 * Compares the `days` days before a milestone with the `days` days from the milestone
 * on. `lastDataDate` is the most recent day with Search Console data; when the "after"
 * window is not over yet, `complete` is false and `afterDays` says how many days it has.
 */
export function beforeAfter(rows: DatedMetric[], date: string, days: number, lastDataDate: string) {
  const beforeStart = addDays(date, -days);
  const afterEnd = addDays(date, days - 1);
  const before = sumMetrics(rows.filter((r) => r.date >= beforeStart && r.date < date));
  const after = sumMetrics(rows.filter((r) => r.date >= date && r.date <= afterEnd && r.date <= lastDataDate));
  const end = afterEnd < lastDataDate ? afterEnd : lastDataDate;
  const afterDays = end < date ? 0 : Math.round((Date.parse(end) - Date.parse(date)) / DAY_MS) + 1;
  return { before, after, afterDays, complete: afterEnd <= lastDataDate };
}

export const POSITION_BANDS = ['1-3', '4-10', '11-30', '31+'] as const;
export type PositionBand = (typeof POSITION_BANDS)[number];

export function positionBand(position: number): PositionBand {
  if (position < 3.5) return '1-3';
  if (position < 10.5) return '4-10';
  if (position < 30.5) return '11-30';
  return '31+';
}

/** Number of queries and their impressions and clicks in each position band. */
export function bandDistribution(rows: KeyedMetric[]) {
  const out = Object.fromEntries(POSITION_BANDS.map((b) => [b, { queries: 0, impressions: 0, clicks: 0 }])) as Record<
    PositionBand,
    { queries: number; impressions: number; clicks: number }
  >;
  for (const r of rows) {
    if (r.position <= 0) continue;
    const b = out[positionBand(r.position)];
    b.queries += 1;
    b.impressions += r.impressions;
    b.clicks += r.clicks;
  }
  return out;
}

export type Mover = {
  key: string;
  cur: Metric | null;
  prev: Metric | null;
  /** Positive when the position improved (moved up the page), in places. */
  positionGain: number | null;
  impressionsDelta: number;
  clicksDelta: number;
};

/** Joins two periods by key and computes the changes, keeping keys with at least `minImpressions` in either period. */
export function compareKeyed(cur: KeyedMetric[], prev: KeyedMetric[], minImpressions = 0): Mover[] {
  const a = new Map(cur.map((r) => [r.key, r]));
  const b = new Map(prev.map((r) => [r.key, r]));
  const keys = new Set([...a.keys(), ...b.keys()]);
  const out: Mover[] = [];
  for (const key of keys) {
    const c = a.get(key) ?? null;
    const p = b.get(key) ?? null;
    if (Math.max(c?.impressions ?? 0, p?.impressions ?? 0) < minImpressions) continue;
    out.push({
      key,
      cur: c,
      prev: p,
      positionGain: c && p && c.position > 0 && p.position > 0 ? p.position - c.position : null,
      impressionsDelta: (c?.impressions ?? 0) - (p?.impressions ?? 0),
      clicksDelta: (c?.clicks ?? 0) - (p?.clicks ?? 0),
    });
  }
  return out;
}

export const CLUSTERS = ['Salary pages', 'Hourly pages', 'Guides', 'Calculators and tables', 'Other'] as const;
export type Cluster = (typeof CLUSTERS)[number];

export const CALCULATOR_PATHS = new Set([
  '/',
  '/hecs-help-repayment',
  '/hourly-to-salary-calculator',
  '/88-days-calculator',
  '/salary-table',
  '/tax-brackets',
  '/fortnightly-tax-table',
  '/weekly-tax-table',
  '/working-holiday-maker',
]);

/** Accepts a full URL or a path. */
export function pathOf(urlOrPath: string): string {
  let p = urlOrPath;
  const m = /^https?:\/\/[^/]+(.*)$/.exec(p);
  if (m) p = m[1] || '/';
  p = p.split(/[?#]/)[0] || '/';
  if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
  return p;
}

export function clusterOf(urlOrPath: string): Cluster {
  const p = pathOf(urlOrPath);
  if (p.startsWith('/salary/')) return 'Salary pages';
  if (p.startsWith('/hourly/')) return 'Hourly pages';
  if (p === '/guides' || p.startsWith('/guides/')) return 'Guides';
  if (CALCULATOR_PATHS.has(p)) return 'Calculators and tables';
  return 'Other';
}

export function aggregateClusters(rows: KeyedMetric[]): Record<Cluster, Metric & { pages: number }> {
  const groups = new Map<Cluster, KeyedMetric[]>();
  for (const r of rows) {
    const c = clusterOf(r.key);
    groups.set(c, [...(groups.get(c) ?? []), r]);
  }
  return Object.fromEntries(
    CLUSTERS.map((c) => {
      const g = groups.get(c) ?? [];
      return [c, { ...sumMetrics(g), pages: g.length }];
    }),
  ) as Record<Cluster, Metric & { pages: number }>;
}

/** True for referrer hosts that are neither empty, Google, nor the site itself. */
export function isExternalReferrer(host: string, siteHost = 'auincometax.com'): boolean {
  const h = host.trim().toLowerCase().replace(/^www\./, '');
  if (!h) return false;
  if (h === siteHost || h.endsWith('.' + siteHost)) return false;
  if (/(^|\.)google\.[a-z.]+$/.test(h) || h === 'google') return false;
  return true;
}

/** Browsers that real visitors do not report: no user agent, headless Chrome and similar. */
export function isSuspiciousBrowser(browser: string): boolean {
  const b = browser.trim().toLowerCase();
  return b === '' || b === 'unknown' || b.includes('headless') || b.includes('bot') || b.includes('crawler') || b.includes('spider');
}
