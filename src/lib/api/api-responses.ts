import { NextResponse } from 'next/server';

import type { IApiError, IApiPaginated } from '@/lib/api/api-types';
import type { IPaginatedResult } from '@/lib/pagination/pagination';

export const PUBLIC_CACHE_CONTROL = 'public, s-maxage=60, stale-while-revalidate=300';

export function paginatedResponse<TItem>({
  items,
  meta,
}: IPaginatedResult<TItem>): NextResponse<IApiPaginated<TItem>> {
  return NextResponse.json(
    { data: items, meta },
    { headers: { 'Cache-Control': PUBLIC_CACHE_CONTROL } },
  );
}

export function errorResponse(message: string, status: number): NextResponse<IApiError> {
  return NextResponse.json(
    { error: { message } },
    { status, headers: { 'Cache-Control': 'no-store' } },
  );
}
