import { describe, expect, it } from 'vitest';

import { formatPublishedDate } from '@/lib/format/format-date';

describe('formatPublishedDate', () => {
  it('formats an ISO date as a readable date', () => {
    expect(formatPublishedDate('2026-12-08T09:00:00Z')).toBe('Dec 8, 2026');
  });

  it('uses UTC so the server and the browser show the same day', () => {
    expect(formatPublishedDate('2026-12-08T23:30:00Z')).toBe('Dec 8, 2026');
    expect(formatPublishedDate('2026-12-09T00:30:00Z')).toBe('Dec 9, 2026');
  });
});
