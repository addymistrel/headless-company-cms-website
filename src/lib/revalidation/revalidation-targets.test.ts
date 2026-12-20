import { describe, expect, it } from 'vitest';

import { getRevalidationTargets } from '@/lib/revalidation/revalidation-targets';

const pathsFor = (type: string): string[] =>
  getRevalidationTargets({ _type: type }).map(({ path }) => path);

describe('getRevalidationTargets', () => {
  it('refreshes the blog list, every post page and the home page for a blog post', () => {
    expect(getRevalidationTargets({ _type: 'blogPost' })).toEqual([
      { path: '/blog' },
      { path: '/blog/[slug]', type: 'page' },
      { path: '/' },
      { path: '/sitemap.xml' },
    ]);
  });

  it('refreshes every page through the root layout for site settings', () => {
    expect(getRevalidationTargets({ _type: 'siteSettings' })).toEqual([
      { path: '/', type: 'layout' },
    ]);
  });

  it('refreshes pages that show team members, including post bylines', () => {
    expect(pathsFor('teamMember')).toEqual([
      '/about',
      '/team/[id]',
      '/blog',
      '/blog/[slug]',
      '/sitemap.xml',
    ]);
  });

  it('maps services, the about page and the home page', () => {
    expect(pathsFor('service')).toEqual(['/services', '/']);
    expect(pathsFor('aboutPage')).toEqual(['/about']);
    expect(pathsFor('homePage')).toEqual(['/']);
    expect(pathsFor('contactPage')).toEqual(['/contact']);
  });

  it('ignores unknown document types', () => {
    expect(getRevalidationTargets({ _type: 'sanity.imageAsset' })).toEqual([]);
  });
});
