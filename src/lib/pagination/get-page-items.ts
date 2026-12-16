export type PageItem = number | 'ellipsis-start' | 'ellipsis-end';

const MAX_VISIBLE_PAGES = 7;
const SIBLING_COUNT = 1;

const range = (from: number, to: number): number[] =>
  Array.from({ length: to - from + 1 }, (_, index) => from + index);

export function getPageItems(currentPage: number, totalPages: number): PageItem[] {
  if (totalPages <= MAX_VISIBLE_PAGES) {
    return range(1, totalPages);
  }

  const start = Math.max(2, currentPage - SIBLING_COUNT);
  const end = Math.min(totalPages - 1, currentPage + SIBLING_COUNT);
  const items: PageItem[] = [1];

  if (start > 2) {
    items.push('ellipsis-start');
  }

  items.push(...range(start, end));

  if (end < totalPages - 1) {
    items.push('ellipsis-end');
  }

  items.push(totalPages);

  return items;
}
