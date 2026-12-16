import { fetchCmsPage } from '@/lib/cms/fetch-cms-page';
import { SERVICES_PAGE_QUERY } from '@/lib/cms/queries/services-query';
import type { IPaginatedResult, IPaginationParams } from '@/lib/pagination/pagination';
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

export async function getServicesPage(
  pagination: IPaginationParams,
): Promise<IPaginatedResult<IService>> {
  return fetchCmsPage({ query: SERVICES_PAGE_QUERY, pagination, toItem: toService });
}
