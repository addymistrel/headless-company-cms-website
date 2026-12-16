import { cache } from 'react';

import { fetchCms } from '@/lib/cms/fetch-cms';
import { SITE_SETTINGS_QUERY } from '@/lib/cms/queries/site-settings-query';
import type { ISiteSettings } from '@/types/cms';

type SiteSettingsResult = Partial<{ [Key in keyof ISiteSettings]: ISiteSettings[Key] | null }>;

export const DEFAULT_SITE_SETTINGS: ISiteSettings = {
  companyName: 'Company Website',
  description: 'Company website powered by a headless CMS.',
  footerText: '',
  logo: null,
};

export function toSiteSettings(result: SiteSettingsResult | null): ISiteSettings {
  return {
    companyName: result?.companyName || DEFAULT_SITE_SETTINGS.companyName,
    description: result?.description || DEFAULT_SITE_SETTINGS.description,
    footerText: result?.footerText ?? DEFAULT_SITE_SETTINGS.footerText,
    logo: result?.logo?.asset ? result.logo : DEFAULT_SITE_SETTINGS.logo,
  };
}

export const getSiteSettings = cache(async (): Promise<ISiteSettings> => {
  const result = await fetchCms<SiteSettingsResult | null>({ query: SITE_SETTINGS_QUERY });

  return toSiteSettings(result);
});
