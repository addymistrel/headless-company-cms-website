import { beforeEach, describe, expect, it, vi } from 'vitest';

import { CmsRequestError } from '@/lib/errors/cms-request-error';
import { getServices, toService } from '@/lib/cms/services';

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

describe('getServices', () => {
  beforeEach(() => {
    fetchCmsMock.mockReset();
  });

  it('returns mapped services in the order the CMS returns them', async () => {
    fetchCmsMock.mockResolvedValue([
      { id: 'a', title: 'First' },
      { id: 'b', title: 'Second' },
    ]);

    const services = await getServices();

    expect(services.map(({ id }) => id)).toEqual(['a', 'b']);
  });

  it('returns an empty list when the CMS returns nothing', async () => {
    fetchCmsMock.mockResolvedValue(null);

    await expect(getServices()).resolves.toEqual([]);
  });

  it('propagates CMS request failures', async () => {
    fetchCmsMock.mockRejectedValue(new CmsRequestError('CMS down'));

    await expect(getServices()).rejects.toBeInstanceOf(CmsRequestError);
  });
});
