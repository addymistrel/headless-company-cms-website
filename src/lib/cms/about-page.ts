import { cache } from 'react';

import { fetchCms } from '@/lib/cms/fetch-cms';
import { ABOUT_PAGE_QUERY } from '@/lib/cms/queries/about-page-query';
import type { IAboutPage } from '@/types/cms';

type AboutPageResult = Partial<{ [Key in keyof IAboutPage]: IAboutPage[Key] | null }>;

export const DEFAULT_ABOUT_PAGE: IAboutPage = {
  title: 'About us',
  intro: '',
  mission: '',
  vision: '',
  teamHeading: 'Meet the team',
};

export function toAboutPage(result: AboutPageResult | null): IAboutPage {
  const page = result ?? {};

  return {
    title: page.title || DEFAULT_ABOUT_PAGE.title,
    intro: page.intro ?? DEFAULT_ABOUT_PAGE.intro,
    mission: page.mission ?? DEFAULT_ABOUT_PAGE.mission,
    vision: page.vision ?? DEFAULT_ABOUT_PAGE.vision,
    teamHeading: page.teamHeading || DEFAULT_ABOUT_PAGE.teamHeading,
  };
}

export const getAboutPage = cache(async (): Promise<IAboutPage> => {
  const result = await fetchCms<AboutPageResult | null>({ query: ABOUT_PAGE_QUERY });

  return toAboutPage(result);
});
