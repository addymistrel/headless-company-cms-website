import { z } from 'zod';

import {
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  isPageSize,
  PAGE_SIZE_OPTIONS,
  type IPaginationParams,
  type PageSize,
} from '@/lib/pagination/pagination';

export const SEARCH_MAX_LENGTH = 100;

const PAGE_MESSAGE = 'page must be a whole number of 1 or greater';
const PAGE_SIZE_MESSAGE = `pageSize must be one of ${PAGE_SIZE_OPTIONS.join(', ')}`;

const paginationSchema = z.object({
  page: z.coerce
    .number({ error: PAGE_MESSAGE })
    .int(PAGE_MESSAGE)
    .min(1, PAGE_MESSAGE)
    .default(DEFAULT_PAGE),
  pageSize: z.coerce
    .number({ error: PAGE_SIZE_MESSAGE })
    .refine(isPageSize, PAGE_SIZE_MESSAGE)
    .default(DEFAULT_PAGE_SIZE),
});

const searchSchema = z
  .string()
  .trim()
  .max(SEARCH_MAX_LENGTH, `search must be at most ${SEARCH_MAX_LENGTH} characters`)
  .default('');

export type ParseResult<TValue> =
  | { readonly success: true; readonly data: TValue }
  | { readonly success: false; readonly message: string };

const toOptional = (value: string | null): string | undefined => value ?? undefined;

export function parsePaginationParams(
  searchParams: URLSearchParams,
): ParseResult<IPaginationParams> {
  const result = paginationSchema.safeParse({
    page: toOptional(searchParams.get('page')),
    pageSize: toOptional(searchParams.get('pageSize')),
  });

  if (!result.success) {
    return { success: false, message: result.error.issues[0]?.message ?? 'Invalid pagination' };
  }

  return { success: true, data: { ...result.data, pageSize: result.data.pageSize as PageSize } };
}

export function parseSearchParam(searchParams: URLSearchParams): ParseResult<string> {
  const result = searchSchema.safeParse(toOptional(searchParams.get('search')));

  if (!result.success) {
    return { success: false, message: result.error.issues[0]?.message ?? 'Invalid search' };
  }

  return { success: true, data: result.data };
}

export function toPaginationSearchParams(
  { page, pageSize }: IPaginationParams,
  search = '',
): URLSearchParams {
  const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });

  if (search.trim()) {
    params.set('search', search.trim());
  }

  return params;
}
