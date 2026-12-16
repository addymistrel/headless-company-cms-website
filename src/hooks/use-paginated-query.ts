import {
  keepPreviousData,
  useQuery,
  type QueryKey,
  type UseQueryResult,
} from '@tanstack/react-query';

import type { IInitialPage, IPaginatedResult } from '@/lib/pagination/pagination';

interface IUsePaginatedQueryOptions<TItem> {
  readonly queryKey: QueryKey;
  readonly queryFn: (signal: AbortSignal) => Promise<IPaginatedResult<TItem>>;
  readonly initialPage?: IInitialPage<TItem>;
  readonly isInitialPage: boolean;
}

export function usePaginatedQuery<TItem>({
  queryKey,
  queryFn,
  initialPage,
  isInitialPage,
}: IUsePaginatedQueryOptions<TItem>): UseQueryResult<IPaginatedResult<TItem>> {
  return useQuery({
    queryKey,
    queryFn: ({ signal }) => queryFn(signal),
    initialData: isInitialPage ? initialPage?.data : undefined,
    initialDataUpdatedAt: isInitialPage ? initialPage?.fetchedAt : undefined,
    placeholderData: keepPreviousData,
  });
}
