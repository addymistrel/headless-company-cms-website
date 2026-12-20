import { defineQuery } from 'next-sanity';

export const SITEMAP_QUERY = defineQuery(`
  {
    "posts": *[
      _type == "blogPost"
      && defined(slug.current)
      && defined(title)
      && defined(publishedAt)
      && publishedAt <= now()
    ] | order(publishedAt desc) {
      "slug": slug.current,
      "updatedAt": _updatedAt
    },
    "teamMembers": *[_type == "teamMember" && defined(name)] | order(order asc) {
      "id": _id,
      "updatedAt": _updatedAt
    }
  }
`);
