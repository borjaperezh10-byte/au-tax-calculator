import { redirect } from 'next/navigation';
import { getAdminEmail } from '@/lib/admin-auth';
import { gscConfigured, sitemapUrls, SITE_ORIGIN } from '@/lib/gsc';
import AdminNav from '../nav';
import IndexingTable from './table';
import { kvConfigured } from '@/lib/kv';
import { loadIndexingHistory, loadIndexingSnapshot, type IndexingDay, type IndexingSnapshot } from '@/lib/indexing-cache';
import { BarChart } from '../TrafficCharts';

export const dynamic = 'force-dynamic';

export default async function IndexingPage() {
  if (!(await getAdminEmail())) redirect('/admin/login');

  if (!gscConfigured()) {
    return (
      <main>
        <AdminNav current="indexing" />
        <div className="max-w-3xl mx-auto px-4 py-10 text-sm text-slate-600 dark:text-slate-300">
          Search Console is not connected yet. Add <code>GSC_SERVICE_ACCOUNT_JSON</code> in Vercel first.
        </div>
      </main>
    );
  }

  const urls = await sitemapUrls();
  const canCache = kvConfigured();
  let cached: IndexingSnapshot | null = null;
  let history: IndexingDay[] = [];
  let cacheError = '';
  if (canCache) {
    try {
      [cached, history] = await Promise.all([loadIndexingSnapshot(), loadIndexingHistory()]);
      // Drop URLs that left the sitemap; new URLs show as "Checking…" until the next run.
      if (cached) cached = { ...cached, results: cached.results.filter((r) => urls.includes(r.url)) };
    } catch (e) {
      cacheError = e instanceof Error ? e.message : 'error';
    }
  }

  return (
    <main className="pb-16">
      <AdminNav current="indexing" />
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Indexing</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Every URL in the sitemap checked with the Search Console URL Inspection API ({SITE_ORIGIN}/sitemap.xml).{' '}
            {canCache
              ? 'A full check runs automatically every morning and is stored, so this page opens instantly; Re-check runs it live and stores the result.'
              : 'Results appear as each URL is checked. Connect Upstash Redis in Vercel to store a daily check instead.'}
          </p>
        </div>
        {cacheError && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-800 p-3 text-sm">
            Stored results could not be read ({cacheError}); checking live instead.
          </div>
        )}
        <IndexingTable urls={urls} origin={SITE_ORIGIN} cached={cached && cached.results.length ? cached : null} canCache={canCache && !cacheError} />
        {history.length > 1 && (
          <section className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4">
            <h2 className="font-semibold text-slate-900 dark:text-white mb-3">Indexed URLs per day</h2>
            <BarChart
              points={history.slice(-60).map((d) => ({ label: d.date, value: d.indexed }))}
              unit="indexed URLs"
              ariaLabel="Number of indexed URLs per day"
            />
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Latest: {history[history.length - 1].indexed} of {history[history.length - 1].total} sitemap URLs indexed.
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
