'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

import { getPageItems } from '@/lib/pagination/get-page-items';

interface IPaginationProps {
  readonly page: number;
  readonly totalPages: number;
  readonly onPageChange: (page: number) => void;
}

const PAGE_BUTTON_CLASS =
  'inline-flex size-10 items-center justify-center rounded-full text-sm font-medium transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40 aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground';

export function Pagination({
  page,
  totalPages,
  onPageChange,
}: IPaginationProps): React.JSX.Element | null {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav aria-label="Pagination">
      <ul className="flex flex-wrap items-center gap-1">
        <PageStepButton
          direction="previous"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        />
        <PageNumbers page={page} totalPages={totalPages} onPageChange={onPageChange} />
        <PageStepButton
          direction="next"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        />
      </ul>
    </nav>
  );
}

function PageNumbers({ page, totalPages, onPageChange }: IPaginationProps): React.JSX.Element {
  return (
    <>
      {getPageItems(page, totalPages).map((item) =>
        typeof item === 'number' ? (
          <li key={item}>
            <button
              type="button"
              className={PAGE_BUTTON_CLASS}
              onClick={() => onPageChange(item)}
              aria-label={`Page ${item}`}
              aria-current={item === page ? 'page' : undefined}
            >
              {item}
            </button>
          </li>
        ) : (
          <li key={item} aria-hidden className="px-1 text-muted-foreground">
            …
          </li>
        ),
      )}
    </>
  );
}

interface IPageStepButtonProps {
  readonly direction: 'previous' | 'next';
  readonly disabled: boolean;
  readonly onClick: () => void;
}

function PageStepButton({ direction, disabled, onClick }: IPageStepButtonProps): React.JSX.Element {
  const Icon = direction === 'previous' ? ChevronLeft : ChevronRight;

  return (
    <li>
      <button
        type="button"
        className={PAGE_BUTTON_CLASS}
        onClick={onClick}
        disabled={disabled}
        aria-label={direction === 'previous' ? 'Previous page' : 'Next page'}
      >
        <Icon className="size-4" aria-hidden />
      </button>
    </li>
  );
}
