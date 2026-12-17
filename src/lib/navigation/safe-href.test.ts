import { describe, expect, it } from 'vitest';

import { getHrefKind } from '@/lib/navigation/safe-href';

describe('getHrefKind', () => {
  it.each([
    ['/services', 'internal'],
    ['https://example.com', 'external'],
    ['http://example.com', 'external'],
    ['mailto:hello@example.com', 'external'],
    ['tel:+15551234567', 'external'],
    ['javascript:alert(1)', 'unsafe'],
    ['data:text/html,hi', 'unsafe'],
    ['//evil.example.com', 'unsafe'],
    ['not a url', 'unsafe'],
    ['', 'unsafe'],
  ])('classifies %s as %s', (href, kind) => {
    expect(getHrefKind(href)).toBe(kind);
  });
});
