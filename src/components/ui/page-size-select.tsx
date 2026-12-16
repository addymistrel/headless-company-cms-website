'use client';

import { useId } from 'react';

import { isPageSize, PAGE_SIZE_OPTIONS, type PageSize } from '@/lib/pagination/pagination';

interface IPageSizeSelectProps {
  readonly value: PageSize;
  readonly onChange: (pageSize: PageSize) => void;
}

export function PageSizeSelect({ value, onChange }: IPageSizeSelectProps): React.JSX.Element {
  const id = useId();

  return (
    <div className="flex items-center gap-2 text-sm">
      <label htmlFor={id} className="text-muted-foreground">
        Per page
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => {
          const pageSize = Number(event.target.value);

          if (isPageSize(pageSize)) {
            onChange(pageSize);
          }
        }}
        className="h-9 rounded-full border border-border bg-background px-3 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
      >
        {PAGE_SIZE_OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
