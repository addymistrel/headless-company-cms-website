import { defineQuery } from 'next-sanity';

export const SERVICES_QUERY = defineQuery(`
  *[_type == "service" && defined(title)] | order(coalesce(order, 9999) asc, title asc) {
    "id": _id,
    title,
    description,
    features,
    price,
    currency,
    priceUnit,
    image,
    isHighlighted
  }
`);
