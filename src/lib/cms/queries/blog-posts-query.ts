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

export const BLOG_POST_QUERY = defineQuery(`
  *[
    _type == "blogPost"
    && slug.current == $slug
    && defined(title)
    && defined(publishedAt)
    && publishedAt <= now()
  ][0] {
    "id": _id,
    title,
    "slug": slug.current,
    publishedAt,
    excerpt,
    "image": mainImage,
    "author": author->{ "id": _id, name, designation, photo },
    body
  }
`);

export const RECENT_BLOG_POST_SLUGS_QUERY = defineQuery(`
  *[
    _type == "blogPost"
    && defined(title)
    && defined(slug.current)
    && defined(publishedAt)
    && publishedAt <= now()
  ] | order(publishedAt desc) [0...$limit].slug.current
`);

export const LATEST_BLOG_POSTS_QUERY = defineQuery(`
  *[
    _type == "blogPost"
    && defined(title)
    && defined(slug.current)
    && defined(publishedAt)
    && publishedAt <= now()
  ] | order(publishedAt desc) [0...$limit] {
    "id": _id,
    title,
    "slug": slug.current,
    publishedAt,
    excerpt,
    "image": mainImage,
    "author": author->{ "id": _id, name, photo }
  }
`);
