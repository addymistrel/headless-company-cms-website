import { beforeEach, describe, expect, it, vi } from 'vitest';

import {
  getBlogPost,
  getBlogPostsPage,
  getLatestBlogPosts,
  getRecentBlogPostSlugs,
  toBlogPost,
  toBlogPostSummary,
} from '@/lib/cms/blog-posts';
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

describe('toBlogPost', () => {
  it('adds the body and the author designation', () => {
    const body = [{ _type: 'block', _key: 'b1', children: [] }] as never;
    const post = toBlogPost({
      ...BASE_RESULT,
      body,
      author: { id: 'team-alex', name: 'Alex', designation: 'Founder' },
    });

    expect(post.body).toBe(body);
    expect(post.author).toEqual({
      id: 'team-alex',
      name: 'Alex',
      designation: 'Founder',
      photo: null,
    });
  });

  it('defaults a missing body to an empty list', () => {
    expect(toBlogPost(BASE_RESULT).body).toEqual([]);
  });
});

describe('getBlogPost', () => {
  beforeEach(() => {
    fetchCmsMock.mockReset();
  });

  it('queries one post by slug', async () => {
    fetchCmsMock.mockResolvedValue(BASE_RESULT);

    const post = await getBlogPost('post-a');

    expect(post?.title).toBe('Post A');
    expect(fetchCmsMock).toHaveBeenCalledWith(
      expect.objectContaining({ params: { slug: 'post-a' } }),
    );
  });

  it('returns null when no published post has the slug', async () => {
    fetchCmsMock.mockResolvedValue(null);

    await expect(getBlogPost('missing')).resolves.toBeNull();
  });
});

describe('getRecentBlogPostSlugs', () => {
  beforeEach(() => {
    fetchCmsMock.mockReset();
  });

  it('asks the CMS for at most the given number of slugs', async () => {
    fetchCmsMock.mockResolvedValue(['a', 'b']);

    await expect(getRecentBlogPostSlugs(50)).resolves.toEqual(['a', 'b']);
    expect(fetchCmsMock).toHaveBeenCalledWith(expect.objectContaining({ params: { limit: 50 } }));
  });

  it('returns an empty list when the CMS returns nothing', async () => {
    fetchCmsMock.mockResolvedValue(null);

    await expect(getRecentBlogPostSlugs(50)).resolves.toEqual([]);
  });
});

describe('getLatestBlogPosts', () => {
  beforeEach(() => {
    fetchCmsMock.mockReset();
  });

  it('asks the CMS for only the newest posts', async () => {
    fetchCmsMock.mockResolvedValue([BASE_RESULT]);

    const posts = await getLatestBlogPosts(3);

    expect(posts.map(({ id }) => id)).toEqual(['post-a']);
    expect(fetchCmsMock).toHaveBeenCalledWith(expect.objectContaining({ params: { limit: 3 } }));
  });

  it('returns an empty list when the CMS returns nothing', async () => {
    fetchCmsMock.mockResolvedValue(null);

    await expect(getLatestBlogPosts(3)).resolves.toEqual([]);
  });
});
