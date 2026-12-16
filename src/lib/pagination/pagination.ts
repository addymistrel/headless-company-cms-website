export const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

export type PageSize = (typeof PAGE_SIZE_OPTIONS)[number];

export const DEFAULT_PAGE = 1;
export const DEFAULT_PAGE_SIZE: PageSize = 10;

export interface IPaginationParams {
  readonly page: number;
  readonly pageSize: PageSize;
}

export interface IPaginationMeta extends IPaginationParams {
  readonly total: number;
  readonly totalPages: number;
}

export interface IPaginatedResult<TItem> {
  readonly items: readonly TItem[];
  readonly meta: IPaginationMeta;
}

export interface IInitialPage<TItem> {
  readonly data?: IPaginatedResult<TItem>;
  readonly fetchedAt?: number;
}

export interface ISliceRange {
  readonly start: number;
  readonly end: number;
}

export const DEFAULT_PAGINATION: IPaginationParams = {
  page: DEFAULT_PAGE,
  pageSize: DEFAULT_PAGE_SIZE,
};

export function isPageSize(value: number): value is PageSize {
  return (PAGE_SIZE_OPTIONS as readonly number[]).includes(value);
}

export function toSliceRange({ page, pageSize }: IPaginationParams): ISliceRange {
  const start = (page - 1) * pageSize;

  return { start, end: start + pageSize };
}

export function toPaginationMeta(params: IPaginationParams, total: number): IPaginationMeta {
  return { ...params, total, totalPages: Math.max(1, Math.ceil(total / params.pageSize)) };
}

export function toRangeSummary(meta: IPaginationMeta, itemCount: number, noun: string): string {
  if (meta.total === 0 || itemCount === 0) {
    return `0 ${noun}`;
  }

  const first = (meta.page - 1) * meta.pageSize + 1;
  const last = first + itemCount - 1;

  return `Showing ${first}–${last} of ${meta.total} ${noun}`;
}
