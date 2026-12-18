import { describe, expect, it } from 'vitest';

import { createRateLimiter } from '@/lib/rate-limit/create-rate-limiter';

const createClock = (): { now: () => number; advance: (ms: number) => void } => {
  let time = 0;

  return { now: () => time, advance: (ms) => (time += ms) };
};

describe('createRateLimiter', () => {
  it('allows requests up to the limit and then blocks with a retry delay', () => {
    const clock = createClock();
    const limiter = createRateLimiter({ limit: 2, windowMs: 60_000, now: clock.now });

    expect(limiter.check('a').allowed).toBe(true);
    clock.advance(10_000);
    expect(limiter.check('a').allowed).toBe(true);
    expect(limiter.check('a')).toEqual({ allowed: false, retryAfterSeconds: 50 });
  });

  it('allows requests again once the window has passed', () => {
    const clock = createClock();
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000, now: clock.now });

    limiter.check('a');
    expect(limiter.check('a').allowed).toBe(false);
    clock.advance(1000);
    expect(limiter.check('a').allowed).toBe(true);
  });

  it('tracks each key separately', () => {
    const limiter = createRateLimiter({ limit: 1, windowMs: 1000 });

    expect(limiter.check('a').allowed).toBe(true);
    expect(limiter.check('b').allowed).toBe(true);
    expect(limiter.check('a').allowed).toBe(false);
  });
});
