import { fetchCms } from '@/lib/cms/fetch-cms';
import { SITEMAP_QUERY } from '@/lib/cms/queries/sitemap-query';
import { getBlogPostHref } from '@/lib/navigation/blog-post-href';
import { getTeamMemberHref } from '@/lib/navigation/team-member-href';

export interface ISitemapDocument {
  readonly path: string;
  readonly updatedAt: string;
}

interface ISitemapResult {
  readonly posts?: readonly { readonly slug: string; readonly updatedAt: string }[] | null;
  readonly teamMembers?: readonly { readonly id: string; readonly updatedAt: string }[] | null;
}

export interface ISitemapDocuments {
  readonly posts: readonly ISitemapDocument[];
  readonly teamMembers: readonly ISitemapDocument[];
}

export async function getSitemapDocuments(): Promise<ISitemapDocuments> {
  const result = (await fetchCms<ISitemapResult | null>({ query: SITEMAP_QUERY })) ?? {};

  return {
    posts: (result.posts ?? []).map(({ slug, updatedAt }) => ({
      path: getBlogPostHref(slug),
      updatedAt,
    })),
    teamMembers: (result.teamMembers ?? []).map(({ id, updatedAt }) => ({
      path: getTeamMemberHref(id),
      updatedAt,
    })),
  };
}
