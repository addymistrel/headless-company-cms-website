import { describe, expect, it } from 'vitest';

import { isActiveLink } from '@/lib/navigation/is-active-link';

describe('isActiveLink', () => {
  it('marks the home link active only on the home page', () => {
    expect(isActiveLink('/', '/')).toBe(true);
    expect(isActiveLink('/about', '/')).toBe(false);
  });

  it('marks a section link active on the section and its nested pages', () => {
    expect(isActiveLink('/blog', '/blog')).toBe(true);
    expect(isActiveLink('/blog/my-first-post', '/blog')).toBe(true);
  });

  it('does not match paths that merely share a prefix', () => {
    expect(isActiveLink('/blogroll', '/blog')).toBe(false);
    expect(isActiveLink('/services', '/blog')).toBe(false);
  });
});
