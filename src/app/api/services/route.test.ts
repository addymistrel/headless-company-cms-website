import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { GET } from '@/app/api/services/route';
import { CmsRequestError } from '@/lib/errors/cms-request-error';
import { paginate } from '@/test/paginate';

const getServicesPageMock = vi.fn();

vi.mock('@/lib/cms/services', () => ({
  getServicesPage: (params: unknown) => getServicesPageMock(params),
}));

vi.mock('@/lib/logging/log-error', () => ({
  logError: vi.fn(),
}));

const request = (query = ''): NextRequest =>
  new NextRequest(`http://localhost/api/services${query}`);

describe('GET /api/services', () => {
  beforeEach(() => {
    getServicesPageMock.mockReset();
  });

  it('returns the requested page with pagination meta', async () => {
    getServicesPageMock.mockResolvedValue(paginate([], { page: 2, pageSize: 50, total: 60 }));

    const response = await GET(request('?page=2&pageSize=50'));

    expect(getServicesPageMock).toHaveBeenCalledWith({ page: 2, pageSize: 50 });
    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({
      data: [],
      meta: { page: 2, pageSize: 50, total: 60, totalPages: 2 },
    });
  });

  it('returns 400 for an invalid page', async () => {
    const response = await GET(request('?page=0'));

    expect(response.status).toBe(400);
    expect(getServicesPageMock).not.toHaveBeenCalled();
  });

  it('returns 502 when the CMS fails', async () => {
    getServicesPageMock.mockRejectedValue(new CmsRequestError('CMS down'));

    const response = await GET(request());

    expect(response.status).toBe(502);
    await expect(response.json()).resolves.toEqual({
      error: { message: 'Failed to load services' },
    });
  });
});
