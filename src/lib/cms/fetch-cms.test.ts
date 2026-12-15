import { beforeEach, describe, expect, it, vi } from 'vitest';

import { fetchCms } from '@/lib/cms/fetch-cms';
import { CmsRequestError } from '@/lib/errors/cms-request-error';

const fetchMock = vi.fn();

vi.mock('@/lib/cms/sanity-client', () => ({
  getSanityClient: () => ({ fetch: fetchMock }),
}));

describe('fetchCms', () => {
  beforeEach(() => {
    fetchMock.mockReset();
  });

  it('passes the query and params to the Sanity client and returns its result', async () => {
    fetchMock.mockResolvedValue([{ title: 'Hello' }]);

    const result = await fetchCms<{ title: string }[]>({
      query: '*[_type == $type]',
      params: { type: 'service' },
    });

    expect(fetchMock).toHaveBeenCalledWith('*[_type == $type]', { type: 'service' });
    expect(result).toEqual([{ title: 'Hello' }]);
  });

  it('defaults params to an empty object', async () => {
    fetchMock.mockResolvedValue(null);

    await fetchCms({ query: '*[_type == "siteSettings"][0]' });

    expect(fetchMock).toHaveBeenCalledWith('*[_type == "siteSettings"][0]', {});
  });

  it('wraps client failures in a CmsRequestError that keeps the original cause', async () => {
    const networkError = new Error('socket hang up');
    fetchMock.mockRejectedValue(networkError);

    const request = fetchCms({ query: '*' });

    await expect(request).rejects.toBeInstanceOf(CmsRequestError);
    await expect(request).rejects.toMatchObject({ cause: networkError });
  });
});
