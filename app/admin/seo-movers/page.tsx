import { redirect } from 'next/navigation';
import { getAdminEmail } from '@/lib/admin-auth';
import { gscConfigured, isoDaysAgo, searchAnalytics, type Row } from '@/lib/gsc';
import {
  aggregateClusters,
  bandDistribution,
  CLUSTERS,
  compareKeyed,
  pathOf,
  POSITION_BANDS,
  type KeyedMetric,
  type Mover,
} from '@/lib/admin-metrics';
import AdminNav from '../nav';

export const dynamic = 'force-dynamic';

const BOX = 'rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4';
const H2 = 'font-semibold text-slate-900 dark:text-white mb-1';
const NOTE = 'text-xs text-slate-500 dark:text-slate-400 mb-3';
const TH = 'pb-2 pr-3 font-medium';
const fmt = (n: number) => Math.round(n).toLocaleString('en-AU');
const pos = (n: number | undefined) => (n ? n.toFixed(1) : '–');
const MIN_OPTIONS = [1, 3, 5, 10, 20];

function signed(n: number, digits = 0): string {
  return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n).toFixed(digits);
}

function tone(n: number): string {
  return n > 0 ? 'text-green-700 dark:text-green-400' : n < 0 ? 'text-red-700 dark:text-red-400' : 'text-slate-500 dark:text-slate-400';
}

const keyed = (rows: Row[], key: (k: string) => string = (k) => k): KeyedMetric[] =>
  rows.map((r) => ({ key: key(r.keys?.[0] ?? ''), clicks: r.clicks, impressions: r.impressions, position: r.position }));

