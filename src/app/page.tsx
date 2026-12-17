import type { Metadata } from 'next';

import { FeaturedServices } from '@/components/home/featured-services';
import { HeroSection } from '@/components/home/hero-section';
import { LatestPosts } from '@/components/home/latest-posts';
import { getLatestBlogPosts } from '@/lib/cms/blog-posts';
import { getHomePage } from '@/lib/cms/home-page';
import { getFeaturedServices } from '@/lib/cms/services';

const FEATURED_SERVICES = { minimum: 3, limit: 6 } as const;
const LATEST_POST_COUNT = 3;

export async function generateMetadata(): Promise<Metadata> {
  const { heroSubtitle } = await getHomePage();

  return { description: heroSubtitle || undefined };
}

export default async function HomePage(): Promise<React.JSX.Element> {
  const [homePage, services, posts] = await Promise.all([
    getHomePage(),
    getFeaturedServices(FEATURED_SERVICES),
    getLatestBlogPosts(LATEST_POST_COUNT),
  ]);

  return (
    <>
      <HeroSection {...homePage} />
      <FeaturedServices heading={homePage.servicesHeading} services={services} />
      <LatestPosts heading={homePage.postsHeading} posts={posts} />
    </>
  );
}
