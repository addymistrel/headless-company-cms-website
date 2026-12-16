'use client';

import { LoaderCircle, Search, X } from 'lucide-react';

interface IBlogSearchProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly isSearching?: boolean;
}

export function BlogSearch({
  value,
  onChange,
  isSearching = false,
}: IBlogSearchProps): React.JSX.Element {
  return (
    <div role="search" className="relative">
      <label htmlFor="blog-search" className="sr-only">
        Search posts
      </label>
      <SearchIcon isSearching={isSearching} />
      <input
        id="blog-search"
        type="text"
        inputMode="search"
        autoComplete="off"
        placeholder="Search by title, topic or author"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full rounded-full border border-border bg-background pr-12 pl-12 text-base outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary"
      />
      {value && <ClearSearchButton onClear={() => onChange('')} />}
    </div>
  );
}

function ClearSearchButton({ onClear }: { readonly onClear: () => void }): React.JSX.Element {
  return (
    <button
      type="button"
      onClick={onClear}
      aria-label="Clear search"
      className="absolute top-1/2 right-3 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
    >
      <X className="size-4" aria-hidden />
    </button>
  );
}

function SearchIcon({ isSearching }: { readonly isSearching: boolean }): React.JSX.Element {
  const Icon = isSearching ? LoaderCircle : Search;

  return (
    <Icon
      className={`pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground ${isSearching ? 'animate-spin' : ''}`}
      aria-hidden
    />
  );
}
