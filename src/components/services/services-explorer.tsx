'use client';

import { PackageOpen } from 'lucide-react';

import { PaginatedResults } from '@/components/feedback/paginated-results';
import { StatusMessage } from '@/components/feedback/status-message';
import { ServiceGrid } from '@/components/services/service-grid';
import { usePaginationState } from '@/hooks/use-pagination-state';
import { useServices } from '@/hooks/use-services';
import type { IInitialPage } from '@/lib/pagination/pagination';
import type { IService } from '@/types/cms';

interface IServicesExplorerProps {
  readonly initialPage?: IInitialPage<IService>;
}

export function ServicesExplorer({ initialPage }: IServicesExplorerProps): React.JSX.Element {
  const { pagination, setPage, setPageSize } = usePaginationState();
  const query = useServices(pagination, initialPage);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24">
      <PaginatedResults
        query={query}
        noun="services"
        emptyState={
          <StatusMessage
            icon={PackageOpen}
            headingLevel="h2"
            title="No services yet"
            description="Our services will appear here soon. Please check back later."
          />
        }
        renderItems={(services) => <ServiceGrid services={services} />}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
      />
    </div>
  );
}
