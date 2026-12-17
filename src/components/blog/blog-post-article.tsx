import { toPlainText } from 'next-sanity';
import Image from 'next/image';

import { BlogPostHeader } from '@/components/blog/blog-post-header';
import { PortableTextContent } from '@/components/portable-text/portable-text-content';
import { urlForImage } from '@/lib/cms/image-url';
import { estimateReadingMinutes } from '@/lib/format/reading-time';
import type { IBlogPost } from '@/types/cms';

interface IBlogPostArticleProps {
  readonly post: IBlogPost;
}

const COVER_WIDTH_PX = 1600;
const COVER_HEIGHT_PX = 900;

export function BlogPostArticle({ post }: IBlogPostArticleProps): React.JSX.Element {
  const readingMinutes = estimateReadingMinutes(toPlainText([...post.body]));

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 md:py-24">
      <BlogPostHeader post={post} readingMinutes={readingMinutes} />
      {post.image && (
        <Image
          src={urlForImage(post.image).width(COVER_WIDTH_PX).height(COVER_HEIGHT_PX).url()}
          alt={post.image.alt ?? ''}
          width={COVER_WIDTH_PX}
          height={COVER_HEIGHT_PX}
          sizes="(min-width: 768px) 768px, 100vw"
          className="my-10 aspect-video w-full rounded-2xl object-cover"
          preload
        />
      )}
      <PortableTextContent value={post.body} />
    </article>
  );
}
