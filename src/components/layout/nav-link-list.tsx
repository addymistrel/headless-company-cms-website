'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { isActiveLink } from '@/lib/navigation/is-active-link';
import { NAV_LINKS } from '@/lib/navigation/nav-links';

interface INavLinkListProps {
  readonly className?: string;
  readonly linkClassName?: string;
  readonly onNavigate?: () => void;
}

const BASE_LINK_CLASS = 'rounded-md px-3 py-2 text-sm font-medium transition-colors';
const ACTIVE_LINK_CLASS = 'bg-muted text-foreground';
const IDLE_LINK_CLASS = 'text-muted-foreground hover:bg-muted hover:text-foreground';

export function NavLinkList({
  className,
  linkClassName = '',
  onNavigate,
}: INavLinkListProps): React.JSX.Element {
  const pathname = usePathname();

  return (
    <ul className={className}>
      {NAV_LINKS.map(({ label, href }) => {
        const isActive = isActiveLink(pathname, href);

        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={isActive ? 'page' : undefined}
              className={`${BASE_LINK_CLASS} ${isActive ? ACTIVE_LINK_CLASS : IDLE_LINK_CLASS} ${linkClassName}`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
