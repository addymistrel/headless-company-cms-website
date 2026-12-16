import { cache } from 'react';

import { fetchCms } from '@/lib/cms/fetch-cms';
import { TEAM_MEMBER_QUERY, TEAM_MEMBERS_QUERY } from '@/lib/cms/queries/team-members-query';
import type { ISanityImage, ITeamMember } from '@/types/cms';

export interface ITeamMemberResult {
  readonly id: string;
  readonly name: string;
  readonly designation?: string | null;
  readonly bio?: string | null;
  readonly expertise?: readonly string[] | null;
  readonly photo?: ISanityImage | null;
}

export function toTeamMember(result: ITeamMemberResult): ITeamMember {
  return {
    id: result.id,
    name: result.name,
    designation: result.designation ?? '',
    bio: result.bio ?? '',
    expertise: result.expertise?.filter(Boolean) ?? [],
    photo: result.photo?.asset ? result.photo : null,
  };
}

export const getTeamMembers = cache(async (): Promise<ITeamMember[]> => {
  const results = await fetchCms<ITeamMemberResult[] | null>({ query: TEAM_MEMBERS_QUERY });

  return (results ?? []).map(toTeamMember);
});

export const getTeamMember = cache(async (id: string): Promise<ITeamMember | null> => {
  const result = await fetchCms<ITeamMemberResult | null>({
    query: TEAM_MEMBER_QUERY,
    params: { id },
  });

  return result ? toTeamMember(result) : null;
});
