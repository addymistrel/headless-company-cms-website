import { fetchCms, type CmsQueryParams } from '@/lib/cms/fetch-cms';
import {
  toPaginationMeta,
  toSliceRange,
  type IPaginatedResult,
  type IPaginationParams,
} from '@/lib/pagination/pagination';

interface IPageResult<TResult> {
  readonly items?: readonly TResult[] | null;
  readonly total?: number | null;
}

interface ICmsPageQuery<TResult, TItem> {
  readonly query: string;
  readonly pagination: IPaginationParams;
  readonly params?: CmsQueryParams;
  readonly toItem: (result: TResult) => TItem;
}

export async function fetchCmsPage<TResult, TItem>({
  query,
  pagination,
  params = {},
  toItem,
}: ICmsPageQuery<TResult, TItem>): Promise<IPaginatedResult<TItem>> {
  const result = await fetchCms<IPageResult<TResult> | null>({
    query,
    params: { ...params, ...toSliceRange(pagination) },
  });

  return {
    items: (result?.items ?? []).map(toItem),
    meta: toPaginationMeta(pagination, result?.total ?? 0),
  };
}
