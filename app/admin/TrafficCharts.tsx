import { cfConfigured, cfDaily, type CfDay } from '@/lib/cloudflare';
import { MILESTONE_COLORS, MILESTONE_NAMES, type Milestone, type MilestoneType } from '@/lib/seo-milestones';

const BOX = 'rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4';
const H2 = 'font-semibold text-slate-900 dark:text-white mb-3';
const MUTED = 'text-sm text-slate-500 dark:text-slate-400';

async function load(days: number): Promise<{ rows?: CfDay[]; error?: string }> {
  if (!cfConfigured()) return { error: 'setup' };
  try {
    return { rows: await cfDaily(days) };
  } catch (e) {
    return { error: e instanceof Error ? e.message : 'Request failed' };
  }
}

/** Groups milestones by date so several changes on one day share one marker. */
export function markersByDate(markers: Milestone[]): { date: string; color: string; title: string }[] {
  const byDate = new Map<string, Milestone[]>();
  for (const m of markers) byDate.set(m.date, [...(byDate.get(m.date) ?? []), m]);
  return [...byDate.entries()].map(([date, list]) => ({
    date,
    color: MILESTONE_COLORS[list[0].type],
    title: date + ': ' + list.map((m) => m.label).join('; '),
  }));
}

export function MilestoneLegend({ markers }: { markers: Milestone[] }) {
  const types = [...new Set(markers.map((m) => m.type))] as MilestoneType[];
  if (!types.length) return null;
  return (
    <p className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400 mt-2">
      <span>Dashed lines mark site changes (hover for details):</span>
      {types.map((t) => (
        <span key={t} className="inline-flex items-center gap-1">
          <span className="inline-block w-3 border-t-2 border-dashed" style={{ borderColor: MILESTONE_COLORS[t] }} />
          {MILESTONE_NAMES[t]}
        </span>
      ))}
    </p>
  );
}

export function BarChart({
  points,
  unit,
  ariaLabel,
  markers = [],
}: {
  points: { label: string; value: number }[];
  unit: string;
  ariaLabel: string;
  markers?: Milestone[];
}) {
  const max = Math.max(1, ...points.map((p) => p.value));
  const mid = max >= 3 ? Math.round(max / 2) : 0;
  const w = 560;
  const left = 34;
  const top = 8;
  const h = 120;
  const bw = (w - left) / Math.max(1, points.length);
  const y = (v: number) => top + h - (v / max) * h;
  const ticks = mid > 0 && mid < max ? [0, mid, max] : [0, max];
  return (
    <svg viewBox={'0 0 ' + w + ' ' + (top + h + 18)} className="w-full" role="img" aria-label={ariaLabel}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={left} x2={w} y1={y(t)} y2={y(t)} className="stroke-slate-200 dark:stroke-slate-700" strokeWidth={1} />
          <text x={left - 6} y={y(t) + 3} textAnchor="end" className="fill-slate-500 dark:fill-slate-400" fontSize="10">
            {t}
          </text>
        </g>
      ))}
      {points.map((p, i) => (
        <rect key={p.label + i} x={left + i * bw + 1} y={y(p.value)} width={Math.max(1, bw - 2)} height={(p.value / max) * h} rx={1} className="fill-blue-500">
          <title>{p.label + ': ' + p.value + ' ' + unit}</title>
        </rect>
      ))}
      {markersByDate(markers).map((m) => {
        const i = points.findIndex((p) => p.label === m.date);
        if (i < 0) return null;
        const mx = left + i * bw + bw / 2;
        return (
          <g key={m.date}>
            <line x1={mx} x2={mx} y1={top} y2={top + h} stroke={m.color} strokeWidth={1.5} strokeDasharray="3 3" />
            <rect x={mx - 4} y={top} width={8} height={h} fill="transparent">
              <title>{m.title}</title>
            </rect>
          </g>
        );
      })}
      <text x={left} y={top + h + 14} className="fill-slate-500 dark:fill-slate-400" fontSize="10">
        {points.length ? points[0].label : ''}
      </text>
      <text x={w} y={top + h + 14} textAnchor="end" className="fill-slate-500 dark:fill-slate-400" fontSize="10">
        {points.length ? points[points.length - 1].label : ''}
      </text>
    </svg>
  );
}

export default async function TrafficCharts({ markers = [] }: { markers?: Milestone[] }) {
  const { rows, error } = await load(30);
  if (!rows) {
    return (
      <section className={BOX}>
        <h2 className={H2}>Page views and visits</h2>
        <p className={MUTED}>
          {error === 'setup'
            ? 'Not connected yet. Add CF_API_TOKEN and CF_ACCOUNT_ID in Vercel (Cloudflare Web Analytics read token) and redeploy.'
            : 'Cloudflare Analytics error: ' + error}
        </p>
      </section>
    );
  }
  const totalViews = rows.reduce((a, r) => a + r.views, 0);
  const totalVisits = rows.reduce((a, r) => a + r.visits, 0);
  return (
    <>
      <section className={BOX}>
        <h2 className={H2}>{'Page views per day (last 30 days: ' + totalViews.toLocaleString('en-AU') + ')'}</h2>
        <BarChart points={rows.map((r) => ({ label: r.date, value: r.views }))} unit="views" ariaLabel="Daily page views from Cloudflare Web Analytics" markers={markers} />
        <MilestoneLegend markers={markers} />
      </section>
      <section className={BOX}>
        <h2 className={H2}>{'Visits per day, closest to unique users (last 30 days: ' + totalVisits.toLocaleString('en-AU') + ')'}</h2>
        <BarChart points={rows.map((r) => ({ label: r.date, value: r.visits }))} unit="visits" ariaLabel="Daily visits from Cloudflare Web Analytics" markers={markers} />
        <p className={MUTED + ' mt-2'}>Cloudflare counts visits, not unique people: the same person returning later counts again. Your own visits to /admin are left out.</p>
      </section>
    </>
  );
}
