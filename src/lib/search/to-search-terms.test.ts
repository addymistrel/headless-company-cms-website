import { describe, expect, it } from 'vitest';

import { toSearchTerms } from '@/lib/search/to-search-terms';

describe('toSearchTerms', () => {
  it('turns words into lowercase prefix patterns', () => {
    expect(toSearchTerms('  Sam   Rivera ')).toEqual(['sam*', 'rivera*']);
  });

  it('strips characters that have meaning in GROQ patterns', () => {
    expect(toSearchTerms('ci/cd "pipelines"*')).toEqual(['ci*', 'cd*', 'pipelines*']);
  });

  it('returns no terms for an empty or symbol-only search', () => {
    expect(toSearchTerms('')).toEqual([]);
    expect(toSearchTerms('*** !!')).toEqual([]);
  });

  it('keeps non-English letters and caps the number of terms', () => {
    expect(toSearchTerms('café')).toEqual(['café*']);
    expect(toSearchTerms('a b c d e f g h i j')).toHaveLength(8);
  });
});
