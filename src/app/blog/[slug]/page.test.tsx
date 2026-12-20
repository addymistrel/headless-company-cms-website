import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import BlogPostPage, { generateMetadata, generateStaticParams } from '@/app/blog/[slug]/page';
import type { IBlogPost, PortableTextContent } from '@/types/cms';

const getBlogPostMock = vi.fn();
const getRecentBlogPostSlugsMock = vi.fn();

vi.mock('@/lib/cms/blog-posts', () => ({
  getBlogPost: (slug: string) => getBlogPostMock(slug),
  getRecentBlogPostSlugs: (limit: number) => getRecentBlogPostSlugsMock(limit),
}));

vi.mock('@/lib/cms/site-settings', () => ({
  getSiteSettings: async () => ({ companyName: 'Aditya Labs' }),
}));

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND');
  },
}));

const POST: IBlogPost = {
  id: 'post-headless',
  title: 'Why we build with a headless CMS',
  slug: 'why-headless',
  publishedAt: '2026-12-08T09:00:00Z',
  excerpt: 'Editors publish without developers.',
  image: {
    _type: 'image',
    asset: { _type: 'reference', _ref: 'image-cover-1600x900-jpg' },
    alt: 'Laptop on a desk',
  },
  author: { id: 'team-alex', name: 'Alex Morgan', designation: 'Founder', photo: null },
  body: [
    {
      _type: 'block',
      _key: 'b1',
      style: 'normal',
      markDefs: [],
      children: [{ _type: 'span', _key: 's1', text: 'Body text here.', marks: [] }],
    },
  ] as unknown as PortableTextContent,
};

const toProps = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe('BlogPostPage', () => {
  beforeEach(() => {
    getBlogPostMock.mockReset();
    getRecentBlogPostSlugsMock.mockReset();
  });

  it('pre-renders only the most recent 50 posts at build time', async () => {
    getRecentBlogPostSlugsMock.mockResolvedValue(['a', 'b']);

    await expect(generateStaticParams()).resolves.toEqual([{ slug: 'a' }, { slug: 'b' }]);
    expect(getRecentBlogPostSlugsMock).toHaveBeenCalledWith(50);
  });

  it('renders the post with its author, date, reading time and content', async () => {
    getBlogPostMock.mockResolvedValue(POST);

    render(await BlogPostPage(toProps('why-headless')));

    expect(screen.getByRole('heading', { level: 1, name: POST.title })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /alex morgan/i })).toHaveAttribute(
      'href',
      '/team/team-alex',
    );
    expect(screen.getByText('Dec 8, 2026')).toHaveAttribute('dateTime', POST.publishedAt);
    expect(screen.getByText('1 min read')).toBeInTheDocument();
    expect(screen.getByText('Body text here.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'All posts' })).toHaveAttribute('href', '/blog');
  });

  it('builds article metadata with an Open Graph image', async () => {
    getBlogPostMock.mockResolvedValue(POST);

    const metadata = await generateMetadata(toProps('why-headless'));

    expect(metadata).toMatchObject({
      title: POST.title,
      description: POST.excerpt,
      alternates: { canonical: '/blog/why-headless' },
      openGraph: {
        type: 'article',
        url: '/blog/why-headless',
        siteName: 'Aditya Labs',
        publishedTime: POST.publishedAt,
      },
    });
  });

  it('shows the not found page for an unknown slug', async () => {
    getBlogPostMock.mockResolvedValue(null);

    await expect(BlogPostPage(toProps('missing'))).rejects.toThrow('NEXT_NOT_FOUND');
    await expect(generateMetadata(toProps('missing'))).resolves.toEqual({
      title: 'Post not found',
    });
  });
});
