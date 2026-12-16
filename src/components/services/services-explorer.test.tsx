import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ServicesExplorer } from '@/components/services/services-explorer';
import { paginate } from '@/test/paginate';
import { renderWithQueryClient } from '@/test/render-with-query-client';
import type { IService } from '@/types/cms';

const fetchServicesPageMock = vi.fn();

vi.mock('@/lib/api/services-api', () => ({
  fetchServicesPage: (params: unknown) => fetchServicesPageMock(params),
}));

const createService = (id: string): IService => ({
  id,
  title: `Service ${id}`,
  description: 'Description',
  features: [],
  price: { amount: 100, currency: 'USD', unit: 'project' },
  image: null,
  isHighlighted: false,
});

describe('ServicesExplorer', () => {
  beforeEach(() => {
    fetchServicesPageMock.mockReset();
  });

  it('renders the first page from the server and loads the next page from the API', async () => {
    const user = userEvent.setup();
    fetchServicesPageMock.mockResolvedValue(paginate([createService('k')], { page: 2, total: 11 }));
    renderWithQueryClient(
      <ServicesExplorer
        initialPage={{
          data: paginate([createService('a'), createService('b')], { total: 11 }),
          fetchedAt: Date.now(),
        }}
      />,
    );

    expect(screen.getAllByRole('article')).toHaveLength(2);

    await user.click(screen.getByRole('button', { name: 'Next page' }));

    expect(await screen.findByRole('heading', { name: 'Service k' })).toBeInTheDocument();
    expect(fetchServicesPageMock).toHaveBeenCalledWith({ page: 2, pageSize: 10 });
  });

  it('shows an empty state when there are no services', () => {
    renderWithQueryClient(
      <ServicesExplorer initialPage={{ data: paginate([]), fetchedAt: Date.now() }} />,
    );

    expect(screen.getByRole('heading', { name: 'No services yet' })).toBeInTheDocument();
  });
});
