import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ServiceCard } from '@/components/services/service-card';
import type { IService } from '@/types/cms';

const SERVICE: IService = {
  id: 'service-web',
  title: 'Web Design & Development',
  description: 'Fast, accessible websites.',
  features: ['Responsive design', 'Headless CMS integration'],
  price: { amount: 4500, currency: 'USD', unit: 'project' },
  image: {
    _type: 'image',
    asset: { _ref: 'image-abc123-1200x800-jpg', _type: 'reference' },
    alt: 'Laptop showing a website',
  },
  isHighlighted: true,
};

describe('ServiceCard', () => {
  it('shows the title, description and formatted starting price', () => {
    render(<ServiceCard service={SERVICE} />);

    expect(screen.getByRole('heading', { name: SERVICE.title })).toBeInTheDocument();
    expect(screen.getByText(SERVICE.description)).toBeInTheDocument();
    expect(screen.getByText('$4,500')).toBeInTheDocument();
    expect(screen.getByText('per project')).toBeInTheDocument();
  });

  it('lists every included feature', () => {
    render(<ServiceCard service={SERVICE} />);

    const list = screen.getByRole('list', { name: 'What is included' });
    expect(within(list).getAllByRole('listitem')).toHaveLength(2);
  });

  it('renders the CMS image with its alt text', () => {
    render(<ServiceCard service={SERVICE} />);

    expect(screen.getByRole('img', { name: 'Laptop showing a website' })).toBeInTheDocument();
  });

  it('renders without an image or features', () => {
    render(<ServiceCard service={{ ...SERVICE, image: null, features: [] }} />);

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });
});
