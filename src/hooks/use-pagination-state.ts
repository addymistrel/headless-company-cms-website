import { useCallback, useState } from 'react';

import {
  DEFAULT_PAGINATION,
  type IPaginationParams,
  type PageSize,
} from '@/lib/pagination/pagination';

interface IPaginationState {
  readonly pagination: IPaginationParams;
  readonly setPage: (page: number) => void;
  readonly setPageSize: (pageSize: PageSize) => void;
  readonly resetPage: () => void;
}

export function usePaginationState(): IPaginationState {
  const [pagination, setPagination] = useState<IPaginationParams>(DEFAULT_PAGINATION);

  const setPage = useCallback((page: number) => {
    setPagination((current) => ({ ...current, page }));
  }, []);

  const setPageSize = useCallback((pageSize: PageSize) => {
    setPagination({ page: DEFAULT_PAGINATION.page, pageSize });
  }, []);

  const resetPage = useCallback(() => {
    setPagination((current) => ({ ...current, page: DEFAULT_PAGINATION.page }));
  }, []);

  return { pagination, setPage, setPageSize, resetPage };
}
