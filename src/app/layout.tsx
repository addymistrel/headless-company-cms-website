import './globals.css';

import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import type { ReactNode } from 'react';

import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { getSiteSettings } from '@/lib/cms/site-settings';
import { getSiteUrl } from '@/lib/seo/site-url';
import { AppProviders } from '@/providers/app-providers';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

interface IRootLayoutProps {
  readonly children: ReactNode;
}

export async function generateMetadata(): Promise<Metadata> {
  const { companyName, description } = await getSiteSettings();

  return {
    metadataBase: new URL(getSiteUrl()),
    title: { default: companyName, template: `%s | ${companyName}` },
    description,
    openGraph: { siteName: companyName, type: 'website' },
  };
}

export default async function RootLayout({
  children,
}: IRootLayoutProps): Promise<React.JSX.Element> {
  const settings = await getSiteSettings();

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <AppProviders>
          <div className="flex min-h-dvh flex-col">
            <SiteHeader settings={settings} />
            <main className="flex-1">{children}</main>
            <SiteFooter settings={settings} />
          </div>
        </AppProviders>
      </body>
    </html>
  );
}
