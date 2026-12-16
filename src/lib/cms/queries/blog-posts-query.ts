import { defineQuery } from 'next-sanity';

export const BLOG_POSTS_PAGE_QUERY = defineQuery(`
  {
    "items": *[
      _type == "blogPost"
      && defined(title)
      && defined(slug.current)
      && defined(publishedAt)
      && publishedAt <= now()
      && (count($terms) == 0 || [title, excerpt, author->name] match $terms)
    ] | order(publishedAt desc) [$start...$end] {
      "id": _id,
      title,
      "slug": slug.current,
      publishedAt,
      excerpt,
      "image": mainImage,
      "author": author->{ "id": _id, name, photo }
    },
    "total": count(*[
      _type == "blogPost"
      && defined(title)
      && defined(slug.current)
      && defined(publishedAt)
      && publishedAt <= now()
      && (count($terms) == 0 || [title, excerpt, author->name] match $terms)
    ])
  }
`);
