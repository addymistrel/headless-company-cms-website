'use client';

import type { UseQueryResult } from '@tanstack/react-query';
import { useState } from 'react';

import { NoMatchingPosts, NoPostsYet } from '@/components/blog/blog-empty-states';
import { BlogPostGrid } from '@/components/blog/blog-post-grid';
import { BlogSearch } from '@/components/blog/blog-search';
import { PaginatedResults } from '@/components/feedback/paginated-results';
import { useBlogPosts } from '@/hooks/use-blog-posts';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { usePaginationState } from '@/hooks/use-pagination-state';
import type { IInitialPage, IPaginatedResult, PageSize } from '@/lib/pagination/pagination';
import type { IBlogPostSummary } from '@/types/cms';

interface IBlogExplorerProps {
  readonly initialPage?: IInitialPage<IBlogPostSummary>;
}

interface IBlogExplorerState {
  readonly searchInput: string;
  readonly search: string;
  readonly changeSearch: (value: string) => void;
  readonly isSearching: boolean;
  readonly query: UseQueryResult<IPaginatedResult<IBlogPostSummary>>;
  readonly setPage: (page: number) => void;
  readonly setPageSize: (pageSize: PageSize) => void;
}

function useBlogExplorer(initialPage?: IInitialPage<IBlogPostSummary>): IBlogExplorerState {
  const [searchInput, setSearchInput] = useState('');
  const search = useDebouncedValue(searchInput.trim());
  const { pagination, setPage, setPageSize, resetPage } = usePaginationState();
  const query = useBlogPosts({ ...pagination, search }, initialPage);

  const changeSearch = (value: string): void => {
    setSearchInput(value);
    resetPage();
  };

  const isSearching = searchInput.trim() !== search || (query.isFetching && search !== '');

  return { searchInput, search, changeSearch, isSearching, query, setPage, setPageSize };
}

export function BlogExplorer({ initialPage }: IBlogExplorerProps): React.JSX.Element {
  const { searchInput, search, changeSearch, isSearching, query, setPage, setPageSize } =
    useBlogExplorer(initialPage);

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 pb-24">
      <div className="mx-auto max-w-xl">
        <BlogSearch value={searchInput} onChange={changeSearch} isSearching={isSearching} />
      </div>
      <PaginatedResults
        query={query}
        noun="posts"
        emptyState={
          search ? (
            <NoMatchingPosts search={search} onClearSearch={() => changeSearch('')} />
          ) : (
            <NoPostsYet />
          )
        }
        renderItems={(posts) => <BlogPostGrid posts={posts} />}
        onPageChange={setPage}
        onPageSizeChange={setPageSize}
      />
    </div>
  );
}
