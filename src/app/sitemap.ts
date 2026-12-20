import type { MetadataRoute } from 'next';

import {
  getSitemapDocuments,
  type ISitemapDocument,
  type ISitemapDocuments,
} from '@/lib/cms/sitemap-entries';
import { logError } from '@/lib/logging/log-error';
import { toAbsoluteUrl } from '@/lib/seo/site-url';

export const revalidate = 3600;

type SitemapEntry = MetadataRoute.Sitemap[number];

interface IStaticPage {
  readonly path: string;
  readonly changeFrequency: SitemapEntry['changeFrequency'];
  readonly priority: number;
}

const STATIC_PAGES: readonly IStaticPage[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/services', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/blog', changeFrequency: 'daily', priority: 0.8 },
  { path: '/contact', changeFrequency: 'yearly', priority: 0.6 },
];

const POST_PRIORITY = 0.7;
const TEAM_MEMBER_PRIORITY = 0.5;

const EMPTY_DOCUMENTS: ISitemapDocuments = { posts: [], teamMembers: [] };

async function loadDocuments(): Promise<ISitemapDocuments> {
  try {
    return await getSitemapDocuments();
  } catch (error: unknown) {
    logError(error, 'sitemap.xml');

    return EMPTY_DOCUMENTS;
  }
}

const toDocumentEntry =
  (priority: number) =>
  ({ path, updatedAt }: ISitemapDocument): SitemapEntry => ({
    url: toAbsoluteUrl(path),
    lastModified: updatedAt,
    changeFrequency: 'monthly',
    priority,
  });

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { posts, teamMembers } = await loadDocuments();
  const staticEntries = STATIC_PAGES.map(({ path, ...entry }) => ({
    url: toAbsoluteUrl(path),
    ...entry,
  }));

  return [
    ...staticEntries,
    ...posts.map(toDocumentEntry(POST_PRIORITY)),
    ...teamMembers.map(toDocumentEntry(TEAM_MEMBER_PRIORITY)),
  ];
}
