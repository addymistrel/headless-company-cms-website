import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getSitemapDocuments } from '@/lib/cms/sitemap-entries';

const fetchCmsMock = vi.fn();

vi.mock('@/lib/cms/fetch-cms', () => ({
  fetchCms: (...args: unknown[]) => fetchCmsMock(...args),
}));

describe('getSitemapDocuments', () => {
  beforeEach(() => {
    fetchCmsMock.mockReset();
  });

  it('maps posts and team members to their page paths', async () => {
    fetchCmsMock.mockResolvedValue({
      posts: [{ slug: 'hello world', updatedAt: '2026-12-01T00:00:00Z' }],
      teamMembers: [{ id: 'team-alex', updatedAt: '2026-11-01T00:00:00Z' }],
    });

    await expect(getSitemapDocuments()).resolves.toEqual({
      posts: [{ path: '/blog/hello%20world', updatedAt: '2026-12-01T00:00:00Z' }],
      teamMembers: [{ path: '/team/team-alex', updatedAt: '2026-11-01T00:00:00Z' }],
    });
  });

  it('returns empty lists when the CMS has no documents', async () => {
    fetchCmsMock.mockResolvedValue(null);

    await expect(getSitemapDocuments()).resolves.toEqual({ posts: [], teamMembers: [] });
  });
});
