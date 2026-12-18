// Cloudflare Web Analytics (RUM beacon) through the GraphQL Analytics API.
// The site is DNS-only on Cloudflare, so only the beacon dataset exists: it has no bot
// score, and it only counts browsers that run JavaScript.

const SITE_TAG = process.env.CF_SITE_TAG || 'de781a02aeee405b9380b074e9d3ffbd';
const DAY_MS = 86_400_000;

export type CfDay = { date: string; views: number; visits: number };
export type CfRow = { key: string; views: number; visits: number };

export function cfConfigured(): boolean {
  return !!(process.env.CF_API_TOKEN && process.env.CF_ACCOUNT_ID);
}

type Group = { count?: number; sum?: { visits?: number }; dimensions?: Record<string, string> };

async function rum(days: number, dimension: string, extraFilter: string, limit: number, orderBy: string): Promise<Group[]> {
  const token = process.env.CF_API_TOKEN;
  const account = process.env.CF_ACCOUNT_ID;
  if (!token || !account) throw new Error('setup');
  const start = new Date(Date.now() - (days - 1) * DAY_MS);
  const from = start.toISOString().slice(0, 10) + 'T00:00:00Z';
  const to = new Date().toISOString();
  const query =
    'query($acc:String!,$tag:String!,$from:Time!,$to:Time!){viewer{accounts(filter:{accountTag:$acc}){' +
    'rumPageloadEventsAdaptiveGroups(limit:' +
    limit +
    ',filter:{AND:[{datetime_geq:$from,datetime_leq:$to},{siteTag:$tag}' +
    extraFilter +
    ']},orderBy:[' +
    orderBy +
    ']){count sum{visits} dimensions{' +
    dimension +
    '}}}}}';
  const res = await fetch('https://api.cloudflare.com/client/v4/graphql', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables: { acc: account, tag: SITE_TAG, from, to } }),
    cache: 'no-store',
  });
  const j = await res.json();
  if (j.errors && j.errors.length) throw new Error(String(j.errors[0].message));
  return j?.data?.viewer?.accounts?.[0]?.rumPageloadEventsAdaptiveGroups ?? [];
}

// The API has no "not like" filter, so visits to /admin are fetched separately and subtracted.
const ADMIN_FILTER = ',{requestPath_like:"/admin%"}';

/** Page views and visits per day for the last `days` days (oldest first), without /admin. */
export async function cfDaily(days: number): Promise<CfDay[]> {
  const [all, admin] = await Promise.all([
    rum(days, 'date', '', 400, 'date_ASC'),
    rum(days, 'date', ADMIN_FILTER, 400, 'date_ASC'),
  ]);
  const map = new Map<string, CfDay>();
  for (const g of all) {
    const d = g.dimensions?.date ?? '';
    map.set(d, { date: d, views: g.count ?? 0, visits: g.sum?.visits ?? 0 });
  }
  for (const g of admin) {
    const row = map.get(g.dimensions?.date ?? '');
    if (row) {
      row.views = Math.max(0, row.views - (g.count ?? 0));
      row.visits = Math.max(0, row.visits - (g.sum?.visits ?? 0));
    }
  }
  const start = new Date(Date.now() - (days - 1) * DAY_MS);
  const rows: CfDay[] = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(start.getTime() + i * DAY_MS).toISOString().slice(0, 10);
    rows.push(map.get(d) ?? { date: d, views: 0, visits: 0 });
  }
  return rows;
}

export type CfHit = { path: string; referrer: string; browser: string; country: string; views: number; visits: number };

/**
 * Page views and visits for the last `days` days grouped by path, referrer host, browser
 * and country together, without /admin. One request feeds every breakdown table.
 */
export async function cfHits(days: number): Promise<CfHit[]> {
  const groups = await rum(days, 'requestPath refererHost userAgentBrowser countryName', '', 5000, 'count_DESC');
  return groups
    .map((g) => ({
      path: g.dimensions?.requestPath ?? '',
      referrer: g.dimensions?.refererHost ?? '',
      browser: g.dimensions?.userAgentBrowser ?? '',
      country: g.dimensions?.countryName ?? '',
      views: g.count ?? 0,
      visits: g.sum?.visits ?? 0,
    }))
    .filter((h) => !(h.path === '/admin' || h.path.startsWith('/admin/')));
}

/** Sums hits by a key, most viewed first. */
export function groupHits(hits: CfHit[], key: (h: CfHit) => string): CfRow[] {
  const map = new Map<string, CfRow>();
  for (const h of hits) {
    const k = key(h);
    const row = map.get(k) ?? { key: k, views: 0, visits: 0 };
    row.views += h.views;
    row.visits += h.visits;
    map.set(k, row);
  }
  return [...map.values()].sort((a, b) => b.views - a.views || b.visits - a.visits);
}
