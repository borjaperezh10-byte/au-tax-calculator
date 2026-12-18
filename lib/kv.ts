// Minimal Upstash Redis client over its REST API (no extra dependency).
// The Vercel Marketplace integration creates KV_REST_API_URL / KV_REST_API_TOKEN;
// the UPSTASH_REDIS_REST_* names are accepted too.

type Cmd = (string | number)[];

function conf(): { url: string; token: string } | null {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ''), token } : null;
}

export function kvConfigured(): boolean {
  return conf() !== null;
}

/** Runs several commands in one request and returns each result (throws if any command failed). */
export async function kvPipeline(cmds: Cmd[]): Promise<unknown[]> {
  if (!cmds.length) return [];
  const c = conf();
  if (!c) throw new Error('Upstash Redis is not connected (KV_REST_API_URL / KV_REST_API_TOKEN missing)');
  const res = await fetch(c.url + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + c.token, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds.map((cmd) => cmd.map(String))),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Upstash ' + res.status + ': ' + (await res.text()).slice(0, 200));
  const out = (await res.json()) as { result?: unknown; error?: string }[];
  const err = out.find((o) => o.error);
  if (err) throw new Error('Upstash: ' + err.error);
  return out.map((o) => o.result);
}

export async function kv(cmd: Cmd): Promise<unknown> {
  return (await kvPipeline([cmd]))[0];
}

export async function kvGetJson<T>(key: string): Promise<T | null> {
  const v = await kv(['GET', key]);
  if (typeof v !== 'string') return null;
  try {
    return JSON.parse(v) as T;
  } catch {
    return null;
  }
}

/** HGETALL returns a flat [field, value, field, value…] list over REST. */
export function hashToObject(v: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (Array.isArray(v)) for (let i = 0; i + 1 < v.length; i += 2) out[String(v[i])] = String(v[i + 1]);
  return out;
}
