export interface INavLink {
  readonly label: string;
  readonly href: string;
}

export const NAV_LINKS: readonly INavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];
