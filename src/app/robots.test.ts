import { afterEach, describe, expect, it, vi } from 'vitest';

import robots from '@/app/robots';

describe('robots', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('allows crawling except the API and points to the sitemap', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://example.com');
    vi.stubEnv('VERCEL_ENV', 'production');

    expect(robots()).toEqual({
      rules: { userAgent: '*', allow: '/', disallow: '/api/' },
      sitemap: 'https://example.com/sitemap.xml',
    });
  });

  it('blocks all crawling on preview deployments', () => {
    vi.stubEnv('VERCEL_ENV', 'preview');

    expect(robots()).toEqual({ rules: { userAgent: '*', disallow: '/' } });
  });
});
