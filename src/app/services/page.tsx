import type { Metadata } from 'next';

import { ServiceGrid } from '@/components/services/service-grid';
import { PageHeader } from '@/components/ui/page-header';
import { getServices } from '@/lib/cms/services';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Explore our services, what each one includes and starting prices.',
};

export default async function ServicesPage(): Promise<React.JSX.Element> {
  const services = await getServices();

  return (
    <>
      <PageHeader
        eyebrow="What we do"
        title="Our services"
        description="From first idea to launch and beyond, here is how we can help your business grow."
      />
      <ServiceGrid services={services} />
    </>
  );
}
