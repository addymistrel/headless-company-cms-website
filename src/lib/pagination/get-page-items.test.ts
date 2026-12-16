import { describe, expect, it } from 'vitest';

import { getPageItems } from '@/lib/pagination/get-page-items';

describe('getPageItems', () => {
  it('lists every page when there are 7 or fewer', () => {
    expect(getPageItems(1, 1)).toEqual([1]);
    expect(getPageItems(3, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('collapses pages after the current one near the start', () => {
    expect(getPageItems(2, 20)).toEqual([1, 2, 3, 'ellipsis-end', 20]);
  });

  it('collapses both sides in the middle', () => {
    expect(getPageItems(10, 20)).toEqual([1, 'ellipsis-start', 9, 10, 11, 'ellipsis-end', 20]);
  });

  it('collapses pages before the current one near the end', () => {
    expect(getPageItems(20, 20)).toEqual([1, 'ellipsis-start', 19, 20]);
  });
});
