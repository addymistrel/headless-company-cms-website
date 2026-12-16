'use client';

import type { UseQueryResult } from '@tanstack/react-query';
import type { ReactNode } from 'react';

import { CardGridSkeleton } from '@/components/feedback/card-grid-skeleton';
import { LoadError } from '@/components/feedback/load-error';
import { PaginationBar } from '@/components/ui/pagination-bar';
import { toRangeSummary, type IPaginatedResult, type PageSize } from '@/lib/pagination/pagination';

export interface IPaginatedResultsProps<TItem> {
  readonly query: UseQueryResult<IPaginatedResult<TItem>>;
  readonly noun: string;
  readonly emptyState: ReactNode;
  readonly renderItems: (items: readonly TItem[]) => ReactNode;
  readonly onPageChange: (page: number) => void;
  readonly onPageSizeChange: (pageSize: PageSize) => void;
}

export function PaginatedResults<TItem>(props: IPaginatedResultsProps<TItem>): React.JSX.Element {
  const { query, noun } = props;
  const { data, isPending, isFetching, refetch } = query;

  if (isPending) {
    return <CardGridSkeleton label={`Loading ${noun}`} />;
  }

  if (!data) {
    return (
      <LoadError
        title={`We couldn't load the ${noun}`}
        description="Something went wrong while loading this content. Please try again."
        isRetrying={isFetching}
        onRetry={() => void refetch()}
      />
    );
  }

  return <PaginatedContent {...props} data={data} />;
}

function PaginatedContent<TItem>({
  query,
  noun,
  emptyState,
  renderItems,
  onPageChange,
  onPageSizeChange,
  data,
}: IPaginatedResultsProps<TItem> & {
  readonly data: IPaginatedResult<TItem>;
}): React.JSX.Element {
  const { items, meta } = data;
  const isRefreshing = query.isPlaceholderData;

  return (
    <div className="space-y-6">
      {query.isError && <RefreshError onRetry={() => void query.refetch()} />}
      <p aria-live="polite" className="text-sm text-muted-foreground">
        {isRefreshing ? `Loading ${noun}…` : toRangeSummary(meta, items.length, noun)}
      </p>
      <div aria-busy={isRefreshing} className={isRefreshing ? 'opacity-60 transition-opacity' : ''}>
        {meta.total === 0 ? emptyState : renderItems(items)}
      </div>
      {meta.total > 0 && <PaginationBar {...{ meta, onPageChange, onPageSizeChange }} />}
    </div>
  );
}

function RefreshError({ onRetry }: { readonly onRetry: () => void }): React.JSX.Element {
  return (
    <p role="alert" className="text-sm text-destructive">
      We couldn&apos;t load the latest results.{' '}
      <button type="button" onClick={onRetry} className="font-medium underline">
        Try again
      </button>
    </p>
  );
}
