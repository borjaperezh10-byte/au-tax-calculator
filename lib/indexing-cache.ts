import { inspectUrl, sitemapUrls, type Inspection } from './gsc';
import { hashToObject, kvGetJson, kvPipeline } from './kv';

export type IndexingSnapshot = { checkedAt: string; source: 'cron' | 'manual'; results: Inspection[] };
export type IndexingDay = { date: string; indexed: number; total: number };

const LATEST = 'indexing:latest';
const HISTORY = 'indexing:history';

export async function saveIndexingSnapshot(results: Inspection[], source: IndexingSnapshot['source']): Promise<IndexingSnapshot> {
  const snap: IndexingSnapshot = { checkedAt: new Date().toISOString(), source, results };
  const indexed = results.filter((r) => r.verdict === 'PASS').length;
  const day: IndexingDay = { date: snap.checkedAt.slice(0, 10), indexed, total: results.length };
  await kvPipeline([
    ['SET', LATEST, JSON.stringify(snap)],
    ['HSET', HISTORY, day.date, JSON.stringify(day)],
  ]);
  return snap;
}

export async function loadIndexingSnapshot(): Promise<IndexingSnapshot | null> {
  return kvGetJson<IndexingSnapshot>(LATEST);
}

export async function loadIndexingHistory(): Promise<IndexingDay[]> {
  const [h] = await kvPipeline([['HGETALL', HISTORY]]);
  return Object.values(hashToObject(h))
    .map((v) => {
      try {
        return JSON.parse(v) as IndexingDay;
      } catch {
        return null;
      }
    })
    .filter((d): d is IndexingDay => d !== null)
    .sort((a, b) => a.date.localeCompare(b.date));
}

/** Inspects every sitemap URL (5 at a time) and stores the result. */
export async function runIndexingCheck(source: IndexingSnapshot['source']): Promise<IndexingSnapshot> {
  const urls = await sitemapUrls();
  if (!urls.length) throw new Error('Sitemap returned no URLs');
  const results: Inspection[] = new Array(urls.length);
  let next = 0;
  async function worker() {
    while (next < urls.length) {
      const i = next++;
      results[i] = await inspectUrl(urls[i]);
    }
  }
  await Promise.all(Array.from({ length: 5 }, worker));
  return saveIndexingSnapshot(results, source);
}
