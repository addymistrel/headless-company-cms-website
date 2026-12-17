import { describe, expect, it } from 'vitest';

import { estimateReadingMinutes } from '@/lib/format/reading-time';

describe('estimateReadingMinutes', () => {
  it('assumes 200 words per minute, rounded', () => {
    expect(estimateReadingMinutes('word '.repeat(600))).toBe(3);
    expect(estimateReadingMinutes('word '.repeat(700))).toBe(4);
  });

  it('never returns less than one minute', () => {
    expect(estimateReadingMinutes('')).toBe(1);
    expect(estimateReadingMinutes('short post')).toBe(1);
  });
});
