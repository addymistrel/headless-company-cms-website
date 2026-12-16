export function logError(error: unknown, context: string): void {
  // eslint-disable-next-line no-console
  console.error(`[${context}]`, error);
}
