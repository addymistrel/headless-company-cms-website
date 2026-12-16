import type { IApiError } from '@/lib/api/api-types';
import { ApiRequestError } from '@/lib/errors/api-request-error';

const NETWORK_ERROR_STATUS = 0;

async function readErrorMessage(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as Partial<IApiError>;

    return body.error?.message ?? response.statusText;
  } catch {
    return response.statusText || 'Request failed';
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
    throw new ApiRequestError(await readErrorMessage(response), response.status);
  }

  return (await response.json()) as TResult;
}
