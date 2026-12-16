'use client';

import { QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import { useState, type ReactNode } from 'react';

import { createQueryClient } from '@/lib/query/create-query-client';

interface IAppProvidersProps {
  readonly children: ReactNode;
}

export function AppProviders({ children }: IAppProvidersProps): React.JSX.Element {
  const [queryClient] = useState(createQueryClient);

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </ThemeProvider>
  );
}
