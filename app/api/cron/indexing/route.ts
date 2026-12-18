import { NextResponse } from 'next/server';
import { gscConfigured } from '@/lib/gsc';
import { kvConfigured } from '@/lib/kv';
import { runIndexingCheck } from '@/lib/indexing-cache';

export const dynamic = 'force-dynamic';
export const maxDuration = 300;

// Called once a day by Vercel Cron (vercel.json). Vercel sends
// "Authorization: Bearer <CRON_SECRET>"; anything else is refused.
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get('authorization') !== 'Bearer ' + secret) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }
  if (!gscConfigured() || !kvConfigured()) return NextResponse.json({ error: 'not configured' }, { status: 503 });
  try {
    const snap = await runIndexingCheck('cron');
    const indexed = snap.results.filter((r) => r.verdict === 'PASS').length;
    const errors = snap.results.filter((r) => r.verdict === 'ERROR').length;
    return NextResponse.json({ ok: true, checkedAt: snap.checkedAt, total: snap.results.length, indexed, errors });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'failed' }, { status: 500 });
  }
}
