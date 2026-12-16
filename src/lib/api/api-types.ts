import type { IPaginationMeta } from '@/lib/pagination/pagination';

export interface IApiPaginated<TItem> {
  readonly data: readonly TItem[];
  readonly meta: IPaginationMeta;
}

export interface IApiError {
  readonly error: {
    readonly message: string;
  };
}
