import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { BlogPostArticle } from '@/components/blog/blog-post-article';
import { getBlogPost, getRecentBlogPostSlugs } from '@/lib/cms/blog-posts';
import { urlForImage } from '@/lib/cms/image-url';

export const revalidate = 60;

const PRERENDERED_POST_LIMIT = 50;
const OPEN_GRAPH_WIDTH_PX = 1200;
const OPEN_GRAPH_HEIGHT_PX = 630;

interface IBlogPostPageProps {
  readonly params: Promise<{ readonly slug: string }>;
}

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const slugs = await getRecentBlogPostSlugs(PRERENDERED_POST_LIMIT);

  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: IBlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    return { title: 'Post not found' };
  }

  const images = post.image
    ? [
        {
          url: urlForImage(post.image)
            .width(OPEN_GRAPH_WIDTH_PX)
            .height(OPEN_GRAPH_HEIGHT_PX)
            .url(),
          width: OPEN_GRAPH_WIDTH_PX,
          height: OPEN_GRAPH_HEIGHT_PX,
          alt: post.image.alt ?? '',
        },
      ]
    : undefined;

  return {
    title: post.title,
    description: post.excerpt,
    authors: post.author ? [{ name: post.author.name }] : undefined,
    openGraph: { type: 'article', publishedTime: post.publishedAt, images },
  };
}

export default async function BlogPostPage({
  params,
}: IBlogPostPageProps): Promise<React.JSX.Element> {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return <BlogPostArticle post={post} />;
}
