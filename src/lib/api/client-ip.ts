const UNKNOWN_CLIENT = 'unknown';

export function getClientIp(headers: Headers): string {
  const forwardedFor = headers.get('x-forwarded-for')?.split(',')[0]?.trim();

  return forwardedFor || headers.get('x-real-ip')?.trim() || UNKNOWN_CLIENT;
}
