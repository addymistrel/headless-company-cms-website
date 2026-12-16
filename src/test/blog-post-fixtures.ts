import type { IBlogPostSummary } from '@/types/cms';

export const createBlogPost = (overrides: Partial<IBlogPostSummary> = {}): IBlogPostSummary => ({
  id: 'post-headless',
  title: 'Why we build with a headless CMS',
  slug: 'why-we-build-with-a-headless-cms',
  publishedAt: '2026-12-08T09:00:00Z',
  excerpt: 'Editors publish without developers.',
  image: null,
  author: { id: 'team-alex', name: 'Alex Morgan', photo: null },
  ...overrides,
});

export const BLOG_POSTS: IBlogPostSummary[] = [
  createBlogPost(),
  createBlogPost({
    id: 'post-a11y',
    title: 'Designing for accessibility',
    slug: 'designing-for-accessibility',
    excerpt: 'Contrast, focus states and headings.',
    author: { id: 'team-sam', name: 'Sam Rivera', photo: null },
  }),
  createBlogPost({
    id: 'post-mobile',
    title: 'Shipping mobile apps faster',
    slug: 'shipping-mobile-apps-faster',
    excerpt: 'One codebase for iOS and Android.',
    author: null,
  }),
];
