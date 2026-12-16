import type { UseQueryResult } from '@tanstack/react-query';

import { usePaginatedQuery } from '@/hooks/use-paginated-query';
import { fetchServicesPage } from '@/lib/api/services-api';
import {
  DEFAULT_PAGINATION,
  type IInitialPage,
  type IPaginatedResult,
  type IPaginationParams,
} from '@/lib/pagination/pagination';
import { QUERY_KEYS } from '@/lib/query/query-keys';
import type { IService } from '@/types/cms';

export function useServices(
  params: IPaginationParams,
  initialPage?: IInitialPage<IService>,
): UseQueryResult<IPaginatedResult<IService>> {
  return usePaginatedQuery({
    queryKey: QUERY_KEYS.services.page(params),
    queryFn: (signal) => fetchServicesPage(params, signal),
    initialPage,
    isInitialPage:
      params.page === DEFAULT_PAGINATION.page && params.pageSize === DEFAULT_PAGINATION.pageSize,
  });
}
