const PUBLISHED_DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeZone: 'UTC',
});

export function formatPublishedDate(isoDate: string): string {
  return PUBLISHED_DATE_FORMATTER.format(new Date(isoDate));
}
