import Image from 'next/image';
import Link from 'next/link';

import { BlogPostAuthor } from '@/components/blog/blog-post-author';
import { urlForImage } from '@/lib/cms/image-url';
import { getBlogPostHref } from '@/lib/navigation/blog-post-href';
import type { IBlogPostSummary, ISanityImage } from '@/types/cms';

interface IBlogPostCardProps {
  readonly post: IBlogPostSummary;
  readonly priority?: boolean;
  readonly headingLevel?: 'h2' | 'h3';
}

const IMAGE_WIDTH_PX = 800;
const IMAGE_HEIGHT_PX = 450;

export function BlogPostCard({
  post,
  priority = false,
  headingLevel: Heading = 'h2',
}: IBlogPostCardProps): React.JSX.Element {
  const { title, slug, excerpt, image, author, publishedAt } = post;

  return (
    <article className="relative flex flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-shadow hover:shadow-md">
      {image && <BlogPostCardImage image={image} priority={priority} />}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <Heading className="text-xl font-semibold tracking-tight">
          <Link
            href={getBlogPostHref(slug)}
            className="after:absolute after:inset-0 hover:underline"
          >
            {title}
          </Link>
        </Heading>
        <p className="line-clamp-3 text-muted-foreground">{excerpt}</p>
        <div className="mt-auto">
          <BlogPostAuthor author={author} publishedAt={publishedAt} />
        </div>
      </div>
    </article>
  );
}

function BlogPostCardImage({
  image,
  priority,
}: {
  readonly image: ISanityImage;
  readonly priority: boolean;
}): React.JSX.Element {
  return (
    <Image
      src={urlForImage(image).width(IMAGE_WIDTH_PX).height(IMAGE_HEIGHT_PX).url()}
      alt={image.alt ?? ''}
      width={IMAGE_WIDTH_PX}
      height={IMAGE_HEIGHT_PX}
      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
      className="aspect-video w-full object-cover"
      priority={priority}
    />
  );
}
