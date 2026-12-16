import { beforeEach, describe, expect, it, vi } from 'vitest';

import { DEFAULT_ABOUT_PAGE, getAboutPage, toAboutPage } from '@/lib/cms/about-page';
import { CmsRequestError } from '@/lib/errors/cms-request-error';

const fetchCmsMock = vi.fn();

vi.mock('@/lib/cms/fetch-cms', () => ({
  fetchCms: (...args: unknown[]) => fetchCmsMock(...args),
}));

describe('toAboutPage', () => {
  it('maps a complete CMS result', () => {
    const aboutPage = {
      title: 'About Aditya Labs',
      intro: 'A small team',
      mission: 'Build great software',
      vision: 'Be the trusted partner',
      teamHeading: 'Our people',
    };

    expect(toAboutPage(aboutPage)).toEqual(aboutPage);
  });

  it('falls back to defaults when the document has not been created', () => {
    expect(toAboutPage(null)).toEqual(DEFAULT_ABOUT_PAGE);
  });

  it('uses default headings when they are left blank', () => {
    const aboutPage = toAboutPage({ title: '', teamHeading: null, mission: 'Mission' });

    expect(aboutPage.title).toBe(DEFAULT_ABOUT_PAGE.title);
    expect(aboutPage.teamHeading).toBe(DEFAULT_ABOUT_PAGE.teamHeading);
    expect(aboutPage.mission).toBe('Mission');
    expect(aboutPage.vision).toBe('');
  });
});

describe('getAboutPage', () => {
  beforeEach(() => {
    fetchCmsMock.mockReset();
  });

  it('returns the mapped about page', async () => {
    fetchCmsMock.mockResolvedValue({ title: 'About' });

    await expect(getAboutPage()).resolves.toMatchObject({ title: 'About' });
  });

  it('propagates CMS request failures', async () => {
    fetchCmsMock.mockRejectedValue(new CmsRequestError('CMS down'));

    await expect(getAboutPage()).rejects.toBeInstanceOf(CmsRequestError);
  });
});
