export function getBlogPostHref(slug: string): string {
  return `/blog/${encodeURIComponent(slug)}`;
}
