import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import sitemap from '@/app/sitemap';

const getSitemapDocumentsMock = vi.fn();

vi.mock('@/lib/cms/sitemap-entries', () => ({
  getSitemapDocuments: () => getSitemapDocumentsMock(),
}));

vi.mock('@/lib/logging/log-error', () => ({
  logError: vi.fn(),
}));

describe('sitemap', () => {
  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://example.com');
    getSitemapDocumentsMock.mockReset();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('lists the static pages, blog posts and team profiles with absolute URLs', async () => {
    getSitemapDocumentsMock.mockResolvedValue({
      posts: [{ path: '/blog/hello', updatedAt: '2026-12-01T00:00:00Z' }],
      teamMembers: [{ path: '/team/alex', updatedAt: '2026-11-01T00:00:00Z' }],
    });

    const entries = await sitemap();

    expect(entries.map(({ url }) => url)).toEqual([
      'https://example.com/',
      'https://example.com/about',
      'https://example.com/services',
      'https://example.com/blog',
      'https://example.com/contact',
      'https://example.com/blog/hello',
      'https://example.com/team/alex',
    ]);
    expect(entries[5]).toMatchObject({ lastModified: '2026-12-01T00:00:00Z', priority: 0.7 });
  });

  it('still lists the static pages when the CMS is unreachable', async () => {
    getSitemapDocumentsMock.mockRejectedValue(new Error('CMS down'));

    await expect(sitemap()).resolves.toHaveLength(5);
  });
});
