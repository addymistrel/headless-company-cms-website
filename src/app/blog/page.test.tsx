import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import BlogPage from '@/app/blog/page';
import { CmsRequestError } from '@/lib/errors/cms-request-error';
import { BLOG_POSTS } from '@/test/blog-post-fixtures';
import { paginate } from '@/test/paginate';
import { renderWithQueryClient } from '@/test/render-with-query-client';

const getBlogPostsPageMock = vi.fn();
const fetchBlogPostsPageMock = vi.fn();

vi.mock('@/lib/cms/blog-posts', () => ({
  getBlogPostsPage: (params: unknown) => getBlogPostsPageMock(params),
}));

vi.mock('@/lib/api/blog-posts-api', () => ({
  fetchBlogPostsPage: (params: unknown) => fetchBlogPostsPageMock(params),
}));

vi.mock('@/lib/logging/log-error', () => ({
  logError: vi.fn(),
}));

describe('BlogPage', () => {
  beforeEach(() => {
    getBlogPostsPageMock.mockReset();
    fetchBlogPostsPageMock.mockReset();
  });

  it('pre-renders the first page of posts from the CMS', async () => {
    getBlogPostsPageMock.mockResolvedValue(paginate(BLOG_POSTS));

    renderWithQueryClient(await BlogPage());

    expect(getBlogPostsPageMock).toHaveBeenCalledWith({ page: 1, pageSize: 10 });
    expect(screen.getByRole('heading', { level: 1, name: 'Insights and updates' })).toBeVisible();
    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(fetchBlogPostsPageMock).not.toHaveBeenCalled();
  });

  it('falls back to loading in the browser when the CMS fails at build time', async () => {
    getBlogPostsPageMock.mockRejectedValue(new CmsRequestError('CMS down'));
    fetchBlogPostsPageMock.mockResolvedValue(paginate(BLOG_POSTS));

    renderWithQueryClient(await BlogPage());

    expect(screen.getByRole('status', { name: 'Loading posts' })).toBeInTheDocument();
    expect(await screen.findAllByRole('article')).toHaveLength(3);
  });
});
