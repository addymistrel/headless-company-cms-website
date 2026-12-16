import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { TeamMemberCard } from '@/components/team/team-member-card';
import type { ITeamMember } from '@/types/cms';

const MEMBER: ITeamMember = {
  id: 'team-alex-morgan',
  name: 'Alex Morgan',
  designation: 'Founder & Lead Engineer',
  bio: 'Leads engineering on every project.',
  expertise: ['Next.js'],
  photo: {
    _type: 'image',
    asset: { _ref: 'image-abc123-600x600-jpg', _type: 'reference' },
    alt: 'Portrait of Alex Morgan',
  },
};

describe('TeamMemberCard', () => {
  it('shows the name, designation, bio and photo', () => {
    render(<TeamMemberCard member={MEMBER} />);

    expect(screen.getByRole('heading', { name: MEMBER.name })).toBeInTheDocument();
    expect(screen.getByText(MEMBER.designation)).toBeInTheDocument();
    expect(screen.getByText(MEMBER.bio)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Portrait of Alex Morgan' })).toBeInTheDocument();
  });

  it('links to the team member profile page', () => {
    render(<TeamMemberCard member={MEMBER} />);

    expect(screen.getByRole('link', { name: MEMBER.name })).toHaveAttribute(
      'href',
      '/team/team-alex-morgan',
    );
  });

  it('renders without a photo', () => {
    render(<TeamMemberCard member={{ ...MEMBER, photo: null }} />);

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });
});
