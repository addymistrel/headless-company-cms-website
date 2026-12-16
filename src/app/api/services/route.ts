import type { NextRequest } from 'next/server';

import { errorResponse, paginatedResponse } from '@/lib/api/api-responses';
import { getServicesPage } from '@/lib/cms/services';
import { logError } from '@/lib/logging/log-error';
import { parsePaginationParams } from '@/lib/pagination/pagination-search-params';

export async function GET(request: NextRequest): Promise<Response> {
  const pagination = parsePaginationParams(request.nextUrl.searchParams);

  if (!pagination.success) {
    return errorResponse(pagination.message, 400);
  }

  try {
    return paginatedResponse(await getServicesPage(pagination.data));
  } catch (error: unknown) {
    logError(error, 'GET /api/services');

    return errorResponse('Failed to load services', 502);
  }
}
