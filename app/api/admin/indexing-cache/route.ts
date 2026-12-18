import { NextResponse } from 'next/server';
import { getAdminEmail } from '@/lib/admin-auth';
import { kvConfigured } from '@/lib/kv';
import { saveIndexingSnapshot } from '@/lib/indexing-cache';
import type { Inspection } from '@/lib/gsc';

export const dynamic = 'force-dynamic';

// Stores the result of a live "Re-check" from /admin/indexing so the next visit loads it instantly.
export async function POST(req: Request) {
  if (!(await getAdminEmail())) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  if (!kvConfigured()) return NextResponse.json({ error: 'not configured' }, { status: 503 });
  const body = (await req.json().catch(() => null)) as { results?: Inspection[] } | null;
  const results = Array.isArray(body?.results) ? body.results.slice(0, 1000) : [];
  if (!results.length) return NextResponse.json({ error: 'no results' }, { status: 400 });
  const clean: Inspection[] = results.map((r) => ({
    url: String(r.url ?? ''),
    verdict: String(r.verdict ?? ''),
    coverage: String(r.coverage ?? ''),
    lastCrawl: String(r.lastCrawl ?? ''),
    ...(r.error ? { error: String(r.error) } : {}),
  }));
  const snap = await saveIndexingSnapshot(clean, 'manual');
  return NextResponse.json({ ok: true, checkedAt: snap.checkedAt });
}
