import { BlogPostCard } from '@/components/blog/blog-post-card';
import { HomeSection } from '@/components/home/home-section';
import type { IBlogPostSummary } from '@/types/cms';

interface ILatestPostsProps {
  readonly heading: string;
  readonly posts: readonly IBlogPostSummary[];
}

export function LatestPosts({ heading, posts }: ILatestPostsProps): React.JSX.Element | null {
  if (posts.length === 0) {
    return null;
  }

  return (
    <HomeSection
      id="latest-posts-heading"
      heading={heading}
      viewAllHref="/blog"
      viewAllLabel="All posts"
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogPostCard key={post.id} post={post} headingLevel="h3" />
        ))}
      </div>
    </HomeSection>
  );
}
