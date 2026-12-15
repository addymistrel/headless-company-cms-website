import { useQueryClient } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { AppProviders } from '@/providers/app-providers';

function QueryClientProbe(): React.JSX.Element {
  const queryClient = useQueryClient();

  return <p>{queryClient ? 'query client ready' : 'missing'}</p>;
}

describe('AppProviders', () => {
  it('renders its children', () => {
    render(
      <AppProviders>
        <p>child content</p>
      </AppProviders>,
    );

    expect(screen.getByText('child content')).toBeInTheDocument();
  });

  it('makes a QueryClient available to descendants', () => {
    render(
      <AppProviders>
        <QueryClientProbe />
      </AppProviders>,
    );

    expect(screen.getByText('query client ready')).toBeInTheDocument();
  });
});
