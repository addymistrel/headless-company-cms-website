'use client';

import { PageSizeSelect } from '@/components/ui/page-size-select';
import { Pagination } from '@/components/ui/pagination';
import type { IPaginationMeta, PageSize } from '@/lib/pagination/pagination';

interface IPaginationBarProps {
  readonly meta: IPaginationMeta;
  readonly onPageChange: (page: number) => void;
  readonly onPageSizeChange: (pageSize: PageSize) => void;
}

export function PaginationBar({
  meta,
  onPageChange,
  onPageSizeChange,
}: IPaginationBarProps): React.JSX.Element {
  return (
    <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
      <PageSizeSelect value={meta.pageSize} onChange={onPageSizeChange} />
      <Pagination page={meta.page} totalPages={meta.totalPages} onPageChange={onPageChange} />
    </div>
  );
}
