import Link from 'next/link';
import type { ReactNode } from 'react';

import { getHrefKind } from '@/lib/navigation/safe-href';

interface ISmartLinkProps {
  readonly href: string;
  readonly className?: string;
  readonly children: ReactNode;
}

export function SmartLink({
  href,
  className,
  children,
}: ISmartLinkProps): React.JSX.Element | null {
  const kind = getHrefKind(href);

  if (kind === 'internal') {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  if (kind === 'external') {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return <>{children}</>;
}
