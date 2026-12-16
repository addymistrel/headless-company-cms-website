import type { Metadata } from 'next';

import { ServicesExplorer } from '@/components/services/services-explorer';
import { PageHeader } from '@/components/ui/page-header';
import { getServicesPage } from '@/lib/cms/services';
import { logError } from '@/lib/logging/log-error';
import { DEFAULT_PAGINATION, type IInitialPage } from '@/lib/pagination/pagination';
import type { IService } from '@/types/cms';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Explore our services, what each one includes and starting prices.',
};

async function loadInitialPage(): Promise<IInitialPage<IService>> {
  try {
    const data = await getServicesPage(DEFAULT_PAGINATION);

    return { data, fetchedAt: Date.now() };
  } catch (error: unknown) {
    logError(error, 'services-page');

    return {};
  }
}

export default async function ServicesPage(): Promise<React.JSX.Element> {
  const initialPage = await loadInitialPage();

  return (
    <>
      <PageHeader
        eyebrow="What we do"
        title="Our services"
        description="From first idea to launch and beyond, here is how we can help your business grow."
      />
      <ServicesExplorer initialPage={initialPage} />
    </>
  );
}
