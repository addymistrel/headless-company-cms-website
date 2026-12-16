import type { NextRequest } from 'next/server';

import { errorResponse, paginatedResponse } from '@/lib/api/api-responses';
import { getBlogPostsPage } from '@/lib/cms/blog-posts';
import { logError } from '@/lib/logging/log-error';
import { parsePaginationParams, parseSearchParam } from '@/lib/pagination/pagination-search-params';

export async function GET(request: NextRequest): Promise<Response> {
  const { searchParams } = request.nextUrl;
  const pagination = parsePaginationParams(searchParams);
  const search = parseSearchParam(searchParams);

  if (!pagination.success) {
    return errorResponse(pagination.message, 400);
  }

  if (!search.success) {
    return errorResponse(search.message, 400);
  }

  try {
    return paginatedResponse(await getBlogPostsPage({ ...pagination.data, search: search.data }));
  } catch (error: unknown) {
    logError(error, 'GET /api/posts');

    return errorResponse('Failed to load blog posts', 502);
  }
}
