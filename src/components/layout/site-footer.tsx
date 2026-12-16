import Link from 'next/link';

import { NAV_LINKS } from '@/lib/navigation/nav-links';
import type { ISiteSettings } from '@/types/cms';

interface ISiteFooterProps {
  readonly settings: ISiteSettings;
}

function FooterNav(): React.JSX.Element {
  return (
    <nav aria-label="Footer">
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {NAV_LINKS.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter({ settings }: ISiteFooterProps): React.JSX.Element {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm space-y-2">
          <p className="text-lg font-semibold">{settings.companyName}</p>
          {settings.footerText && (
            <p className="text-sm text-muted-foreground">{settings.footerText}</p>
          )}
        </div>
        <FooterNav />
      </div>
      <p className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {year} {settings.companyName}. All rights reserved.
      </p>
    </footer>
  );
}
