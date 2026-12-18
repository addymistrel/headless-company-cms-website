import type { IPaginationMeta } from '@/lib/pagination/pagination';

export interface IApiPaginated<TItem> {
  readonly data: readonly TItem[];
  readonly meta: IPaginationMeta;
}

export interface IApiResource<TData> {
  readonly data: TData;
}

export type ApiFieldErrors = Readonly<Record<string, string>>;

export interface IApiError {
  readonly error: {
    readonly message: string;
    readonly fields?: ApiFieldErrors;
  };
}
