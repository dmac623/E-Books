const bucket = new Map<string, { count: number; ts: number }>();

export function isRateLimited(key: string, limit = 120, windowMs = 60_000) {
  const now = Date.now();
  const entry = bucket.get(key);
  if (!entry || now - entry.ts > windowMs) {
    bucket.set(key, { count: 1, ts: now });
    return false;
  }
  entry.count += 1;
  return entry.count > limit;
}
