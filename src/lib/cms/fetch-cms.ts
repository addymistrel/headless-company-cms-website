import { getSanityClient } from '@/lib/cms/sanity-client';
import { CmsRequestError } from '@/lib/errors/cms-request-error';

export type CmsQueryParams = Record<string, string | number | boolean | readonly string[]>;

export interface ICmsQuery {
  readonly query: string;
  readonly params?: CmsQueryParams;
}

export async function fetchCms<TResult>({ query, params = {} }: ICmsQuery): Promise<TResult> {
  try {
    return await getSanityClient().fetch<TResult>(query, params);
  } catch (error: unknown) {
    throw new CmsRequestError('Failed to fetch content from the CMS', { cause: error });
  }
}
