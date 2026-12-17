import { beforeEach, describe, expect, it, vi } from 'vitest';

import { CmsRequestError } from '@/lib/errors/cms-request-error';
import { getFeaturedServices, getServicesPage, toService } from '@/lib/cms/services';

const fetchCmsMock = vi.fn();

vi.mock('@/lib/cms/fetch-cms', () => ({
  fetchCms: (...args: unknown[]) => fetchCmsMock(...args),
}));

const IMAGE = {
  _type: 'image',
  asset: { _ref: 'image-abc-1200x800-jpg', _type: 'reference' },
  alt: 'Laptop on a desk',
} as const;

describe('toService', () => {
  it('maps a complete CMS result', () => {
    const service = toService({
      id: 'service-web',
      title: 'Web Development',
      description: 'Fast websites',
      features: ['Responsive design'],
      price: 4500,
      currency: 'EUR',
      priceUnit: 'month',
      image: IMAGE,
      isHighlighted: true,
    });

    expect(service).toEqual({
      id: 'service-web',
      title: 'Web Development',
      description: 'Fast websites',
      features: ['Responsive design'],
      price: { amount: 4500, currency: 'EUR', unit: 'month' },
      image: IMAGE,
      isHighlighted: true,
    });
  });

  it('fills safe defaults for optional fields left empty in the CMS', () => {
    const service = toService({ id: 'service-empty', title: 'Draft service' });

    expect(service).toMatchObject({
      description: '',
      features: [],
      price: { amount: 0, currency: 'USD', unit: 'project' },
      image: null,
      isHighlighted: false,
    });
  });

  it('removes empty feature entries and images without an uploaded asset', () => {
    const service = toService({
      id: 'service-partial',
      title: 'Partial',
      features: ['Kept', ''],
      image: { alt: 'missing file' } as never,
    });

    expect(service.features).toEqual(['Kept']);
    expect(service.image).toBeNull();
  });
});

describe('getServicesPage', () => {
  beforeEach(() => {
    fetchCmsMock.mockReset();
  });

  it('requests the slice for the page and returns items with pagination meta', async () => {
    fetchCmsMock.mockResolvedValue({
      items: [
        { id: 'a', title: 'First' },
        { id: 'b', title: 'Second' },
      ],
      total: 22,
    });

    const result = await getServicesPage({ page: 2, pageSize: 10 });

    expect(fetchCmsMock).toHaveBeenCalledWith(
      expect.objectContaining({ params: { start: 10, end: 20 } }),
    );
    expect(result.items.map(({ id }) => id)).toEqual(['a', 'b']);
    expect(result.meta).toEqual({ page: 2, pageSize: 10, total: 22, totalPages: 3 });
  });

  it('returns an empty page when the CMS returns nothing', async () => {
    fetchCmsMock.mockResolvedValue(null);

    await expect(getServicesPage({ page: 1, pageSize: 10 })).resolves.toEqual({
      items: [],
      meta: { page: 1, pageSize: 10, total: 0, totalPages: 1 },
    });
  });

  it('propagates CMS request failures', async () => {
    fetchCmsMock.mockRejectedValue(new CmsRequestError('CMS down'));

    await expect(getServicesPage({ page: 1, pageSize: 10 })).rejects.toBeInstanceOf(
      CmsRequestError,
    );
  });
});

describe('getFeaturedServices', () => {
  beforeEach(() => {
    fetchCmsMock.mockReset();
  });

  const service = (id: string, isHighlighted = true) => ({ id, title: id, isHighlighted });

  it('returns every highlighted service up to the limit when there are enough', async () => {
    fetchCmsMock.mockResolvedValue({
      highlighted: [service('a'), service('b'), service('c'), service('d')],
      others: [service('x', false)],
    });

    const services = await getFeaturedServices({ minimum: 3, limit: 6 });

    expect(services.map(({ id }) => id)).toEqual(['a', 'b', 'c', 'd']);
    expect(fetchCmsMock).toHaveBeenCalledWith(
      expect.objectContaining({ params: { minimum: 3, limit: 6 } }),
    );
  });

  it('tops up with other services so at least the minimum is shown', async () => {
    fetchCmsMock.mockResolvedValue({
      highlighted: [service('a')],
      others: [service('x', false), service('y', false), service('z', false)],
    });

    const services = await getFeaturedServices({ minimum: 3, limit: 6 });

    expect(services.map(({ id }) => id)).toEqual(['a', 'x', 'y']);
  });

  it('returns an empty list when the CMS has no services', async () => {
    fetchCmsMock.mockResolvedValue(null);

    await expect(getFeaturedServices({ minimum: 3, limit: 6 })).resolves.toEqual([]);
  });
});
