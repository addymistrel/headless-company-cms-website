import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { NavLinkList } from '@/components/layout/nav-link-list';
import { NAV_LINKS } from '@/lib/navigation/nav-links';

const usePathnameMock = vi.fn();

vi.mock('next/navigation', () => ({
  usePathname: () => usePathnameMock(),
}));

describe('NavLinkList', () => {
  it('renders every navigation link', () => {
    usePathnameMock.mockReturnValue('/');

    render(<NavLinkList />);

    NAV_LINKS.forEach(({ label, href }) => {
      expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', href);
    });
  });

  it('marks only the current section as the current page', () => {
    usePathnameMock.mockReturnValue('/blog/hello-world');

    render(<NavLinkList />);

    expect(screen.getByRole('link', { name: 'Blog' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
  });
});
