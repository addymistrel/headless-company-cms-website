import { HomeSection } from '@/components/home/home-section';
import { ServiceCard } from '@/components/services/service-card';
import type { IService } from '@/types/cms';

interface IFeaturedServicesProps {
  readonly heading: string;
  readonly services: readonly IService[];
}

export function FeaturedServices({
  heading,
  services,
}: IFeaturedServicesProps): React.JSX.Element | null {
  if (services.length === 0) {
    return null;
  }

  return (
    <HomeSection
      id="featured-services-heading"
      heading={heading}
      viewAllHref="/services"
      viewAllLabel="All services"
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} headingLevel="h3" />
        ))}
      </div>
    </HomeSection>
  );
}
