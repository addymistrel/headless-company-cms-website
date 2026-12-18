import type { IApiError } from '@/lib/api/api-types';
import { ApiRequestError } from '@/lib/errors/api-request-error';

const NETWORK_ERROR_STATUS = 0;

async function toApiRequestError(response: Response): Promise<ApiRequestError> {
  try {
    const body = (await response.json()) as Partial<IApiError>;

    return new ApiRequestError(body.error?.message ?? response.statusText, response.status, {
      fields: body.error?.fields,
    });
  } catch {
    return new ApiRequestError(response.statusText || 'Request failed', response.status);
  }
}

export async function fetchJson<TResult>(url: string, init?: RequestInit): Promise<TResult> {
  let response: Response;

  try {
    response = await fetch(url, {
      ...init,
      headers: { Accept: 'application/json', ...init?.headers },
    });
  } catch (error: unknown) {
    if (init?.signal?.aborted) {
      throw error;
    }

    throw new ApiRequestError('Network error, please check your connection', NETWORK_ERROR_STATUS, {
      cause: error,
    });
  }

  if (!response.ok) {
    throw await toApiRequestError(response);
  }

  return (await response.json()) as TResult;
}
