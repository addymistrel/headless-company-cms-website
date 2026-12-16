import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { GET } from '@/app/api/posts/route';
import { CmsRequestError } from '@/lib/errors/cms-request-error';
import { BLOG_POSTS } from '@/test/blog-post-fixtures';
import { paginate } from '@/test/paginate';

const getBlogPostsPageMock = vi.fn();

vi.mock('@/lib/cms/blog-posts', () => ({
  getBlogPostsPage: (params: unknown) => getBlogPostsPageMock(params),
}));

vi.mock('@/lib/logging/log-error', () => ({
  logError: vi.fn(),
}));

const request = (query = ''): NextRequest => new NextRequest(`http://localhost/api/posts${query}`);

describe('GET /api/posts', () => {
  beforeEach(() => {
    getBlogPostsPageMock.mockReset();
  });

  it('returns the first page by default with a CDN cache header', async () => {
    getBlogPostsPageMock.mockResolvedValue(paginate(BLOG_POSTS));

    const response = await GET(request());

    expect(getBlogPostsPageMock).toHaveBeenCalledWith({ page: 1, pageSize: 10, search: '' });
    expect(response.status).toBe(200);
    expect(response.headers.get('Cache-Control')).toContain('s-maxage=60');
    await expect(response.json()).resolves.toEqual({
      data: BLOG_POSTS,
      meta: { page: 1, pageSize: 10, total: 3, totalPages: 1 },
    });
  });

  it('passes page, page size and search to the CMS', async () => {
    getBlogPostsPageMock.mockResolvedValue(paginate([], { page: 2, pageSize: 20 }));

    await GET(request('?page=2&pageSize=20&search=%20design%20'));

    expect(getBlogPostsPageMock).toHaveBeenCalledWith({ page: 2, pageSize: 20, search: 'design' });
  });

  it('returns 400 for invalid pagination without calling the CMS', async () => {
    const response = await GET(request('?pageSize=15'));

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      error: { message: 'pageSize must be one of 10, 20, 50' },
    });
    expect(getBlogPostsPageMock).not.toHaveBeenCalled();
  });

  it('returns 400 for a search that is too long', async () => {
    const response = await GET(request(`?search=${'a'.repeat(101)}`));

    expect(response.status).toBe(400);
  });

  it('returns 502 with an error message when the CMS fails', async () => {
    getBlogPostsPageMock.mockRejectedValue(new CmsRequestError('CMS down'));

    const response = await GET(request());

    expect(response.status).toBe(502);
    expect(response.headers.get('Cache-Control')).toBe('no-store');
    await expect(response.json()).resolves.toEqual({
      error: { message: 'Failed to load blog posts' },
    });
  });
});
