interface Entry { count: number; resetAt: number }

const store = new Map<string, Entry>();

// Prune expired entries every minute
const pruner = setInterval(() => {
  const now = Date.now();
  for (const [k, e] of store) if (now > e.resetAt) store.delete(k);
}, 60_000);
pruner.unref?.();

export function clientIp(request: Request): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
}

// Prefix the key with the route name, so that routes do not share one counter.
export function rateLimit(key: string, limit = 60, windowMs = 60_000): boolean {
  const now = Date.now();
  const entry = store.get(key);
  if (!entry || now > entry.resetAt) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count++;
  return true;
}
