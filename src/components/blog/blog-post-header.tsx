import { ArrowLeft, Clock } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { urlForImage } from '@/lib/cms/image-url';
import { formatPublishedDate } from '@/lib/format/format-date';
import { getTeamMemberHref } from '@/lib/navigation/team-member-href';
import type { IBlogPost } from '@/types/cms';

interface IBlogPostHeaderProps {
  readonly post: IBlogPost;
  readonly readingMinutes: number;
}

const AVATAR_SIZE_PX = 48;

export function BlogPostHeader({ post, readingMinutes }: IBlogPostHeaderProps): React.JSX.Element {
  return (
    <header className="space-y-6">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        All posts
      </Link>
      <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">{post.title}</h1>
      {post.excerpt && <p className="text-xl text-muted-foreground">{post.excerpt}</p>}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
        <BlogPostByline post={post} />
        <time dateTime={post.publishedAt}>{formatPublishedDate(post.publishedAt)}</time>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="size-4" aria-hidden />
          {readingMinutes} min read
        </span>
      </div>
    </header>
  );
}

function BlogPostByline({ post }: { readonly post: IBlogPost }): React.JSX.Element | null {
  const { author } = post;

  if (!author) {
    return null;
  }

  return (
    <Link href={getTeamMemberHref(author.id)} className="group flex items-center gap-3">
      {author.photo && (
        <Image
          src={urlForImage(author.photo)
            .width(AVATAR_SIZE_PX * 2)
            .height(AVATAR_SIZE_PX * 2)
            .url()}
          alt=""
          width={AVATAR_SIZE_PX}
          height={AVATAR_SIZE_PX}
          className="size-12 rounded-full object-cover"
        />
      )}
      <span className="flex flex-col">
        <span className="font-medium text-foreground group-hover:underline">{author.name}</span>
        {author.designation && <span>{author.designation}</span>}
      </span>
    </Link>
  );
}
