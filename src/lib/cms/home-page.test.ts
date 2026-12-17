import { beforeEach, describe, expect, it, vi } from 'vitest';

import { DEFAULT_HOME_PAGE, getHomePage, toHomePage } from '@/lib/cms/home-page';
import { CmsRequestError } from '@/lib/errors/cms-request-error';

const fetchCmsMock = vi.fn();

vi.mock('@/lib/cms/fetch-cms', () => ({
  fetchCms: (...args: unknown[]) => fetchCmsMock(...args),
}));

const IMAGE = {
  _type: 'image',
  asset: { _ref: 'image-hero-1600x1200-jpg', _type: 'reference' },
  alt: 'Team at work',
} as const;

describe('toHomePage', () => {
  it('maps a complete CMS result', () => {
    const homePage = toHomePage({
      heroTitle: 'We build products',
      heroSubtitle: 'Fast and accessible.',
      primaryCta: { label: 'Start a project', href: '/contact' },
      secondaryCta: { label: 'Read docs', href: 'https://example.com' },
      heroImage: IMAGE,
      servicesHeading: 'Services',
      postsHeading: 'Blog',
    });

    expect(homePage).toEqual({
      heroTitle: 'We build products',
      heroSubtitle: 'Fast and accessible.',
      primaryCta: { label: 'Start a project', href: '/contact' },
      secondaryCta: { label: 'Read docs', href: 'https://example.com' },
      heroImage: IMAGE,
      servicesHeading: 'Services',
      postsHeading: 'Blog',
    });
  });

  it('falls back to defaults when the document has not been created', () => {
    expect(toHomePage(null)).toEqual(DEFAULT_HOME_PAGE);
  });

  it('drops incomplete or unsafe buttons and images without a file', () => {
    const homePage = toHomePage({
      heroTitle: 'Title',
      primaryCta: { label: 'No link' },
      secondaryCta: { label: 'Bad', href: 'javascript:alert(1)' },
      heroImage: { alt: 'missing file' } as never,
    });

    expect(homePage.primaryCta).toBeNull();
    expect(homePage.secondaryCta).toBeNull();
    expect(homePage.heroImage).toBeNull();
  });
});

describe('getHomePage', () => {
  beforeEach(() => {
    fetchCmsMock.mockReset();
  });

  it('returns the mapped home page', async () => {
    fetchCmsMock.mockResolvedValue({ heroTitle: 'Hello' });

    await expect(getHomePage()).resolves.toMatchObject({ heroTitle: 'Hello' });
  });

  it('propagates CMS request failures', async () => {
    fetchCmsMock.mockRejectedValue(new CmsRequestError('CMS down'));

    await expect(getHomePage()).rejects.toBeInstanceOf(CmsRequestError);
  });
});
