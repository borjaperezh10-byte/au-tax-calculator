import { redirect } from 'next/navigation';
import { getAdminEmail } from '@/lib/admin-auth';
import { gscConfigured, isoDaysAgo, searchAnalytics, type Row } from '@/lib/gsc';
import { beforeAfter, pathOf, type DatedMetric } from '@/lib/admin-metrics';
import { milestonesBetween, MILESTONE_COLORS, MILESTONE_NAMES, type Milestone } from '@/lib/seo-milestones';
import AdminNav from './nav';
import CloudflareBreakdown from './CloudflareBreakdown';
import TrafficCharts, { BarChart, MilestoneLegend, markersByDate } from './TrafficCharts';

export const dynamic = 'force-dynamic';

const fmt = (n: number) => Math.round(n).toLocaleString('en-AU');
const pct = (n: number) => (n * 100).toFixed(1) + '%';

const COUNTRIES: Record<string, string> = {
  aus: 'Australia', usa: 'United States', gbr: 'United Kingdom', nzl: 'New Zealand', can: 'Canada', irl: 'Ireland', ind: 'India',
  phl: 'Philippines', idn: 'Indonesia', sgp: 'Singapore', mys: 'Malaysia', zaf: 'South Africa', deu: 'Germany', fra: 'France',
  esp: 'Spain', ita: 'Italy', nld: 'Netherlands', bra: 'Brazil', arg: 'Argentina', col: 'Colombia', mex: 'Mexico', chl: 'Chile',
  chn: 'China', hkg: 'Hong Kong', jpn: 'Japan', kor: 'South Korea', twn: 'Taiwan', tha: 'Thailand', vnm: 'Vietnam', npl: 'Nepal',
  pak: 'Pakistan', bgd: 'Bangladesh', lka: 'Sri Lanka', are: 'United Arab Emirates', sau: 'Saudi Arabia', tur: 'Turkey',
  pol: 'Poland', prt: 'Portugal', swe: 'Sweden', nor: 'Norway', dnk: 'Denmark', fin: 'Finland', che: 'Switzerland',
  aut: 'Austria', bel: 'Belgium', rus: 'Russia', ukr: 'Ukraine', nga: 'Nigeria', ken: 'Kenya', egy: 'Egypt', fji: 'Fiji',
};
const countryName = (k: string) => (COUNTRIES[k] ? COUNTRIES[k] + ' (' + k.toUpperCase() + ')' : k.toUpperCase());
const deviceName = (k: string) => k.charAt(0) + k.slice(1).toLowerCase();

function delta(cur: number, prev: number): string {
  if (prev === 0) return cur === 0 ? '–' : 'new';
  const d = ((cur - prev) / prev) * 100;
  return (d >= 0 ? '+' : '') + d.toFixed(0) + '% vs previous 28 days';
}

function Card({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4">
      <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</p>
      <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1 tabular-nums">{value}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{note}</p>
    </div>
  );
}

function Bars({ rows, markers }: { rows: Row[]; markers: Milestone[] }) {
  return (
    <BarChart
      points={rows.map((r) => ({ label: (r.keys && r.keys[0]) || '', value: r.clicks }))}
      unit="clicks"
      ariaLabel="Daily clicks from Google Search"
      markers={markers}
    />
  );
}

