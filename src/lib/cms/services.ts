import { cache } from 'react';

import { fetchCms } from '@/lib/cms/fetch-cms';
import { SERVICES_QUERY } from '@/lib/cms/queries/services-query';
import type { Currency, IService, ISanityImage, PriceUnit } from '@/types/cms';

export interface IServiceResult {
  readonly id: string;
  readonly title: string;
  readonly description?: string | null;
  readonly features?: readonly string[] | null;
  readonly price?: number | null;
  readonly currency?: Currency | null;
  readonly priceUnit?: PriceUnit | null;
  readonly image?: ISanityImage | null;
  readonly isHighlighted?: boolean | null;
}

export const DEFAULT_CURRENCY: Currency = 'USD';
export const DEFAULT_PRICE_UNIT: PriceUnit = 'project';

export function toService(result: IServiceResult): IService {
  return {
    id: result.id,
    title: result.title,
    description: result.description ?? '',
    features: result.features?.filter(Boolean) ?? [],
    price: {
      amount: result.price ?? 0,
      currency: result.currency ?? DEFAULT_CURRENCY,
      unit: result.priceUnit ?? DEFAULT_PRICE_UNIT,
    },
    image: result.image?.asset ? result.image : null,
    isHighlighted: result.isHighlighted ?? false,
  };
}

export const getServices = cache(async (): Promise<IService[]> => {
  const results = await fetchCms<IServiceResult[] | null>({ query: SERVICES_QUERY });

  return (results ?? []).map(toService);
});
