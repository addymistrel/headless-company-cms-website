'use client';

import { Menu, X } from 'lucide-react';
import { useState } from 'react';

import { NavLinkList } from '@/components/layout/nav-link-list';

const MOBILE_NAV_ID = 'mobile-navigation';

interface IMenuToggleButtonProps {
  readonly isOpen: boolean;
  readonly onToggle: () => void;
}

function MenuToggleButton({ isOpen, onToggle }: IMenuToggleButtonProps): React.JSX.Element {
  const Icon = isOpen ? X : Menu;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls={MOBILE_NAV_ID}
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      className="inline-flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
    >
      <Icon className="size-5" aria-hidden />
    </button>
  );
}

export function MobileNav(): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      <MenuToggleButton isOpen={isOpen} onToggle={() => setIsOpen((open) => !open)} />
      {isOpen && (
        <nav
          id={MOBILE_NAV_ID}
          aria-label="Mobile"
          className="absolute inset-x-0 top-full border-b border-border bg-background shadow-lg"
        >
          <NavLinkList
            className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3"
            linkClassName="block"
            onNavigate={() => setIsOpen(false)}
          />
        </nav>
      )}
    </div>
  );
}