function PositionChart({ rows, start, end, markers }: { rows: Row[]; start: string; end: string; markers: Milestone[] }) {
  const day = 86_400_000;
  const t0 = Date.parse(start + 'T00:00:00Z');
  const span = Math.max(1, Math.round((Date.parse(end + 'T00:00:00Z') - t0) / day));
  const pts = rows
    .map((r) => ({
      date: r.keys?.[0] ?? '',
      pos: r.position,
      impr: r.impressions,
      idx: Math.round((Date.parse((r.keys?.[0] ?? start) + 'T00:00:00Z') - t0) / day),
    }))
    .filter((p) => p.pos > 0 && p.idx >= 0 && p.idx <= span)
    .sort((a, b) => a.idx - b.idx);
  if (!pts.length) return <p className="text-sm text-slate-500 dark:text-slate-400">No positions recorded in this period yet.</p>;

  // 7-day moving average of the position, weighted by impressions, so a day with
  // 1 impression counts for much less than a day with 50.
  const WINDOW = 7;
  const avg: { idx: number; pos: number }[] = [];
  for (let i = 0; i <= span; i++) {
    let w = 0;
    let sum = 0;
    for (const p of pts) {
      if (p.idx > i - WINDOW && p.idx <= i) {
        w += p.impr;
        sum += p.pos * p.impr;
      }
    }
    if (w > 0) avg.push({ idx: i, pos: sum / w });
  }

  const W = 560;
  const H = 170;
  const L = 30;
  const R = 8;
  const T = 10;
  const B = 22;
  const all = [...pts.map((p) => p.pos), ...avg.map((a) => a.pos)];
  const lo = Math.max(1, Math.floor(Math.min(...all)) - 2);
  const hi = Math.ceil(Math.max(...all)) + 2;
  const x = (i: number) => L + (i / span) * (W - L - R);
  const y = (v: number) => T + ((v - lo) / Math.max(1, hi - lo)) * (H - T - B);
  const ticks = [lo, Math.round((lo + hi) / 2), hi];
  const path = avg
    .map((a, i) => (i === 0 || a.idx - avg[i - 1].idx > 1 ? 'M' : 'L') + x(a.idx).toFixed(1) + ' ' + y(a.pos).toFixed(1))
    .join(' ');
  const best = avg.length ? Math.min(...avg.map((a) => a.pos)) : 0;
  const lastAvg = avg[avg.length - 1];
  const lastDate = new Date(t0 + (lastAvg ? lastAvg.idx : 0) * day).toISOString().slice(0, 10);

  return (
    <div>
      <svg viewBox={'0 0 ' + W + ' ' + H} className="w-full" role="img" aria-label="Average Google Search position, 7-day moving average, lower is better">
        {ticks.map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} className="stroke-slate-200 dark:stroke-slate-700" strokeWidth={1} />
            <text x={L - 4} y={y(v) + 3} textAnchor="end" className="fill-slate-500 dark:fill-slate-400" fontSize="10">
              {v}
            </text>
          </g>
        ))}
        {pts.map((p) => (
          <circle key={p.date} cx={x(p.idx)} cy={y(p.pos)} r={1.5 + Math.min(3, Math.sqrt(p.impr) / 3)} fillOpacity={0.35} className="fill-blue-500">
            <title>{p.date + ': position ' + p.pos.toFixed(1) + ', ' + Math.round(p.impr) + ' impressions'}</title>
          </circle>
        ))}
        {markersByDate(markers).map((m) => {
          const i = Math.round((Date.parse(m.date + 'T00:00:00Z') - t0) / day);
          if (i < 0 || i > span) return null;
          return (
            <g key={m.date}>
              <line x1={x(i)} x2={x(i)} y1={T} y2={H - B} stroke={m.color} strokeWidth={1.5} strokeDasharray="3 3" />
              <rect x={x(i) - 4} y={T} width={8} height={H - B - T} fill="transparent">
                <title>{m.title}</title>
              </rect>
            </g>
          );
        })}
        <path d={path} fill="none" className="stroke-blue-600 dark:stroke-blue-400" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
        {lastAvg && <circle cx={x(lastAvg.idx)} cy={y(lastAvg.pos)} r={4} className="fill-blue-600 dark:fill-blue-400" />}
        <text x={L} y={H - 6} className="fill-slate-500 dark:fill-slate-400" fontSize="10">
          {start}
        </text>
        <text x={W - R} y={H - 6} textAnchor="end" className="fill-slate-500 dark:fill-slate-400" fontSize="10">
          {end}
        </text>
      </svg>
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
        The line is the 7-day average position, weighted by impressions; the faint dots are the daily positions (bigger dot, more impressions). Lower is
        better: 1 is the top of Google and 10 is the bottom of page 1.
        {lastAvg ? ' Latest 7-day average ' + lastAvg.pos.toFixed(1) + ' (' + lastDate + '), best ' + best.toFixed(1) + '.' : ''}
      </p>
    </div>
  );
}

const IMPACT_DAYS = 14;

function signed(n: number, digits = 0): string {
  return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n).toFixed(digits);
}

