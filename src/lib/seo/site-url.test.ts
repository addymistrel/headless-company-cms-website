import { afterEach, describe, expect, it, vi } from 'vitest';

import { getSiteUrl, isIndexingAllowed, LOCAL_SITE_URL, toAbsoluteUrl } from '@/lib/seo/site-url';

describe('getSiteUrl', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('prefers NEXT_PUBLIC_SITE_URL and strips trailing slashes', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://example.com//');
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', 'project.vercel.app');

    expect(getSiteUrl()).toBe('https://example.com');
  });

  it('falls back to the Vercel production domain over https', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', '');
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', 'project.vercel.app');

    expect(getSiteUrl()).toBe('https://project.vercel.app');
  });

  it('falls back to localhost when nothing is configured', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', '');
    vi.stubEnv('VERCEL_PROJECT_PRODUCTION_URL', '');

    expect(getSiteUrl()).toBe(LOCAL_SITE_URL);
  });
});

describe('toAbsoluteUrl', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('joins a path to the site URL', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://example.com/');

    expect(toAbsoluteUrl('/blog/hello')).toBe('https://example.com/blog/hello');
    expect(toAbsoluteUrl('/')).toBe('https://example.com/');
  });
});

describe('isIndexingAllowed', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('blocks indexing only on Vercel preview deployments', () => {
    vi.stubEnv('VERCEL_ENV', 'preview');
    expect(isIndexingAllowed()).toBe(false);

    vi.stubEnv('VERCEL_ENV', 'production');
    expect(isIndexingAllowed()).toBe(true);

    vi.stubEnv('VERCEL_ENV', '');
    expect(isIndexingAllowed()).toBe(true);
  });
});
