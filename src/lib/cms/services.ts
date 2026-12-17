import { fetchCms } from '@/lib/cms/fetch-cms';
import { fetchCmsPage } from '@/lib/cms/fetch-cms-page';
import { FEATURED_SERVICES_QUERY, SERVICES_PAGE_QUERY } from '@/lib/cms/queries/services-query';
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

interface IFeaturedServicesResult {
  readonly highlighted?: readonly IServiceResult[] | null;
  readonly others?: readonly IServiceResult[] | null;
}

export interface IFeaturedServicesOptions {
  readonly minimum: number;
  readonly limit: number;
}

export async function getFeaturedServices({
  minimum,
  limit,
}: IFeaturedServicesOptions): Promise<IService[]> {
  const result = await fetchCms<IFeaturedServicesResult | null>({
    query: FEATURED_SERVICES_QUERY,
    params: { minimum, limit },
  });
  const highlighted = result?.highlighted ?? [];

  if (highlighted.length >= minimum) {
    return highlighted.map(toService);
  }

  return [...highlighted, ...(result?.others ?? [])].slice(0, minimum).map(toService);
}
