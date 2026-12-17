import { render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import HomePage, { generateMetadata } from '@/app/page';
import { DEFAULT_HOME_PAGE } from '@/lib/cms/home-page';
import { BLOG_POSTS } from '@/test/blog-post-fixtures';
import type { IHomePage, IService } from '@/types/cms';

const getHomePageMock = vi.fn();
const getFeaturedServicesMock = vi.fn();
const getLatestBlogPostsMock = vi.fn();

vi.mock('@/lib/cms/home-page', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/cms/home-page')>()),
  getHomePage: () => getHomePageMock(),
}));

vi.mock('@/lib/cms/services', () => ({
  getFeaturedServices: (options: unknown) => getFeaturedServicesMock(options),
}));

vi.mock('@/lib/cms/blog-posts', () => ({
  getLatestBlogPosts: (limit: number) => getLatestBlogPostsMock(limit),
}));

const HOME_PAGE: IHomePage = {
  ...DEFAULT_HOME_PAGE,
  heroTitle: 'Websites that help you grow',
  heroSubtitle: 'Fast, accessible digital products.',
  primaryCta: { label: 'Start a project', href: '/contact' },
  secondaryCta: { label: 'Explore our services', href: '/services' },
};

const service = (id: string): IService => ({
  id,
  title: `Service ${id}`,
  description: 'Description',
  features: [],
  price: { amount: 100, currency: 'USD', unit: 'project' },
  image: null,
  isHighlighted: true,
});

describe('HomePage', () => {
  beforeEach(() => {
    getHomePageMock.mockReset().mockResolvedValue(HOME_PAGE);
    getFeaturedServicesMock
      .mockReset()
      .mockResolvedValue([service('a'), service('b'), service('c')]);
    getLatestBlogPostsMock.mockReset().mockResolvedValue(BLOG_POSTS);
  });

  it('renders the CMS banner with its buttons', async () => {
    render(await HomePage());

    expect(
      screen.getByRole('heading', { level: 1, name: HOME_PAGE.heroTitle }),
    ).toBeInTheDocument();
    expect(screen.getByText(HOME_PAGE.heroSubtitle)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Start a project' })).toHaveAttribute(
      'href',
      '/contact',
    );
    expect(screen.getByRole('link', { name: 'Explore our services' })).toHaveAttribute(
      'href',
      '/services',
    );
  });

  it('shows at least 3 highlighted services and the latest 3 posts', async () => {
    render(await HomePage());

    expect(getFeaturedServicesMock).toHaveBeenCalledWith({ minimum: 3, limit: 6 });
    expect(getLatestBlogPostsMock).toHaveBeenCalledWith(3);

    const services = screen.getByRole('region', { name: 'What we do' });
    const posts = screen.getByRole('region', { name: 'Latest from the blog' });

    expect(within(services).getAllByRole('heading', { level: 3 })).toHaveLength(3);
    expect(within(services).getByRole('link', { name: /all services/i })).toHaveAttribute(
      'href',
      '/services',
    );
    expect(within(posts).getAllByRole('article')).toHaveLength(3);
    expect(within(posts).getByRole('link', { name: /all posts/i })).toHaveAttribute(
      'href',
      '/blog',
    );
  });

  it('hides sections that have no content', async () => {
    getFeaturedServicesMock.mockResolvedValue([]);
    getLatestBlogPostsMock.mockResolvedValue([]);

    render(await HomePage());

    expect(screen.queryByRole('region', { name: 'What we do' })).not.toBeInTheDocument();
    expect(screen.queryByRole('region', { name: 'Latest from the blog' })).not.toBeInTheDocument();
  });

  it('uses the banner subtitle as the page description', async () => {
    await expect(generateMetadata()).resolves.toEqual({ description: HOME_PAGE.heroSubtitle });
  });
});
