import './globals.css';

import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { AppProviders } from '@/providers/app-providers';

export const metadata: Metadata = {
  title: 'Company Website',
  description: 'Company website powered by a headless CMS',
};

interface IRootLayoutProps {
  readonly children: ReactNode;
}

export default function RootLayout({ children }: IRootLayoutProps): React.JSX.Element {
  return (
    <html lang="en">
      <body className="antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
