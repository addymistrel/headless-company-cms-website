import { defineQuery } from 'next-sanity';

export const HOME_PAGE_QUERY = defineQuery(`
  *[_type == "homePage" && _id == "homePage"][0] {
    heroTitle,
    heroSubtitle,
    primaryCta,
    secondaryCta,
    heroImage,
    servicesHeading,
    postsHeading
  }
`);
