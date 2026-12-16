import type { IBlogPostsPageParams } from '@/lib/cms/blog-posts';
import type { IPaginationParams } from '@/lib/pagination/pagination';

export const QUERY_KEYS = {
  blogPosts: {
    all: ['blog-posts'],
    page: ({ page, pageSize, search = '' }: IBlogPostsPageParams) =>
      ['blog-posts', 'page', { page, pageSize, search }] as const,
  },
  services: {
    all: ['services'],
    page: ({ page, pageSize }: IPaginationParams) =>
      ['services', 'page', { page, pageSize }] as const,
  },
} as const;
