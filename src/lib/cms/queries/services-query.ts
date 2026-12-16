import { defineQuery } from 'next-sanity';

export const SERVICES_PAGE_QUERY = defineQuery(`
  {
    "items": *[_type == "service" && defined(title)]
      | order(coalesce(order, 9999) asc, title asc) [$start...$end] {
        "id": _id,
        title,
        description,
        features,
        price,
        currency,
        priceUnit,
        image,
        isHighlighted
      },
    "total": count(*[_type == "service" && defined(title)])
  }
`);
