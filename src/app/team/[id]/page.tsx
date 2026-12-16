import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { TeamMemberProfile } from '@/components/team/team-member-profile';
import { getTeamMember, getTeamMembers } from '@/lib/cms/team-members';

interface ITeamMemberPageProps {
  readonly params: Promise<{ readonly id: string }>;
}

export async function generateStaticParams(): Promise<{ id: string }[]> {
  const members = await getTeamMembers();

  return members.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: ITeamMemberPageProps): Promise<Metadata> {
  const { id } = await params;
  const member = await getTeamMember(id);

  if (!member) {
    return { title: 'Team member not found' };
  }

  return {
    title: `${member.name}, ${member.designation}`,
    description: member.bio,
  };
}

export default async function TeamMemberPage({
  params,
}: ITeamMemberPageProps): Promise<React.JSX.Element> {
  const { id } = await params;
  const member = await getTeamMember(id);

  if (!member) {
    notFound();
  }

  return <TeamMemberProfile member={member} />;
}
