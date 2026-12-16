export function getTeamMemberHref(id: string): string {
  return `/team/${encodeURIComponent(id)}`;
}
