import { Users } from 'lucide-react';

import { StatusMessage } from '@/components/feedback/status-message';
import { TeamMemberCard } from '@/components/team/team-member-card';
import type { ITeamMember } from '@/types/cms';

interface ITeamGridProps {
  readonly heading: string;
  readonly members: readonly ITeamMember[];
}

export function TeamGrid({ heading, members }: ITeamGridProps): React.JSX.Element {
  return (
    <section aria-labelledby="team-heading" className="mx-auto max-w-6xl px-4 pb-24">
      <h2 id="team-heading" className="mb-10 text-center text-3xl font-semibold tracking-tight">
        {heading}
      </h2>
      {members.length === 0 ? (
        <StatusMessage
          icon={Users}
          headingLevel="h3"
          title="No team members yet"
          description="Our team will be introduced here soon."
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      )}
    </section>
  );
}
