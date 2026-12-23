import { redirect } from 'next/navigation';
import { getAdminEmail } from '@/lib/admin-auth';
import { addDays } from '@/lib/admin-metrics';
import { dayKey, EVENT_LABELS, EVENTS, monthPathsKey, type EventName } from '@/lib/events';
import { hashToObject, kvConfigured, kvPipeline } from '@/lib/kv';
import { milestonesBetween } from '@/lib/seo-milestones';
import AdminNav from '../nav';
import { BarChart, MilestoneLegend } from '../TrafficCharts';

export const dynamic = 'force-dynamic';

const BOX = 'rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4';
const H2 = 'font-semibold text-slate-900 dark:text-white mb-1';
const NOTE = 'text-xs text-slate-500 dark:text-slate-400 mb-3';
const fmt = (n: number) => Math.round(n).toLocaleString('en-AU');
const DAYS = 30;

function delta(cur: number, prev: number): string {
  if (prev === 0) return cur === 0 ? 'no data before' : 'new';
  const d = ((cur - prev) / prev) * 100;
  return (d >= 0 ? '+' : '') + d.toFixed(0) + '% vs previous ' + DAYS + ' days';
}

export default async function ProductPage() {
  if (!(await getAdminEmail())) redirect('/admin/login');

  if (!kvConfigured()) {
    return (
      <main>
        <AdminNav current="product" />
        <div className="max-w-3xl mx-auto px-4 py-10 text-sm text-slate-600 dark:text-slate-300">
          Event counting is not connected yet. Connect Upstash Redis to this project in Vercel (Storage → Create Database → Upstash for Redis, free
          plan) and redeploy.
        </div>
      </main>
    );
  }

  const today = new Date().toISOString().slice(0, 10);
  const dates = Array.from({ length: DAYS * 2 }, (_, i) => addDays(today, i - DAYS * 2 + 1));
  const months = [...new Set(dates.slice(DAYS).map((d) => d.slice(0, 7)))];

  let error = '';
  const daily: Record<EventName, number[]> = Object.fromEntries(EVENTS.map((e) => [e, dates.map(() => 0)])) as Record<EventName, number[]>;
  const paths: Record<EventName, [string, number][]> = Object.fromEntries(EVENTS.map((e) => [e, []])) as unknown as Record<EventName, [string, number][]>;
  try {
    const res = await kvPipeline([
      ...EVENTS.map((e) => ['MGET', ...dates.map((d) => dayKey(e, d))]),
      ...EVENTS.flatMap((e) => months.map((m) => ['HGETALL', monthPathsKey(e, m)])),
    ]);
    EVENTS.forEach((e, i) => {
      const vals = res[i];
      daily[e] = dates.map((_, j) => Number((Array.isArray(vals) ? vals[j] : 0) ?? 0) || 0);
    });
    EVENTS.forEach((e, i) => {
      const sum = new Map<string, number>();
      months.forEach((_, j) => {
        const h = hashToObject(res[EVENTS.length + i * months.length + j]);
        for (const [k, v] of Object.entries(h)) sum.set(k, (sum.get(k) ?? 0) + Number(v));
      });
      paths[e] = [...sum.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
    });
  } catch (err) {
    error = err instanceof Error ? err.message : 'Unknown error';
  }

  const total = (e: EventName, from: number, to: number) => daily[e].slice(from, to).reduce((a, b) => a + b, 0);
  const cur = (e: EventName) => total(e, DAYS, DAYS * 2);
  const prev = (e: EventName) => total(e, 0, DAYS);
  const accepts = cur('cookie_consent_accept');
  const rejects = cur('cookie_consent_reject');
  const shown: EventName[] = ['calculator_used', 'guide_cta_click', 'money_kit_click'];
  const markers = milestonesBetween(dates[DAYS], today);
  const hasEmbeds = cur('embed_loaded') + prev('embed_loaded') > 0;

  return (
    <main className="pb-16">
      <AdminNav current="product" />
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Product &amp; Embeds</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Anonymous counts from the site itself, last {DAYS} days ({dates[DAYS]} to {today}). No cookies, no IP addresses and no identifiers are stored:
            only how many times each event happened per day and per page. Bots and the admin area are not counted.
          </p>
        </div>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 text-red-800 dark:bg-red-950/40 dark:text-red-200 dark:border-red-800 p-3 text-sm break-words">
            {error}
          </div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {shown.map((e) => (
            <div key={e} className={BOX}>
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{EVENT_LABELS[e]}</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1 tabular-nums">{fmt(cur(e))}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{delta(cur(e), prev(e))}</p>
            </div>
          ))}
          <div className={BOX}>
            <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Cookie consent</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1 tabular-nums">
              {accepts + rejects ? Math.round((accepts / (accepts + rejects)) * 100) + '% accept' : '–'}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {fmt(accepts)} accepted · {fmt(rejects)} rejected
            </p>
          </div>
        </div>

        {shown.map((e) => (
          <section key={e} className={BOX}>
            <h2 className={H2}>{EVENT_LABELS[e]} per day</h2>
            <p className={NOTE}>
              {e === 'calculator_used'
                ? 'Counted once per page view, the first time a visitor changes a calculator field.'
                : e === 'guide_cta_click'
                  ? 'Clicks from a guide to a calculator or tax table.'
                  : 'Clicks to the Leaving Australia Money Kit page or its checkout, from any page.'}
            </p>
            <BarChart
              points={dates.slice(DAYS).map((d, i) => ({ label: d, value: daily[e][DAYS + i] }))}
              unit="events"
              ariaLabel={EVENT_LABELS[e] + ' per day'}
              markers={markers}
            />
            <MilestoneLegend markers={markers} />
            {paths[e].length > 0 && (
              <table className="w-full text-sm mt-3">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    <th className="pb-2 pr-3 font-medium">Page (this month and last)</th>
                    <th className="pb-2 font-medium text-right">Count</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700 dark:text-slate-300">
                  {paths[e].map(([k, v]) => (
                    <tr key={k} className="border-t border-slate-100 dark:border-slate-700">
                      <td className="py-1.5 pr-3 break-all">{k}</td>
                      <td className="py-1.5 text-right tabular-nums">{fmt(v)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        ))}

        {hasEmbeds && (
          <section className={BOX}>
            <h2 className={H2}>Embeds</h2>
            <p className={NOTE}>Sites that loaded an embedded widget, by host. Our own preview page is not counted.</p>
            <table className="w-full text-sm">
              <tbody className="text-slate-700 dark:text-slate-300">
                {paths.embed_loaded.map(([k, v]) => (
                  <tr key={k} className="border-t border-slate-100 dark:border-slate-700">
                    <td className="py-1.5 pr-3 break-all">{k}</td>
                    <td className="py-1.5 text-right tabular-nums">{fmt(v)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}
        {!hasEmbeds && (
          <p className="text-xs text-slate-400">
            Embeds: no other site has loaded a widget from /free-tax-calculator-widget in this period.
          </p>
        )}
      </div>
    </main>
  );
}
