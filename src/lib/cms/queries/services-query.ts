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

export const FEATURED_SERVICES_QUERY = defineQuery(`
  {
    "highlighted": *[_type == "service" && defined(title) && isHighlighted == true]
      | order(coalesce(order, 9999) asc, title asc) [0...$limit] {
        "id": _id, title, description, features, price, currency, priceUnit, image, isHighlighted
      },
    "others": *[_type == "service" && defined(title) && isHighlighted != true]
      | order(coalesce(order, 9999) asc, title asc) [0...$minimum] {
        "id": _id, title, description, features, price, currency, priceUnit, image, isHighlighted
      }
  }
`);
