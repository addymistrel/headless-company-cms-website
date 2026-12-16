import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import ServicesPage from '@/app/services/page';

const getServicesMock = vi.fn();

vi.mock('@/lib/cms/services', () => ({
  getServices: () => getServicesMock(),
}));

describe('ServicesPage', () => {
  beforeEach(() => {
    getServicesMock.mockReset();
  });

  it('renders a card for every service from the CMS', async () => {
    getServicesMock.mockResolvedValue([
      {
        id: 'a',
        title: 'Web Development',
        description: 'Websites',
        features: [],
        price: { amount: 100, currency: 'USD', unit: 'hour' },
        image: null,
        isHighlighted: false,
      },
      {
        id: 'b',
        title: 'Mobile Apps',
        description: 'Apps',
        features: [],
        price: { amount: 200, currency: 'USD', unit: 'project' },
        image: null,
        isHighlighted: true,
      },
    ]);

    render(await ServicesPage());

    expect(screen.getByRole('heading', { level: 1, name: 'Our services' })).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(2);
  });

  it('shows an empty state when the CMS has no services', async () => {
    getServicesMock.mockResolvedValue([]);

    render(await ServicesPage());

    expect(screen.getByRole('heading', { name: 'No services yet' })).toBeInTheDocument();
  });
});
