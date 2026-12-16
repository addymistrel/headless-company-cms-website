import { MobileNav } from '@/components/layout/mobile-nav';
import { NavLinkList } from '@/components/layout/nav-link-list';
import { SiteLogo } from '@/components/layout/site-logo';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import type { ISiteSettings } from '@/types/cms';

interface ISiteHeaderProps {
  readonly settings: ISiteSettings;
}

export function SiteHeader({ settings }: ISiteHeaderProps): React.JSX.Element {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <SiteLogo companyName={settings.companyName} logo={settings.logo} />
        <nav aria-label="Main" className="hidden md:block">
          <NavLinkList className="flex items-center gap-1" />
        </nav>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
