import { describe, expect, it } from 'vitest';

import {
  createQueryClient,
  DEFAULT_QUERY_RETRIES,
  DEFAULT_STALE_TIME_MS,
} from '@/lib/query/create-query-client';

describe('createQueryClient', () => {
  it('applies the project-wide query and mutation defaults', () => {
    const { queries, mutations } = createQueryClient().getDefaultOptions();

    expect(queries?.staleTime).toBe(DEFAULT_STALE_TIME_MS);
    expect(queries?.retry).toBe(DEFAULT_QUERY_RETRIES);
    expect(queries?.refetchOnWindowFocus).toBe(true);
    expect(mutations?.retry).toBe(0);
  });

  it('returns a fresh client on every call', () => {
    expect(createQueryClient()).not.toBe(createQueryClient());
  });
});
