import { cache } from 'react';

import { fetchCms } from '@/lib/cms/fetch-cms';
import { fetchCmsPage } from '@/lib/cms/fetch-cms-page';
import {
  BLOG_POST_QUERY,
  BLOG_POSTS_PAGE_QUERY,
  LATEST_BLOG_POSTS_QUERY,
  RECENT_BLOG_POST_SLUGS_QUERY,
} from '@/lib/cms/queries/blog-posts-query';
import type { IPaginatedResult, IPaginationParams } from '@/lib/pagination/pagination';
import { toSearchTerms } from '@/lib/search/to-search-terms';
import type {
  IBlogAuthor,
  IBlogPost,
  IBlogPostAuthor,
  IBlogPostSummary,
  ISanityImage,
  PortableTextContent,
} from '@/types/cms';

interface IBlogAuthorResult {
  readonly id: string;
  readonly name?: string | null;
  readonly designation?: string | null;
  readonly photo?: ISanityImage | null;
}

export interface IBlogPostSummaryResult {
  readonly id: string;
  readonly title: string;
  readonly slug: string;
  readonly publishedAt: string;
  readonly excerpt?: string | null;
  readonly image?: ISanityImage | null;
  readonly author?: IBlogAuthorResult | null;
}

const toImage = (image?: ISanityImage | null): ISanityImage | null => (image?.asset ? image : null);

function toBlogAuthor(author?: IBlogAuthorResult | null): IBlogAuthor | null {
  if (!author?.name) {
    return null;
  }

  return { id: author.id, name: author.name, photo: toImage(author.photo) };
}

export function toBlogPostSummary(result: IBlogPostSummaryResult): IBlogPostSummary {
  return {
    id: result.id,
    title: result.title,
    slug: result.slug,
    publishedAt: result.publishedAt,
    excerpt: result.excerpt ?? '',
    image: toImage(result.image),
    author: toBlogAuthor(result.author),
  };
}

export interface IBlogPostsPageParams extends IPaginationParams {
  readonly search?: string;
}

export async function getBlogPostsPage({
  search = '',
  ...pagination
}: IBlogPostsPageParams): Promise<IPaginatedResult<IBlogPostSummary>> {
  return fetchCmsPage({
    query: BLOG_POSTS_PAGE_QUERY,
    pagination,
    params: { terms: toSearchTerms(search) },
    toItem: toBlogPostSummary,
  });
}

export interface IBlogPostResult extends IBlogPostSummaryResult {
  readonly body?: PortableTextContent | null;
}

function toBlogPostAuthor(author?: IBlogAuthorResult | null): IBlogPostAuthor | null {
  const summary = toBlogAuthor(author);

  return summary ? { ...summary, designation: author?.designation ?? '' } : null;
}

export function toBlogPost(result: IBlogPostResult): IBlogPost {
  return {
    ...toBlogPostSummary(result),
    author: toBlogPostAuthor(result.author),
    body: result.body ?? [],
  };
}

export const getBlogPost = cache(async (slug: string): Promise<IBlogPost | null> => {
  const result = await fetchCms<IBlogPostResult | null>({
    query: BLOG_POST_QUERY,
    params: { slug },
  });

  return result ? toBlogPost(result) : null;
});

export async function getRecentBlogPostSlugs(limit: number): Promise<string[]> {
  const slugs = await fetchCms<string[] | null>({
    query: RECENT_BLOG_POST_SLUGS_QUERY,
    params: { limit },
  });

  return slugs ?? [];
}

export async function getLatestBlogPosts(limit: number): Promise<IBlogPostSummary[]> {
  const results = await fetchCms<IBlogPostSummaryResult[] | null>({
    query: LATEST_BLOG_POSTS_QUERY,
    params: { limit },
  });

  return (results ?? []).map(toBlogPostSummary);
}
