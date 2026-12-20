import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { BlogPostArticle } from '@/components/blog/blog-post-article';
import { getBlogPost, getRecentBlogPostSlugs } from '@/lib/cms/blog-posts';
import { urlForImage } from '@/lib/cms/image-url';
import { getSiteSettings } from '@/lib/cms/site-settings';
import { getBlogPostHref } from '@/lib/navigation/blog-post-href';
import type { ISanityImage } from '@/types/cms';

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

type OpenGraphImages = NonNullable<Metadata['openGraph']>['images'];

function toOpenGraphImages(image: ISanityImage | null): OpenGraphImages {
  if (!image) {
    return undefined;
  }

  return [
    {
      url: urlForImage(image).width(OPEN_GRAPH_WIDTH_PX).height(OPEN_GRAPH_HEIGHT_PX).url(),
      width: OPEN_GRAPH_WIDTH_PX,
      height: OPEN_GRAPH_HEIGHT_PX,
      alt: image.alt ?? '',
    },
  ];
}

export async function generateMetadata({ params }: IBlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const [post, { companyName }] = await Promise.all([getBlogPost(slug), getSiteSettings()]);

  if (!post) {
    return { title: 'Post not found' };
  }

  const path = getBlogPostHref(post.slug);

  return {
    title: post.title,
    description: post.excerpt,
    authors: post.author ? [{ name: post.author.name }] : undefined,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: path,
      siteName: companyName,
      publishedTime: post.publishedAt,
      images: toOpenGraphImages(post.image),
    },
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
