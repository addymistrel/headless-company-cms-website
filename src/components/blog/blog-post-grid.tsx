import { BlogPostCard } from '@/components/blog/blog-post-card';
import type { IBlogPostSummary } from '@/types/cms';

interface IBlogPostGridProps {
  readonly posts: readonly IBlogPostSummary[];
}

const PRIORITY_IMAGE_COUNT = 3;

export function BlogPostGrid({ posts }: IBlogPostGridProps): React.JSX.Element {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post, index) => (
        <BlogPostCard key={post.id} post={post} priority={index < PRIORITY_IMAGE_COUNT} />
      ))}
    </div>
  );
}
