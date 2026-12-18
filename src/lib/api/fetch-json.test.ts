import { afterEach, describe, expect, it, vi } from 'vitest';

import { fetchJson } from '@/lib/api/fetch-json';
import { ApiRequestError } from '@/lib/errors/api-request-error';

const mockFetch = (implementation: () => Promise<Response>): void => {
  vi.stubGlobal('fetch', vi.fn(implementation));
};

describe('fetchJson', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns the parsed JSON body of a successful response', async () => {
    mockFetch(async () => Response.json({ data: [1, 2] }));

    await expect(fetchJson('/api/posts')).resolves.toEqual({ data: [1, 2] });
    expect(fetch).toHaveBeenCalledWith(
      '/api/posts',
      expect.objectContaining({ headers: { Accept: 'application/json' } }),
    );
  });

  it('throws an ApiRequestError with the API error message and status', async () => {
    mockFetch(async () =>
      Response.json({ error: { message: 'Failed to load blog posts' } }, { status: 502 }),
    );

    const error = await fetchJson('/api/posts').catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(ApiRequestError);
    expect(error).toMatchObject({ message: 'Failed to load blog posts', status: 502 });
  });

  it('exposes field errors from a validation error response', async () => {
    mockFetch(async () =>
      Response.json(
        { error: { message: 'Please fix the highlighted fields', fields: { email: 'Invalid' } } },
        { status: 422 },
      ),
    );

    await expect(fetchJson('/api/contact-messages')).rejects.toMatchObject({
      status: 422,
      fields: { email: 'Invalid' },
    });
  });

  it('falls back to the status text when the error body is not JSON', async () => {
    mockFetch(async () => new Response('oops', { status: 500, statusText: 'Server Error' }));

    await expect(fetchJson('/api/posts')).rejects.toMatchObject({
      message: 'Server Error',
      status: 500,
    });
  });

  it('wraps network failures', async () => {
    mockFetch(async () => {
      throw new TypeError('Failed to fetch');
    });

    await expect(fetchJson('/api/posts')).rejects.toMatchObject({
      name: 'ApiRequestError',
      status: 0,
    });
  });
});
