import { describe, expect, it } from 'vitest';

import { getClientIp } from '@/lib/api/client-ip';

describe('getClientIp', () => {
  it('uses the first address in x-forwarded-for', () => {
    expect(getClientIp(new Headers({ 'x-forwarded-for': '203.0.113.5, 10.0.0.1' }))).toBe(
      '203.0.113.5',
    );
  });

  it('falls back to x-real-ip and then to unknown', () => {
    expect(getClientIp(new Headers({ 'x-real-ip': '198.51.100.7' }))).toBe('198.51.100.7');
    expect(getClientIp(new Headers())).toBe('unknown');
  });
});
