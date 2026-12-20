export const LOCAL_SITE_URL = 'http://localhost:3000';

const withHttps = (host: string | undefined): string => (host ? `https://${host}` : '');

export function getSiteUrl(): string {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    withHttps(process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
    LOCAL_SITE_URL;

  return siteUrl.replace(/\/+$/, '');
}

export function toAbsoluteUrl(path: string): string {
  return new URL(path, `${getSiteUrl()}/`).toString();
}

export function isIndexingAllowed(): boolean {
  return process.env.VERCEL_ENV !== 'preview';
}
