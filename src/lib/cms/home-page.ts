import { cache } from 'react';

import { fetchCms } from '@/lib/cms/fetch-cms';
import { HOME_PAGE_QUERY } from '@/lib/cms/queries/home-page-query';
import { getHrefKind } from '@/lib/navigation/safe-href';
import type { ICallToAction, IHomePage, ISanityImage } from '@/types/cms';

interface ICallToActionResult {
  readonly label?: string | null;
  readonly href?: string | null;
}

interface IHomePageResult {
  readonly heroTitle?: string | null;
  readonly heroSubtitle?: string | null;
  readonly primaryCta?: ICallToActionResult | null;
  readonly secondaryCta?: ICallToActionResult | null;
  readonly heroImage?: ISanityImage | null;
  readonly servicesHeading?: string | null;
  readonly postsHeading?: string | null;
}

export const DEFAULT_HOME_PAGE: IHomePage = {
  heroTitle: 'Welcome',
  heroSubtitle: '',
  primaryCta: null,
  secondaryCta: null,
  heroImage: null,
  servicesHeading: 'What we do',
  postsHeading: 'Latest from the blog',
};

function toCallToAction(cta?: ICallToActionResult | null): ICallToAction | null {
  if (!cta?.label || !cta.href || getHrefKind(cta.href) === 'unsafe') {
    return null;
  }

  return { label: cta.label, href: cta.href };
}

export function toHomePage(result: IHomePageResult | null): IHomePage {
  const page = result ?? {};

  return {
    heroTitle: page.heroTitle || DEFAULT_HOME_PAGE.heroTitle,
    heroSubtitle: page.heroSubtitle ?? DEFAULT_HOME_PAGE.heroSubtitle,
    primaryCta: toCallToAction(page.primaryCta),
    secondaryCta: toCallToAction(page.secondaryCta),
    heroImage: page.heroImage?.asset ? page.heroImage : null,
    servicesHeading: page.servicesHeading || DEFAULT_HOME_PAGE.servicesHeading,
    postsHeading: page.postsHeading || DEFAULT_HOME_PAGE.postsHeading,
  };
}

export const getHomePage = cache(async (): Promise<IHomePage> => {
  const result = await fetchCms<IHomePageResult | null>({ query: HOME_PAGE_QUERY });

  return toHomePage(result);
});
