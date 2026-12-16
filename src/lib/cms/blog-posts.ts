import { fetchCmsPage } from '@/lib/cms/fetch-cms-page';
import { BLOG_POSTS_PAGE_QUERY } from '@/lib/cms/queries/blog-posts-query';
import type { IPaginatedResult, IPaginationParams } from '@/lib/pagination/pagination';
import { toSearchTerms } from '@/lib/search/to-search-terms';
import type { IBlogAuthor, IBlogPostSummary, ISanityImage } from '@/types/cms';

interface IBlogAuthorResult {
  readonly id: string;
  readonly name?: string | null;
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
