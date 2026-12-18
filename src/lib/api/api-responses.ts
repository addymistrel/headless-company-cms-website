import { NextResponse } from 'next/server';

import type { ApiFieldErrors, IApiError, IApiPaginated, IApiResource } from '@/lib/api/api-types';
import type { IPaginatedResult } from '@/lib/pagination/pagination';

export const PUBLIC_CACHE_CONTROL = 'public, s-maxage=60, stale-while-revalidate=300';

const NO_STORE = 'no-store';

interface IErrorResponseOptions {
  readonly fields?: ApiFieldErrors;
  readonly headers?: Readonly<Record<string, string>>;
}

export function paginatedResponse<TItem>({
  items,
  meta,
}: IPaginatedResult<TItem>): NextResponse<IApiPaginated<TItem>> {
  return NextResponse.json(
    { data: items, meta },
    { headers: { 'Cache-Control': PUBLIC_CACHE_CONTROL } },
  );
}

export function createdResponse<TData>(data: TData): NextResponse<IApiResource<TData>> {
  return NextResponse.json({ data }, { status: 201, headers: { 'Cache-Control': NO_STORE } });
}

export function errorResponse(
  message: string,
  status: number,
  { fields, headers }: IErrorResponseOptions = {},
): NextResponse<IApiError> {
  return NextResponse.json(
    { error: fields ? { message, fields } : { message } },
    { status, headers: { 'Cache-Control': NO_STORE, ...headers } },
  );
}
