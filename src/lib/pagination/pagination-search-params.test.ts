import { describe, expect, it } from 'vitest';

import {
  parsePaginationParams,
  parseSearchParam,
  toPaginationSearchParams,
} from '@/lib/pagination/pagination-search-params';

const params = (query: string): URLSearchParams => new URLSearchParams(query);

describe('parsePaginationParams', () => {
  it('uses page 1 and 10 per page by default', () => {
    expect(parsePaginationParams(params(''))).toEqual({
      success: true,
      data: { page: 1, pageSize: 10 },
    });
  });

  it('parses valid values', () => {
    expect(parsePaginationParams(params('page=4&pageSize=50'))).toEqual({
      success: true,
      data: { page: 4, pageSize: 50 },
    });
  });

  it.each(['page=0', 'page=-2', 'page=abc', 'page=1.5', 'pageSize=15', 'pageSize=100'])(
    'rejects %s',
    (query) => {
      expect(parsePaginationParams(params(query))).toMatchObject({ success: false });
    },
  );

  it.each(['page=0', 'page=abc', 'page=1.5'])('explains what a valid page is for %s', (query) => {
    expect(parsePaginationParams(params(query))).toEqual({
      success: false,
      message: 'page must be a whole number of 1 or greater',
    });
  });

  it('explains which page sizes are allowed', () => {
    expect(parsePaginationParams(params('pageSize=15'))).toEqual({
      success: false,
      message: 'pageSize must be one of 10, 20, 50',
    });
  });
});

describe('parseSearchParam', () => {
  it('trims the search and defaults to an empty string', () => {
    expect(parseSearchParam(params('search=%20design%20'))).toEqual({
      success: true,
      data: 'design',
    });
    expect(parseSearchParam(params(''))).toEqual({ success: true, data: '' });
  });

  it('rejects searches longer than 100 characters', () => {
    expect(parseSearchParam(params(`search=${'a'.repeat(101)}`))).toMatchObject({
      success: false,
    });
  });
});

describe('toPaginationSearchParams', () => {
  it('builds the query string and omits an empty search', () => {
    expect(toPaginationSearchParams({ page: 2, pageSize: 20 }).toString()).toBe(
      'page=2&pageSize=20',
    );
    expect(toPaginationSearchParams({ page: 1, pageSize: 10 }, ' ux ').toString()).toBe(
      'page=1&pageSize=10&search=ux',
    );
  });
});
