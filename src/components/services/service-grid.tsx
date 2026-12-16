import { ServiceCard } from '@/components/services/service-card';
import type { IService } from '@/types/cms';

interface IServiceGridProps {
  readonly services: readonly IService[];
}

const PRIORITY_IMAGE_COUNT = 3;

export function ServiceGrid({ services }: IServiceGridProps): React.JSX.Element {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => (
        <ServiceCard key={service.id} service={service} priority={index < PRIORITY_IMAGE_COUNT} />
      ))}
    </div>
  );
}
