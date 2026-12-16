import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import ServicesPage from '@/app/services/page';
import { CmsRequestError } from '@/lib/errors/cms-request-error';
import { paginate } from '@/test/paginate';
import { renderWithQueryClient } from '@/test/render-with-query-client';

const getServicesPageMock = vi.fn();
const fetchServicesPageMock = vi.fn();

vi.mock('@/lib/cms/services', () => ({
  getServicesPage: (params: unknown) => getServicesPageMock(params),
}));

vi.mock('@/lib/api/services-api', () => ({
  fetchServicesPage: (params: unknown) => fetchServicesPageMock(params),
}));

vi.mock('@/lib/logging/log-error', () => ({
  logError: vi.fn(),
}));

const SERVICE = {
  id: 'a',
  title: 'Web Development',
  description: 'Websites',
  features: [],
  price: { amount: 100, currency: 'USD', unit: 'hour' },
  image: null,
  isHighlighted: false,
};

describe('ServicesPage', () => {
  beforeEach(() => {
    getServicesPageMock.mockReset();
    fetchServicesPageMock.mockReset();
  });

  it('pre-renders the first page of services from the CMS', async () => {
    getServicesPageMock.mockResolvedValue(paginate([SERVICE, { ...SERVICE, id: 'b' }]));

    renderWithQueryClient(await ServicesPage());

    expect(getServicesPageMock).toHaveBeenCalledWith({ page: 1, pageSize: 10 });
    expect(screen.getByRole('heading', { level: 1, name: 'Our services' })).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(2);
    expect(fetchServicesPageMock).not.toHaveBeenCalled();
  });

  it('falls back to loading in the browser when the CMS fails at build time', async () => {
    getServicesPageMock.mockRejectedValue(new CmsRequestError('CMS down'));
    fetchServicesPageMock.mockResolvedValue(paginate([SERVICE]));

    renderWithQueryClient(await ServicesPage());

    expect(screen.getByRole('status', { name: 'Loading services' })).toBeInTheDocument();
    expect(await screen.findAllByRole('article')).toHaveLength(1);
  });
});
