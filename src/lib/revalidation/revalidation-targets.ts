export interface IRevalidationTarget {
  readonly path: string;
  readonly type?: 'page' | 'layout';
}

export interface IRevalidationPayload {
  readonly _type: string;
}

const HOME: IRevalidationTarget = { path: '/' };
const BLOG_LIST: IRevalidationTarget = { path: '/blog' };
const BLOG_POSTS: IRevalidationTarget = { path: '/blog/[slug]', type: 'page' };
const SITEMAP: IRevalidationTarget = { path: '/sitemap.xml' };

const TARGETS_BY_TYPE: Readonly<Record<string, readonly IRevalidationTarget[]>> = {
  siteSettings: [{ path: '/', type: 'layout' }],
  homePage: [HOME],
  aboutPage: [{ path: '/about' }],
  contactPage: [{ path: '/contact' }],
  service: [{ path: '/services' }, HOME],
  teamMember: [
    { path: '/about' },
    { path: '/team/[id]', type: 'page' },
    BLOG_LIST,
    BLOG_POSTS,
    SITEMAP,
  ],
  blogPost: [BLOG_LIST, BLOG_POSTS, HOME, SITEMAP],
};

export function getRevalidationTargets({
  _type,
}: IRevalidationPayload): readonly IRevalidationTarget[] {
  return TARGETS_BY_TYPE[_type] ?? [];
}
