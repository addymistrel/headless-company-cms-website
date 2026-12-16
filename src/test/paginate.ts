import {
  toPaginationMeta,
  type IPaginatedResult,
  type PageSize,
} from '@/lib/pagination/pagination';

export function paginate<TItem>(
  items: readonly TItem[],
  {
    page = 1,
    pageSize = 10,
    total = items.length,
  }: { page?: number; pageSize?: PageSize; total?: number } = {},
): IPaginatedResult<TItem> {
  return { items, meta: toPaginationMeta({ page, pageSize }, total) };
}
