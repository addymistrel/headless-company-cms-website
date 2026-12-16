import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getBlogPostsPage, toBlogPostSummary } from '@/lib/cms/blog-posts';
import { CmsRequestError } from '@/lib/errors/cms-request-error';

const fetchCmsMock = vi.fn();

vi.mock('@/lib/cms/fetch-cms', () => ({
  fetchCms: (...args: unknown[]) => fetchCmsMock(...args),
}));

const IMAGE = {
  _type: 'image',
  asset: { _ref: 'image-abc-1600x900-jpg', _type: 'reference' },
  alt: 'Cover',
} as const;

const BASE_RESULT = {
  id: 'post-a',
  title: 'Post A',
  slug: 'post-a',
  publishedAt: '2026-12-08T09:00:00Z',
};

describe('toBlogPostSummary', () => {
  it('maps a complete CMS result', () => {
    const post = toBlogPostSummary({
      ...BASE_RESULT,
      excerpt: 'Preview',
      image: IMAGE,
      author: { id: 'team-alex', name: 'Alex', photo: IMAGE },
    });

    expect(post).toEqual({
      ...BASE_RESULT,
      excerpt: 'Preview',
      image: IMAGE,
      author: { id: 'team-alex', name: 'Alex', photo: IMAGE },
    });
  });

  it('fills defaults for missing optional fields', () => {
    expect(toBlogPostSummary(BASE_RESULT)).toMatchObject({
      excerpt: '',
      image: null,
      author: null,
    });
  });

  it('drops authors without a name and images without an uploaded asset', () => {
    const post = toBlogPostSummary({
      ...BASE_RESULT,
      image: { alt: 'missing file' } as never,
      author: { id: 'team-deleted', name: null },
    });

    expect(post.image).toBeNull();
    expect(post.author).toBeNull();
  });
});

describe('getBlogPostsPage', () => {
  beforeEach(() => {
    fetchCmsMock.mockReset();
  });

  it('requests the page slice and returns items with pagination meta', async () => {
    fetchCmsMock.mockResolvedValue({ items: [BASE_RESULT], total: 41 });

    const result = await getBlogPostsPage({ page: 3, pageSize: 20 });

    expect(fetchCmsMock).toHaveBeenCalledWith(
      expect.objectContaining({ params: { terms: [], start: 40, end: 60 } }),
    );
    expect(result.items.map(({ id }) => id)).toEqual(['post-a']);
    expect(result.meta).toEqual({ page: 3, pageSize: 20, total: 41, totalPages: 3 });
  });

  it('sends the search as prefix terms to the CMS', async () => {
    fetchCmsMock.mockResolvedValue({ items: [], total: 0 });

    await getBlogPostsPage({ page: 1, pageSize: 10, search: '  Sam Rivera ' });

    expect(fetchCmsMock).toHaveBeenCalledWith(
      expect.objectContaining({ params: { terms: ['sam*', 'rivera*'], start: 0, end: 10 } }),
    );
  });

  it('returns an empty page when the CMS returns nothing', async () => {
    fetchCmsMock.mockResolvedValue(null);

    const result = await getBlogPostsPage({ page: 1, pageSize: 10 });

    expect(result.items).toEqual([]);
    expect(result.meta.total).toBe(0);
  });

  it('propagates CMS request failures', async () => {
    fetchCmsMock.mockRejectedValue(new CmsRequestError('CMS down'));

    await expect(getBlogPostsPage({ page: 1, pageSize: 10 })).rejects.toBeInstanceOf(
      CmsRequestError,
    );
  });
});
