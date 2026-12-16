import type { UseQueryResult } from '@tanstack/react-query';

import { usePaginatedQuery } from '@/hooks/use-paginated-query';
import { fetchBlogPostsPage } from '@/lib/api/blog-posts-api';
import type { IBlogPostsPageParams } from '@/lib/cms/blog-posts';
import {
  DEFAULT_PAGINATION,
  type IInitialPage,
  type IPaginatedResult,
} from '@/lib/pagination/pagination';
import { QUERY_KEYS } from '@/lib/query/query-keys';
import type { IBlogPostSummary } from '@/types/cms';

const isDefaultBlogQuery = ({ page, pageSize, search = '' }: IBlogPostsPageParams): boolean =>
  page === DEFAULT_PAGINATION.page &&
  pageSize === DEFAULT_PAGINATION.pageSize &&
  search.trim() === '';

export function useBlogPosts(
  params: IBlogPostsPageParams,
  initialPage?: IInitialPage<IBlogPostSummary>,
): UseQueryResult<IPaginatedResult<IBlogPostSummary>> {
  return usePaginatedQuery({
    queryKey: QUERY_KEYS.blogPosts.page(params),
    queryFn: (signal) => fetchBlogPostsPage(params, signal),
    initialPage,
    isInitialPage: isDefaultBlogQuery(params),
  });
}
