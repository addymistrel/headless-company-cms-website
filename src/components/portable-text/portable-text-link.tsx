import Link from 'next/link';
import type { ReactNode } from 'react';

import { getHrefKind } from '@/lib/navigation/safe-href';

interface IPortableTextLinkProps {
  readonly href: string;
  readonly children: ReactNode;
}

const LINK_CLASS = 'font-medium text-primary underline underline-offset-4';

export function PortableTextLink({ href, children }: IPortableTextLinkProps): React.JSX.Element {
  const kind = getHrefKind(href);

  if (kind === 'internal') {
    return (
      <Link href={href} className={LINK_CLASS}>
        {children}
      </Link>
    );
  }

  if (kind === 'external') {
    return (
      <a href={href} className={LINK_CLASS} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return <>{children}</>;
}
