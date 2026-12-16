import type { IApiPaginated } from '@/lib/api/api-types';
import { fetchJson } from '@/lib/api/fetch-json';
import type { IBlogPostsPageParams } from '@/lib/cms/blog-posts';
import type { IPaginatedResult } from '@/lib/pagination/pagination';
import { toPaginationSearchParams } from '@/lib/pagination/pagination-search-params';
import type { IBlogPostSummary } from '@/types/cms';

export const BLOG_POSTS_ENDPOINT = '/api/posts';

export async function fetchBlogPostsPage(
  { search, ...pagination }: IBlogPostsPageParams,
  signal?: AbortSignal,
): Promise<IPaginatedResult<IBlogPostSummary>> {
  const query = toPaginationSearchParams(pagination, search);
  const { data, meta } = await fetchJson<IApiPaginated<IBlogPostSummary>>(
    `${BLOG_POSTS_ENDPOINT}?${query.toString()}`,
    { signal },
  );

  return { items: data, meta };
}
