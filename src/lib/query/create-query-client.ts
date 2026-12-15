import { QueryClient } from '@tanstack/react-query';

export const DEFAULT_STALE_TIME_MS = 60_000;
export const DEFAULT_QUERY_RETRIES = 1;

export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: DEFAULT_STALE_TIME_MS,
        retry: DEFAULT_QUERY_RETRIES,
        refetchOnWindowFocus: true,
      },
      mutations: {
        retry: 0,
      },
    },
  });
}
