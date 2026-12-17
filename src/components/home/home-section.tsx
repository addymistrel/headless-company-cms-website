import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';

interface IHomeSectionProps {
  readonly id: string;
  readonly heading: string;
  readonly viewAllHref: string;
  readonly viewAllLabel: string;
  readonly children: ReactNode;
}

export function HomeSection({
  id,
  heading,
  viewAllHref,
  viewAllLabel,
  children,
}: IHomeSectionProps): React.JSX.Element {
  return (
    <section aria-labelledby={id} className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 id={id} className="text-3xl font-semibold tracking-tight">
          {heading}
        </h2>
        <Link
          href={viewAllHref}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          {viewAllLabel}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
      {children}
    </section>
  );
}
