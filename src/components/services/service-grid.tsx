import { PackageOpen } from 'lucide-react';

import { StatusMessage } from '@/components/feedback/status-message';
import { ServiceCard } from '@/components/services/service-card';
import type { IService } from '@/types/cms';

interface IServiceGridProps {
  readonly services: readonly IService[];
}

const PRIORITY_IMAGE_COUNT = 3;

export function ServiceGrid({ services }: IServiceGridProps): React.JSX.Element {
  if (services.length === 0) {
    return (
      <StatusMessage
        icon={PackageOpen}
        headingLevel="h2"
        title="No services yet"
        description="Our services will appear here soon. Please check back later."
      />
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 pb-24 md:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => (
        <ServiceCard key={service.id} service={service} priority={index < PRIORITY_IMAGE_COUNT} />
      ))}
    </div>
  );
}