function MilestoneImpact({ site, pages, lastDataDate }: { site: DatedMetric[]; pages: (DatedMetric & { page: string })[]; lastDataDate: string }) {
  const list = milestonesBetween(isoDaysAgo(120), isoDaysAgo(0)).reverse();
  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4">
      <h2 className="font-semibold text-slate-900 dark:text-white mb-1">Impact of site changes</h2>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
        Google Search {IMPACT_DAYS} days before each change against the {IMPACT_DAYS} days from the change on, for the changed page (or the whole site when
        the change has no single page). Changes from the last {IMPACT_DAYS} days are still filling in. Milestones live in lib/seo-milestones.ts.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              <th className="pb-2 pr-3 font-medium">Date</th>
              <th className="pb-2 pr-3 font-medium">Change</th>
              <th className="pb-2 pr-3 font-medium text-right">Impr. before → after</th>
              <th className="pb-2 pr-3 font-medium text-right">Clicks before → after</th>
              <th className="pb-2 font-medium text-right">Pos. before → after</th>
            </tr>
          </thead>
          <tbody className="text-slate-700 dark:text-slate-300">
            {list.map((m, i) => {
              const rows = m.url ? pages.filter((r) => r.page === m.url) : site;
              const r = beforeAfter(rows, m.date, IMPACT_DAYS, lastDataDate);
              const pos = (v: number) => (v ? v.toFixed(1) : '–');
              const after = (v: string) => (r.afterDays === 0 ? 'pending' : v);
              const gain = r.before.position && r.after.position ? r.before.position - r.after.position : 0;
              return (
                <tr key={m.date + i} className="border-t border-slate-100 dark:border-slate-700 align-top">
                  <td className="py-1.5 pr-3 whitespace-nowrap tabular-nums">{m.date}</td>
                  <td className="py-1.5 pr-3">
                    <span className="inline-block w-2 h-2 rounded-full mr-1.5" style={{ background: MILESTONE_COLORS[m.type] }} title={MILESTONE_NAMES[m.type]} />
                    {m.label}
                    <span className="block text-xs text-slate-400">
                      {(m.url ?? 'whole site') + (r.complete ? '' : ' · ' + r.afterDays + ' of ' + IMPACT_DAYS + ' days so far')}
                    </span>
                  </td>
                  <td className="py-1.5 pr-3 text-right tabular-nums whitespace-nowrap">{fmt(r.before.impressions) + ' → ' + after(fmt(r.after.impressions))}</td>
                  <td className="py-1.5 pr-3 text-right tabular-nums whitespace-nowrap">{fmt(r.before.clicks) + ' → ' + after(fmt(r.after.clicks))}</td>
                  <td className="py-1.5 text-right tabular-nums whitespace-nowrap">
                    {pos(r.before.position) + ' → ' + after(pos(r.after.position))}
                    {gain !== 0 && (
                      <span className={'ml-1 text-xs ' + (gain > 0 ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400')}>
                        ({signed(gain, 1)})
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Table({ title, rows, keyLabel, fmtKey }: { title: string; rows: Row[]; keyLabel: string; fmtKey?: (k: string) => string }) {
  return (
    <section className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4">
      <h2 className="font-semibold text-slate-900 dark:text-white mb-3">{title}</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              <th className="pb-2 pr-3 font-medium">{keyLabel}</th>
              <th className="pb-2 pr-3 font-medium text-right">Clicks</th>
              <th className="pb-2 pr-3 font-medium text-right">Impr.</th>
              <th className="pb-2 font-medium text-right">Pos.</th>
            </tr>
          </thead>
          <tbody className="text-slate-700 dark:text-slate-300">
            {rows.length === 0 && (
              <tr>
                <td colSpan={4} className="py-3 text-slate-500 dark:text-slate-400">No data yet.</td>
              </tr>
            )}
            {rows.map((r) => (
              <tr key={r.keys?.[0]} className="border-t border-slate-100 dark:border-slate-700">
                <td className="py-1.5 pr-3 break-all">{fmtKey ? fmtKey(r.keys?.[0] ?? '') : (r.keys?.[0] ?? '').replace('https://www.auincometax.com', '') || '/'}</td>
                <td className="py-1.5 pr-3 text-right tabular-nums">{fmt(r.clicks)}</td>
                <td className="py-1.5 pr-3 text-right tabular-nums">{fmt(r.impressions)}</td>
                <td className="py-1.5 text-right tabular-nums">{r.position.toFixed(1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default async function AdminPage() {
  if (!(await getAdminEmail())) redirect('/admin/login');

  if (!gscConfigured()) {
    return (
      <main>
        <AdminNav current="overview" />
        <div className="max-w-3xl mx-auto px-4 py-10 text-sm text-slate-600 dark:text-slate-300">
          Search Console is not connected yet. Add the <code>GSC_SERVICE_ACCOUNT_JSON</code> environment variable in Vercel and
          add the service account as a user in Search Console.
        </div>
      </main>
    );
  }

  let error = '';
  let cur: Row | undefined;
  let prev: Row | undefined;
  let daily: Row[] = [];
  let pages: Row[] = [];
  let queries: Row[] = [];
  let countries: Row[] = [];
  let devices: Row[] = [];
  let allPages: Row[] = [];
  let siteDaily: DatedMetric[] = [];
  let pageDaily: (DatedMetric & { page: string })[] = [];
  try {
    const curRange = { startDate: isoDaysAgo(30), endDate: isoDaysAgo(3) };
    const prevRange = { startDate: isoDaysAgo(58), endDate: isoDaysAgo(31) };
    const longRange = { startDate: isoDaysAgo(150), endDate: isoDaysAgo(1) };
    const [c, p, d, pg, q, co, dv, sd, pd] = await Promise.all([
      searchAnalytics({ ...curRange }),
      searchAnalytics({ ...prevRange }),
      searchAnalytics({ ...curRange, dimensions: ['date'], rowLimit: 60 }),
      searchAnalytics({ ...curRange, dimensions: ['page'], rowLimit: 1000 }),
      searchAnalytics({ ...curRange, dimensions: ['query'], rowLimit: 1000 }),
        searchAnalytics({ ...curRange, dimensions: ['country'], rowLimit: 250 }),
        searchAnalytics({ ...curRange, dimensions: ['device'], rowLimit: 5 }),
      searchAnalytics({ ...longRange, dimensions: ['date'], rowLimit: 200, dataState: 'all' }),
      searchAnalytics({ ...longRange, dimensions: ['date', 'page'], rowLimit: 25000, dataState: 'all' }),
    ]);
    cur = c[0];
    prev = p[0];
    daily = d.sort((a, b) => (a.keys?.[0] ?? '').localeCompare(b.keys?.[0] ?? ''));
    // Search Console orders rows by clicks and then alphabetically, which is useless
    // while clicks are 0, so sort by clicks and then impressions.
    const byTraffic = (rows: Row[]) => [...rows].sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions);
    allPages = pg;
    pages = byTraffic(pg).slice(0, 10);
    const dm = (r: Row): DatedMetric => ({ date: r.keys?.[0] ?? '', clicks: r.clicks, impressions: r.impressions, position: r.position });
    siteDaily = sd.map(dm);
    pageDaily = pd.map((r) => ({ ...dm(r), page: pathOf(r.keys?.[1] ?? '') }));
    queries = byTraffic(q).slice(0, 15);
    countries = byTraffic(co).slice(0, 15);
    devices = dv;
  } catch (e) {
    error = e instanceof Error ? e.message : 'Unknown error';
  }

  const z: Row = { clicks: 0, impressions: 0, ctr: 0, position: 0 };
  const c = cur ?? z;
  const p = prev ?? z;
  const markers = milestonesBetween(isoDaysAgo(30), isoDaysAgo(0));
  const gscClicksByPath: Record<string, number> = {};
  for (const r of allPages) {
    const k = pathOf(r.keys?.[0] ?? '');
    gscClicksByPath[k] = (gscClicksByPath[k] ?? 0) + r.clicks;
  }
  const lastDataDate = siteDaily.reduce((a, r) => (r.date > a ? r.date : a), '');

  return (
    <main className="pb-16">
      <AdminNav current="overview" />
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Google Search traffic</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Last 28 days ({isoDaysAgo(30)} to {isoDaysAgo(3)}). Search Console data arrives with a delay of about 2 to 3 days.
          </p>
        </div>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 text-red-800 dark:bg-red-950/40 dark:text-red-200 dark:border-red-800 p-3 text-sm break-words">
            {error}
          </div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <Card label="Clicks" value={fmt(c.clicks)} note={delta(c.clicks, p.clicks)} />
          <Card label="Impressions" value={fmt(c.impressions)} note={delta(c.impressions, p.impressions)} />
          <Card label="CTR" value={pct(c.ctr)} note={'previous ' + pct(p.ctr)} />
          <Card label="Avg. position" value={c.position ? c.position.toFixed(1) : '–'} note={'previous ' + (p.position ? p.position.toFixed(1) : '–')} />
        </div>

        <section className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4">
          <h2 className="font-semibold text-slate-900 dark:text-white mb-3">Daily clicks</h2>
          {daily.length ? <Bars rows={daily} markers={markers} /> : <p className="text-sm text-slate-500 dark:text-slate-400">No clicks recorded in this period yet.</p>}
          <MilestoneLegend markers={markers} />
        </section>

        <section className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4">
          <h2 className="font-semibold text-slate-900 dark:text-white mb-3">Average position over time</h2>
          <PositionChart rows={daily} start={isoDaysAgo(30)} end={isoDaysAgo(3)} markers={markers} />
        </section>

        <TrafficCharts markers={markers} />

        <CloudflareBreakdown gscClicksByPath={gscClicksByPath} />

        {lastDataDate && <MilestoneImpact site={siteDaily} pages={pageDaily} lastDataDate={lastDataDate} />}

        <div className="grid lg:grid-cols-2 gap-4">
          <Table title="Top pages" rows={pages} keyLabel="Page" />
          <Table title="Top queries" rows={queries} keyLabel="Query" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Table title="Top countries" rows={countries} keyLabel="Country" fmtKey={countryName} />
          <Table title="Devices" rows={devices} keyLabel="Device" fmtKey={deviceName} />
        </div>

        <p className="text-xs text-slate-400">
          Clicks come from Google Search only; direct visits and other sources are not included. AdSense figures are coming in a later phase.
        </p>
      </div>
    </main>
  );
}
