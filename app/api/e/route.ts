import { NextResponse } from 'next/server';
import { cleanHost, cleanPath, dayKey, isBotUserAgent, isEventName, monthPathsKey } from '@/lib/events';
import { kvConfigured, kvPipeline } from '@/lib/kv';

export const dynamic = 'force-dynamic';

const KEEP_SECONDS = 400 * 24 * 3600;
// Global cap so nobody can inflate the counters (far above real traffic).
const MAX_PER_MINUTE = 300;

const noContent = () => new NextResponse(null, { status: 204 });

// Anonymous event counter. Stores only counts per event, day and page: no cookies,
// no IP address, no user agent and no identifier of any kind.
export async function POST(req: Request) {
  if (!kvConfigured() || isBotUserAgent(req.headers.get('user-agent'))) return noContent();
  const body = (await req.json().catch(() => null)) as { n?: unknown; p?: unknown; h?: unknown } | null;
  if (!body || !isEventName(body.n)) return noContent();
  const name = body.n;

  let field = cleanPath(body.p);
  if (name === 'embed_loaded') {
    // For embeds the useful detail is which site embedded the widget. The widget sends that host,
    // because the Referer of this request is the widget's own page.
    field = cleanHost(body.h);
  }
  if (!field) field = '(unknown)';

  const now = new Date();
  const date = now.toISOString().slice(0, 10);
  const minuteKey = 'ev:rate:' + now.toISOString().slice(0, 16);
  try {
    const [count] = await kvPipeline([
      ['INCR', minuteKey],
      ['EXPIRE', minuteKey, 120],
    ]);
    if (Number(count) > MAX_PER_MINUTE) return noContent();
    await kvPipeline([
      ['INCR', dayKey(name, date)],
      ['EXPIRE', dayKey(name, date), KEEP_SECONDS],
      ['HINCRBY', monthPathsKey(name, date.slice(0, 7)), field, 1],
      ['EXPIRE', monthPathsKey(name, date.slice(0, 7)), KEEP_SECONDS],
    ]);
  } catch {
    /* counting is best effort */
  }
  return noContent();
}