function MoversTable({ title, rows, keyLabel }: { title: string; rows: Mover[]; keyLabel: string }) {
  return (
    <section className={BOX}>
      <h3 className="font-semibold text-slate-900 dark:text-white mb-3">{title}</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              <th className={TH}>{keyLabel}</th>
              <th className={TH + ' text-right'}>Pos. before → now</th>
              <th className={TH + ' text-right'}>Impr. before → now</th>
              <th className="pb-2 font-medium text-right">Clicks</th>
            </tr>
          </thead>
          <tbody className="text-slate-700 dark:text-slate-300">
            {rows.length === 0 && (
              <tr>
                <td colSpan={4} className="py-3 text-slate-500 dark:text-slate-400">
                  Nothing here with the current minimum of impressions.
                </td>
              </tr>
            )}
            {rows.map((m) => (
              <tr key={m.key} className="border-t border-slate-100 dark:border-slate-700">
                <td className="py-1.5 pr-3 break-all">{m.key}</td>
                <td className="py-1.5 pr-3 text-right tabular-nums whitespace-nowrap">
                  {pos(m.prev?.position) + ' → ' + pos(m.cur?.position)}
                  {m.positionGain !== null && Math.abs(m.positionGain) >= 0.05 && (
                    <span className={'ml-1 text-xs ' + tone(m.positionGain)}>({signed(m.positionGain, 1)})</span>
                  )}
                  {m.prev === null && <span className="ml-1 text-xs text-blue-600 dark:text-blue-400">new</span>}
                  {m.cur === null && <span className="ml-1 text-xs text-slate-400">gone</span>}
                </td>
                <td className="py-1.5 pr-3 text-right tabular-nums whitespace-nowrap">
                  {fmt(m.prev?.impressions ?? 0) + ' → ' + fmt(m.cur?.impressions ?? 0)}
                  <span className={'ml-1 text-xs ' + tone(m.impressionsDelta)}>({signed(m.impressionsDelta)})</span>
                </td>
                <td className="py-1.5 text-right tabular-nums whitespace-nowrap">
                  {fmt(m.prev?.clicks ?? 0) + ' → ' + fmt(m.cur?.clicks ?? 0)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/** Up: position gains first (then new keys by impressions). Down: losses first (then keys that disappeared). */
function split(movers: Mover[], limit = 15) {
  const up = movers
    .filter((m) => (m.positionGain ?? 0) > 0.05 || (m.prev === null && m.cur !== null))
    .sort((a, b) => (b.positionGain ?? 0) - (a.positionGain ?? 0) || b.impressionsDelta - a.impressionsDelta)
    .slice(0, limit);
  const down = movers
    .filter((m) => (m.positionGain ?? 0) < -0.05 || (m.cur === null && m.prev !== null))
    .sort((a, b) => (a.positionGain ?? 0) - (b.positionGain ?? 0) || a.impressionsDelta - b.impressionsDelta)
    .slice(0, limit);
  return { up, down };
}

export default async function SeoMoversPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  if (!(await getAdminEmail())) redirect('/admin/login');

  if (!gscConfigured()) {
    return (
      <main>
        <AdminNav current="seo-movers" />
        <div className="max-w-3xl mx-auto px-4 py-10 text-sm text-slate-600 dark:text-slate-300">
          Search Console is not connected yet. Add <code>GSC_SERVICE_ACCOUNT_JSON</code> in Vercel first.
        </div>
      </main>
    );
  }

  const sp = await searchParams;
  const minParam = Number(Array.isArray(sp.min) ? sp.min[0] : sp.min);
  const min = MIN_OPTIONS.includes(minParam) ? minParam : 3;

  // Search Console data lags 2 to 3 days, so every window ends 3 days ago.
  const cur28 = { startDate: isoDaysAgo(30), endDate: isoDaysAgo(3) };
  const prev28 = { startDate: isoDaysAgo(58), endDate: isoDaysAgo(31) };
  const cur7 = { startDate: isoDaysAgo(9), endDate: isoDaysAgo(3) };
  const prev7 = { startDate: isoDaysAgo(16), endDate: isoDaysAgo(10) };

  let error = '';
  let q28: KeyedMetric[] = [];
  let q28p: KeyedMetric[] = [];
  let q7: KeyedMetric[] = [];
  let q7p: KeyedMetric[] = [];
  let p7: KeyedMetric[] = [];
  let p7p: KeyedMetric[] = [];
  let pg28: KeyedMetric[] = [];
  let pg28p: KeyedMetric[] = [];
  try {
    const page = (k: string) => pathOf(k);
    const r = await Promise.all([
      searchAnalytics({ ...cur28, dimensions: ['query'], rowLimit: 5000 }),
      searchAnalytics({ ...prev28, dimensions: ['query'], rowLimit: 5000 }),
      searchAnalytics({ ...cur7, dimensions: ['query'], rowLimit: 5000 }),
      searchAnalytics({ ...prev7, dimensions: ['query'], rowLimit: 5000 }),
      searchAnalytics({ ...cur7, dimensions: ['page'], rowLimit: 1000 }),
      searchAnalytics({ ...prev7, dimensions: ['page'], rowLimit: 1000 }),
      searchAnalytics({ ...cur28, dimensions: ['page'], rowLimit: 1000 }),
      searchAnalytics({ ...prev28, dimensions: ['page'], rowLimit: 1000 }),
    ]);
    [q28, q28p, q7, q7p] = r.slice(0, 4).map((x) => keyed(x));
    [p7, p7p, pg28, pg28p] = r.slice(4).map((x) => keyed(x, page));
  } catch (e) {
    error = e instanceof Error ? e.message : 'Unknown error';
  }

  const bands = bandDistribution(q28);
  const bandsPrev = bandDistribution(q28p);
  const queryMoves = split(compareKeyed(q7, q7p, min));
  const pageMoves = split(compareKeyed(p7, p7p, min));
  const clusters = aggregateClusters(pg28);
  const clustersPrev = aggregateClusters(pg28p);
  const maxBand = Math.max(1, ...POSITION_BANDS.map((b) => Math.max(bands[b].queries, bandsPrev[b].queries)));

  return (
    <main className="pb-16">
      <AdminNav current="seo-movers" />
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">SEO Movers</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            How rankings move in Google Search. Every window ends {isoDaysAgo(3)} because Search Console data arrives 2 to 3 days late.
          </p>
        </div>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 text-red-800 dark:bg-red-950/40 dark:text-red-200 dark:border-red-800 p-3 text-sm break-words">
            {error}
          </div>
        )}

        <section className={BOX}>
          <h2 className={H2}>Queries by position band</h2>
          <p className={NOTE}>
            Last 28 days ({cur28.startDate} to {cur28.endDate}) against the 28 days before. Each query is placed by its average position. Moving queries
            from 11-30 into 4-10 is what turns impressions into clicks.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className={TH}>Position</th>
                  <th className={TH}>Queries (now / before)</th>
                  <th className={TH + ' text-right'}>Queries</th>
                  <th className={TH + ' text-right'}>Impr.</th>
                  <th className="pb-2 font-medium text-right">Clicks</th>
                </tr>
              </thead>
              <tbody className="text-slate-700 dark:text-slate-300">
                {POSITION_BANDS.map((b) => (
                  <tr key={b} className="border-t border-slate-100 dark:border-slate-700">
                    <td className="py-2 pr-3 font-medium whitespace-nowrap">{b}</td>
                    <td className="py-2 pr-3 w-1/2">
                      <div className="h-2.5 rounded bg-blue-600 dark:bg-blue-400" style={{ width: (bands[b].queries / maxBand) * 100 + '%' }} />
                      <div className="h-1.5 mt-0.5 rounded bg-slate-300 dark:bg-slate-600" style={{ width: (bandsPrev[b].queries / maxBand) * 100 + '%' }} />
                    </td>
                    <td className="py-2 pr-3 text-right tabular-nums whitespace-nowrap">
                      {fmt(bands[b].queries)}
                      <span className={'ml-1 text-xs ' + tone(bands[b].queries - bandsPrev[b].queries)}>
                        ({signed(bands[b].queries - bandsPrev[b].queries)})
                      </span>
                    </td>
                    <td className="py-2 pr-3 text-right tabular-nums">{fmt(bands[b].impressions)}</td>
                    <td className="py-2 text-right tabular-nums">{fmt(bands[b].clicks)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Thick bar: last 28 days. Thin grey bar: the 28 days before.</p>
        </section>

        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className={H2}>Last 7 days vs. the 7 days before</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {cur7.startDate} to {cur7.endDate} against {prev7.startDate} to {prev7.endDate}. A positive number in the position column means it moved up
                the page.
              </p>
            </div>
            <form method="get" className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              <label htmlFor="min">Min. impressions</label>
              <select
                id="min"
                name="min"
                defaultValue={String(min)}
                className="rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-2 py-1"
              >
                {MIN_OPTIONS.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
              <button type="submit" className="rounded border border-slate-300 dark:border-slate-600 px-2 py-1 text-xs hover:bg-slate-100 dark:hover:bg-slate-700">
                Apply
              </button>
            </form>
          </div>
          <div className="grid lg:grid-cols-2 gap-4">
            <MoversTable title="Queries moving up" rows={queryMoves.up} keyLabel="Query" />
            <MoversTable title="Queries moving down" rows={queryMoves.down} keyLabel="Query" />
            <MoversTable title="Pages moving up" rows={pageMoves.up} keyLabel="Page" />
            <MoversTable title="Pages moving down" rows={pageMoves.down} keyLabel="Page" />
          </div>
        </section>

        <section className={BOX}>
          <h2 className={H2}>Performance by section</h2>
          <p className={NOTE}>
            Last 28 days against the 28 days before, grouping pages by URL. Calculators and tables: home, HECS-HELP, 88 days, salary table, tax brackets,
            weekly and fortnightly tables and the working holiday maker calculator.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <th className={TH}>Section</th>
                  <th className={TH + ' text-right'}>Pages</th>
                  <th className={TH + ' text-right'}>Clicks</th>
                  <th className={TH + ' text-right'}>Impr.</th>
                  <th className={TH + ' text-right'}>CTR</th>
                  <th className="pb-2 font-medium text-right">Pos.</th>
                </tr>
              </thead>
              <tbody className="text-slate-700 dark:text-slate-300">
                {CLUSTERS.filter((c) => clusters[c].pages > 0 || clustersPrev[c].pages > 0).map((c) => {
                  const n = clusters[c];
                  const o = clustersPrev[c];
                  const gain = n.position && o.position ? o.position - n.position : 0;
                  return (
                    <tr key={c} className="border-t border-slate-100 dark:border-slate-700">
                      <td className="py-1.5 pr-3">{c}</td>
                      <td className="py-1.5 pr-3 text-right tabular-nums">{n.pages}</td>
                      <td className="py-1.5 pr-3 text-right tabular-nums whitespace-nowrap">
                        {fmt(n.clicks)} <span className={'text-xs ' + tone(n.clicks - o.clicks)}>({signed(n.clicks - o.clicks)})</span>
                      </td>
                      <td className="py-1.5 pr-3 text-right tabular-nums whitespace-nowrap">
                        {fmt(n.impressions)} <span className={'text-xs ' + tone(n.impressions - o.impressions)}>({signed(n.impressions - o.impressions)})</span>
                      </td>
                      <td className="py-1.5 pr-3 text-right tabular-nums">{n.impressions ? ((n.clicks / n.impressions) * 100).toFixed(1) + '%' : '–'}</td>
                      <td className="py-1.5 text-right tabular-nums whitespace-nowrap">
                        {pos(n.position)}
                        {gain !== 0 && <span className={'ml-1 text-xs ' + tone(gain)}>({signed(gain, 1)})</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
