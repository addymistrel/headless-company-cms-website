import { describe, expect, it } from 'vitest';

import {
  isPageSize,
  toPaginationMeta,
  toRangeSummary,
  toSliceRange,
} from '@/lib/pagination/pagination';

describe('pagination helpers', () => {
  it('accepts only the supported page sizes', () => {
    expect([10, 20, 50].every(isPageSize)).toBe(true);
    expect(isPageSize(15)).toBe(false);
    expect(isPageSize(100)).toBe(false);
  });

  it('converts a page into a zero-based, end-exclusive slice', () => {
    expect(toSliceRange({ page: 1, pageSize: 10 })).toEqual({ start: 0, end: 10 });
    expect(toSliceRange({ page: 3, pageSize: 20 })).toEqual({ start: 40, end: 60 });
  });

  it('calculates total pages and never returns less than one page', () => {
    expect(toPaginationMeta({ page: 1, pageSize: 10 }, 21).totalPages).toBe(3);
    expect(toPaginationMeta({ page: 1, pageSize: 10 }, 20).totalPages).toBe(2);
    expect(toPaginationMeta({ page: 1, pageSize: 10 }, 0).totalPages).toBe(1);
  });

  it('describes the visible range', () => {
    const meta = toPaginationMeta({ page: 3, pageSize: 10 }, 23);

    expect(toRangeSummary(meta, 3, 'posts')).toBe('Showing 21–23 of 23 posts');
    expect(toRangeSummary(toPaginationMeta({ page: 1, pageSize: 10 }, 0), 0, 'posts')).toBe(
      '0 posts',
    );
  });
});
