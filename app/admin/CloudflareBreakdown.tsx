import { isExternalReferrer, isSuspiciousBrowser, pathOf } from '@/lib/admin-metrics';
import { cfConfigured, cfHits, groupHits, type CfHit, type CfRow } from '@/lib/cloudflare';

const BOX = 'rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4';
const H2 = 'font-semibold text-slate-900 dark:text-white mb-1';
const NOTE = 'text-xs text-slate-500 dark:text-slate-400 mb-3';
const TH = 'pb-2 pr-3 font-medium';
const fmt = (n: number) => Math.round(n).toLocaleString('en-AU');

function RowsTable({
  rows,
  keyLabel,
  empty,
  extra,
}: {
  rows: CfRow[];
  keyLabel: string;
  empty: string;
  extra?: { label: string; value: (r: CfRow) => string };
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <th className={TH}>{keyLabel}</th>
            <th className={TH + ' text-right'}>Views</th>
            <th className={TH + ' text-right'}>Visits</th>
            {extra && <th className="pb-2 font-medium text-right">{extra.label}</th>}
          </tr>
        </thead>
        <tbody className="text-slate-700 dark:text-slate-300">
          {rows.length === 0 && (
            <tr>
              <td colSpan={extra ? 4 : 3} className="py-3 text-slate-500 dark:text-slate-400">
                {empty}
              </td>
            </tr>
          )}
          {rows.map((r) => (
            <tr key={r.key} className="border-t border-slate-100 dark:border-slate-700">
              <td className="py-1.5 pr-3 break-all">{r.key || '(none)'}</td>
              <td className="py-1.5 pr-3 text-right tabular-nums">{fmt(r.views)}</td>
              <td className="py-1.5 pr-3 text-right tabular-nums">{fmt(r.visits)}</td>
              {extra && <td className="py-1.5 text-right tabular-nums">{extra.value(r)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Heuristic only: the beacon dataset has no bot score. */
function isSuspicious(h: CfHit, chinaShare: number): boolean {
  if (isSuspiciousBrowser(h.browser)) return true;
  // A burst from China with no referrer has been the main source of fake visits so far.
  return chinaShare > 0.25 && (h.country === 'CN' || h.country === 'China') && !h.referrer;
}

export default async function CloudflareBreakdown({ gscClicksByPath }: { gscClicksByPath: Record<string, number> }) {
  if (!cfConfigured()) return null;
  let hits: CfHit[];
  try {
    hits = await cfHits(30);
  } catch (e) {
    return (
      <section className={BOX}>
        <h2 className={H2}>Referrers and pages</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">Cloudflare Analytics error: {e instanceof Error ? e.message : 'request failed'}</p>
      </section>
    );
  }

  const total = hits.reduce((a, h) => a + h.views, 0);
  const china = hits.filter((h) => h.country === 'CN' || h.country === 'China').reduce((a, h) => a + h.views, 0);
  const chinaShare = total ? china / total : 0;
  const suspicious = hits.filter((h) => isSuspicious(h, chinaShare));
  const human = hits.filter((h) => !isSuspicious(h, chinaShare));
  const sum = (list: CfHit[]) => list.reduce((a, h) => ({ views: a.views + h.views, visits: a.visits + h.visits }), { views: 0, visits: 0 });
  const s = sum(suspicious);
  const hu = sum(human);

  const referrers = groupHits(
    hits.filter((h) => isExternalReferrer(h.referrer)),
    (h) => h.referrer.toLowerCase().replace(/^www\./, ''),
  ).slice(0, 15);
  const pages = groupHits(human, (h) => pathOf(h.path)).slice(0, 20);
  const browsers = groupHits(hits, (h) => h.browser || 'Unknown').slice(0, 8);
  const countries = groupHits(hits, (h) => h.country || '??').slice(0, 8);

  return (
    <>
      <section className={BOX}>
        <h2 className={H2}>Likely people vs. likely bots (last 30 days)</h2>
        <p className={NOTE}>
          An estimate. Cloudflare only counts browsers that run JavaScript, so most bots are already left out, and this dataset has no bot score. Counted
          as likely bots: unknown or headless browsers, and visits from China with no referrer when China is over a quarter of all views.
        </p>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-green-50 dark:bg-green-950/40 p-3">
            <p className="text-xs uppercase tracking-wide text-green-800 dark:text-green-300">Likely people</p>
            <p className="text-xl font-bold tabular-nums text-slate-900 dark:text-white">{fmt(hu.views)} views</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{fmt(hu.visits)} visits</p>
          </div>
          <div className="rounded-lg bg-amber-50 dark:bg-amber-950/40 p-3">
            <p className="text-xs uppercase tracking-wide text-amber-800 dark:text-amber-300">Likely bots</p>
            <p className="text-xl font-bold tabular-nums text-slate-900 dark:text-white">{fmt(s.views)} views</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{fmt(s.visits)} visits</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <RowsTable rows={browsers} keyLabel="Browser" empty="No data yet." />
          <RowsTable rows={countries} keyLabel="Country" empty="No data yet." />
        </div>
      </section>

      <div className="grid lg:grid-cols-2 gap-4">
        <section className={BOX}>
          <h2 className={H2}>Top external referrers (last 30 days)</h2>
          <p className={NOTE}>Sites that sent visitors, leaving out Google and the site itself.</p>
          <RowsTable rows={referrers} keyLabel="Referrer" empty="No visits from other sites yet." />
        </section>
        <section className={BOX}>
          <h2 className={H2}>Top pages by views (last 30 days)</h2>
          <p className={NOTE}>Real visits from every source (likely bots left out), next to the clicks from Google Search for the same page (last 28 days).</p>
          <RowsTable
            rows={pages}
            keyLabel="Page"
            empty="No data yet."
            extra={{ label: 'Google clicks', value: (r) => fmt(gscClicksByPath[r.key] ?? 0) }}
          />
        </section>
      </div>
    </>
  );
}
