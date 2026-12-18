export interface IRateLimitOptions {
  readonly limit: number;
  readonly windowMs: number;
  readonly now?: () => number;
}

export interface IRateLimitResult {
  readonly allowed: boolean;
  readonly retryAfterSeconds: number;
}

export interface IRateLimiter {
  readonly check: (key: string) => IRateLimitResult;
}

const MAX_TRACKED_KEYS = 5000;

export function createRateLimiter({
  limit,
  windowMs,
  now = Date.now,
}: IRateLimitOptions): IRateLimiter {
  const hits = new Map<string, number[]>();

  const prune = (currentTime: number): void => {
    hits.forEach((timestamps, key) => {
      if (timestamps.every((timestamp) => currentTime - timestamp >= windowMs)) {
        hits.delete(key);
      }
    });
  };

  const check = (key: string): IRateLimitResult => {
    const currentTime = now();

    if (hits.size >= MAX_TRACKED_KEYS) {
      prune(currentTime);
    }

    const recent = (hits.get(key) ?? []).filter((timestamp) => currentTime - timestamp < windowMs);

    if (recent.length >= limit) {
      hits.set(key, recent);
      const retryAfterMs = windowMs - (currentTime - (recent[0] ?? currentTime));

      return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil(retryAfterMs / 1000)) };
    }

    hits.set(key, [...recent, currentTime]);

    return { allowed: true, retryAfterSeconds: 0 };
  };

  return { check };
}
