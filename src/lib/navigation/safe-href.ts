const SAFE_PROTOCOLS: ReadonlySet<string> = new Set(['http:', 'https:', 'mailto:', 'tel:']);

export type HrefKind = 'internal' | 'external' | 'unsafe';

export function getHrefKind(href: string): HrefKind {
  if (href.startsWith('/') && !href.startsWith('//')) {
    return 'internal';
  }

  try {
    return SAFE_PROTOCOLS.has(new URL(href).protocol) ? 'external' : 'unsafe';
  } catch {
    return 'unsafe';
  }
}
