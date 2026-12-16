import { beforeEach, describe, expect, it, vi } from 'vitest';

import { CmsRequestError } from '@/lib/errors/cms-request-error';
import { DEFAULT_SITE_SETTINGS, getSiteSettings, toSiteSettings } from '@/lib/cms/site-settings';

const fetchCmsMock = vi.fn();

vi.mock('@/lib/cms/fetch-cms', () => ({
  fetchCms: (...args: unknown[]) => fetchCmsMock(...args),
}));

const LOGO = {
  _type: 'image',
  asset: { _ref: 'image-abc-100x100-png', _type: 'reference' },
  alt: 'Lumen Labs logo',
} as const;

describe('toSiteSettings', () => {
  it('returns the defaults when the document does not exist', () => {
    expect(toSiteSettings(null)).toEqual(DEFAULT_SITE_SETTINGS);
  });

  it('keeps CMS values and fills only the missing ones', () => {
    const settings = toSiteSettings({
      companyName: 'Lumen Labs',
      description: null,
      footerText: 'Since 2015',
      logo: LOGO,
    });

    expect(settings).toEqual({
      companyName: 'Lumen Labs',
      description: DEFAULT_SITE_SETTINGS.description,
      footerText: 'Since 2015',
      logo: LOGO,
    });
  });

  it('drops a logo that has no uploaded asset', () => {
    const settings = toSiteSettings({ logo: { alt: 'empty' } as never });

    expect(settings.logo).toBeNull();
  });
});

describe('getSiteSettings', () => {
  beforeEach(() => {
    fetchCmsMock.mockReset();
  });

  it('maps the CMS result into site settings', async () => {
    fetchCmsMock.mockResolvedValue({ companyName: 'Lumen Labs' });

    await expect(getSiteSettings()).resolves.toMatchObject({ companyName: 'Lumen Labs' });
  });

  it('propagates CMS request failures', async () => {
    fetchCmsMock.mockRejectedValue(new CmsRequestError('CMS down'));

    await expect(getSiteSettings()).rejects.toBeInstanceOf(CmsRequestError);
  });
});
