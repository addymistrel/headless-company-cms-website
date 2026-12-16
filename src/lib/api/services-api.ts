import type { IApiPaginated } from '@/lib/api/api-types';
import { fetchJson } from '@/lib/api/fetch-json';
import type { IPaginatedResult, IPaginationParams } from '@/lib/pagination/pagination';
import { toPaginationSearchParams } from '@/lib/pagination/pagination-search-params';
import type { IService } from '@/types/cms';

export const SERVICES_ENDPOINT = '/api/services';

export async function fetchServicesPage(
  pagination: IPaginationParams,
  signal?: AbortSignal,
): Promise<IPaginatedResult<IService>> {
  const query = toPaginationSearchParams(pagination);
  const { data, meta } = await fetchJson<IApiPaginated<IService>>(
    `${SERVICES_ENDPOINT}?${query.toString()}`,
    { signal },
  );

  return { items: data, meta };
}
