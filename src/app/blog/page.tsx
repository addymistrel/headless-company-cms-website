import type { Metadata } from 'next';

import { BlogExplorer } from '@/components/blog/blog-explorer';
import { PageHeader } from '@/components/ui/page-header';
import { getBlogPostsPage } from '@/lib/cms/blog-posts';
import { logError } from '@/lib/logging/log-error';
import { DEFAULT_PAGINATION, type IInitialPage } from '@/lib/pagination/pagination';
import type { IBlogPostSummary } from '@/types/cms';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Articles, guides and news from our team on design, engineering and growth.',
};

async function loadInitialPage(): Promise<IInitialPage<IBlogPostSummary>> {
  try {
    const data = await getBlogPostsPage(DEFAULT_PAGINATION);

    return { data, fetchedAt: Date.now() };
  } catch (error: unknown) {
    logError(error, 'blog-page');

    return {};
  }
}

export default async function BlogPage(): Promise<React.JSX.Element> {
  const initialPage = await loadInitialPage();

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Insights and updates"
        description="Ideas, lessons and news from our team on building better digital products."
      />
      <BlogExplorer initialPage={initialPage} />
    </>
  );
}
