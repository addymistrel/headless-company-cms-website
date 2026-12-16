import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { BlogExplorer } from '@/components/blog/blog-explorer';
import { ApiRequestError } from '@/lib/errors/api-request-error';
import type { IPaginatedResult } from '@/lib/pagination/pagination';
import { BLOG_POSTS } from '@/test/blog-post-fixtures';
import { paginate } from '@/test/paginate';
import { renderWithQueryClient } from '@/test/render-with-query-client';
import type { IBlogPostSummary } from '@/types/cms';

const fetchBlogPostsPageMock = vi.fn();

vi.mock('@/lib/api/blog-posts-api', () => ({
  fetchBlogPostsPage: (params: unknown) => fetchBlogPostsPageMock(params),
}));

const renderExplorer = (data: IPaginatedResult<IBlogPostSummary> = paginate(BLOG_POSTS)) =>
  renderWithQueryClient(<BlogExplorer initialPage={{ data, fetchedAt: Date.now() }} />);

const searchBox = (): HTMLElement => screen.getByRole('textbox', { name: 'Search posts' });

describe('BlogExplorer', () => {
  beforeEach(() => {
    fetchBlogPostsPageMock.mockReset();
  });

  it('renders the server-provided first page without a request', () => {
    renderExplorer();

    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(screen.getByText('Showing 1–3 of 3 posts')).toBeInTheDocument();
    expect(fetchBlogPostsPageMock).not.toHaveBeenCalled();
  });

  it('searches on the server once the visitor stops typing', async () => {
    const user = userEvent.setup();
    fetchBlogPostsPageMock.mockResolvedValue(paginate([BLOG_POSTS[2]]));
    renderExplorer();

    await user.type(searchBox(), 'mobile');

    await waitFor(() => expect(screen.getAllByRole('article')).toHaveLength(1));
    expect(fetchBlogPostsPageMock).toHaveBeenCalledTimes(1);
    expect(fetchBlogPostsPageMock).toHaveBeenCalledWith({
      page: 1,
      pageSize: 10,
      search: 'mobile',
    });
  });

  it('shows a no-results state that returns to all posts', async () => {
    const user = userEvent.setup();
    fetchBlogPostsPageMock.mockResolvedValue(paginate([]));
    renderExplorer();

    await user.type(searchBox(), 'kubernetes');
    await user.click(await screen.findByRole('button', { name: 'Show all posts' }));

    expect(searchBox()).toHaveValue('');
    await waitFor(() => expect(screen.getAllByRole('article')).toHaveLength(3));
  });

  it('loads the page the visitor picks', async () => {
    const user = userEvent.setup();
    fetchBlogPostsPageMock.mockResolvedValue(paginate([BLOG_POSTS[0]], { page: 2, total: 11 }));
    renderExplorer(paginate(BLOG_POSTS, { total: 11 }));

    await user.click(screen.getByRole('button', { name: 'Page 2' }));

    expect(await screen.findByText('Showing 11–11 of 11 posts')).toBeInTheDocument();
    expect(fetchBlogPostsPageMock).toHaveBeenCalledWith({ page: 2, pageSize: 10, search: '' });
  });

  it('goes back to the first page when the page size changes', async () => {
    const user = userEvent.setup();
    fetchBlogPostsPageMock.mockResolvedValue(paginate(BLOG_POSTS, { pageSize: 20, total: 11 }));
    renderExplorer(paginate(BLOG_POSTS, { total: 11 }));

    await user.selectOptions(screen.getByRole('combobox', { name: 'Per page' }), '20');

    await waitFor(() =>
      expect(fetchBlogPostsPageMock).toHaveBeenCalledWith({ page: 1, pageSize: 20, search: '' }),
    );
  });

  it('shows an empty state when there are no posts', () => {
    renderExplorer(paginate([]));

    expect(screen.getByRole('heading', { name: 'No posts yet' })).toBeInTheDocument();
    expect(screen.queryByRole('navigation', { name: 'Pagination' })).not.toBeInTheDocument();
  });

  it('shows a loading state while fetching without server data', async () => {
    fetchBlogPostsPageMock.mockResolvedValue(paginate(BLOG_POSTS));
    renderWithQueryClient(<BlogExplorer />);

    expect(screen.getByRole('status', { name: 'Loading posts' })).toBeInTheDocument();
    expect(await screen.findAllByRole('article')).toHaveLength(3);
  });

  it('shows an error state with a working retry button', async () => {
    const user = userEvent.setup();
    fetchBlogPostsPageMock.mockRejectedValueOnce(new ApiRequestError('Failed', 502));
    fetchBlogPostsPageMock.mockResolvedValueOnce(paginate(BLOG_POSTS));
    renderWithQueryClient(<BlogExplorer />);

    await user.click(await screen.findByRole('button', { name: 'Try again' }));

    await waitFor(() => expect(screen.getAllByRole('article')).toHaveLength(3));
    expect(fetchBlogPostsPageMock).toHaveBeenCalledTimes(2);
  });
});
